import test from 'node:test'
import assert from 'node:assert/strict'
import { dosCalles, caminos } from '../demos/09-dos-lagos/desafio.ts'
import { Partida } from '../demos/09-dos-lagos/partida.ts'
import { objetivosActuales } from '../demos/09-dos-lagos/objetivos.ts'
import { jugar } from './parajes-sim.ts'

test('Dos calles · sólo se abre el Mercado si las dos Casas llegan a la Plaza', () => {
  const p = dosCalles()
  const c = { q: 0, r: 1 }
  const inicial = p.save()
  assert.deepEqual(objetivosActuales(p)[1].posibles, ['pueblo'])
  for (let g = 0; g < 6; g++) {
    const v = p.calcular(c, 'pueblo', g)!
    const conecta = g === 3 || g === 5
    assert.equal(v.estrenos.includes(1), conecta)
    assert.equal(v.bloqueados.includes(1), !conecta)
    assert.equal(v.servicios, Number(conecta))
    assert.equal(v.extra, Number(conecta))
    assert.notEqual(p.preview(c, 'pueblo', 0, g), p.board)
  }
  assert.equal(p.save(), inicial)
  assert.equal(p.calcular(c, 'pueblo')!.puntos, 10)
  assert.ok(p.place(c, 'pueblo'))
  assert.ok(!p.mano.includes('mercado'))
  assert.ok(p.undo())
  assert.equal(p.calcular(c, 'pueblo', 5)!.puntos, 105)
  assert.ok(p.place(c, 'pueblo', 0, 5))
  assert.deepEqual([p.puntos, p.restantes, p.servicios, p.regiones[2].cantidad], [165, 22, 2, 2])
  assert.deepEqual(p.nuevas, ['mercado'])
  assert.equal(p.canRedo, false)
  const copia = Partida.load(p.save())!
  assert.deepEqual([copia.puntos, copia.servicios, copia.nuevas], [165, 2, ['mercado']])
  assert.equal(copia.actualizada, true)
  assert.equal(Partida.load(caminos().save())!.actualizada, false)
})

test('Un giro habilita el pedido y el plazo no se consume al probar ni editar', () => {
  const p = dosCalles()
  assert.ok(p.place({ q: 0, r: 1 }, 'pueblo', 0, 5))
  assert.ok(p.place({ q: 1, r: -1 }, 'mercado'))
  assert.ok(p.place({ q: 0, r: -1 }, 'chacra'))
  const meta = objetivosActuales(p)[1]
  assert.deepEqual([meta.titulo, meta.posibles, meta.pedido?.desde], ['Caserío', ['bosque'], 5])
  const c = { q: -1, r: 1 }
  assert.equal(p.calcular(c, 'bosque')!.pedidos.length, 0)
  assert.equal(p.calcular(c, 'bosque', 1)!.pedidos.length, 1)
  assert.ok(p.setDesign({ q: 0, r: 0 }, 1))
  assert.equal(p.pedidos[0].desde, 5)
  assert.ok(p.place(c, 'bosque', 0, 1))
  assert.deepEqual([p.entregas, p.pedidos[0].titulo, p.pedidos[0].desde], [1, 'Paseo', 6])
})

test('Tres estrellas exigen puntaje, tres sellos y un enlace doble limpio', () => {
  const sinDoble = jugar(326, 'tríos')
  assert.deepEqual([sinDoble.puntos, sinDoble.sellos, sinDoble.puentes, sinDoble.estrellas], [2050, 3, 0, 2])
  const plena = jugar(392, 'tríos')
  assert.deepEqual([plena.puntos, plena.sellos, plena.puentes, plena.estrellas], [2280, 3, 5, 3])
  assert.deepEqual([plena.turnos, plena.entregas, plena.sinTrio], [36, 12, 0])
})
