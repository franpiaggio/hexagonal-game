import assert from 'node:assert/strict'
import test from 'node:test'
import { Camara, world, MAR } from '../demos/08-bahia/camara.ts'
import { joinsBarrio } from '../demos/05-juego/rules.ts'
import { fieldOf, withStreets } from '../demos/05-juego/terrain.ts'
import { FARO, Isla, MAX_FICHAS } from '../demos/08-bahia/isla.ts'
import { barrio } from '../src/shared/barrio.ts'
import { AXIAL_DIRS, hexDistance, key, neighbor, type Axial } from '../src/shared/hex.ts'
import { variante } from '../src/shared/variante.ts'

const canal = [
  { q: 1, r: -2 },
  { q: 2, r: -2 },
  { q: 2, r: -3 },
]
const oeste = { q: -3, r: 0 }
const nivel = (i: Isla, c: Axial) => i.board.villages.get(key(c.q, c.r))?.level

function snapshot(i: Isla) {
  return {
    cells: [...i.board.cells].sort(),
    villages: [...i.board.villages].sort(),
    linked: [...i.board.linked].sort(),
    open: i.cells(),
    count: i.count,
  }
}

function casas(i: Isla, c: Axial) {
  const p = i.board.get(c)!
  const fields = []
  const streets = []
  for (let k = 0; k < AXIAL_DIRS.length; k++) {
    const adjacent = i.board.get(neighbor(c, k))
    if (!adjacent) continue
    fields.push(fieldOf(adjacent))
    if (joinsBarrio(p, adjacent, k)) streets.push(k)
  }
  const own = withStreets(fieldOf(p), streets)
  return barrio(p, own, [own, ...fields], nivel(i, c)!, 'valle')
}

test('la isla inicial tiene cordillera al norte, un barrio continuo y el faro despejado', () => {
  const i = new Isla(871)
  assert.ok(i.count >= 15 && i.count <= 18)
  assert.equal(i.board.get(FARO)?.def.kind, 'pradera')
  assert.equal(i.board.get(neighbor(FARO, 3))?.def.center, 'pueblo')
  assert.ok([...i.board.cells.values()].some((p) => p.cell.r === 2 && p.def.kind === 'monte'))
  assert.equal(i.board.villages.size, 4)
  assert.equal(i.board.roads().length, 1)
  assert.equal(i.board.roads()[0].length, i.board.villages.size)
  for (const p of i.board.cells.values()) {
    assert.ok(p.def.edges.every((edge) => ['pradera', 'bosque', 'montana'].includes(edge)))
    if (p.def.center !== 'pueblo') continue
    assert.ok(p.def.edges.every((edge) => edge === 'pradera'))
    assert.ok(nivel(i, p.cell)! >= 2)
    assert.ok(casas(i, p.cell).length >= 4)
  }
  assert.deepEqual(snapshot(new Isla(871)), snapshot(i))
  assert.equal(i.canUndo, false)
  assert.equal(i.canRedo, false)
})

test('el faro y todo el muelle están protegidos incluso al avanzar por los costados', () => {
  const i = new Isla(0)
  assert.ok(i.place({ q: 1, r: -3 }, 'pradera'))
  for (const c of canal) {
    assert.ok(i.board.isOpen(c))
    assert.ok(!i.cells().some((v) => v.q === c.q && v.r === c.r))
    assert.equal(i.board.get(c), undefined)
  }
  const before = snapshot(i)
  for (const c of [...canal, FARO, { q: 0, r: 6 }, { q: 2.5, r: 0 }]) {
    assert.equal(i.plan(c, 'pueblo'), null)
    assert.equal(i.place(c, 'bosque'), false)
    assert.equal(i.canRemove(c), false)
    assert.equal(i.remove(c), false)
  }
  assert.deepEqual(snapshot(i), before)
})

test('la vista previa de una obra coincide con lo construido y ampliar preserva sus casas WFC', () => {
  const i = new Isla(482)
  const preview = i.plan(oeste, 'pueblo', 73)!
  assert.equal(i.plan(oeste, 'bosque', 73), null)
  assert.equal(i.plan(oeste, 'pueblo', 256), null)
  assert.equal(i.level(oeste, 'pueblo'), 1)
  assert.equal(i.canUndo, false)
  assert.equal(i.board.get(oeste), undefined)
  assert.ok(i.place(oeste, 'pueblo', 73))
  assert.deepEqual(i.board.get(oeste), preview)
  const count = i.count
  for (const next of [2, 3]) {
    const old = casas(i, oeste)
    assert.equal(i.level(oeste, 'pueblo'), next)
    assert.ok(i.place(oeste, 'pueblo'))
    assert.equal(nivel(i, oeste), next)
    assert.deepEqual(i.board.get(oeste), preview)
    const grown = casas(i, oeste)
    assert.ok(grown.length > old.length)
    assert.deepEqual(grown.slice(0, old.length), old)
  }
  const full = i.save()
  assert.equal(i.place(oeste, 'pueblo'), false)
  assert.equal(i.save(), full)
  assert.equal(i.level(oeste, 'pueblo'), 3)
  const original = casas(i, oeste)
  const reroll = i.plan(oeste, 'pueblo', 0)!
  assert.equal(variante(reroll.def), 0)
  assert.equal(variante(i.board.get(oeste)!.def), 73)
  assert.ok(i.place(oeste, 'pueblo', 0))
  assert.equal(i.count, count)
  assert.equal(nivel(i, oeste), 3)
  assert.notDeepEqual(casas(i, oeste), original)
  assert.ok(i.undo())
  assert.deepEqual(casas(i, oeste), original)
})

test('las calles y el crecimiento de vecinos se deshacen junto con la obra', () => {
  const i = new Isla(103)
  const next = neighbor(oeste, 3)
  assert.ok(i.place(oeste, 'pueblo', 19))
  const before = snapshot(i)
  assert.equal(i.level(next, 'pueblo'), 2)
  assert.ok(i.place(next, 'pueblo'))
  assert.equal(nivel(i, oeste), 2)
  assert.equal(nivel(i, next), 2)
  assert.ok(i.board.linked.has(key(next.q, next.r)))
  const after = snapshot(i)
  assert.ok(i.undo())
  assert.deepEqual(snapshot(i), before)
  assert.ok(i.redo())
  assert.deepEqual(snapshot(i), after)
  assert.ok(i.remove(next))
  assert.equal(nivel(i, oeste), 2)
  assert.ok(!i.board.linked.has(key(oeste.q, oeste.r)))
  assert.ok(i.undo())
  assert.deepEqual(snapshot(i), after)
})

test('no se puede separar un extremo de la isla pero sí reemplazar su unión', () => {
  const i = new Isla(5)
  const tip = neighbor(oeste, 3)
  assert.ok(i.place(oeste, 'pueblo'))
  assert.ok(i.place(tip, 'monte'))
  assert.equal(i.canRemove(oeste), false)
  assert.equal(i.remove(oeste), false)
  const old = i.board.get(oeste)!.def.id
  assert.ok(i.place(oeste, 'pradera'))
  assert.notEqual(i.board.get(oeste)!.def.id, old)
  assert.equal(nivel(i, oeste), undefined)
  assert.ok(i.remove(tip))
  assert.ok(i.canRemove(oeste))
})

test('el radio y el máximo de fichas solo limitan la expansión', () => {
  const i = new Isla(12)
  for (let q = 3; q <= 6; q++) assert.ok(i.place({ q, r: 0 }, 'pradera'))
  assert.equal(i.plan({ q: 7, r: 0 }, 'pradera'), null)
  while (i.count < MAX_FICHAS) {
    const free = i.cells()
    assert.ok(free.every((c) => i.board.isOpen(c) && hexDistance(c, { q: 0, r: 0 }) <= 6))
    assert.ok(i.place(free[0], 'bosque'))
  }
  assert.equal(i.count, 60)
  assert.equal(i.cells().length, 0)
  assert.equal(i.place(i.board.open()[0], 'bosque'), false)
  assert.ok(i.place({ q: 6, r: 0 }, 'pueblo'))
  assert.equal(i.count, MAX_FICHAS)
  assert.ok(i.undo())
  assert.ok(i.undo())
  assert.ok(i.cells().length > 0)
  assert.ok(canal.every((c) => !i.board.get(c)))
})

test('guardar y cargar conserva la rama de rehacer hasta que se inicia otra obra', () => {
  const i = new Isla(0xffffffff)
  assert.ok(i.place(oeste, 'bosque'))
  assert.ok(i.place(oeste, 'pueblo', 255))
  assert.ok(i.place(oeste, 'pueblo'))
  assert.ok(i.remove(oeste))
  const end = snapshot(i)
  assert.ok(i.undo())
  assert.ok(i.undo())
  const loaded = Isla.load(i.save())!
  assert.equal(loaded.seed, i.seed)
  assert.deepEqual(snapshot(loaded), snapshot(i))
  assert.equal(loaded.save(), i.save())
  assert.ok(loaded.redo())
  assert.ok(loaded.redo())
  assert.deepEqual(snapshot(loaded), end)
  assert.equal(loaded.redo(), false)
  assert.ok(loaded.undo())
  assert.equal(loaded.place(FARO, 'pradera'), false)
  assert.ok(loaded.canRedo)
  assert.ok(loaded.place(oeste, 'monte'))
  assert.equal(loaded.canRedo, false)
  while (loaded.canUndo) assert.ok(loaded.undo())
  assert.equal(loaded.undo(), false)
  assert.deepEqual(snapshot(loaded), snapshot(new Isla(i.seed)))
})

test('el guardado no acepta diseños, fichas ni posiciones imposibles', () => {
  const saved = JSON.parse(new Isla(3).save())
  assert.equal(Isla.load(''), null)
  assert.equal(Isla.load('null'), null)
  for (const patch of [
    { version: -1 },
    { seed: -3 },
    { cursor: 1 },
    { moves: {} },
    { moves: [[-3, 0, 'pueblo', -1]] },
    { moves: [[-3, 0, 'lago', 0]] },
    { moves: [[1, -1, null, 0]] },
    { moves: [[1, -2, 'pueblo', 0]] },
    { moves: [[5, 0, 'monte', 0]] },
    { moves: [[0, 0, 'bosque', 2]] },
  ])
    assert.equal(Isla.load(JSON.stringify({ ...saved, ...patch })), null)
})

test('la vista previa incluye el crecimiento y se puede descartar sin cambiar historial ni variantes', () => {
  const island = new Isla(161)
  const c = { q: -1, r: -2 }
  assert.ok(island.place(oeste, 'bosque'))
  assert.ok(island.undo())
  const antes = snapshot(island),
    guardado = island.save()
  const draft = island.preview(c, 'pueblo', 17)
  assert.deepEqual(antes, snapshot(island))
  assert.equal(guardado, island.save())
  assert.ok(island.canRedo)
  assert.ok(island.place(c, 'pueblo', 17))
  assert.deepEqual(draft.villages, island.board.villages)
  assert.deepEqual(draft.cells, island.board.cells)
  assert.deepEqual(draft.linked, island.board.linked)
  assert.equal(island.canRedo, false)
})

test('la cámara conserva el punto bajo los dedos y limita el zoom', () => {
  const cam = new Camara()
  cam.resize(390, 844)
  cam.update()
  const from = { x: 129, y: 459 },
    to = { x: 143, y: 484 }
  const v = cam.plane(from, 0.48)!
  cam.pan(from, to, 1.6)
  cam.update()
  const p = cam.project(v)
  assert.ok(Math.hypot(p.x - to.x, p.y - to.y) < 1e-5)
  for (let i = 0; i < 24; i++) cam.pan(to, to, 1.6)
  assert.ok(cam.distance >= 4.4)
  for (let i = 0; i < 40; i++) cam.pan(to, to, 0.68)
  assert.ok(cam.distance <= 68)
  cam.orbit(0, -50000)
  cam.update()
  assert.ok(cam.horizon < 844 && cam.cam.position.y > 0)
})

test('las tres vistas se reencuadran al rotar la pantalla y el mapa deja a la vista los puntos de expansión', () => {
  const cam = new Camara(),
    island = new Isla(161)
  const cells = [...Array.from(island.board.cells.values(), (p) => p.cell), ...island.cells()]
  cam.resize(390, 844)
  cam.map(cells)
  for (const [w, h] of [
    [390, 844],
    [740, 375],
    [320, 568],
    [568, 320],
    [1024, 768],
    [430, 932],
  ]) {
    cam.resize(w, h)
    cam.update()
    for (const c of island.cells()) {
      const p = cam.project(world(c, MAR))
      assert.ok(p.visible && p.x > 10 && p.x < w - 10 && p.y > 10 && p.y < h - 10, JSON.stringify({ c, w, h, p }))
    }
  }
  for (const view of ['port', 'home'] as const) {
    cam[view]()
    for (const [w, h] of [
      [390, 844],
      [740, 375],
      [320, 568],
    ]) {
      cam.resize(w, h)
      cam.update()
      assert.equal(cam.currentView, view)
      const p = cam.project(world(FARO, 2.37))
      assert.ok(p.visible && p.x > 0 && p.x < w && p.y > 0 && p.y < h)
    }
  }
})
