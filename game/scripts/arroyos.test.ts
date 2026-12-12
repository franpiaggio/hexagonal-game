import assert from 'node:assert/strict'
import test from 'node:test'
import type { BufferGeometry } from 'three'
import { axialToWorld, neighbor, type Axial } from '../src/shared/hex.ts'
import type { Board, Placed } from '../demos/05-juego/rules.ts'
import { APOTHEM, buildTile, dirOf, fieldOf, R } from '../demos/05-juego/terrain.ts'
import { arroyo, distanciaArroyo } from '../demos/09-dos-lagos/arroyos.ts'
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

function malla(b: Board, p: Placed) {
  const propio = fieldOf(p)
  const campos = vecinas(p.cell)
    .map((c) => b.get(c))
    .filter((v): v is Placed => !!v && v.def.kind !== 'lago')
    .map(fieldOf)
  const { ground, soil } = buildTile(propio, [propio, ...campos])
  const a = arroyo(p, b, ground)
  ground.dispose()
  soil.dispose()
  return a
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
