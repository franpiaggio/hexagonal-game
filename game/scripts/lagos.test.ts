import assert from 'node:assert/strict'
import test from 'node:test'
import { alturas } from '../demos/08-bahia/isla.ts'
import { resolver } from '../demos/08-bahia/manzana.ts'
import { civico } from '../demos/09-dos-lagos/civico.ts'
import { completo, encargos } from '../demos/09-dos-lagos/encargos.ts'
import { lanin } from '../demos/09-dos-lagos/lanin.ts'
import { muelle } from '../demos/09-dos-lagos/muelle.ts'
import { CENTRO, Partida, id } from '../demos/09-dos-lagos/partida.ts'

const progreso = (p: Partida) => encargos(p.board, p.zona).map((e) => e.actual)

test('Bariloche consigue dos miradores y una plaza con cuatro frentes en cinco obras', () => {
  const p = new Partida('bariloche')
  assert.deepEqual(progreso(p), [0, 0, 0])
  for (const [q, r] of [
    [0, 1],
    [-1, 2],
    [-2, 3],
    [-2, 2],
  ]) {
    assert.ok(p.place({ q, r }, 'pueblo'))
    const torres = resolver(p.board).filter((h) => h.ala?.torre)
    assert.equal(torres.length, progreso(p)[1])
  }
  assert.deepEqual(progreso(p), [7, 2, 0])
  assert.equal(completo(p.board, p.zona), false)
  assert.ok(p.place({ q: -1, r: 1 }, 'soto'))
  assert.deepEqual(progreso(p), [7, 2, 4])
  assert.ok(completo(p.board, p.zona))
  assert.equal(p.moves, 5)
})

test('Lácar conecta el bosque y completa la postal al ampliar el refugio junto al cerro', () => {
  const p = new Partida('lacar')
  const refugio = { q: -3, r: 2 }
  assert.ok(p.place({ q: -1, r: 2 }, 'bosque'))
  assert.ok(p.place({ q: -2, r: 0 }, 'soto'))
  assert.ok(p.place(refugio, 'pueblo'))
  assert.deepEqual(progreso(p), [5, 3, 2])
  const techo = () => resolver(p.board).find((h) => id(h.cell) === id(refugio) && h.sector === 5)
  assert.equal(techo()?.pisos, 2)
  assert.ok(p.setFloor(refugio, 5, 3))
  assert.equal(techo()?.pisos, 3)
  assert.equal(p.moves, 4)
  assert.ok(completo(p.board, p.zona))
  assert.ok(p.undo())
  assert.equal(techo()?.pisos, 2)
  assert.equal(completo(p.board, p.zona), false)
  assert.ok(p.redo())
  assert.ok(completo(p.board, p.zona))
})

test('WFC une los techos de un barrio nuevo y respeta el último cambio desde cualquier lado', () => {
  const p = new Partida('bariloche')
  const cell = { q: 0, r: 1 }
  const plano = resolver(p.preview(cell, 'pueblo'))
  const casa = plano.find((h) => id(h.cell) === id(cell) && h.ala?.modo === 'hilera')!
  const vecina = plano.find((h) => h.esquina === casa.esquina && id(h.cell) !== id(cell))!
  assert.equal(p.moves, 0)
  assert.ok(p.place(cell, 'pueblo'))
  assert.deepEqual(resolver(p.board), plano)

  const draft = resolver(p.previewFloor(cell, casa.sector, 4))
  assert.deepEqual(resolver(p.board), plano)
  assert.ok(p.setFloor(cell, casa.sector, 4))
  assert.deepEqual(resolver(p.board), draft)
  const union = () => resolver(p.board).filter((h) => h.esquina === casa.esquina)
  assert.equal(union().length, 2)
  for (const h of union()) {
    assert.equal(h.pisos, 4)
    assert.equal(h.ala?.modo, 'galeria')
    assert.equal(h.ala?.techo, casa.ala?.techo)
  }
  assert.ok(p.setFloor(vecina.cell, vecina.sector, 1))
  assert.equal(alturas(p.board, cell)[casa.sector], 0)
  assert.deepEqual(
    union().map((h) => h.pisos),
    [1, 1],
  )
  assert.ok(p.undo())
  assert.deepEqual(resolver(p.board), draft)
})

test('cada ciudad conserva su historial y las obras inválidas no descartan la opción de rehacer', () => {
  for (const zona of ['bariloche', 'lacar'] as const) {
    const p = new Partida(zona)
    const cell = { q: -1, r: 1 }
    assert.ok(p.place(cell, 'pueblo', 73))
    assert.ok(p.remove(cell))
    assert.ok(p.undo())
    const saved = p.save()
    assert.equal(Partida.load(zona === 'lacar' ? 'bariloche' : 'lacar', saved), null)
    const restored = Partida.load(zona, saved)!
    assert.deepEqual(resolver(restored.board), resolver(p.board))
    for (const c of [CENTRO, { q: 0, r: -1 }]) {
      assert.equal(restored.plan(c, 'bosque'), null)
      assert.equal(restored.place(c, 'bosque'), false)
      assert.equal(restored.remove(c), false)
    }
    assert.equal(restored.setFloor(cell, 0, 5), false)
    assert.equal(restored.save(), saved)
    assert.ok(restored.redo())
    assert.equal(restored.board.get(cell)?.def.kind, 'pradera')
    assert.ok(restored.undo())
    assert.ok(restored.place(cell, 'bosque'))
    assert.equal(restored.canRedo, false)
  }
})

test('el Centro Cívico, la Intendencia del Lanín y ambos muelles tienen geometrías completas', () => {
  for (const g of [civico(), lanin(), muelle('bariloche'), muelle('lacar')]) {
    const n = g.getAttribute('position').count
    assert.ok(n > 0 && n % 3 === 0)
    for (const attr of ['position', 'normal', 'color']) {
      const a = g.getAttribute(attr)
      assert.equal(a.itemSize, 3)
      assert.equal(a.count, n)
      assert.ok(a.array.every(Number.isFinite))
    }
    g.dispose()
  }
})
