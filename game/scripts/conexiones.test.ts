import assert from 'node:assert/strict'
import test from 'node:test'
import { neighbor } from '../src/shared/hex.ts'
import {
  conexiones,
  giros,
  orientable,
  patronDe,
  repartirTrazas,
  salidas,
  salidasDe,
  type Patron,
} from '../demos/09-dos-lagos/conexiones.ts'
import { caminos, dosOrillas } from '../demos/09-dos-lagos/desafio.ts'
import { Partida, ORIGEN, ficha, type Pieza } from '../demos/09-dos-lagos/partida.ts'
import { contornoJugada, contornoRegion, viajes } from '../demos/09-dos-lagos/regiones.ts'
import { puntuar } from '../demos/09-dos-lagos/encargos.ts'

const este = neighbor(ORIGEN, 0)
function pieza(t: Pieza, patron: Patron = 'libre', rumbo = 0) {
  return { def: { ...ficha(t, 123)!, patron, rumbo }, rot: 0, cell: ORIGEN }
}
test('El giro sólo ofrece trazados diferentes y el reparto permite fichas libres', () => {
  for (const patron of ['libre', 'recta', 'curva', 'cruce', 'caleta'] as const) {
    const variantes = new Set(Array.from({ length: 6 }, (_, g) => salidas(patron, g).sort().join()))
    assert.equal(variantes.size, giros(patron))
  }
  for (const mano of [
    ['pueblo', 'monte', 'lago'],
    ['bosque', 'pradera', 'turbal'],
  ] as Pieza[][]) {
    const vistas = new Set<string>()
    for (let n = 1; n <= 100; n++) {
      const trazas = repartirTrazas(12, n, mano)
      assert.deepEqual(trazas, repartirTrazas(12, n, mano))
      assert.ok([...trazas.values()].some(orientable))
      assert.ok([...trazas.values()].includes('libre'))
      for (const [t, patron] of trazas) vistas.add(t + '/' + orientable(patron))
    }
    assert.equal(vistas.size, 6)
  }
})
test('Ni el dado ni un giro inválido pueden inventar o borrar calles', () => {
  const p = new Partida(23)
  assert.equal(p.patron('pueblo'), 'recta')
  assert.equal(p.place(ORIGEN, 'pueblo', 0, -1), false)
  assert.equal(p.place(ORIGEN, 'lago', 0, 0), false)
  assert.ok(p.place(ORIGEN, 'pueblo', 0, 0))
  assert.equal(p.patron('pueblo'), 'libre')
  assert.equal(p.place(este, 'pueblo', 0, 3), false)
  const prev = p.calcular(este, 'pueblo')!
  assert.equal(prev.cortes, 1)
  assert.equal(prev.puntos, 10)
  assert.ok(p.setDesign(ORIGEN, 7))
  assert.deepEqual(prev, p.calcular(este, 'pueblo'))
  assert.ok(p.place(este, 'pueblo'))
  assert.deepEqual(salidasDe(p.board.get(ORIGEN)!), [0, 3])
  assert.equal(patronDe(p.board.get(este)!), 'libre')
  assert.equal(contornoRegion(p.board, este).length, 1)
  const trampa = JSON.parse(p.save())
  trampa.acciones[2][4] = 0
  assert.equal(Partida.load(JSON.stringify(trampa)), null)
})
test('El bono de Pradera depende de la variedad y el del Turbal de los dos hábitats', () => {
  const bosque = pieza('bosque'),
    lago = pieza('lago'),
    cerro = pieza('monte')
  assert.equal(conexiones('pradera', 'libre', -1, [bosque, bosque]).paisaje, 0)
  assert.equal(conexiones('pradera', 'libre', -1, [lago, bosque]).paisaje, 10)
  assert.equal(conexiones('pradera', 'libre', -1, [lago, bosque, cerro]).paisaje, 30)
  assert.equal(conexiones('pradera', 'curva', 1, [lago, bosque, cerro]).paisaje, 0)
  assert.equal(conexiones('turbal', 'libre', -1, [lago, lago]).paisaje, 10)
  assert.equal(conexiones('turbal', 'libre', -1, [lago, bosque]).paisaje, 30)
  assert.equal(conexiones('turbal', 'cruce', 1, [lago, bosque]).paisaje, 20)
})
test('Una Pradera puede cerrar dos calles. El Turbal une dos bocas de agua en esos mismos lados', () => {
  for (const agua of [false, true]) {
    const b = new Partida().board
    const tipo = agua ? 'turbal' : 'pradera'
    const a = b.put(pieza(agua ? 'lago' : 'monte', agua ? 'caleta' : 'recta', 3).def, 0, este)
    const z = b.put(pieza(agua ? 'bosque' : 'pueblo', 'recta').def, 0, neighbor(ORIGEN, 3))
    const vecinos = [a, undefined, undefined, z]
    const c = conexiones(tipo, 'recta', 0, vecinos)
    assert.equal(c.encajes, 2)
    assert.equal(c.cortes, 0)
    assert.equal(c.enlaces, 9)
    const mal = conexiones(agua ? 'pradera' : 'turbal', 'recta', 0, vecinos)
    assert.equal(mal.encajes, 0)
    assert.equal(mal.cortes, 2)
    assert.equal(mal.bloqueos, 9)
    b.put(pieza(tipo, 'recta').def, 0, ORIGEN)
    const premio = { ...puntuar(tipo, [], []), ...c, trazado: true }
    assert.equal(contornoJugada(b, ORIGEN, premio).length, 3)
  }
})
test('Travesía alterna la oferta de Pradera y Turbal, sin desplazar estrenos ni dejar manos incompletas', () => {
  for (let i = 0; i < 16; i++) {
    const p = new Partida(i)
    const campos = []
    while (!p.fin) {
      assert.equal(new Set(p.mano).size, 3)
      for (const t of p.nuevas) assert.ok(p.mano.includes(t))
      const campo = p.mano.find((t) => t === 'pradera' || t === 'turbal')
      if (campo) campos.push(campo)
      const t = campo ?? p.mano[0]
      const c = p.abiertos.find((c) => p.calcular(c, t))!
      assert.ok(p.place(c, t))
    }
    assert.ok(campos.length >= 6)
    campos.forEach((k, j) => assert.equal(k, j % 2 ? 'turbal' : 'pradera'))
  }
})
test('Camino al pueblo · el giro une los barrios con la Plaza y el historial conserva la red', () => {
  const p = caminos()
  const previo = p.save()
  assert.equal(p.mano[0], 'pueblo')
  assert.equal(p.regiones[2].cantidad, 3)
  const mal = p.calcular(ORIGEN, 'pueblo')!
  assert.deepEqual([mal.puntos, mal.cortes, mal.encajes, mal.regiones[2].cantidad], [5, 4, 0, 3])
  const bien = p.calcular(ORIGEN, 'pueblo', 1)!
  assert.deepEqual([bien.puntos, bien.cortes, bien.encajes, bien.fusion, bien.cumplidos], [145, 0, 2, true, [2]])
  assert.equal(contornoRegion(p.preview(ORIGEN, 'pueblo', 0, 1), ORIGEN).length > 4, true)
  assert.equal(previo, p.save())
  assert.ok(p.place(ORIGEN, 'pueblo', 0, 1))
  assert.deepEqual([p.puntos, p.restantes, p.regiones[2].cantidad], [755, 8, 4])
  assert.ok(p.undo())
  const copia = Partida.load(p.save())!
  assert.equal(copia.puntos, 610)
  assert.deepEqual(copia.calcular(ORIGEN, 'pueblo', 1), bien)
  assert.ok(copia.redo())
  assert.equal(copia.puntos, 755)
  assert.deepEqual(salidasDe(copia.board.get(ORIGEN)!), [1, 4])
})
test('Dos orillas y Clásico se abren sin cambios en reparto, reglas e historial', () => {
  for (const p of [dosOrillas(), new Partida(23, true)]) {
    const copia = Partida.load(p.save())!
    assert.equal(copia.trazado, false)
    assert.equal(copia.puntos, p.puntos)
    assert.equal(copia.save(), p.save())
  }
})

test('Semilla 57 · la mano de Travesía permite completar los nueve tríos y las cinco regiones en una sola partida', () => {
  const recorrido = [
    [-1, 1, 'pueblo'],
    [-2, 1, 'soto'],
    [0, 1, 'soto'],
    [-2, 2, 'pueblo'],
    [-1, 2, 'mercado'],
    [-2, 3, 'chacra'],
    [-3, 3, 'lago'],
    [-3, 2, 'linde'],
    [-4, 3, 'hosteria'],
    [-4, 4, 'faro'],
    [0, 0, 'mercado'],
    [-1, 0, 'soto'],
    [0, 2, 'pueblo'],
    [1, 1, 'mercado'],
    [-1, 3, 'chacra'],
    [1, 0, 'pueblo'],
    [1, 2, 'soto'],
    [0, 3, 'mercado'],
    [-5, 4, 'lago'],
    [-6, 5, 'bosque'],
    [-6, 4, 'monte'],
    [-7, 5, 'refugio'],
    [-7, 4, 'termas'],
    [-6, 6, 'bosque'],
    [-5, 3, 'monte'],
    [-3, 4, 'lago'],
    [-7, 6, 'bosque'],
    [1, 3, 'pueblo'],
    [-4, 5, 'lago'],
    [-5, 5, 'bosque'],
    [-4, 6, 'pueblo'],
    [-3, 5, 'lago'],
    [-8, 6, 'bosque'],
    [-8, 5, 'monte'],
    [-2, 4, 'lago'],
    [-3, 6, 'linde'],
    [-4, 2, 'monte'],
    [-2, 5, 'lago'],
    [-5, 2, 'refugio'],
    [-6, 3, 'monte'],
    [-6, 2, 'termas'],
    [-5, 6, 'linde'],
  ] as const
  // Recorrido histórico v6 de 42 turnos.
  const p = new Partida(57, false, false, false)
  for (const [q, r, tipo] of recorrido) {
    assert.equal(new Set(p.mano).size, 3)
    assert.ok(p.place({ q, r }, tipo))
  }
  assert.equal(p.moves, 42)
  assert.ok(p.fin)
  assert.ok(p.logros.every(Boolean))
  assert.deepEqual(
    p.regiones.map((r) => r.cantidad),
    viajes.map((v) => v.meta),
  )
  assert.deepEqual(Partida.load(p.save())?.logros, p.logros)
})
