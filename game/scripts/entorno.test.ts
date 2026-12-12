import assert from 'node:assert/strict'
import test from 'node:test'
import { variante } from '../src/shared/variante.ts'
import { resolver } from '../demos/09-dos-lagos/barrios.ts'
import { resolverLago } from '../demos/09-dos-lagos/cuenca.ts'
import { describir, union } from '../demos/09-dos-lagos/entorno.ts'
import { nivelCerro } from '../demos/09-dos-lagos/alturas.ts'
import { Partida, ficha, ORIGEN, otraAltura, otroDiseno } from '../demos/09-dos-lagos/partida.ts'

const este = { q: 1, r: 0 }
const sur = { q: 0, r: 1 }

test('recorrer las seis siluetas y las cuatro cotas en cualquier orden no altera el otro control', () => {
  const p = new Partida(14)
  assert.ok(p.place(ORIGEN, 'bosque'))
  let v = 0
  const vistos = new Set<number>()
  for (let altura = 0; altura < 4; altura++) {
    for (let perfil = 0; perfil < 6; perfil++) {
      const b = p.preview(este, 'monte', v)
      const cerro = b.get(este)!
      assert.equal(variante(cerro.def), altura * 6 + perfil)
      if (altura) assert.equal(nivelCerro(cerro, b), altura)
      assert.equal(otraAltura(otroDiseno('monte', v)), otroDiseno('monte', otraAltura(v)))
      const siguiente = otroDiseno('monte', v)
      assert.equal(otroDiseno('monte', siguiente, -1), v)
      vistos.add(v)
      v = siguiente
    }
    v = otraAltura(v)
  }
  assert.equal(vistos.size, 24)
  assert.equal(v, 0)
  assert.equal(p.moves, 1)
})

test('editar un Parque permite probar, deshacer, guardar y rehacer sin repetir el premio ni perder la mano', () => {
  const p = new Partida(14)
  assert.ok(p.place(ORIGEN, 'bosque', 5))
  assert.ok(p.place(este, 'monte', 18))
  assert.ok(p.place(sur, 'lago', 3))
  const estado = (p: Partida) => [p.puntos, p.restantes, p.logros, p.mano, p.abiertos, p.nuevas]
  const inicial = estado(p)
  const anterior = p.board
  assert.equal(describir(anterior.get(ORIGEN)!, anterior, []), 'Pehuenal')
  assert.equal(resolverLago(anterior, sur).centro, 'isla')
  assert.ok(p.setDesign(este, 8))
  assert.ok(p.setDesign(ORIGEN, 0))
  assert.equal(describir(p.board.get(ORIGEN)!, p.board, []), 'Andino')
  const previa = p.previewDesign(sur, 1)
  assert.equal(resolverLago(previa, sur).centro, 'agua')
  assert.equal(resolverLago(p.board, sur).centro, 'isla')
  assert.ok(p.setDesign(sur, 1))
  assert.deepEqual(estado(p), inicial)
  assert.ok(p.undo())
  const r = Partida.load(p.save())!
  assert.equal(resolverLago(r.board, sur).centro, 'isla')
  assert.ok(r.redo())
  assert.deepEqual(r.board.cells, previa.cells)
  assert.deepEqual(estado(r), inicial)
  assert.equal(nivelCerro(r.board.get(este)!, r.board), 1)
  assert.equal(nivelCerro(anterior.get(este)!, anterior), 3)
})

test('la calle aparece en la vista previa, se conserva al editar y desaparece al deshacer la unión', () => {
  const p = new Partida(32) // Dos manos seguidas con Casas de calle recta.
  assert.ok(p.place(ORIGEN, 'pueblo'))
  assert.equal(union(p.board.get(ORIGEN)!, p.board), '')
  const previa = p.preview(este, 'pueblo')
  assert.ok(union(previa.get(ORIGEN)!, previa))
  assert.ok(p.place(este, 'pueblo'))
  assert.ok(p.setDesign(este, 103))
  assert.ok(union(p.board.get(este)!, p.board))
  assert.ok(p.undo())
  assert.deepEqual(resolver(p.board), resolver(previa))
  assert.ok(p.undo())
  assert.equal(union(p.board.get(ORIGEN)!, p.board), '')
})

test('ni la vista previa ni una partida guardada admiten diseños inválidos o sin ficha', () => {
  const p = new Partida(14)
  assert.ok(p.place(ORIGEN, 'bosque'))
  const guardada = p.save()
  for (const [c, v] of [
    [ORIGEN, -1],
    [ORIGEN, 6],
    [ORIGEN, 0.5],
    [ORIGEN, 0],
    [este, 1],
  ] as const) {
    assert.equal(p.previewDesign(c, v), p.board)
    assert.equal(p.setDesign(c, v), false)
    const falsa = JSON.parse(guardada)
    falsa.acciones.push([c.q, c.r, 'diseno', v])
    falsa.turno++
    assert.equal(Partida.load(JSON.stringify(falsa)), null)
  }
  assert.equal(p.save(), guardada)
})

test('el Muelle reserva el centro, identifica el agua y al retirarlo vuelve la isla elegida', () => {
  const p = new Partida(18)
  assert.ok(p.place(ORIGEN, 'lago', 3))
  assert.equal(describir(p.board.get(ORIGEN)!, p.board, []), 'Islotes')
  const b = p.board.clone()
  b.put(ficha('linde', 131)!, 0, este)
  assert.equal(describir(b.get(ORIGEN)!, b, []), 'Esmeralda')
  assert.equal(resolverLago(b, ORIGEN).centro, 'agua')
  assert.equal(resolverLago(p.board, ORIGEN).centro, 'isla')
})
