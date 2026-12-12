import assert from 'node:assert/strict'
import test from 'node:test'
import type { BufferGeometry } from 'three'
import { neighbor, type Axial } from '../src/shared/hex.ts'
import type { Board, Placed } from '../demos/05-juego/rules.ts'
import { APOTHEM, buildTile, fieldOf, dirOf } from '../demos/05-juego/terrain.ts'
import { salidasDe, type Patron } from '../demos/09-dos-lagos/conexiones.ts'
import { cerrarPaso } from '../demos/09-dos-lagos/cordillera.ts'
import { humedal } from '../demos/09-dos-lagos/humedales.ts'
import { Partida, ficha, vecinas, type Zona } from '../demos/09-dos-lagos/partida.ts'
import { NIVEL_LAGO } from '../demos/09-dos-lagos/agua.ts'

const origen = { q: -3, r: 2 }
function agregar(b: Board, c: Axial, t: 'turbal' | 'pradera' | 'lago' | 'monte', patron: Patron, rumbo: number, n = 0) {
  return b.put({ ...ficha(t, 145 + c.q + c.r * 17, n)!, patron, rumbo }, 0, c)
}

function construir(b: Board, p: Placed, zona: Zona = 'bariloche') {
  const f = fieldOf(p)
  const vecinos = vecinas(p.cell)
    .map((c) => b.get(c))
    .filter((v): v is Placed => !!v && v.def.kind !== 'lago')
  const { ground, soil } = buildTile(f, [f, ...vecinos.map(fieldOf)])
  const g = humedal(p, f, b, zona, ground)
  soil.dispose()
  for (const k of ['position', 'color', 'normal']) {
    const a = g.getAttribute(k)
    assert.ok(a.count > 0 && a.array.every(Number.isFinite))
  }
  return { g, ground }
}

function corte(g: BufferGeometry, p: Placed, k: number, avance = APOTHEM) {
  const { cx, cz } = fieldOf(p)
  const [nx, nz] = dirOf(k)
  const pos = g.getAttribute('position')
  const c = new Map<number, number>()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - cx,
      z = pos.getZ(i) - cz
    if (Math.abs(nx * x + nz * z - avance) > 0.00001) continue
    const ancho = Math.round((nx * z - nz * x) * 1000)
    if (Math.abs(ancho) <= 198) c.set(ancho, pos.getY(i))
  }
  return c
}

test('La pradera libre deja un claro de pastos bajos. El camino y el arroyo presentan únicamente las salidas de la mano', () => {
  for (const t of ['pradera', 'turbal'] as const) {
    for (const patron of ['libre', 'recta', 'curva', 'cruce'] as const) {
      for (let giro = 0; giro < 6; giro++) {
        const b = new Partida(6).board
        const p = agregar(b, origen, t, patron, giro)
        const { g, ground } = construir(b, p)
        if (t === 'pradera' && patron === 'libre') {
          g.computeBoundingBox()
          assert.ok(g.boundingBox!.max.y < 0.29)
        }
        for (let k = 0; k < 6; k++) {
          const c = corte(g, p, k)
          if (!salidasDe(p).includes(k)) assert.equal(c.size, 0)
          else {
            const ancho = t === 'pradera' ? 164 : 180
            assert.ok(c.has(ancho) && c.has(-ancho))
          }
        }
        g.dispose()
        ground.dispose()
      }
    }
  }
})

test('Los tres diseños de turbal cambian el interior y conservan cada empalme de agua en los seis giros', () => {
  for (let k = 0; k < 6; k++) {
    const vertices = new Set<number>()
    for (let n = 0; n < 3; n++) {
      const b = new Partida(8).board
      const p = agregar(b, origen, 'turbal', 'recta', k, n)
      const q = agregar(b, neighbor(origen, k), 'turbal', 'curva', (k + 3) % 6, (n + 1) % 3)
      const una = construir(b, p),
        otra = construir(b, q)
      vertices.add(una.g.getAttribute('position').count)
      const a = corte(una.g, p, k),
        h = corte(otra.g, p, k)
      assert.ok(a.has(0) && a.has(-180) && a.has(180))
      assert.equal(a.size, h.size)
      for (const [u, y] of a) assert.ok(Math.abs(h.get(u)! - y) < 0.00002)
      for (const { g, ground } of [una, otra]) {
        g.dispose()
        ground.dispose()
      }
    }
    assert.ok(vertices.size > 1)
  }
})

test('El turbal baja al nivel del Lago solo si las bocas están enfrentadas. Otoño conserva los canales', () => {
  for (const direccion of [0, 3]) {
    const b = new Partida(42).board
    const p = agregar(b, origen, 'turbal', 'curva', 0)
    agregar(b, neighbor(origen, 0), 'lago', 'caleta', direccion)
    const verano = construir(b, p),
      otono = construir(b, p, 'lacar')
    assert.deepEqual(verano.g.getAttribute('position').array, otono.g.getAttribute('position').array)
    assert.notDeepEqual(verano.g.getAttribute('color').array, otono.g.getAttribute('color').array)
    const boca = corte(verano.g, p, 0, APOTHEM + 0.32)
    if (direccion === 3) assert.ok(boca.size > 0 && boca.get(0)! < NIVEL_LAGO)
    else assert.equal(boca.size, 0)
    for (const { g, ground } of [verano, otono]) {
      g.dispose()
      ground.dispose()
    }
  }
})

test('La pared vertical de la pradera queda por debajo del paso de ripio al entrar al Cerro', () => {
  for (let k = 0; k < 6; k++) {
    const b = new Partida(10).board
    const p = agregar(b, origen, 'pradera', 'recta', k)
    const cerro = agregar(b, neighbor(origen, k), 'monte', 'curva', (k + 3) % 6)
    const f = fieldOf(p)
    const { ground, soil } = buildTile(f, [f, fieldOf(cerro)])
    const g = humedal(p, f, b, 'bariloche', ground)
    cerrarPaso(ground, soil)
    const pared = soil.getAttribute('position')
    const [nx, nz] = dirOf(k)
    let columnas = 0
    for (let j = 0; j < pared.count; j += 6) {
      const x = pared.getX(j) - f.cx,
        z = pared.getZ(j) - f.cz
      if (x * nx + z * nz < APOTHEM - 0.001 || Math.abs(x * nz - z * nx) > 0.2) continue
      assert.ok(Math.abs(pared.getY(j)) < 0.001)
      columnas++
    }
    assert.equal(columnas, 3)
    g.dispose()
    ground.dispose()
    soil.dispose()
  }
})
