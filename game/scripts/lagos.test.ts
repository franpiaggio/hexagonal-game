import assert from 'node:assert/strict'
import test from 'node:test'
import { axialToWorld, hexRegion, neighbor } from '../src/shared/hex.ts'
import { alturas } from '../demos/08-bahia/isla.ts'
import { resolver } from '../demos/08-bahia/manzana.ts'
import { civico } from '../demos/09-dos-lagos/civico.ts'
import { costa } from '../demos/09-dos-lagos/costa.ts'
import { completo, encargos } from '../demos/09-dos-lagos/encargos.ts'
import { lanin } from '../demos/09-dos-lagos/lanin.ts'
import { muelle } from '../demos/09-dos-lagos/muelle.ts'
import { Partida, amarres, celda, id } from '../demos/09-dos-lagos/partida.ts'

const centro = { q: 0, r: 0 }

test('los toques a ambos lados de cada borde eligen la Celda correcta', () => {
  for (const c of hexRegion(8)) {
    const [x, z] = axialToWorld(c.q, c.r, 2)
    assert.deepEqual(celda(x, z), c)
    for (let k = 0; k < 6; k++) {
      const vecina = neighbor(c, k)
      const [a, b] = axialToWorld(vecina.q, vecina.r, 2)
      const toque = (t: number) => celda(x + (a - x) * t, z + (b - z) * t)
      assert.deepEqual(toque(0.49), c)
      assert.deepEqual(toque(0.51), vecina)
    }
  }
})

test('una partida nueva no tiene tierra, barrios ni una primera ficha obligatoria', () => {
  for (const [i, kind] of (['bosque', 'pueblo', 'monte', 'soto', 'linde'] as const).entries()) {
    const p = new Partida(i + 1)
    assert.equal(p.board.cells.size, 0)
    assert.equal(p.board.villages.size, 0)
    assert.deepEqual(resolver(p.board), [])
    assert.equal(p.moves, 0)
    assert.equal(p.canUndo, false)
    assert.equal(p.canRemove(centro), false)
    assert.equal(p.remove(centro), false)
    assert.equal(p.setFloor(centro, 0, 3), false)
    const cell = { q: 8 - i, r: -8 }
    assert.equal(p.plan(cell, kind)?.def.kind, kind)
    const draft = p.preview(cell, kind)
    assert.equal(draft.cells.size, 1)
    assert.equal(p.board.cells.size, 0)
    assert.ok(p.place(cell, kind))
    assert.deepEqual(p.board.cells, draft.cells)
    assert.ok(p.undo())
    assert.equal(p.board.cells.size, 0)
    assert.ok(p.redo())
    assert.deepEqual(p.board.cells, draft.cells)
    assert.ok(p.remove(cell))
    assert.equal(p.board.cells.size, 0)
  }
})

test('el centro se puede construir, reemplazar y devolver al agua sin afectar otras islas', () => {
  const p = new Partida()
  const isla = { q: -4, r: 6 }
  assert.ok(p.place(centro, 'pueblo'))
  assert.ok(p.place(isla, 'pueblo'))
  const remoto = resolver(p.board).filter((h) => id(h.cell) === id(isla))
  for (const variante of [0, 1, 2]) {
    assert.ok(p.place(centro, 'soto', variante))
    assert.equal(p.board.cells.size, 2)
    assert.equal(p.board.villages.size, 1)
    assert.deepEqual(resolver(p.board), remoto)
  }
  assert.equal(p.place(centro, 'soto', 3), false)
  assert.ok(p.canRemove(centro))
  assert.ok(p.remove(centro))
  assert.equal(p.board.get(centro), undefined)
  assert.deepEqual(resolver(p.board), remoto)
  assert.ok(p.undo())
  assert.equal(p.board.get(centro)?.def.kind, 'soto')
  const restaurada = Partida.load(p.save())!
  assert.deepEqual(restaurada.board.cells, p.board.cells)
  assert.ok(restaurada.redo())
  assert.equal(restaurada.board.cells.size, 1)
})

test('al llegar a 60 fichas se puede seguir editando y recuperar espacio', () => {
  const p = new Partida()
  const cells = hexRegion(8)
  for (const cell of cells.slice(0, 60)) assert.ok(p.place(cell, 'bosque'))
  assert.equal(p.plan(cells[60], 'monte'), null)
  assert.equal(p.place(cells[60], 'monte'), false)
  assert.ok(p.place(cells[0], 'monte'))
  assert.equal(p.board.cells.size, 60)
  assert.ok(p.remove(cells[0]))
  assert.ok(p.place(cells[60], 'pueblo'))
  assert.equal(p.board.cells.size, 60)
  while (p.canUndo) assert.ok(p.undo())
  assert.equal(p.board.cells.size, 0)
  assert.equal(p.board.villages.size, 0)
})

test('WFC reacomoda el primer barrio al sumar el segundo y recupera sus casas al retirar al vecino', () => {
  const p = new Partida()
  const cell = neighbor(centro, 0)
  assert.ok(p.place(centro, 'pueblo'))
  const inicial = resolver(p.board)
  assert.ok(inicial.length && inicial.every((h) => h.ala === null))
  const plano = resolver(p.preview(cell, 'pueblo'))
  const casa = plano.find((h) => id(h.cell) === id(cell) && h.ala?.modo === 'hilera')!
  const vecina = plano.find((h) => h.esquina === casa.esquina && id(h.cell) === id(centro))!
  assert.equal(p.moves, 1)
  assert.deepEqual(resolver(p.board), inicial)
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
  assert.ok(p.remove(cell))
  assert.deepEqual(resolver(p.board), inicial)
})

test('los encargos se pueden cumplir en un solo Mapa libre y responden a cambios de costa', () => {
  const p = new Partida()
  assert.equal(encargos(p.board).length, 3)
  assert.ok(encargos(p.board).every((e) => e.actual === 0))
  const puerto = { q: 0, r: -1 }
  assert.ok(p.place(puerto, 'linde'))
  for (const c of [centro, neighbor(centro, 0), neighbor(centro, 1)]) assert.ok(p.place(c, 'pueblo'))
  assert.equal(resolver(p.board).filter((h) => h.ala?.torre).length, 1)
  for (const q of [1, 2, 3, 5]) assert.ok(p.place({ q, r: 1 }, 'bosque'))
  assert.equal(completo(p.board), false)
  assert.ok(p.place({ q: 4, r: 1 }, 'bosque'))
  assert.ok(completo(p.board))
  for (let k = 0; k < 6; k++) {
    const c = neighbor(puerto, k)
    if (!p.board.get(c)) assert.ok(p.place(c, 'monte'))
  }
  assert.equal(completo(p.board), false)
  assert.ok(p.undo())
  assert.ok(completo(p.board))
  assert.ok(p.remove(centro))
  assert.equal(completo(p.board), false)
})

test('el historial distingue el Mapa libre de las partidas viejas y conserva la opción de rehacer', () => {
  const vieja = { version: 1, zona: 'bariloche', turno: 1, acciones: [[-1, 1, 'pueblo', 0]] }
  assert.equal(Partida.load(JSON.stringify(vieja)), null)
  assert.equal(Partida.load('{'), null)
  const p = new Partida(94365)
  const cell = { q: -1, r: 1 }
  assert.ok(p.place(cell, 'pueblo', 73))
  assert.ok(p.remove(cell))
  assert.ok(p.undo())
  const saved = p.save()
  const restored = Partida.load(saved)!
  assert.deepEqual(resolver(restored.board), resolver(p.board))
  for (const c of [
    { q: 8, r: 1 },
    { q: 0, r: -9 },
    { q: 0.5, r: 0 },
  ]) {
    assert.equal(restored.plan(c, 'bosque'), null)
    assert.equal(restored.place(c, 'bosque'), false)
    assert.equal(restored.remove(c), false)
  }
  assert.equal(restored.setFloor(cell, 0, 5), false)
  assert.equal(restored.save(), saved)
  assert.ok(restored.redo())
  assert.equal(restored.board.cells.size, 0)
  assert.ok(restored.undo())
  assert.ok(restored.place(cell, 'bosque'))
  assert.equal(restored.canRedo, false)
})

test('los muelles se reparten el agua libre y recuperan sus barcos al reabrir la costa', () => {
  const p = new Partida()
  const puertos = Array.from({ length: 6 }, (_, k) => neighbor(centro, k))
  for (const c of puertos) assert.ok(p.place(c, 'linde'))
  const inicial = amarres(p.board)
  const salidas = puertos.map((c) => id(neighbor(c, inicial.get(id(c))!)))
  assert.equal(new Set(salidas).size, 6)
  assert.ok(salidas.every((k) => !p.board.cells.has(k)))
  for (const c of hexRegion(2)) if (!p.board.get(c)) assert.ok(p.place(c, 'bosque'))
  assert.ok([...amarres(p.board).values()].every((lado) => lado === -1))
  assert.ok(p.remove(centro))
  assert.equal([...amarres(p.board).values()].filter((lado) => lado >= 0).length, 1)
  while (p.moves > 6) assert.ok(p.undo())
  assert.deepEqual(amarres(p.board), inicial)
})

test('la costa aparece con la primera ficha y las variantes de plaza y muelle tienen geometrías completas', () => {
  const p = new Partida()
  assert.equal(costa(p.board, 'bariloche'), null)
  assert.ok(p.place(centro, 'pueblo'))
  for (const g of [costa(p.board, 'bariloche')!, civico(), lanin(), muelle('bariloche'), muelle('lacar', 5), muelle('lacar', -1)]) {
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
