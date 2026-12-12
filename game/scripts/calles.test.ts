import assert from 'node:assert/strict'
import test from 'node:test'
import type { BufferGeometry } from 'three'
import { neighbor } from '../src/shared/hex.ts'
import { APOTHEM, dirOf, fieldOf, withStreets } from '../demos/05-juego/terrain.ts'
import type { Board, Placed } from '../demos/05-juego/rules.ts'
import { accesos, calle, planCalles } from '../demos/09-dos-lagos/calles.ts'
import { jardinAndino } from '../demos/09-dos-lagos/arboleda.ts'
import { construirParaje, resolverParajes } from '../demos/09-dos-lagos/parajes.ts'
import { Partida, ficha, id, type Pieza } from '../demos/09-dos-lagos/partida.ts'

const c = { q: 2, r: -3 }
const lados = [0, 1, 2, 3, 4, 5]
const opciones: Pieza[] = ['pueblo', 'mercado', 'hosteria', 'refugio', 'soto', 'linde']
test('las 64 combinaciones de salidas empalman en ambos sentidos y respetan las restricciones urbanas', () => {
  const acabados = new Set<string>()
  const centros = new Set<string>()
  for (let mask = 0; mask < 64; mask++)
    for (let n = 0; n < 6; n++) {
      const b = new Partida().board
      const p = b.put(ficha('pueblo', 1824 + mask, n)!, 0, c)
      for (const i of lados) b.put(ficha(mask & (1 << i) ? opciones[(i + n) % 6] : 'bosque', 152 + i)!, 0, neighbor(c, i))
      const plan = planCalles(p, b)
      centros.add(plan.centro)
      for (const i of lados) {
        const v = plan.salidas[i]
        assert.equal(!!v, !!(mask & (1 << i)))
        if (!v) continue
        const otro = b.get(neighbor(c, i))!
        const vuelta = planCalles(otro, b).salidas[(i + 3) % 6]!
        assert.equal(v.piso, vuelta.piso)
        assert.equal(v.ancho, vuelta.ancho)
        if (otro.def.kind === 'soto') assert.equal(v.piso, 'adoquines')
        if (otro.def.kind === 'linde') assert.equal(v.piso, 'tablones')
        if (v.adorno === 'farol') assert.equal(v.vereda, 'cordón')
        if (v.adorno !== 'libre') assert.notEqual(v.adorno, plan.salidas[(i + 1) % 6]?.adorno)
        acabados.add(v.piso)
      }
    }
  assert.equal(centros.size, 4)
  assert.equal(acabados.size, 3)
})

function construir(p: Placed, b: Board) {
  if (p.def.center !== 'pueblo') return accesos(p, b)!
  const vecinos = lados.filter((i) => b.get(neighbor(p.cell, i))?.def.center === 'pueblo')
  const f = withStreets(fieldOf(p), vecinos)
  return calle(p, f, [f], lados, jardinAndino(p, f, 'bariloche'), b)
}
function borde(g: BufferGeometry, p: Placed, lado: number) {
  const [dx, dz] = dirOf(lado)
  const { cx, cz } = fieldOf(p)
  const pos = g.getAttribute('position')
  const rgb = g.getAttribute('color')
  const muestras = new Set<string>()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i)
    if (Math.abs((x - cx) * dx + (z - cz) * dz - APOTHEM) > 0.00002) continue
    muestras.add([x, z, pos.getY(i), rgb.getX(i), rgb.getY(i), rgb.getZ(i)].map((n) => Math.round(n * 1e5)).join(','))
  }
  return muestras
}

test('el empalme físico coincide en posición, altura y color, también en Plaza y Muelle vecinos', () => {
  const b = new Partida().board
  const p = b.put(ficha('pueblo', 201)!, 0, c)
  for (const [i, tipo] of opciones.entries()) b.put(ficha(tipo, 230 + i)!, 0, neighbor(c, i))
  const centro = construir(p, b)
  for (const i of lados) {
    const q = b.get(neighbor(c, i))!
    const g = construir(q, b)
    const a = borde(centro, p, i),
      d = borde(g, q, i + 3)
    assert.ok(a.size >= 4)
    assert.deepEqual(a, d)
    g.dispose()
  }
  centro.dispose()
})

test('el acceso se abre al extender el barrio, se conserva a distancia y revierte al deshacer', () => {
  const p = new Partida(23, true)
  p.place(c, 'pueblo')
  const casa = p.board.get(c)!
  const solo = planCalles(casa, p.board)
  assert.equal(solo.centro, 'jardín')
  const este = neighbor(c, 0)
  const vista = planCalles(casa, p.preview(este, 'pueblo'))
  assert.ok(vista.salidas[0])
  p.place(este, 'pueblo')
  assert.deepEqual(planCalles(casa, p.board), vista)
  const extendido = p.board.clone()
  extendido.put(ficha('mercado', 285)!, 0, neighbor(este, 0))
  assert.deepEqual(planCalles(casa, extendido), vista)
  p.undo()
  assert.deepEqual(planCalles(casa, p.board), solo)
})

test('rediseñar Casas ya colocadas conserva el paso en las dos vistas y el estado de la partida', () => {
  const p = new Partida(23, true)
  const este = neighbor(c, 0)
  assert.ok(p.place(c, 'pueblo') && p.place(este, 'pueblo'))
  const inicial = [p.puntos, p.restantes, p.mano, p.logros]
  const pasos = (b: Board) => [planCalles(b.get(c)!, b).salidas[0]!, planCalles(b.get(este)!, b).salidas[3]!]
  const antes = pasos(p.board)
  const estilos = new Set<string>()
  for (let i = 1; i < 33; i++) {
    const vista = pasos(p.previewDesign(este, i))
    assert.ok(p.setDesign(este, i))
    assert.deepEqual(vista, pasos(p.board))
    assert.equal(vista[0].piso, vista[1].piso)
    assert.deepEqual([p.puntos, p.restantes, p.mano, p.logros], inicial)
    estilos.add(vista[0].piso)
    assert.ok(p.undo())
    assert.deepEqual(pasos(p.board), antes)
  }
  assert.ok(estilos.size > 1)
})

// Las mallas de los Parajes son locales y las de calle se generan en
// coordenadas del Mapa. Medir ambas en el mismo eje tangente al borde.
function seccion(g: BufferGeometry, p: Placed, lado: number, local: boolean) {
  const [dx, dz] = dirOf(lado)
  const { cx, cz } = fieldOf(p)
  const pos = g.getAttribute('position')
  const rgb = g.getAttribute('color')
  const corte = new Set<string>()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - (local ? 0 : cx)
    const z = pos.getZ(i) - (local ? 0 : cz)
    if (Math.abs(x * dx + z * dz - APOTHEM) > 1e-5) continue
    const u = (z * dx - x * dz) * (lado < 3 ? 1 : -1)
    const datos = [u, pos.getY(i), rgb.getX(i), rgb.getY(i), rgb.getZ(i)]
    corte.add(datos.map((v) => Math.round(v * 1e5)).join(','))
  }
  return corte
}

test('Cosecha, Manantial y Bahía abren el paso recíproco al completar el trío en cualquier orientación', () => {
  const trios: Pieza[][] = [
    ['chacra', 'mercado', 'pueblo'],
    ['termas', 'refugio', 'monte'],
    ['faro', 'hosteria', 'lago'],
  ]
  for (const [sitio, destino, entorno] of trios)
    for (const lado of lados)
      for (let n = 1; n <= 20; n++) {
        const b = new Partida().board
        const p = b.put(ficha(sitio, 3 * n)!, 0, c)
        const otro = b.put(ficha(destino, 3 * n + 1, n)!, 0, neighbor(c, lado))
        b.put(ficha(entorno, 3 * n + 2)!, 0, neighbor(c, lado + (n % 2 ? 1 : 5)))
        const paraje = resolverParajes(b).get(id(c))!
        const vuelta = (lado + 3) % 6
        assert.equal(paraje.entrada, lado)
        assert.equal(paraje.entradaLibre, false)
        assert.equal(paraje.bordes[lado], 1)
        const t = planCalles(otro, b).salidas[vuelta]!
        assert.equal(t.piso, 'sendero')
        assert.equal(t.ancho, planCalles(p, b).salidas[lado]!.ancho)
        const a = construirParaje(paraje)
        const z = construir(otro, b)
        const medidas = seccion(a, p, lado, true)
        assert.equal(medidas.size, 6)
        assert.deepEqual(medidas, seccion(z, otro, vuelta, false))
        a.dispose()
        z.dispose()
      }
})

test('los caminos secundarios de un Paraje empalman en 3D con barrios, plazas y muelles', () => {
  for (const sitio of ['termas', 'chacra', 'faro'] as const)
    for (const giro of lados) {
      const b = new Partida().board
      const p = b.put(ficha(sitio, 217 + giro)!, 0, c)
      for (const i of lados) {
        const tipo = opciones[(i + giro) % 6]
        b.put(ficha(tipo, 735 + i, tipo === 'soto' ? giro % 3 : 0)!, 0, neighbor(c, i))
      }
      const plano = resolverParajes(b).get(id(c))!
      assert.ok(plano.bordes.every((v) => v === 1))
      const a = construirParaje(plano)
      for (const i of lados) {
        const otro = b.get(neighbor(c, i))!
        const z = construir(otro, b)
        const camino = seccion(a, p, i, true)
        assert.equal(camino.size, 6)
        assert.deepEqual(camino, seccion(z, otro, (i + 3) % 6, false))
        z.dispose()
      }
      a.dispose()
    }
})

test('la entrada sin vecino termina dentro de su propia Celda y se prolonga recién al sumar un barrio', () => {
  const b = new Partida().board
  const p = b.put(ficha('chacra', 47)!, 0, c)
  const plano = resolverParajes(b).get(id(c))!
  assert.equal(plano.entradaLibre, true)
  const g = construirParaje(plano)
  for (const i of lados) assert.equal(seccion(g, p, i, true).size, 0)
  g.dispose()
  const vista = b.clone()
  vista.put(ficha('mercado', 56)!, 0, neighbor(c, plano.entrada))
  const otro = resolverParajes(vista).get(id(c))!
  assert.equal(otro.entradaLibre, false)
  const prolongado = construirParaje(otro)
  assert.equal(seccion(prolongado, p, plano.entrada, true).size, 6)
  prolongado.dispose()
  assert.deepEqual(resolverParajes(b).get(id(c)), plano)
})

test('la calle une plazas y muelles contiguos, incluso entre dos variantes de Plaza', () => {
  for (const a of ['linde', 'soto'] as const)
    for (const z of ['linde', 'soto'] as const)
      for (const i of lados) {
        const b = new Partida().board
        const p = b.put(ficha(a, 40, a === 'soto' ? i % 3 : 0)!, 0, c)
        const q = b.put(ficha(z, 79, z === 'soto' ? (i + 1) % 3 : 0)!, 0, neighbor(c, i))
        const izq = construir(p, b),
          der = construir(q, b)
        const s = seccion(izq, p, i, false)
        assert.ok(s.size >= 4)
        assert.deepEqual(s, seccion(der, q, (i + 3) % 6, false))
        izq.dispose()
        der.dispose()
      }
})
