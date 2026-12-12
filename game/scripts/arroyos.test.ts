import assert from 'node:assert/strict'
import test from 'node:test'
import type { BufferGeometry } from 'three'
import { axialToWorld, neighbor, type Axial } from '../src/shared/hex.ts'
import type { Board, Placed } from '../demos/05-juego/rules.ts'
import { APOTHEM, buildTile, dirOf, fieldOf, R } from '../demos/05-juego/terrain.ts'
import { arroyo, distanciaArroyo } from '../demos/09-dos-lagos/arroyos.ts'
import { salidasDe } from '../demos/09-dos-lagos/conexiones.ts'
import { NIVEL_LAGO } from '../demos/09-dos-lagos/agua.ts'
import { cauces } from '../demos/09-dos-lagos/mixtas.ts'
import { ficha, Partida, vecinas } from '../demos/09-dos-lagos/partida.ts'

// Un origen desplazado ejercita el pasaje de la malla global al eje local.
const origen = { q: -3, r: 4 }
function bosque(b: Board, c: Axial, giro: number, n = 0) {
  const def = { ...ficha('bosque', 340 + n)!, rumbo: giro }
  b.put(def, 0, c)
  return b.get(c)!
}

function malla(b: Board, p: Placed, pozas?: (x: number, z: number) => number) {
  const propio = fieldOf(p)
  const campos = vecinas(p.cell)
    .map((c) => b.get(c))
    .filter((v): v is Placed => !!v && v.def.kind !== 'lago')
    .map(fieldOf)
  const { ground, soil } = buildTile(propio, [propio, ...campos])
  const a = pozas ? arroyo(p, b, ground, pozas) : arroyo(p, b, ground)
  ground.dispose()
  soil.dispose()
  return a
}

function fija(b: Board, c: Axial, patron: 'recta' | 'curva' | 'cruce' | 'libre', rumbo: number, turbal = false) {
  const def = { ...ficha(turbal ? 'turbal' : 'bosque', 258 + b.cells.size)!, patron, rumbo }
  b.put(def, 0, c)
  return b.get(c)!
}

// Comparar la sección transversal en el mismo sistema de referencia
// aunque las dos laderas se hayan generado desde Celdas distintas.
function seccion(g: BufferGeometry, lado: number, x = APOTHEM) {
  const [cx, cz] = axialToWorld(origen.q, origen.r, R)
  const [nx, nz] = dirOf(lado)
  const pos = g.getAttribute('position'),
    color = g.getAttribute('color')
  const borde = new Map<number, number[]>()
  for (let i = 0; i < pos.count; i++) {
    const a = pos.getX(i) - cx,
      b = pos.getZ(i) - cz
    if (Math.abs(nx * a + nz * b - x) > 1e-5) continue
    const u = Math.round((nx * b - nz * a) * 1000)
    if (Math.abs(u) > 300 || color.getZ(i) < color.getX(i)) continue
    borde.set(u, [pos.getY(i), color.getX(i), color.getY(i), color.getZ(i)])
  }
  return borde
}

test('la vertiente termina dentro del Bosque hasta abrir un paso o desembocar en un Lago', () => {
  for (let k = 0; k < 6; k++) {
    const b = new Partida().board
    const p = bosque(b, origen, k)
    const c = neighbor(origen, k)
    b.put(ficha('monte', 119)!, 0, c)
    const seco = malla(b, p)!
    assert.ok(seco)
    for (let i = 0; i < 6; i++) assert.equal(seccion(seco, i).size, 0)
    const agua = new Partida().board
    const otro = bosque(agua, origen, k)
    agua.put(ficha('lago', 203)!, 0, c)
    const abierto = malla(agua, otro)!
    const cascada = seccion(abierto, k, APOTHEM + 0.32)
    assert.ok(cascada.size >= 5)
    for (const [y] of cascada.values()) assert.ok(y < NIVEL_LAGO && y > NIVEL_LAGO - 0.01)
    assert.ok(seccion(abierto, k).has(0))
    assert.equal(seccion(abierto, (k + 2) % 6).size, 0)
    seco.dispose()
    abierto.dispose()
  }
})

test('el agua comparte altura, ancho y color en los seis sentidos al atravesar otro Bosque', () => {
  for (let k = 0; k < 6; k++)
    for (const giro of [-1, (k + 3) % 6, k]) {
      const b = new Partida().board
      const p = bosque(b, origen, k)
      const q = bosque(b, neighbor(origen, k), giro, 1)
      const g = malla(b, p)!,
        h = malla(b, q)!
      const a = seccion(g, k),
        c = seccion(h, k)
      assert.ok(a.has(-180) && a.has(180) && a.has(0))
      assert.equal(a.size, c.size)
      for (const [u, valores] of a) {
        const otros = c.get(u)!
        assert.ok(otros)
        valores.forEach((v, i) => assert.ok(Math.abs(v - otros[i]) < 0.00002))
      }
      g.dispose()
      h.dispose()
    }
})

test('las 64 configuraciones de afluentes reservan el cauce y producen geometría determinista', () => {
  const b0 = new Partida().board
  const p0 = bosque(b0, origen, -1)
  const f = fieldOf(p0)
  const { ground, soil } = buildTile(f, [f])
  for (let mask = 0; mask < 64; mask++) {
    const b = b0.clone()
    const p = b.get(origen)!
    for (let i = 0; i < 6; i++) {
      if (mask & (1 << i)) bosque(b, neighbor(origen, i), (i + 3) % 6, i + 1)
    }
    const ejes = cauces(p, b)
    const g = arroyo(p, b, ground)
    if (!mask) {
      assert.equal(g, null)
      assert.equal(distanciaArroyo(0, 0, ejes), Infinity)
      continue
    }
    assert.ok(g)
    for (let i = 0; i < 6; i++) {
      const [nx, nz] = dirOf(i)
      const activo = !!(mask & (1 << i))
      assert.equal(distanciaArroyo(nx * APOTHEM, nz * APOTHEM, ejes) < 1e-5, activo)
      assert.equal(seccion(g, i).size > 0, activo)
    }
    const copia = arroyo(p, b, ground)!
    for (const atributo of ['position', 'color', 'normal']) {
      const a = g.getAttribute(atributo)
      assert.ok(a.array.every(Number.isFinite))
      assert.deepEqual(a.array, copia.getAttribute(atributo).array)
    }
    g.dispose()
    copia.dispose()
  }
  ground.dispose()
  soil.dispose()
})

test('las fichas nuevas muestran sus bocas libres y al bloquearlas dejan una vertiente sin agregar afluentes', () => {
  for (const forma of ['recta', 'curva', 'cruce'] as const) {
    for (let k = 0; k < 6; k++) {
      const b = new Partida().board
      const p = fija(b, origen, forma, k)
      const lados = salidasDe(p)
      assert.equal(lados.length, forma === 'cruce' ? 3 : 2)
      const sola = malla(b, p)!
      for (let i = 0; i < 6; i++) assert.equal(seccion(sola, i).has(0), lados.includes(i))
      const boca = lados[0]
      const libre = fija(b, neighbor(origen, boca), 'libre', 0)
      assert.equal(malla(b, libre), null)
      assert.deepEqual(cauces(p, b), lados)
      const tapada = malla(b, p)!
      for (let i = 0; i < 6; i++) assert.equal(seccion(tapada, i).has(0), i !== boca && lados.includes(i))
      assert.ok(tapada.getAttribute('position').count > 0)
      sola.dispose()
      tapada.dispose()
    }
  }
})

test('el Turbal comparte el cauce del Bosque sólo cuando se enfrentan sus salidas', () => {
  const pozas = (x: number, z: number) => Math.hypot(x * 0.7, z) - 0.49
  for (let k = 0; k < 6; k++) {
    for (const conecta of [true, false]) {
      const b = new Partida().board
      const p = fija(b, origen, 'recta', k)
      const q = fija(b, neighbor(origen, k), 'recta', (k + (conecta ? 3 : 2)) % 6, true)
      const g = malla(b, p)!,
        h = malla(b, q, pozas)!
      const a = seccion(g, k),
        c = seccion(h, k)
      assert.equal(a.has(0), conecta)
      assert.equal(a.size, c.size)
      if (conecta) {
        assert.ok(a.has(-180) && a.has(180))
        for (const [u, valores] of a) {
          const otros = c.get(u)
          assert.ok(otros)
          valores.forEach((v, i) => assert.ok(Math.abs(v - otros[i]) < 0.00002))
        }
      }
      g.dispose()
      h.dispose()
    }
  }
})

test('un Turbal sin salidas conserva las pozas dentro de la ficha', () => {
  const b = new Partida().board
  const p = fija(b, origen, 'libre', 0, true)
  const g = malla(b, p, (x, z) => Math.hypot(x - 0.83, z) - 1.03)!
  assert.ok(g.getAttribute('position').count > 0)
  for (const nombre of ['position', 'normal', 'color']) assert.ok(g.getAttribute(nombre).array.every(Number.isFinite))
  for (let lado = 0; lado < 6; lado++) assert.equal(seccion(g, lado).size, 0)
  g.dispose()
})

test('el salto al Lago sólo aparece cuando el arroyo enfrenta la caleta', () => {
  for (let k = 0; k < 6; k++) {
    for (const turbal of [false, true]) {
      for (const caleta of ['libre', 'girada', 'alineada']) {
        const b = new Partida().board
        const p = fija(b, origen, 'curva', k, turbal)
        const def = {
          ...ficha('lago', 402)!,
          patron: caleta === 'libre' ? 'libre' : 'caleta',
          rumbo: (k + (caleta === 'girada' ? 2 : 3)) % 6,
        }
        b.put(def, 0, neighbor(origen, k))
        const g = malla(b, p, turbal ? (x, z) => Math.hypot(x, z) - 0.54 : undefined)!
        assert.equal(seccion(g, k).has(0), caleta === 'alineada')
        assert.equal(seccion(g, k, APOTHEM + 0.32).has(0), caleta === 'alineada')
        g.dispose()
      }
    }
  }
})
