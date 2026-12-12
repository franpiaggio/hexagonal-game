import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { axialToWorld, neighbor } from '../../src/shared/hex.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { APOTHEM, dirOf, R } from '../05-juego/terrain.ts'
import { salidasDe, uneCamino } from './conexiones.ts'

const tramos = 28
const orilla = 0.045
const ancho = 0.164
const suave = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))

// Dos curvas cúbicas llegan en perpendicular a sus bordes y se unen
// tangentes junto al pico. El mismo trazado recorta el faldeo y guía la
// calzada. Una salida tapada por un vecino termina en un pequeño mirador.
export function trazarPaso(p: Placed, board: Board) {
  const lados = salidasDe(p)
  if (lados.length !== 2) return
  const [cx, cz] = axialToWorld(p.cell.q, p.cell.r, R)
  const [a, b] = lados.map((k) => {
    const v = board.get(neighbor(p.cell, k))
    const corte = !!v && !uneCamino(p, v, k)
    const [x, z] = dirOf(k)
    return { x, z, corte, d: corte ? APOTHEM - (v?.def.kind === 'monte' ? 0.62 : 0.39) : APOTHEM }
  })
  const l = Math.hypot(b.x - a.x, b.z - a.z)
  const dx = (b.x - a.x) / l,
    dz = (b.z - a.z) / l
  const recta = l > 1.98
  const nx = recta ? dz : (a.x + b.x) / Math.hypot(a.x + b.x, a.z + b.z)
  const nz = recta ? -dx : (a.z + b.z) / Math.hypot(a.x + b.x, a.z + b.z)
  const retiro = recta ? 0.53 : 0.77
  const u = nx * retiro,
    v = nz * retiro
  const puntos = Array.from({ length: tramos + 1 }, (_, i) => {
    const inicio = i <= tramos / 2
    const lado = inicio ? a : b
    const t = (2 * (inicio ? i : tramos - i)) / tramos
    const r = 1 - t
    const control = (inicio ? -1 : 1) * (recta ? 0.65 : 0.52)
    const h = lado.d * r * r * r + (lado.d - 0.51) * 3 * r * r * t
    const curva = t * t * (3 - 2 * t)
    const x = lado.x * h + u * curva + dx * control * 3 * r * t * t
    const z = lado.z * h + v * curva + dz * control * 3 * r * t * t
    return { x, z, y: 0, dist: 0, ux: 0, uz: 0 }
  })
  for (let i = 1; i <= tramos; i++) {
    const q = puntos[i],
      prev = puntos[i - 1]
    q.dist = prev.dist + Math.hypot(q.x - prev.x, q.z - prev.z)
  }
  const largo = puntos[tramos].dist
  for (let i = 0; i <= tramos; i++) {
    const q = puntos[i]
    const prev = puntos[Math.max(0, i - 1)],
      sig = puntos[Math.min(tramos, i + 1)]
    const tx = i === 0 ? -a.x : i === tramos ? b.x : sig.x - prev.x
    const tz = i === 0 ? -a.z : i === tramos ? b.z : sig.z - prev.z
    const m = Math.hypot(tx, tz)
    q.ux = -tz / m
    q.uz = tx / m
    q.y = orilla + 0.077 * largo * Math.sin((Math.PI * q.dist) / largo) ** 2
  }
  return { cx, cz, puntos, bocas: [a, b], eje: Math.atan2(-nx, nz) }
}
type Traza = NonNullable<ReturnType<typeof trazarPaso>>

// Los vecinos que comparten el paso usan el mismo perfil transversal
// justo en la unión. En los demás bordes se conserva el relieve habitual.
export function cortePaso(traza: Traza, x: number, z: number) {
  const { puntos, bocas } = traza
  const margen = APOTHEM - Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * Math.sqrt(3) * 0.5)
  if (margen < 0.001) {
    for (const q of bocas)
      if (!q.corte && x * q.x + z * q.z > APOTHEM - 0.001) {
        const d = Math.abs(x * q.z - z * q.x)
        return { peso: 1 - suave((d - 0.278) / 0.55), piso: 0, reserva: d < 0.44 }
      }
    return { peso: 0, piso: 0, reserva: false }
  }
  let d2 = Infinity,
    piso = 0
  for (let i = 1; i < puntos.length; i++) {
    const a = puntos[i - 1],
      b = puntos[i]
    const dx = b.x - a.x,
      dz = b.z - a.z
    const t = Math.min(1, Math.max(0, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz)))
    const r = (x - a.x - t * dx) ** 2 + (z - a.z - t * dz) ** 2
    if (r < d2) {
      d2 = r
      piso = a.y - orilla + t * (b.y - a.y)
    }
  }
  const d = Math.sqrt(d2)
  const salida = bocas.some((q) => !q.corte && x * q.x + z * q.z > APOTHEM - 0.21)
  return { peso: (1 - suave((d - 0.278) / 0.55)) * (salida ? 1 : suave(margen / 0.2)), piso, reserva: d < 0.44 }
}

// Banquinas de piedra, ripio, hitos de nieve bicolores y barandas de
// troncos en la parte alta. Las bocas tienen el mismo ancho que la calle.
export function caminoCerro(g: BufferGeometry) {
  const traza: Traza | undefined = g.userData.cordillera?.traza
  if (!traza) return null
  const { cx, cz, puntos, bocas } = traza
  type Punto = [number, number, number]
  const pos: number[] = [],
    rgb: number[] = []
  const color = new Color()
  const cara = (tono: number, a: Punto, b: Punto, c: Punto, d: Punto) => {
    color.setHex(tono)
    for (const v of [a, b, c, a, c, d]) {
      pos.push(...v)
      rgb.push(color.r, color.g, color.b)
    }
  }
  const pie = (i: number, w: number, y = 0, t = 0): Punto => {
    const q = puntos[i]
    return [cx + q.x + q.ux * w + q.uz * t, q.y + y, cz + q.z + q.uz * w - q.ux * t]
  }
  const viga = (c: number, i: number, j: number, w: number, r: number, y: number, h: number, f = 0) => {
    const a = pie(i, w - r, y, -f),
      b = pie(i, w + r, y, -f),
      e = pie(j, w + r, y, f),
      d = pie(j, w - r, y, f)
    const k = pie(i, w - r, y + h, -f),
      l = pie(i, w + r, y + h, -f),
      m = pie(j, w + r, y + h, f),
      n = pie(j, w - r, y + h, f)
    cara(c, k, l, m, n)
    cara(c, a, b, l, k)
    cara(c, b, e, m, l)
    cara(c, e, d, n, m)
    cara(c, d, a, k, n)
  }
  const ripio = [0xf1bd78, 0xeab26e, 0xf2bc76, 0xecb771]
  for (let i = 0; i < tramos; i++) {
    const j = i + 1
    const a = pie(i, -ancho, -0.006),
      b = pie(i, ancho, -0.006),
      c = pie(j, ancho, -0.006),
      d = pie(j, -ancho, -0.006)
    cara(0xb48451, a, b, c, d)
    cara(ripio[j === tramos ? 0 : i % 4], pie(i, -0.128), pie(i, 0.128), pie(j, 0.128), pie(j, -0.128))
    cara(0x89614b, a, d, pie(j, -ancho, -0.08), pie(i, -ancho, -0.08))
    cara(0x89614b, c, b, pie(i, ancho, -0.08), pie(j, ancho, -0.08))
  }
  const exterior = puntos[tramos / 2].ux * puntos[tramos / 2].x + puntos[tramos / 2].uz * puntos[tramos / 2].z > 0 ? 1 : -1
  for (const i of [9, 11, 13, 15, 17, 19]) {
    viga(0x6c4225, i, i, 0.192 * exterior, 0.028, -0.08, 0.23, 0.026)
    if (i < 19) viga(0xb37139, i, i + 2, 0.192 * exterior, 0.024, 0.089, 0.049)
  }
  for (const i of [3, tramos - 3]) {
    viga(0x644d42, i, i, -0.2 * exterior, 0.044, -0.08, 0.14, 0.044)
    viga(0xfff4d7, i, i, -0.2 * exterior, 0.029, 0.06, 0.22, 0.029)
    viga(0xd94929, i, i, -0.2 * exterior, 0.03, 0.21, 0.08, 0.03)
  }
  for (const [k, boca] of bocas.entries())
    if (boca.corte) {
      const i = k === 0 ? 0 : tramos
      for (const w of [-0.14, 0.14]) viga(0x69432c, i, i, w, 0.025, -0.065, 0.235, 0.025)
      viga(0xc78a44, i, i, 0, 0.18, 0.1, 0.054, 0.025)
    }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3))
  geo.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  geo.computeVertexNormals()
  return geo
}
