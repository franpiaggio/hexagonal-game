import assert from 'node:assert/strict'
import test from 'node:test'
import { createRng } from '../src/shared/random.ts'
import { Board, CATALOG, compatible, tileOf, type Kind } from '../demos/05-juego/rules.ts'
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
  assert.equal(compatible('lago', 'pradera'), true)
  assert.equal(compatible('montana', 'bosque'), true)
})

test('cada mapa arranca con un tablero válido y ningún objetivo cumplido', () => {
  for (const map of MAPS) {
    const board = setup(map)
    for (const p of board.cells.values()) {
      const others = new Board(createRng(1))
      for (const o of board.cells.values()) if (o !== p) others.put(o.def, o.rot, o.cell)
      const fit = others.fit(p.def, p.rot, p.cell)
      assert.ok(!fit.edges.includes('blocked'), `${map.id}: ${p.def.kind} en ${p.cell.q},${p.cell.r}`)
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

test('los bosques se unen por sus bordes y dan una ficha cada tres', () => {
  const board = new Board(createRng(4))
  board.put(tileOf('bosque', 0), 0, { q: 0, r: 0 })
  board.place(tileOf('bosque', 1), 0, { q: 1, r: 0 })
  assert.equal(board.progress({ type: 'bosque', n: 3 }), 2)
  const out = board.place(tileOf('bosque', 2), 0, { q: 2, r: 0 })
  assert.equal(board.progress({ type: 'bosque', n: 3 }), 3)
  assert.equal(out.forests.length, 3)
  assert.ok(out.tiles >= 1)
  // A meadow edge between two forests keeps them apart.
  board.place(tileOf('soto', 3), 3, { q: -1, r: 0 }) // forest on edges 3 and 4, meadow on edge 0
  assert.equal(board.progress({ type: 'bosque', n: 3 }), 3)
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
