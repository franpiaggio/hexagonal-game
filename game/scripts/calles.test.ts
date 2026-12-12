import { modeloCasa } from '../demos/09-dos-lagos/obras.ts'
import { resolver } from '../demos/09-dos-lagos/barrios.ts'
import { salidasDe } from '../demos/09-dos-lagos/conexiones.ts'
import { comparte } from '../demos/09-dos-lagos/medianeras.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
import type { BufferGeometry } from 'three'
import { neighbor } from '../src/shared/hex.ts'
import { APOTHEM, dirOf, fieldOf, withStreets } from '../demos/05-juego/terrain.ts'
import type { Board, Placed } from '../demos/05-juego/rules.ts'
import { accesos, calle, caminoRural, planCalles } from '../demos/09-dos-lagos/calles.ts'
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

test('la mano y el mapa dibujan sólo las bocas del patrón, incluso al jugar Casas o Pradera sin vecinos', () => {
  for (const tipo of ['pueblo', 'pradera'] as const)
    for (const patron of ['recta', 'curva', 'cruce', 'libre'] as const)
      for (const rumbo of lados) {
        const b = new Partida().board
        const def = { ...ficha(tipo, 230)!, patron, rumbo }
        const p = b.put(def, 0, c)
        const previstas = salidasDe(p)
        const plan = planCalles(p, b)
        const g = tipo === 'pradera' ? caminoRural(p, b) : construir(p, b)
        assert.equal(plan.salidas.filter(Boolean).length, 0)
        assert.equal(plan.segmentos.filter(Boolean).length, previstas.length)
        assert.equal(plan.sinPaso.size, 0)
        for (const k of lados) assert.equal(!!g && seccion(g, p, k, false).size > 0, previstas.includes(k))
        // La calzada jamás queda cortada por el cantero en la junta central.
        if (previstas.length && g) {
          const pos = g.getAttribute('position'),
            f = fieldOf(p)
          for (let j = 0; j < pos.count; j++)
            if (Math.hypot(pos.getX(j) - f.cx, pos.getZ(j) - f.cz) < 0.22) assert.ok(pos.getY(j) < 0.07)
        }
        // El cantero central del jardín ocupa sólo un pequeño círculo.
        if (!previstas.length && g) {
          const pos = g.getAttribute('position'),
            f = fieldOf(p)
          for (let j = 0; j < pos.count; j++) assert.ok(Math.hypot(pos.getX(j) - f.cx, pos.getZ(j) - f.cz) < 0.22)
        }
        g?.dispose()
      }
})

test('las salidas libres se empalman o terminan en una tranquera según la orientación de la otra ficha', () => {
  for (const tipo of ['pueblo', 'pradera'] as const)
    for (const frente of ['recta', 'curva', 'cruce', 'libre'] as const)
      for (const rumbo of lados) {
        const b = new Partida().board
        const p = b.put({ ...ficha('pueblo', 112)!, patron: 'curva' as const, rumbo }, 0, c)
        const vuelta = (rumbo + 3) % 6
        const q = b.put({ ...ficha(tipo, 135)!, patron: frente, rumbo: vuelta }, 0, neighbor(c, rumbo))
        const r = b.put({ ...ficha('pueblo', 175)!, patron: 'recta' as const, rumbo }, 0, neighbor(c, rumbo + 2))
        const plan = planCalles(p, b)
        const gr = construir(p, b)
        const gv = tipo === 'pradera' ? caminoRural(q, b) : construir(q, b)
        assert.equal(plan.salidas[rumbo] !== null, frente !== 'libre')
        assert.equal(plan.sinPaso.has(rumbo), frente === 'libre')
        assert.ok(plan.sinPaso.has((rumbo + 2) % 6))
        const avanza = seccion(gr, p, rumbo, false)
        if (frente === 'libre') assert.equal(avanza.size, 0)
        else {
          assert.ok(avanza.size > 0)
          assert.deepEqual(avanza, seccion(gv!, q, vuelta, false))
        }
        assert.equal(seccion(gr, p, (rumbo + 2) % 6, false).size, 0)
        const casas = resolver(b)
        const en = (cell: Placed) => casas.filter((e) => id(e.cell) === id(cell.cell))
        assert.ok(en(r).every((e) => !e.ala))
        assert.equal(
          en(p).some((e) => !!e.ala),
          tipo === 'pueblo' && frente !== 'libre',
        )
        gr.dispose()
        gv?.dispose()
      }
})

test('una esquina de tres viviendas sólo comparte medianera y altura sobre sus calles reales', () => {
  for (const lado of lados)
    for (const a of ['libre', 'recta', 'curva', 'cruce'] as const)
      for (const m of ['libre', 'recta', 'curva', 'cruce'] as const)
        for (const z of ['libre', 'recta', 'curva', 'cruce'] as const) {
          const b = new Partida().board
          const fichas = [
            b.put({ ...ficha('pueblo', 90, 2)!, patron: a, rumbo: lado }, 0, c),
            b.put({ ...ficha('pueblo', 91, 2)!, patron: m, rumbo: (lado + 3) % 6 }, 0, neighbor(c, lado)),
            b.put({ ...ficha('pueblo', 92, 2)!, patron: z, rumbo: (lado + 4) % 6 }, 0, neighbor(c, lado + 1)),
          ]
          const casas = resolver(b)
          for (const casa of casas) {
            const p = b.get(casa.cell)!
            let n = 0
            for (const q of fichas) {
              if (q === p) continue
              const unida = comparte(b, p.cell, casa.sector, q.cell)
              if (!unida) continue
              n++
              const otra = casas.find((e) => id(e.cell) === id(q.cell) && e.esquina === casa.esquina)
              assert.ok(otra?.ala && casa.ala)
              assert.ok(comparte(b, q.cell, otra.sector, p.cell))
              assert.equal(casa.pisos, otra.pisos)
              const k = lados.find((k) => id(neighbor(p.cell, k)) === id(q.cell))!
              assert.ok(planCalles(p, b).salidas[k])
            }
            assert.equal(n > 0, !!casa.ala)
          }
        }
})

test('las casas sin camino no abren una calle fantasma al acercar un Paraje o una Plaza', () => {
  for (const tipo of ['soto', 'refugio', 'linde', 'hosteria', 'mercado', 'faro', 'termas', 'chacra'] as const)
    for (const lado of lados) {
      const b = new Partida().board
      const p = b.put({ ...ficha('pueblo', 150)!, patron: 'libre' as const }, 0, c)
      const v = b.put(ficha(tipo, 180)!, 0, neighbor(c, lado))
      assert.equal(planCalles(p, b).salidas[lado], null)
      assert.equal(planCalles(v, b).salidas[(lado + 3) % 6], null)
      const plano = resolverParajes(b).get(id(v.cell))
      if (plano) {
        const g = construirParaje(plano)
        assert.equal(seccion(g, v, (lado + 3) % 6, true).size, 0)
        g.dispose()
      }
    }
})

test('los aleros y porches de las Casas dejan libre hasta la calzada más ancha', () => {
  for (const patron of ['recta', 'curva', 'cruce'] as const)
    for (const rumbo of lados)
      for (let i = 0; i < 5; i++) {
        const b = new Partida().board
        const p = b.put({ ...ficha('pueblo', 175 + i, i)!, patron, rumbo }, 0, c)
        b.put({ ...ficha('monte', 91)!, patron: 'recta' as const, rumbo }, 0, neighbor(c, rumbo))
        const { cx, cz } = fieldOf(p)
        for (const e of resolver(b)) {
          const g = modeloCasa(e),
            pos = g.getAttribute('position')
          for (const k of salidasDe(p)) {
            const [dx, dz] = dirOf(k)
            for (let j = 0; j < pos.count; j++) {
              const x = pos.getX(j) - cx,
                z = pos.getZ(j) - cz
              if (x * dx + z * dz < 0.36) continue
              assert.ok(Math.abs(x * dz - z * dx) > 0.21)
            }
          }
          g.dispose()
        }
      }
})
