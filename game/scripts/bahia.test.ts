import assert from 'node:assert/strict'
import test from 'node:test'
import { Obras } from '../demos/08-bahia/obras.ts'
import { edificar } from '../demos/08-bahia/edificar.ts'
import { Camara, world, MAR } from '../demos/08-bahia/camara.ts'
import { joinsBarrio } from '../demos/05-juego/rules.ts'
import { fieldOf, withStreets } from '../demos/05-juego/terrain.ts'
import { alturas, FARO, Isla, MAX_FICHAS } from '../demos/08-bahia/isla.ts'
import { esPatio, resolver, type Edificio } from '../demos/08-bahia/manzana.ts'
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
  assert.equal(nivel(i, oeste), 1)
  assert.ok(!i.board.linked.has(key(oeste.q, oeste.r)))
  assert.ok(i.undo())
  assert.deepEqual(snapshot(i), after)
})

test('una ampliación manual sobrevive a los cambios de vecinos incluso al llegar al máximo', () => {
  const i = new Isla(11)
  const sur = neighbor(oeste, 4)
  const norte = neighbor(oeste, 1)
  assert.ok(i.place(oeste, 'pueblo'))
  assert.ok(i.place(sur, 'pueblo'))
  assert.equal(nivel(i, oeste), 2)
  assert.ok(i.place(oeste, 'pueblo'))
  assert.ok(i.place(norte, 'pueblo'))
  assert.ok(i.remove(sur))
  assert.equal(nivel(i, oeste), 3)
  const preview = i.preview(norte, 'monte')
  assert.equal(preview.villages.get(key(oeste.q, oeste.r))?.level, 2)
  assert.ok(i.place(norte, 'monte'))
  assert.deepEqual(i.board.villages, preview.villages)
  assert.equal(nivel(i, oeste), 2)
  const restored = Isla.load(i.save())!
  assert.ok(restored.undo())
  assert.equal(nivel(restored, oeste), 3)
  assert.ok(restored.redo())
  assert.deepEqual(snapshot(restored), snapshot(i))
  assert.ok(restored.place(oeste, 'pueblo'))
  assert.ok(restored.place(sur, 'pueblo'))
  assert.ok(restored.remove(sur))
  assert.equal(nivel(restored, oeste), 3)
})

test('los pisos se previsualizan, fijan y liberan sin tocar las otras casas ni la variante', () => {
  const i = new Isla(55)
  const centro = { q: 0, r: 0 }
  const libres = [0, 0, 0, 0, 0, 0]
  const before = snapshot(i)
  assert.deepEqual(alturas(i.board, centro), libres)
  assert.deepEqual(alturas(i.board, FARO), libres)
  assert.deepEqual(alturas(i.board, oeste), libres)
  assert.ok(Object.isFrozen(alturas(i.board, centro)))
  const old = i.board.get(centro)!
  const draft = i.previewFloor(centro, 5, 4)
  assert.deepEqual(alturas(draft, centro), [0, 0, 0, 0, 0, 4])
  assert.deepEqual(snapshot(i), before)
  assert.equal(i.canUndo, false)
  assert.ok(i.setFloor(centro, 5, 4))
  assert.deepEqual(i.board.cells, draft.cells)
  assert.deepEqual(i.board.villages, draft.villages)
  assert.deepEqual(i.board.linked, draft.linked)
  assert.ok(i.setFloor(centro, 0, 1))
  assert.ok(i.setFloor(centro, 3, 2))
  assert.ok(i.setFloor(centro, 3, 3))
  assert.deepEqual(alturas(i.board, centro), [1, 0, 0, 3, 0, 4])
  assert.ok(Object.isFrozen(alturas(i.board, centro)))
  assert.deepEqual(alturas(draft, centro), [0, 0, 0, 0, 0, 4])
  assert.equal(i.board.get(centro)!.def.id, old.def.id)
  assert.equal(variante(i.board.get(centro)!.def), variante(old.def))
  for (const s of [3, 0, 5]) assert.ok(i.setFloor(centro, s, 0))
  assert.deepEqual(snapshot(i), before)
  assert.ok(i.undo())
  const save = i.save()
  const invalidas = [
    [-1, 3],
    [6, 3],
    [1.1, 1],
    [1, -1],
    [1, 5],
    [0, 2.1],
    [NaN, 2],
    [1, Infinity],
    [1, 0],
    [5, 4],
  ]
  for (const [s, n] of invalidas) {
    assert.equal(i.setFloor(centro, s, n), false)
    assert.deepEqual(i.previewFloor(centro, s, n).cells, i.board.cells)
  }
  for (const c of [FARO, oeste, { q: -1, r: 1 }]) assert.equal(i.setFloor(c, 0, 1), false)
  assert.equal(i.save(), save)
  assert.ok(i.redo())
  assert.deepEqual(snapshot(i), before)
})

test('cada esquina admite una única fijación y transfiere el control en una sola obra reversible', () => {
  for (let s = 0; s < 6; s++) {
    const i = new Isla(91)
    const b = neighbor(oeste, s)
    const c = neighbor(oeste, s + 1)
    const sb = (s + 2) % 6
    const sc = (s + 4) % 6
    for (const cell of [oeste, b, c]) assert.ok(i.place(cell, 'pueblo'))
    assert.ok(i.setFloor(b, (sb + 1) % 6, 3))
    assert.ok(i.setFloor(b, sb, 4))
    const before = snapshot(i)
    const draft = i.previewFloor(oeste, s, 2)
    assert.deepEqual(snapshot(i), before)
    assert.equal(alturas(draft, oeste)[s], 2)
    assert.equal(alturas(draft, b)[sb], 0)
    assert.equal(alturas(draft, b)[(sb + 1) % 6], 3)
    const esquina = [oeste, b, c]
      .map((v) => key(v.q, v.r))
      .sort()
      .join('|')
    const pisos = (board: Isla['board']) =>
      resolver(board)
        .filter((e) => e.esquina === esquina)
        .map((e) => e.pisos)
    assert.deepEqual(pisos(i.board), [4, 4, 4])
    assert.deepEqual(pisos(draft), [2, 2, 2])
    assert.ok(i.setFloor(oeste, s, 2))
    assert.deepEqual(i.board.cells, draft.cells)
    assert.ok(i.undo())
    assert.deepEqual(snapshot(i), before)
    assert.ok(i.redo())
    assert.deepEqual(i.board.cells, draft.cells)
    assert.ok(i.setFloor(c, sc, 1))
    assert.equal(alturas(i.board, oeste)[s], 0)
    assert.deepEqual(pisos(i.board), [1, 1, 1])
    assert.ok(i.setFloor(oeste, s, 4))
    assert.equal(alturas(i.board, c)[sc], 0)
    const loaded = Isla.load(i.save())!
    assert.deepEqual(snapshot(loaded), snapshot(i))
    assert.deepEqual(pisos(loaded.board), [4, 4, 4])
    assert.ok(loaded.undo())
    assert.equal(alturas(loaded.board, c)[sc], 1)
    assert.equal(alturas(loaded.board, oeste)[s], 0)
  }
})

test('el ala que se suma hereda los pisos de su vecina y recupera el automático al separarse', () => {
  const i = new Isla(33)
  const a = neighbor(oeste, 3)
  assert.ok(i.place(oeste, 'pueblo'))
  assert.ok(i.setFloor(oeste, 3, 4))
  assert.ok(i.setFloor(oeste, 2, 1))
  const fachada = (board: Isla['board']) =>
    resolver(board)
      .filter((e) => e.cell.q === a.q && e.cell.r === a.r && e.ala)
      .map((e) => [e.sector, e.pisos, e.ala!.pisos])
      .sort()
  const esperado = [
    [0, 1, 1],
    [5, 4, 4],
  ]
  assert.deepEqual(fachada(i.preview(a, 'pueblo')), esperado)
  assert.ok(i.place(a, 'pueblo'))
  assert.deepEqual(fachada(i.board), esperado)
  assert.deepEqual(alturas(i.board, a), [0, 0, 0, 0, 0, 0])
  assert.ok(i.place(oeste, 'bosque'))
  assert.deepEqual(fachada(i.board), [])
  const casas = resolver(i.board).filter((e) => e.cell.q === a.q && e.cell.r === a.r)
  assert.ok(casas.length > 0 && casas.every((e) => e.pisos < 4))
  assert.ok(i.undo())
  assert.deepEqual(fachada(i.board), esperado)
})

test('ampliar conserva las fijaciones y cambiar la variante, reemplazar o quitar el pueblo las borra', () => {
  const i = new Isla(741)
  const next = neighbor(oeste, 3)
  assert.ok(i.place(oeste, 'pueblo', 52))
  assert.ok(i.setFloor(oeste, 4, 3))
  assert.ok(i.place(oeste, 'pueblo'))
  assert.ok(i.place(next, 'pueblo'))
  assert.equal(nivel(i, oeste), 3)
  assert.equal(alturas(i.board, oeste)[4], 3)
  assert.equal(alturas(i.preview(oeste, 'pueblo', 52), oeste)[4], 3)
  assert.equal(alturas(i.preview(oeste, 'pueblo', 53), oeste)[4], 0)
  assert.ok(i.place(oeste, 'pueblo', 53))
  assert.equal(alturas(i.board, oeste)[4], 0)
  assert.ok(i.setFloor(oeste, 2, 4))
  assert.ok(i.place(oeste, 'bosque'))
  assert.equal(alturas(i.board, oeste)[2], 0)
  assert.ok(i.undo())
  assert.equal(alturas(i.board, oeste)[2], 4)
  assert.ok(i.remove(next))
  const before = snapshot(i)
  assert.ok(i.remove(oeste))
  assert.equal(alturas(i.board, oeste)[2], 0)
  assert.ok(i.undo())
  const loaded = Isla.load(i.save())!
  assert.deepEqual(snapshot(loaded), before)
  assert.ok(loaded.redo())
  assert.equal(loaded.board.get(oeste), undefined)
  assert.ok(loaded.undo())
  while (i.canUndo) {
    assert.ok(i.undo())
    assert.ok(loaded.undo())
    assert.deepEqual(snapshot(loaded), snapshot(i))
  }
  assert.deepEqual(snapshot(loaded), snapshot(new Isla(741)))
  assert.ok(loaded.redo())
  assert.ok(loaded.setFloor(oeste, 0, 1))
  assert.equal(loaded.canRedo, false)
  assert.deepEqual(snapshot(Isla.load(loaded.save())!), snapshot(loaded))
})

test('una isla v1 conserva sus obras y sus niveles, incluso al rehacer y guardar en el formato nuevo', () => {
  const moves = [
    [-3, 0, 'pueblo', 4],
    [-4, 0, 'pueblo', 0],
    [-4, 0, null, 0],
    [-3, 0, 'pueblo', 4],
  ]
  const island = Isla.load(JSON.stringify({ version: 1, seed: 17, cursor: 3, moves }))!
  assert.equal(nivel(island, oeste), 2)
  assert.deepEqual(alturas(island.board, oeste), [0, 0, 0, 0, 0, 0])
  const i = Isla.load(island.save())!
  assert.ok(i.redo())
  assert.equal(nivel(i, oeste), 3)
  assert.ok(i.undo())
  assert.ok(i.setFloor(oeste, 2, 4))
  assert.ok(i.place(neighbor(oeste, 3), 'pueblo'))
  assert.ok(i.remove(neighbor(oeste, 3)))
  assert.equal(nivel(i, oeste), 2)
  assert.deepEqual(snapshot(Isla.load(i.save())!), snapshot(i))
  // Reemplazar una acción v1 por una nueva usa la regla actual de vecindad.
  assert.ok(island.undo())
  assert.ok(island.remove(neighbor(oeste, 3)))
  assert.equal(nivel(island, oeste), 1)
  assert.deepEqual(snapshot(Isla.load(island.save())!), snapshot(island))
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
    { moves: [[0, 0, 'pisos', 0]] },
    { moves: [[0, 0, 'pisos', 0, 0]] },
    { moves: [[0, 0, 'pisos', 6, 2]] },
    { moves: [[0, 0, 'pisos', 0, 5]] },
    { moves: [[-3, 0, 'pisos', 1, 1]] },
    { moves: [['0', 0, 'pisos', 1, 1]] },
    { moves: [[0, 0, 'pisos', 1, 1]], version: 1 },
    { moves: [[0, 0, 'pisos', 1, 1]], heredadas: 1 },
    { heredadas: 1 },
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

const plano = (i: Isla) =>
  resolver(i.board)
    .map((e) => [key(e.cell.q, e.cell.r), e.sector, e.clave].join('/'))
    .sort()

test('las mitades de una calle se adaptan de los dos lados, con techos y pasajes alineados', () => {
  const island = new Isla(161)
  const point = { q: 0, r: 0 }
  const casas = resolver(island.board)
  const h = casas.find((e) => e.cell.q === 0 && e.cell.r === 0 && e.ala?.modo === 'hilera')!
  const get = (v: Edificio[]) => v.filter((e) => e.esquina === h.esquina)
  const base = get(casas)
  assert.equal(base.length, 2)
  for (const n of [2, 3, 4, 1]) {
    const draft = island.previewFloor(point, h.sector, n)
    const next = get(resolver(draft))
    assert.equal(next.length, 2)
    for (const e of next) {
      assert.equal(e.ala?.techo, h.ala?.techo)
      assert.equal(e.ala?.modo, n === 1 ? 'hilera' : 'galeria')
      assert.equal(e.pisos, n)
    }
    const seam = next.map((e) => {
      const a = e.ala!
      const x = a.x + Math.sin(a.angle) * a.largo,
        z = a.z + Math.cos(a.angle) * a.largo
      const g = edificar(e)
      const pos = g.getAttribute('position')
      const join: string[] = []
      for (let i = 0; i < pos.count; i++) {
        const px = pos.getX(i),
          py = pos.getY(i),
          pz = pos.getZ(i)
        assert.ok(Number.isFinite(px + py + pz))
        if (Math.abs((px - x) * Math.sin(a.angle) + (pz - z) * Math.cos(a.angle)) < 1e-5)
          join.push([px, py, pz].map((v) => Math.round(v * 1e4)).join(','))
      }
      g.dispose()
      return new Set(join)
    })
    assert.ok(seam[0].size >= 4)
    assert.deepEqual(seam[0], seam[1])
  }
  assert.equal(island.canUndo, false)
})

test('al cerrar la esquina nace un mirador y al abrirla se recuperan las casas originales', () => {
  const i = new Isla(161)
  const before = plano(i)
  const frontier = { q: -1, r: 0 }
  const draft = i.preview(frontier, 'pueblo')
  const wings = resolver(draft).filter((h) => h.ala?.modo === 'mirador')
  assert.equal(wings.length, 3)
  assert.equal(new Set(wings.map((e) => e.esquina)).size, 1)
  assert.equal(wings.filter((e) => e.ala?.torre).length, 1)
  assert.ok(i.place(frontier, 'pueblo'))
  assert.deepEqual(resolver(i.board), resolver(draft))
  const prior = plano(i)
  assert.ok(i.undo())
  assert.deepEqual(plano(i), before)
  assert.ok(i.redo())
  assert.deepEqual(plano(i), prior)
  assert.ok(i.place(frontier, 'pradera'))
  assert.deepEqual(plano(i), before)
})

test('el jardín necesita el perímetro completo de pueblos, y respeta el faro', () => {
  const i = new Isla(161)
  const c = { q: -2, r: 0 }
  assert.ok(i.place(c, 'pradera'))
  for (let j = 0; j < 6; j++) {
    assert.equal(esPatio(i.board, c), false)
    assert.ok(i.place(neighbor(c, j), 'pueblo'))
  }
  assert.ok(esPatio(i.board, c))
  assert.ok(!esPatio(i.board, FARO))
  assert.ok(i.undo())
  assert.ok(!esPatio(i.board, c))
  assert.ok(i.redo())
  assert.ok(esPatio(i.board, c))
})

test('editar una esquina reutiliza las demás mallas, y confirmar no reinicia la animación', () => {
  const island = new Isla(161)
  const first = resolver(island.board),
    model = new Obras()
  model.sync(first)
  assert.equal(model.tick(0), false)
  const e = first.find((h) => h.ala?.modo === 'hilera')!
  const untouched = model.group.children.find((m) => hexDistance(m.userData.cell, e.cell) > 1)!
  assert.ok(untouched)
  const draft = island.previewFloor(e.cell, e.sector, 4)
  model.sync(resolver(draft), e.cell)
  assert.ok(model.tick(10))
  model.tick(100)
  const m = model.group.children.find((m) => m.userData.casa.esquina === e.esquina && m.userData.casa.sector === e.sector)!
  const h = m.scale.y
  assert.ok(h < 1 && h > 0)
  assert.ok(island.setFloor(e.cell, e.sector, 4))
  model.sync(resolver(island.board))
  assert.ok(model.group.children.includes(untouched))
  assert.ok(model.group.children.includes(m))
  assert.equal(m.scale.y, h)
  model.tick(700)
  assert.equal(m.scale.y, 1)
  assert.equal(model.tick(720), false)
  model.dispose()
  assert.equal(model.group.children.length, 0)
})
