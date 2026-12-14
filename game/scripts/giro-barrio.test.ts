import assert from 'node:assert/strict'
import test from 'node:test'
import { neighbor } from '../src/shared/hex.ts'
import { resolver } from '../demos/09-dos-lagos/barrios.ts'
import { accesos, planCalles } from '../demos/09-dos-lagos/calles.ts'
import { modeloCasa } from '../demos/09-dos-lagos/obras.ts'
import { ficha, ORIGEN, Partida } from '../demos/09-dos-lagos/partida.ts'

const giros = [0, 1, 2, 3, 4, 5]

test('Casas libres y barrios especiales giran 60° por paso con sus fachadas, techos y pisos', () => {
  for (const tipo of ['pueblo', 'clasico', 'refugio', 'mercado', 'hosteria'] as const) {
    const def = ficha(tipo === 'clasico' ? 'pueblo' : tipo, 91)!
    if (tipo === 'pueblo') def.patron = 'libre'
    const barrio = (rot: number) => {
      const b = new Partida().board
      b.put(def, rot, ORIGEN)
      return resolver(b)
    }
    const originales = barrio(0)
    assert.ok(originales.length)
    for (const rot of giros) {
      const despues = barrio(rot)
      assert.equal(despues.length, originales.length)
      for (const e of originales) {
        const actual = despues.find((c) => c.sector === (e.sector + rot) % 6)!
        assert.ok(actual)
        assert.equal(actual.pisos, e.pisos)
        assert.deepEqual(actual.vivienda, e.vivienda)
        assert.deepEqual(actual.barrio, e.barrio)
        const antes = modeloCasa(e).rotateY((rot * Math.PI) / 3)
        const girado = modeloCasa(actual)
        const a = antes.getAttribute('position').array
        const b = girado.getAttribute('position').array
        assert.equal(a.length, b.length)
        assert.ok(a.every((x, i) => Math.abs(x - b[i]) < 1e-5))
        assert.deepEqual(antes.getAttribute('color').array, girado.getAttribute('color').array)
        antes.dispose()
        girado.dispose()
      }
    }
  }
})

test('Los giros mantienen el piso pedido y los cruces reales del barrio con las calles vecinas', () => {
  for (const rot of giros) {
    const b = new Partida().board
    const alturas = [4, 0, 0, 0, 0, 0]
    const mercado = b.put({ ...ficha('mercado', 91)!, alturas }, rot, ORIGEN)
    const recta = { ...ficha('pueblo', 195)!, patron: 'recta', rumbo: 0 }
    b.put(recta, 0, neighbor(ORIGEN, 0))
    b.put({ ...recta, rumbo: 1 }, 0, neighbor(ORIGEN, 3))
    const salidas = planCalles(mercado, b).salidas
    assert.deepEqual(salidas.map(Boolean), [true, false, false, false, false, false])
    const casas = resolver(b)
    const editada = casas.find((e) => e.cell === ORIGEN && e.sector === 0)!
    const medianera = casas.filter((e) => e.esquina === editada.esquina)
    assert.equal(medianera.length, 2)
    assert.ok(medianera.every((e) => e.pisos === 4 && e.ala?.techo === editada.ala?.techo))
  }
})

test('Los umbrales giran con el edificio de la Plaza', () => {
  for (const variante of [0, 1, 2]) {
    const armar = (rot: number) => {
      const b = new Partida().board
      const plaza = b.put(ficha('soto', 111, variante)!, rot, ORIGEN)
      b.put(ficha('pueblo', 705)!, 0, neighbor(ORIGEN, 2 + rot))
      return accesos(plaza, b)!
    }
    for (const rot of giros) {
      const base = armar(0).rotateY((Math.PI * rot) / 3)
      const girado = armar(rot)
      const a = base.getAttribute('position').array
      const b = girado.getAttribute('position').array
      assert.equal(a.length, b.length)
      assert.ok(a.every((x, i) => Math.abs(x - b[i]) < 1e-5))
      base.dispose()
      girado.dispose()
    }
  }
})
