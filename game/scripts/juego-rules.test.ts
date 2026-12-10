import assert from 'node:assert/strict'
import test from 'node:test'
import { createRng } from '../src/shared/random.ts'
import { Board, CATALOG, bestMove, compatible, edgeOf, makeDraw, offer, tileOf, type Kind } from '../demos/05-juego/rules.ts'
import { key, neighbor } from '../src/shared/hex.ts'
import { MAPS } from '../demos/05-juego/maps.ts'

function setup(map: (typeof MAPS)[number]) {
  const board = new Board(createRng(1))
  map.start.forEach((s, i) => board.put(tileOf(s.kind, -1 - i), s.rot ?? 0, { q: s.q, r: s.r }))
  board.settle()
  return board
}

test('el agua y los caminos tienen que continuar', () => {
  assert.equal(compatible('rio', 'pradera'), false)
  assert.equal(compatible('rio', 'lago'), true)
  assert.equal(compatible('camino', 'bosque'), false)
  assert.equal(compatible('lago', 'pradera'), false)
  assert.equal(compatible('lago', 'rio'), true)
  assert.equal(compatible('montana', 'bosque'), true)
})

test('cada mapa arranca con un tablero válido y ningún objetivo cumplido', () => {
  for (const map of MAPS) {
    const board = setup(map)
    for (const p of board.cells.values()) {
      for (let k = 0; k < 6; k++) {
        const n = board.get(neighbor(p.cell, k))
        if (!n) continue
        const ok = compatible(edgeOf(p.def, p.rot, k), edgeOf(n.def, n.rot, k + 3))
        assert.ok(ok, `${map.id}: ${p.def.kind} en ${key(p.cell.q, p.cell.r)}, borde ${k}`)
      }
    }
    for (const goal of map.goals) assert.equal(board.done(goal), false, `${map.id}: ${goal.type}`)
    for (const kind of Object.keys(map.kinds)) assert.ok(kind in CATALOG)
    for (const v of board.villages.values()) assert.equal(v.level, 1)
  }
})

test('una cuenca de naciente a lago se cierra y da fichas', () => {
  const board = new Board(createRng(2))
  board.put(tileOf('lago', 0), 0, { q: 0, r: 0 })
  // Straight river (edges 0 and 3) east of the lake, then a spring whose river edge faces west.
  board.place(tileOf('rio', 1), 0, { q: 1, r: 0 })
  assert.equal(board.closedBasins, 0)
  // naciente: river on edge 4; rotate 5 steps so it points to edge 3 (west).
  const out = board.place(tileOf('naciente', 2), 5, { q: 2, r: 0 })
  assert.equal(board.closedBasins, 1)
  assert.ok(out.tiles >= 2)
  assert.equal(board.openRiverEnds().length, 0)
})

test('un camino entre dos pueblos los une', () => {
  const board = new Board(createRng(3))
  board.put(tileOf('pueblo', 0), 0, { q: 0, r: 0 }) // road on edge 3 (west)
  board.put(tileOf('pueblo', 1), 3, { q: -2, r: 0 }) // road on edge 0 (east)
  board.settle()
  const out = board.place(tileOf('camino', 2), 0, { q: -1, r: 0 })
  assert.equal(out.linked.length, 2)
  assert.equal(board.progress({ type: 'camino', n: 2 }), 2)
})

test('los bosques se unen por sus bordes y dan una ficha cada cuatro', () => {
  const board = new Board(createRng(4))
  board.put(tileOf('bosque', 0), 0, { q: 0, r: 0 })
  board.place(tileOf('bosque', 1), 0, { q: 1, r: 0 })
  board.place(tileOf('bosque', 2), 0, { q: 2, r: 0 })
  assert.equal(board.progress({ type: 'bosque', n: 4 }), 3)
  const out = board.place(tileOf('bosque', 3), 0, { q: 3, r: 0 })
  assert.equal(board.progress({ type: 'bosque', n: 4 }), 4)
  assert.equal(out.forests.length, 4)
  assert.ok(out.tiles >= 1)
  // A meadow edge between two forests keeps them apart.
  board.place(tileOf('soto', 4), 3, { q: -1, r: 0 }) // forest on edges 3 and 4, meadow on edge 0
  assert.equal(board.progress({ type: 'bosque', n: 4 }), 4)
})

test('el agua y los caminos solo crecen desde lo que ya hay', () => {
  const board = new Board(createRng(6))
  board.put(tileOf('pradera', 0), 0, { q: 0, r: 0 })
  // A lake shore or a river touching only meadow would start a stray lagoon.
  assert.equal(board.fitsAnywhere(tileOf('costa', 1)), false)
  assert.equal(board.fitsAnywhere(tileOf('rio', 2)), false)
  assert.equal(board.fitsAnywhere(tileOf('camino', 3)), false)
  // A spring starts a river and a village starts a road.
  assert.equal(board.fitsAnywhere(tileOf('naciente', 4)), true)
  assert.equal(board.fitsAnywhere(tileOf('pueblo', 5)), true)
  board.place(tileOf('naciente', 6), 0, { q: 1, r: 0 }) // river on edge 4
  assert.equal(board.fit(tileOf('rio', 7), 1, neighbor({ q: 1, r: 0 }, 4)).valid, true)
})

test('la mano ofrece fichas que entran y sigue el agua suelta', () => {
  for (const map of MAPS) {
    const board = setup(map)
    const draw = makeDraw(createRng(8), map.kinds)
    for (let turn = 0; turn < 12; turn++) {
      const hand = offer(board, draw)
      assert.equal(hand.length, 3, `${map.id}: mano incompleta`)
      for (const t of hand) assert.ok(board.fitsAnywhere(t), `${map.id}: ${t.kind} no entra`)
      if (board.frontier().length) assert.ok(board.fitsAt(hand[0], board.frontier()), `${map.id}: la primera no sigue nada`)
      const t = hand[0]
      const at = [...board.frontier(), ...board.open()].flatMap((c) => [0, 1, 2, 3, 4, 5].map((r) => ({ c, r }))).find(({ c, r }) => board.fit(t, r, c).valid)!
      board.place(t, at.r, at.c)
    }
  }
})

test('con un lago abierto, la segunda ficha de la mano lo puede cerrar', () => {
  const map = MAPS[0]
  const board = setup(map)
  const draw = makeDraw(createRng(4), map.kinds)
  let checked = 0
  for (let turn = 0; turn < 10; turn++) {
    const shores = board.looseEnds(['lago']).map(({ cell, k }) => neighbor(cell, k))
    const hand = offer(board, draw)
    const closable = (Object.keys(map.kinds) as Kind[]).some((k) => board.closesAt(tileOf(k, 9000), shores))
    if (shores.length && closable) {
      assert.ok(board.closesAt(hand[1], shores), `turno ${turn}: ${hand[1].kind} no cierra el lago`)
      checked++
    }
    const t = hand[0]
    const at = [...board.frontier(), ...board.open()].flatMap((c) => [0, 1, 2, 3, 4, 5].map((r) => ({ c, r }))).find(({ c, r }) => board.fit(t, r, c).valid)!
    board.place(t, at.r, at.c)
  }
  assert.ok(checked > 0)
})

test('un hueco rodeado de lago siempre tiene una ficha que lo llena', () => {
  const board = new Board(createRng(1))
  const hole = { q: 0, r: 0 }
  // Lake on four sides and meadow on two: only lago4 fits, and Mapa 1 does not deal it.
  const around: Kind[] = ['lago', 'lago', 'lago', 'lago', 'pradera', 'pradera']
  around.forEach((kind, k) => board.put(tileOf(kind, -1 - k), 0, neighbor(hole, k)))
  board.settle()
  const map = MAPS[0]
  assert.ok(!(Object.keys(map.kinds) as Kind[]).some((k) => board.closesAt(tileOf(k, 9000), [hole])))
  const hand = offer(board, makeDraw(createRng(2), map.kinds))
  assert.ok(board.closesAt(hand[1], [hole]), `${hand[1].kind} no llena el hueco`)
})

test('dos pueblos pegados forman un barrio y quedan unidos', () => {
  const board = new Board(createRng(3))
  board.put(tileOf('pueblo', 0), 0, { q: 0, r: 0 })
  board.settle()
  // Roads on edge 3 of the first and edge 0 of the second, both away: meadow faces meadow.
  const cell = neighbor({ q: 0, r: 0 }, 0)
  assert.ok(board.fit(tileOf('pueblo', 1), 3, cell).valid)
  board.place(tileOf('pueblo', 1), 3, cell)
  assert.equal(board.linked.size, 2)
})

test('el automático juega una partida entera sin trabarse', () => {
  const map = MAPS[0]
  const board = setup(map)
  const draw = makeDraw(createRng(9), map.kinds)
  const rng = createRng(10)
  let turns = map.turns
  let placed = 0
  while (turns > 0 && placed < 80) {
    const hand = offer(board, draw)
    const move = bestMove(board, hand, map.goals, rng)
    if (!move) break
    assert.ok(board.fit(hand[move.slot], move.rot, move.cell).valid)
    turns += board.place(hand[move.slot], move.rot, move.cell).tiles - 1
    placed++
  }
  assert.ok(placed >= map.turns)
})

test('los pueblos crecen hasta nivel 3 cuando reciben lo que piden', () => {
  const board = new Board(createRng(5))
  board.put(tileOf('pueblo', 0), 0, { q: 0, r: 0 })
  board.settle()
  const village = board.villages.get('0,0')!
  assert.notEqual(village.need, 'camino', 'un pueblo solo no pide camino')
  const free = [{ q: 1, r: 0 }, { q: 0, r: 1 }, { q: -1, r: 1 }, { q: 0, r: -1 }, { q: 1, r: -1 }]
  const give: Record<string, Kind> = { agua: 'lago', lena: 'bosque', pasto: 'pradera' }
  let id = 1
  while (village.level < 3 && free.length) board.place(tileOf(give[village.need!], id++), 0, free.shift()!)
  assert.equal(village.level, 3)
  assert.equal(village.need, null)
})
