import assert from 'node:assert/strict'
import test from 'node:test'
import { ORIGEN, Partida } from '../demos/09-dos-lagos/partida.ts'
import { Giros } from '../demos/09-dos-lagos/giros.ts'
import { caminos, dosOrillas } from '../demos/09-dos-lagos/desafio.ts'
import { patronDe, salidasDe } from '../demos/09-dos-lagos/conexiones.ts'

test('Cada ficha de la mano conserva su orientación. Girar en ambos sentidos no consume turnos ni modifica el reparto', () => {
  const p = new Partida(23),
    giros = new Giros()
  const original = p.save()
  giros.girar(p, 'pueblo', 1)
  giros.girar(p, 'bosque', -1)
  giros.girar(p, 'lago', -1)
  assert.equal(giros.leer(p, 'pueblo').rumbo, 1)
  assert.equal(giros.leer(p, 'bosque').rumbo, 3)
  assert.equal(giros.leer(p, 'lago').rot, 5)
  assert.equal(giros.leer(p, 'lago').rumbo, undefined)
  for (const t of p.mano) {
    const { rumbo, rot } = giros.leer(p, t)
    const previa = p.preview(ORIGEN, t, 0, rumbo, rot)
    const ficha = previa.get(ORIGEN)!
    assert.equal(patronDe(ficha), p.patron(t))
    assert.equal(ficha.rot, rot)
    assert.deepEqual(salidasDe(ficha), t === 'pueblo' ? [1, 4] : t === 'bosque' ? [3, 5] : [])
  }
  assert.equal(p.save(), original)
  giros.clear()
  assert.equal(giros.leer(p, 'pueblo').indice, 0)
  assert.equal(giros.leer(p, 'bosque').indice, 4)
  assert.equal(giros.leer(p, 'lago').rot, 0)
})

test('El giro desde la mano da el mismo encaje y puntaje que sobre el hueco de Camino al pueblo', () => {
  const p = caminos(),
    giros = new Giros()
  const recompensa = () => p.calcular(ORIGEN, 'pueblo', giros.leer(p, 'pueblo').rumbo)!
  assert.equal(recompensa().puntos, 5)
  giros.girar(p, 'pueblo', 1)
  assert.equal(recompensa().puntos, 145)
  giros.girar(p, 'pueblo', -1, recompensa().giro)
  assert.equal(recompensa().puntos, 5)
  giros.girar(p, 'pueblo', 1, recompensa().giro)
  const { rumbo, rot } = giros.leer(p, 'pueblo')
  const puntos = p.puntos + recompensa().puntos
  const maqueta = p.preview(ORIGEN, 'pueblo', 2, rumbo, rot)
  assert.ok(p.place(ORIGEN, 'pueblo', 2, rumbo, rot))
  assert.equal(p.puntos, puntos)
  assert.deepEqual(maqueta.cells, p.board.cells)
  assert.deepEqual(Partida.load(p.save())!.board.cells, p.board.cells)
})

test('Un giro libre persiste después de editar, guardar, deshacer y rehacer en ambos modos', () => {
  for (const clasico of [false, true]) {
    const p = new Partida(10, clasico),
      control = new Partida(10, clasico)
    assert.ok(p.place(ORIGEN, 'lago', 0, undefined, 4))
    assert.ok(control.place(ORIGEN, 'lago'))
    assert.deepEqual(p.mano, control.mano)
    assert.equal(p.puntos, control.puntos)
    assert.ok(p.setDesign(ORIGEN, 2))
    const q = Partida.load(p.save())!
    assert.equal(q.board.get(ORIGEN)!.rot, 4)
    assert.ok(q.undo())
    assert.equal(q.board.get(ORIGEN)!.rot, 4)
    assert.ok(q.undo())
    assert.ok(q.redo())
    assert.equal(q.board.get(ORIGEN)!.rot, 4)
    assert.deepEqual(q.mano, p.mano)
  }
})

test('Los giros visuales no pueden alterar, borrar ni inventar salidas', () => {
  const p = new Partida()
  for (const n of [-2, 0.5, 6, NaN]) assert.equal(p.place(ORIGEN, 'lago', 0, undefined, n), false)
  assert.equal(p.place(ORIGEN, 'pueblo', 0, 0, 1), false)
  assert.equal(p.place(ORIGEN, 'pueblo', 0, -1, 1), false)
  assert.equal(p.place(ORIGEN, 'lago', 0, 1, 1), false)
  assert.ok(p.place(ORIGEN, 'lago', 0, -1, 1))
  const ob = JSON.parse(p.save())
  ob.acciones[0][5] = 6
  assert.equal(Partida.load(JSON.stringify(ob)), null)
})

test('Dos orillas sigue usando la orientación sugerida hasta el primer giro manual', () => {
  const p = dosOrillas(),
    g = new Giros()
  const t = 'lago'
  const sugerencia = p.calcular(ORIGEN, t)!.giro
  assert.equal(g.leer(p, t, sugerencia).rumbo, undefined)
  g.girar(p, t, 1, sugerencia)
  assert.notEqual(g.leer(p, t).rumbo, sugerencia)
  g.girar(p, t, -1)
  assert.equal(g.leer(p, t).rumbo, sugerencia)
})
