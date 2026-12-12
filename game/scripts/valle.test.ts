import { otra, variante } from '../src/shared/variante.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
import { Board, CATALOG, compatible, edgeOf, tileOf, type Kind } from '../demos/05-juego/rules.ts'
import { opciones } from '../demos/06-valle/encaje.ts'
import { Gestos } from '../demos/06-valle/gestos.ts'
import { MAX_TURNS, Partida, START_TILES } from '../demos/06-valle/partida.ts'
import { neighbor } from '../src/shared/hex.ts'
import { createRng } from '../src/shared/random.ts'

function snapshot(p: Partida) {
  return {
    save: p.save(),
    score: p.score,
    remaining: p.remaining,
    queue: p.queue,
    goals: p.goals,
    board: [...p.board.cells],
    villages: [...p.board.villages],
  }
}

test('mapa inicial, encargos y rotación de las tres fichas', () => {
  const p = new Partida(1)
  for (const { cell, def, rot } of p.board.cells.values()) {
    for (let k = 0; k < 6; k++) {
      const n = p.board.get(neighbor(cell, k))
      if (n) assert.ok(compatible(edgeOf(def, rot, k), edgeOf(n.def, n.rot, k + 3)))
    }
  }
  assert.deepEqual(
    p.goals.map((g) => [g.id, g.value, g.target]),
    [
      ['bosque', 5, 7],
      ['agua', 0, 1],
      ['pueblo', 3, 4],
    ],
  )
  assert.deepEqual(
    p.queue.map((d) => d.kind),
    ['linde', 'recodo', 'pueblo'],
  )
  const initial = snapshot(p)
  p.cycle(-1)
  assert.deepEqual(
    p.queue.map((d) => d.kind),
    ['pueblo', 'linde', 'recodo'],
  )
  p.cycle(4)
  assert.deepEqual(snapshot(p), initial)
  assert.equal(p.undo(), false)
})

test('no se puede pisar otra ficha, cortar el río ni colocar fuera del mapa', () => {
  const p = new Partida(2)
  const before = snapshot(p)
  for (const cell of [
    { q: 0, r: 0 },
    { q: 3, r: -3 },
    { q: 9, r: 10 },
    { q: 0.5, r: 1 },
  ]) {
    assert.equal(p.preview(cell, 0).valid, false)
    assert.equal(p.place(cell, 0), null)
  }
  assert.equal(p.place({ q: -3, r: 1 }, NaN), null)
  assert.deepEqual(snapshot(p), before)
})

test('para cada ficha se conservan todas las Celdas, el primer giro óptimo y sólo los giros válidos distintos', () => {
  const p = new Partida(1)
  const before = snapshot(p)
  for (const kind of Object.keys(CATALOG) as Kind[]) {
    const def = tileOf(kind, 50)
    const options = opciones(p.board, def)
    assert.deepEqual(
      options.map((o) => o.cell),
      p.board.open(),
    )
    for (const o of options) {
      const fits = [0, 1, 2, 3, 4, 5].map((rot) => p.board.fit(def, rot, o.cell))
      const counts = fits.map((fit) => (fit.valid ? fit.edges.filter((e) => e === 'match').length : -1))
      assert.equal(o.count, Math.max(...counts))
      assert.equal(o.rot, counts.indexOf(o.count))
      if (o.count >= 0) assert.ok(o.rotations.includes(o.rot))

      const edges = (rot: number) => def.edges.map((_, k) => edgeOf(def, rot, k)).join(',')
      const all = fits.flatMap((fit, rot) => (fit.valid ? [edges(rot)] : []))
      assert.deepEqual(o.rotations.map(edges), [...new Set(all)])
      assert.ok(o.rotations.every((r) => fits[r].valid))
      if (o.suggested) assert.equal(o.count, Math.max(...options.map((opt) => opt.count)))
    }
    const n = options.filter((o) => o.suggested).length
    assert.ok(options.some((o) => o.count >= 0) ? n === 1 || n === 2 : n === 0)
  }
  assert.deepEqual(snapshot(p), before)
})

test('las sugerencias priorizan los encajes sin fallas y siguen disponibles si no hay coincidencias', () => {
  const board = new Board(createRng(42))
  board.put(tileOf('pradera', 1), 0, { q: 0, r: 0 })
  board.put(tileOf('bosque', 2), 0, { q: 1, r: 0 })
  const meadow = tileOf('pradera', 3)
  const options = opciones(board, meadow)
  assert.ok(options.some((o) => o.count === 1 && board.fit(meadow, o.rot, o.cell).edges.includes('miss')))
  const best = options.filter((o) => o.suggested)
  assert.equal(best.length, 2)
  for (const o of best) {
    assert.equal(o.count, 1)
    assert.equal(board.fit(meadow, o.rot, o.cell).neighbors, 1)
  }
  const fallback = opciones(board, tileOf('monte', 4)).filter((o) => o.suggested)
  assert.equal(fallback.length, 2)
  assert.ok(fallback.every((o) => o.count === 0))
  assert.ok(opciones(board, tileOf('rio', 5)).every((o) => !o.suggested))
})

test('cerrar el último borde de una vecina paga una vez y se puede deshacer', () => {
  const p = new Partida(3)
  const cell = { q: -3, r: 1 }
  const before = snapshot(p)
  const preview = p.preview(cell, 5)
  assert.equal(preview.matches, 3)
  assert.deepEqual(preview.rings, [{ q: -2, r: 1 }])
  assert.equal(preview.points, 90)
  assert.equal(preview.tiles, 1)
  assert.deepEqual(p.place(cell, -1), preview)
  assert.equal(p.place(cell, 5), null)
  assert.equal(p.goals[0].value, 6)
  assert.equal(p.score, 90)
  assert.equal(p.remaining, START_TILES)
  assert.ok(p.undo())
  assert.deepEqual(snapshot(p), before)
})

test('un encaje perfecto conserva también el premio por crecimiento del bosque', () => {
  const p = new Partida(4)
  const cell = { q: 10, r: 10 }
  for (let k = 0; k < 6; k++) {
    p.board.put(tileOf(k < 3 ? 'bosque' : 'pradera', 100 + k), 0, neighbor(cell, k))
  }
  p.board.settle()
  const reward = p.place(cell, 0)!
  assert.ok(reward.perfect)
  assert.equal(reward.points, 60 + 30 + 20)
  assert.equal(reward.tiles, 2)
})

test('continuar el curso y cerrarlo en el lago paga dos etapas distintas', () => {
  const p = new Partida(5)
  p.cycle()
  const before = snapshot(p)
  const first = p.place({ q: 3, r: -3 }, 0)!
  assert.deepEqual(
    first.goals.map((g) => [g.id, g.stage]),
    [['agua', 1]],
  )
  assert.deepEqual(
    p.queue.map((d) => d.kind),
    ['pueblo', 'linde', 'lago1'],
  )
  p.cycle(2)
  const next = p.place({ q: 4, r: -3 }, 3)!
  assert.deepEqual(
    next.goals.map((g) => [g.id, g.stage]),
    [['agua', 2]],
  )
  assert.equal(next.basins.length, 1)
  assert.equal(next.tiles, 4)
  assert.equal(p.goals[1].stage, 3)
  assert.equal(p.goals[1].value, 1)
  assert.ok(p.undo())
  assert.ok(p.undo())
  assert.deepEqual(snapshot(p), before)
})

test('mirar otros pueblos no cambia el pedido ni el premio de la jugada', () => {
  const p = new Partida(6)
  const control = new Partida(p.seed)
  p.cycle(2)
  control.cycle(2)
  const cell = { q: 3, r: -1 }
  const preview = p.preview(cell, 0)
  for (let k = 0; k < 6; k++) p.preview({ q: -2, r: -1 }, k)
  assert.equal(preview.points, 150)
  assert.equal(preview.tiles, 3)
  assert.equal(preview.linked.length, 1)
  assert.equal(preview.goals[0].id, 'pueblo')
  assert.deepEqual(p.place(cell, 0), preview)
  assert.deepEqual(control.place(cell, 0), preview)
  assert.deepEqual(snapshot(p), snapshot(control))
})

test('partidas completas sin fichas imposibles y con guardado reproducible', () => {
  for (const seed of [0, 10, 0xffffffff]) {
    const p = new Partida(seed)
    const rng = createRng(seed)
    while (!p.ended) {
      assert.equal(p.queue.length, Math.min(3, p.remaining))
      assert.ok(p.turn + p.remaining <= MAX_TURNS)
      for (const def of p.queue) assert.ok(p.board.fitsAnywhere(def))
      p.cycle(rng.int(0, p.queue.length - 1))
      const def = p.queue[0]
      const open = rng.shuffle(p.board.open())
      const rot = [0, 1, 2, 3, 4, 5]
      const c = open.find((c) => rot.some((r) => p.board.fit(def, r, c).valid))!
      const r = rot.find((r) => p.board.fit(def, r, c).valid)!
      const score = p.score
      const left = p.remaining
      const preview = p.preview(c, r)
      assert.deepEqual(p.place(c, r), preview)
      assert.equal(p.score, score + preview.points)
      assert.equal(p.remaining, left - 1 + preview.tiles)
      if (p.turn === 12) {
        p.cycle()
        assert.deepEqual(snapshot(Partida.load(p.save())!), snapshot(p))
      }
    }
    assert.equal(p.remaining, 0)
    assert.ok(p.turn >= START_TILES && p.turn <= MAX_TURNS)
    assert.equal(p.place(p.board.open()[0], 0), null)
    const restored = Partida.load(p.save())!
    assert.deepEqual(snapshot(restored), snapshot(p))
    assert.ok(restored.undo())
    assert.ok(p.undo())
    assert.deepEqual(snapshot(restored), snapshot(p))
    assert.equal(restored.ended, false)
  }
})

test('se pueden completar las nueve etapas y se respeta el límite de premios', () => {
  const p = new Partida(1)
  const rng = createRng(p.seed)
  const stages: string[] = []
  let bonuses = 0
  // De las ocho posiciones con más bordes coincidentes, elegir la de mayor puntaje.
  while (!p.ended) {
    const candidates = []
    for (const c of p.board.open()) {
      for (let r = 0; r < 6; r++) {
        const fit = p.board.fit(p.queue[0], r, c)
        if (fit.valid) candidates.push({ c, r, rank: fit.edges.filter((e) => e === 'match').length + rng() })
      }
    }
    const best = candidates
      .sort((a, b) => b.rank - a.rank)
      .slice(0, 8)
      .map(({ c, r }) => ({ c, r, points: p.preview(c, r).points }))
      .sort((a, b) => b.points - a.points)[0]
    const out = p.place(best.c, best.r)!
    stages.push(...out.goals.map((g) => g.id + g.stage))
    bonuses += out.tiles
    assert.ok(p.turn <= MAX_TURNS)
  }
  assert.equal(stages.length, 9)
  assert.equal(new Set(stages).size, 9)
  assert.ok(p.goals.every((g) => g.done))
  assert.equal(bonuses, MAX_TURNS - START_TILES)
  assert.equal(p.turn, MAX_TURNS)
})

test('se rechazan datos dañados y jugadas imposibles del guardado', () => {
  const valid = JSON.parse(new Partida(7).save())
  for (const moves of [[[0, 0, 0, 0]], [[3, -3, 1, 5]], [[0, -3, 1, 9]], ['x'], Array(MAX_TURNS + 1).fill([])]) {
    assert.equal(Partida.load(JSON.stringify({ ...valid, moves })), null)
  }
  for (const raw of ['', '{', 'null', '{}', JSON.stringify({ ...valid, shift: 3 })]) assert.equal(Partida.load(raw), null)
})

const punto = (x: number, y = 140) => ({ x, y })

test('un toque con un temblor pequeño no mueve el mapa y se registra una sola vez', () => {
  const g = new Gestos()
  g.down(1, punto(100), true)
  g.move(1, punto(105, 146))
  assert.equal(g.sample(), undefined)
  assert.equal(g.up(1, punto(103)), true)
  assert.equal(g.up(1, punto(103)), false)
})

test('un arrastre que vuelve al origen no se convierte en un toque, incluso entre cuadros', () => {
  for (const sample of [true, false]) {
    const g = new Gestos()
    g.down(1, punto(100), true)
    g.move(1, punto(130))
    if (sample) assert.deepEqual(g.sample(), { from: punto(100), to: punto(130), factor: 1 })
    g.move(1, punto(100))
    assert.equal(g.up(1, punto(100)), false)
  }
})

test('dos dedos que avanzan juntos desplazan el mapa sin alterar el zoom', () => {
  const g = new Gestos()
  g.down(1, punto(100), true)
  g.down(2, punto(200), true)
  g.move(1, punto(135, 160))
  g.move(2, punto(235, 160))
  assert.deepEqual(g.sample(), { from: punto(150), to: punto(185, 160), factor: 1 })
  assert.equal(g.sample(), undefined)
})

test('el pellizco conserva el centro y soltar los dedos en cualquier orden no selecciona una Celda', () => {
  for (const first of [1, 2]) {
    const g = new Gestos()
    g.down(1, punto(100), true)
    g.down(2, punto(200), true)
    g.move(1, punto(75))
    g.move(2, punto(225))
    assert.deepEqual(g.sample(), { from: punto(150), to: punto(150), factor: 1.5 })
    const ends = [punto(75), punto(225)]
    assert.equal(g.up(first, ends[first - 1]), false)
    assert.equal(g.sample(), undefined)
    assert.equal(g.up(3 - first, ends[2 - first]), false)
    assert.equal(g.active, false)
  }
})

test('una cancelación descarta el gesto pendiente y permite el siguiente toque', () => {
  const g = new Gestos()
  g.down(1, punto(100), true)
  assert.equal(g.up(1, punto(100), true), false)
  g.down(2, punto(100), true)
  g.move(2, punto(140))
  g.cancel()
  assert.equal(g.active, false)
  assert.equal(g.sample(), undefined)
  assert.equal(g.up(2, punto(140)), false)
  g.down(3, punto(100), true)
  assert.equal(g.up(3, punto(100)), true)
})

test('al cruzar los dedos el zoom se retoma desde la nueva separación sin saltos', () => {
  const g = new Gestos()
  g.down(1, punto(100), true)
  g.down(2, punto(200), true)
  g.move(1, punto(150))
  g.move(2, punto(150))
  assert.equal(g.sample(), undefined)
  g.move(1, punto(175))
  g.move(2, punto(125))
  assert.equal(g.sample(), undefined)
  g.move(1, punto(180))
  g.move(2, punto(120))
  assert.deepEqual(g.sample(), { from: punto(150), to: punto(150), factor: 1.2 })
  // Los dedos se cruzan entre cuadros, sin ninguna muestra con distancia cero.
  g.move(1, punto(70))
  g.move(2, punto(230))
  assert.equal(g.sample(), undefined)
  g.move(1, punto(90))
  g.move(2, punto(210))
  assert.deepEqual(g.sample(), { from: punto(150), to: punto(150), factor: 0.75 })
})

test('el dado varía la arquitectura sin tocar el premio ni el reparto, y persiste al colocar', () => {
  const game = new Partida(317)
  game.cycle(game.queue.findIndex((def) => def.center === 'pueblo'))
  const def = game.queue[0]
  assert.equal(def.center, 'pueblo')
  const { cell, rot } = opciones(game.board, def).find((o) => o.count >= 0)!
  const previous = game.preview(cell, rot)
  const before = game.save()
  assert(otra(def))
  assert(otra(def))
  assert.deepEqual(game.preview(cell, rot), previous)
  assert.equal(game.save(), before)
  assert(game.place(cell, rot))
  const loaded = Partida.load(game.save())!
  assert.equal(variante(loaded.board.get(cell)!.def), 2)
  assert(loaded.undo())
  assert.equal(variante(loaded.queue[0]), 2)
  assert.equal(loaded.save(), before)
})
