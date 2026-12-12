import { otra, variante } from '../src/shared/variante.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
import { createRng } from '../src/shared/random.ts'
import { MAPS } from '../demos/05-juego/maps.ts'
import { Board, makeDraw, offer, tileOf } from '../demos/05-juego/rules.ts'
import { Partida } from '../demos/07-patagonia/partida.ts'

const seeds = [110, 208, 66]

function snapshot(p: Partida) {
  return {
    raw: p.save(),
    hand: p.hand,
    turn: p.turn,
    remaining: p.remaining,
    stars: p.stars,
    cells: [...p.board.cells],
    villages: [...p.board.villages],
    linked: [...p.board.linked],
    basins: p.board.closedBasins,
    ended: p.ended,
  }
}

for (const [i, map] of MAPS.entries()) {
  test(`${map.name} conserva el reparto y los premios de la 05 y admite una partida de tres estrellas`, () => {
    const seed = seeds[i]
    const game = new Partida(i, seed)
    assert.equal(game.map, map)
    assert.equal(game.remaining, [22, 20, 20][i])
    assert.equal(game.stars, 0)
    assert.equal(game.canUndo, false)
    assert.equal(game.undo(), false)
    assert.ok(game.hand.some((d) => d.edges.includes('bosque')))
    assert.ok(game.hand.some((d) => d.center === 'pueblo'))

    // Control sin vistas previas ni pistas. Las simulaciones no deben cambiar
    // ni los pedidos de los pueblos ni el próximo reparto.
    const board = new Board(createRng(seed))
    map.start.forEach((s, j) => board.put(tileOf(s.kind, -1 - j), s.rot ?? 0, { q: s.q, r: s.r }))
    board.settle()
    const draw = makeDraw(createRng(seed + 1), map.kinds)
    let remaining = map.turns
    let stars = 0
    while (!game.ended) {
      assert.ok(game.turn < 80)
      assert.deepEqual([...game.board.cells], [...board.cells])
      const hand = offer(board, draw)
      assert.equal(hand.length, 3)
      assert.deepEqual(game.hand, hand)
      assert.ok(hand.every((def) => board.fitsAnywhere(def)))
      const before = game.save()
      const move = game.hint()!
      assert.ok(move)
      const { slot, cell, rot } = move
      const preview = game.preview(slot, cell, rot)
      assert.ok(preview.valid)
      assert.equal(game.save(), before)
      const out = board.place(hand[slot], rot, cell)
      remaining += out.tiles - 1
      stars = map.goals.filter((g) => board.done(g)).length
      assert.equal(preview.stars, stars)
      assert.equal(preview.tiles, out.tiles)
      assert.deepEqual(game.place(slot, cell, rot), preview)
      assert.equal(game.remaining, remaining)
      assert.equal(game.stars, stars)
      assert.deepEqual([...game.board.villages], [...board.villages])
      assert.ok(game.hand.every((d) => hand.every((old) => old.id !== d.id)))
      assert.equal(game.ended, stars === 3 || remaining === 0)
    }

    assert.equal(stars, 3)
    assert.ok(remaining > 0)
    assert.deepEqual(game.hand, [])
    assert.equal(game.hint(), null)
    assert.equal(game.place(0, game.board.open()[0], 0), null)
    assert.deepEqual(snapshot(Partida.load(game.save())!), snapshot(game))
  })
}

test('si se acaban los turnos, termina con las estrellas obtenidas y se puede deshacer', () => {
  const game = new Partida(2, 1)
  while (!game.ended) {
    assert.ok(game.turn < 80)
    const { slot, cell, rot } = game.hint()!
    assert.ok(game.place(slot, cell, rot))
  }
  assert.equal(game.remaining, 0)
  assert.ok(game.stars < 3)
  assert.ok(game.undo())
  assert.equal(game.remaining, 1)
  assert.equal(game.ended, false)
  assert.equal(game.hand.length, 3)
})

test('repetir pistas, deshacer y recuperar la partida no altera la jugada siguiente', () => {
  for (const [i, seed] of seeds.entries()) {
    const game = new Partida(i, seed)
    for (let n = 0; n < 5; n++) {
      const move = game.hint()!
      game.place(move.slot, move.cell, move.rot)
    }
    const before = snapshot(game)
    const move = game.hint()!
    const { slot, cell, rot } = move
    for (let k = 0; k < 6; k++) game.preview(slot, cell, k)
    assert.deepEqual(game.hint(), move)
    assert.deepEqual(snapshot(game), before)
    const outcome = game.place(slot, cell, rot)!
    const after = snapshot(game)
    const restored = Partida.load(after.raw)!
    assert.ok(restored.undo())
    assert.deepEqual(snapshot(restored), before)
    assert.deepEqual(restored.hint(), move)
    assert.deepEqual(restored.place(slot, cell, rot - 6), outcome)
    assert.deepEqual(snapshot(restored), after)
  }
})

test('bordes incompatibles, posiciones ocupadas y giros inválidos no gastan turnos', () => {
  const game = new Partida(0, seeds[0])
  const before = snapshot(game)
  const water = { q: 2, r: 0 }
  const blocked = game.preview(0, water, 0)
  assert.equal(blocked.valid, false)
  assert.ok(blocked.edges.includes('blocked'))
  assert.equal(blocked.tiles, 0)
  assert.equal(blocked.stars, game.stars)
  assert.equal(game.place(0, water, 0), null)
  assert.equal(game.place(0, { q: 0, r: 0 }, 0), null)
  assert.equal(game.place(2, { q: 20, r: 0 }, 0), null)
  const move = game.hint()!
  assert.equal(game.place(3, move.cell, move.rot), null)
  assert.equal(game.place(move.slot, move.cell, NaN), null)
  assert.deepEqual(snapshot(game), before)
})

test('un guardado roto, de otro formato o con jugadas imposibles se ignora', () => {
  const raw = new Partida(0, seeds[0]).save()
  const saved = JSON.parse(raw)
  for (const patch of [
    { version: -1 },
    { mapIndex: 3 },
    { seed: -1 },
    { moves: null },
    { moves: [[1, 0]] },
    { moves: [[0, 0, 0, 0]] },
    { moves: [[3, 2, 0, 0]] },
  ])
    assert.equal(Partida.load(JSON.stringify({ ...saved, ...patch })), null)
  assert.equal(Partida.load(''), null)
  assert.equal(Partida.load('null'), null)
})

test('el diseño de un pueblo se conserva al recargar y al deshacer una jugada posterior', () => {
  const game = new Partida(0, 110)
  const cell = { q: -2, r: 0 }
  const rot = [0, 1, 2, 3, 4, 5].find((r) => game.preview(0, cell, r).valid)!
  const before = game.preview(0, cell, rot)
  assert(otra(game.hand[0]))
  assert.deepEqual(game.preview(0, cell, rot), before)
  assert(game.place(0, cell, rot))
  const next = game.hint()!
  assert(game.place(next.slot, next.cell, next.rot))
  const loaded = Partida.load(game.save())!
  assert.equal(variante(loaded.board.get(cell)!.def), 1)
  assert(loaded.undo())
  assert.equal(variante(loaded.board.get(cell)!.def), 1)
  assert(loaded.undo())
  assert.equal(variante(loaded.hand[0]), 1)
})
