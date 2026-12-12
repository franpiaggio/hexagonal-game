import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { axialToWorld, neighbor } from '../../src/shared/hex.ts'
import { createRng, valueNoise } from '../../src/shared/random.ts'
import type { Placed, Board } from '../05-juego/rules.ts'
import { APOTHEM, R, dirOf } from '../05-juego/terrain.ts'
import { NIVEL_LAGO } from './agua.ts'
import { patronDe, salidasDe, uneAgua } from './conexiones.ts'
import { cauces } from './mixtas.ts'

type Eje = { x: number; z: number; dx: number; dz: number; inv: number }
type Punto = [x: number, y: number, z: number]
const unidad = (t: number) => Math.min(1, Math.max(0, t))
const mascara = (lados: number[]) => lados.reduce((m, l) => m | (1 << l), 0)
const trazas = new Map<number, Eje[]>()

// El trazo depende sólo de las bocas. Al sumar un vecino la vertiente se
// prolonga hasta su paso, manteniendo las copas y el sotobosque en su lugar.
function traza(lados: number[], cerrados = 0) {
  const m = mascara(lados) | (cerrados << 6)
  const previa = trazas.get(m)
  if (previa) return previa
  const ejes: Eje[] = []
  const add = (x: number, z: number, u: number, v: number) => {
    const dx = u - x,
      dz = v - z
    ejes.push({ x, z, dx, dz, inv: 1 / (dx * dx + dz * dz) })
  }
  const orden = lados.slice().sort((a, b) => a - b)
  const [i, j] = orden
  if (orden.length === 2) {
    const [ax, az] = dirOf(i),
      [bx, bz] = dirOf(j)
    const apertura = Math.abs(i - j) === 3 ? 0.23 : 0.14
    const mano = (i + j) % 2 ? 1 : -1
    const ancho = Math.hypot(az - bz, ax - bx)
    const curva = (t: number) => {
      const v = 1 - t
      const a = APOTHEM * v * v * (v + 1.12 * t)
      const b = APOTHEM * t * t * (t + 1.12 * v)
      const giro = (mano * apertura * Math.sin(Math.PI * t) ** 2 * Math.cos(2 * Math.PI * t + i * 2.3 + j * 1.7)) / ancho
      return [ax * a + bx * b + (az - bz) * giro, az * a + bz * b + (bx - ax) * giro]
    }
    const inicio = cerrados & (1 << i) ? 3 : 0
    const fin = cerrados & (1 << j) ? 17 : 20
    let [x, z] = curva(inicio / 20)
    for (let k = inicio + 1; k <= fin; k++) {
      const [u, v] = curva(k / 20)
      add(x, z, u, v)
      x = u
      z = v
    }
  } else {
    for (const lado of orden) {
      const [nx, nz] = dirOf(lado)
      const fin = cerrados & (1 << lado) ? 7 : 10
      let x = 0,
        z = 0
      for (let k = 1; k <= fin; k++) {
        const t = k / 10,
          d = t * APOTHEM
        const u = 0.136 * Math.sin(Math.PI * t) ** 2 * Math.sin(4 * t + lado * 1.83)
        const a = nx * d - nz * u,
          b = nz * d + nx * u
        add(x, z, a, b)
        x = a
        z = b
      }
    }
  }
  trazas.set(m, ejes)
  return ejes
}

function distancia(x: number, z: number, ejes: Eje[]) {
  let d = Infinity
  for (const e of ejes) {
    const u = x - e.x,
      v = z - e.z
    const t = unidad((u * e.dx + v * e.dz) * e.inv)
    d = Math.min(d, (u - e.dx * t) ** 2 + (v - e.dz * t) ** 2)
  }
  return Math.sqrt(d)
}

export function distanciaArroyo(x: number, z: number, lados: number[]) {
  return lados.length ? distancia(x, z, traza(lados)) : Infinity
}

type Muestra = { x: number; y: number; z: number; d: number; profundidad: number; turba: number }
type Pozas = (x: number, z: number) => number
const vertiente = new Color(0x81e8d1)
const turquesa = new Color(0x07b7cb)
const hondo = new Color(0x1068ac)
const petroleo = new Color(0x123d57)
const aguaMansa = new Color(0x3c817b)
const ocre = new Color(0xb97839)
const orilla = new Color(0xe6c99d)
const barro = new Color(0x885e50)
const reflejo = new Color(0xe4fff7)
const lajas = [0x736978, 0xae9482, 0x917969, 0x85888b, 0xbaad95].map((hex) => new Color(hex))
const ancho = 0.18
const ripio = 0.078
const altura = 0.012

// Recortar las caras de la propia ladera contra la línea de agua. El
// agua y la grava tocan el mismo relieve incluso al pie de un Cerro.
function recorte(poligono: Muestra[], limite: number, interior: boolean) {
  const r: Muestra[] = []
  let a = poligono[poligono.length - 1]
  for (const b of poligono) {
    if (a.d < limite !== b.d < limite) {
      const t = (limite - a.d) / (b.d - a.d)
      r.push({
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        z: a.z + (b.z - a.z) * t,
        d: limite,
        profundidad: a.profundidad + (b.profundidad - a.profundidad) * t,
        turba: a.turba + (b.turba - a.turba) * t,
      })
    }
    if (b.d < limite === interior) r.push(b)
    a = b
  }
  return r
}

export function arroyo(p: Placed, board: Board, g: BufferGeometry, pozas: Pozas): BufferGeometry
export function arroyo(p: Placed, board: Board, g: BufferGeometry): BufferGeometry | null
export function arroyo(p: Placed, board: Board, g: BufferGeometry, pozas?: Pozas): BufferGeometry | null {
  if (!pozas && p.def.kind !== 'bosque') return null
  const lados = pozas ? salidasDe(p) : cauces(p, board)
  if (!pozas && !lados.length) return null
  const fija = patronDe(p) !== undefined
  const [cx, cz] = axialToWorld(p.cell.q, p.cell.r, R)
  const brazos = lados.map((lado) => {
    const vecino = board.get(neighbor(p.cell, lado))
    // Las salidas fijas se ven hasta la arista en la Mano y en una
    // frontera libre. Si se tapa una, queda una vertiente dentro de la
    // ficha. Los Mapas anteriores conservan sus afluentes automáticos.
    const activo = fija
      ? !vecino || uneAgua(p, vecino, lado)
      : vecino?.def.kind === 'lago' || !!(vecino?.def.kind === 'bosque' && cauces(vecino, board).includes((lado + 3) % 6))
    const lago = activo && vecino?.def.kind === 'lago'
    const [nx, nz] = dirOf(lado)
    return { lado, lago, activo, nx, nz, labio: new Map<number, Muestra>() }
  })
  const topes = mascara(brazos.filter((b) => !b.activo).map((b) => b.lado))
  const ejes = traza(lados, topes)
  const xyz: number[] = [],
    rgb: number[] = []
  const color = new Color()
  const rng = createRng(Math.imul(p.def.id + 17, 0xb61c4e41))
  function vertice(v: Punto, c: Color, luz = 1) {
    xyz.push(v[0] + cx, v[1], v[2] + cz)
    rgb.push(c.r * luz, c.g * luz, c.b * luz)
  }
  function pintar(v: Muestra, agua: boolean) {
    const { x, y, z, d } = v
    const borde = unidad(d / ripio)
    const ruido = valueNoise((x + cx) * 5.2, (z + cz) * 6.9, 972)
    if (agua)
      color
        .copy(vertiente)
        .lerp(turquesa, unidad(-d * 15))
        .lerp(hondo, unidad((-d - 0.05) * 8))
        .lerp(petroleo, v.profundidad)
        .lerp(aguaMansa, v.turba * (1 - v.profundidad) * 0.64)
    else
      color
        .copy(barro)
        .lerp(orilla, 0.32 + ruido * 0.5)
        .lerp(ocre, v.turba)
    vertice([x, y + altura - borde * (altura + 0.001), z], color, agua ? 0.87 + ruido * 0.34 : 1.04 - borde * 0.42)
    for (const boca of brazos) {
      if (!boca.lago || Math.abs(x * boca.nx + z * boca.nz - APOTHEM) > 0.00001) continue
      const u = z * boca.nx - x * boca.nz
      boca.labio.set(Math.round(u * 1000), v)
    }
  }
  function superficie(v: Muestra[], agua: boolean) {
    for (let i = 1; i + 1 < v.length; i++) {
      pintar(v[0], agua)
      pintar(v[i], agua)
      pintar(v[i + 1], agua)
    }
  }
  function piedra({ x, y, z }: Muestra) {
    const r = 0.044 + rng() ** 2 * 0.076
    const c = rng.pick(lajas)
    const giro = rng() * Math.PI
    const base = (k: number): Punto => {
      const a = giro + k * Math.PI * 0.4
      return [x + Math.cos(a) * r, y - 0.011, z + Math.sin(a) * r * 0.83]
    }
    const cima: Punto = [x - r * 0.22, y + r * 0.96, z + r * 0.12]
    for (let i = 0; i < 5; i++) {
      vertice(base(i), c, 0.72)
      vertice(cima, c, 1.38)
      vertice(base(i + 1), c, 0.72)
    }
  }
  const pos = g.getAttribute('position')
  const index = g.getIndex()!
  const muestras: Muestra[] = []
  const piedras: Muestra[] = []
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) - cx,
      z = pos.getZ(i) - cz
    const y = pos.getY(i)
    const borde = Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * Math.sqrt(3) * 0.5)
    // buildTile extiende ligeramente su malla para cubrir juntas. Ambos
    // arroyos usan la arista matemática como labio de salida común.
    if (borde > APOTHEM) {
      x *= APOTHEM / borde
      z *= APOTHEM / borde
    }
    const ruido = valueNoise((x + cx) * 2.1, (z + cz) * 2.6, 85)
    let d = distancia(x, z, ejes) - ancho - (ruido - 0.5) * 0.088
    if (lados.length === 1) d = Math.min(d, Math.hypot(x, z) - 0.29 - (ruido - 0.5) * 0.12)
    for (const { nx, nz, activo } of brazos) {
      const u = x * nx + z * nz,
        t = z * nx - x * nz
      if (activo && u > APOTHEM - 0.13) d = Math.abs(t) - ancho
      if (!activo && u > 0.78) d = Math.min(d, Math.hypot(u - 1.23, t) - 0.25 - (ruido - 0.5) * 0.1)
    }
    // Los charcos de turba se funden con los brazos en una sola malla.
    // Una franja seca los mantiene dentro de su Celda incluso si un
    // meandro se acerca a una arista sin salida.
    const poza = pozas ? Math.max(pozas(x, z), borde - (APOTHEM - 0.21)) : 0
    if (pozas) d = Math.min(d, poza)
    const v = {
      x,
      y,
      z,
      d,
      profundidad: unidad(-poza * 5),
      turba: pozas ? unidad((APOTHEM - borde - 0.04) * 3) * 0.8 : 0,
    }
    muestras.push(v)
    if (borde < APOTHEM - 0.16 && d > -0.043 && d < 0.072 && rng.chance(0.098)) piedras.push(v)
  }
  for (let i = 0; i < index.count; i += 3) {
    const a = muestras[index.getX(i)],
      b = muestras[index.getX(i + 1)],
      c = muestras[index.getX(i + 2)]
    const min = Math.min(a.d, b.d, c.d)
    if (min >= ripio) continue
    const max = Math.max(a.d, b.d, c.d)
    const cara = [a, b, c]
    if (min < 0) superficie(max < 0 ? cara : recorte(cara, 0, true), true)
    if (max > 0) {
      const franja = max < ripio ? cara : recorte(cara, ripio, true)
      superficie(min >= 0 ? franja : recorte(franja, 0, false), false)
    }
    // Filetes de espuma en los rápidos, sobre la misma cara mojada.
    if (max < -0.038 && rng.chance(0.12)) {
      const brillo = (u: number, v: number) => {
        const w = 1 - u - v
        vertice([a.x * u + b.x * v + c.x * w, a.y * u + b.y * v + c.y * w + altura + 0.005, a.z * u + b.z * v + c.z * w], reflejo)
      }
      brillo(0.95, 0.025)
      brillo(0.02, 0.95)
      brillo(0.28, 0.41)
    }
  }
  for (const v of piedras) piedra(v)

  // El corte vertical de la Celda queda cubierto por una caída corta.
  // Los labios se ensanchan al desembocar en el agua quieta del Lago.
  for (const { labio, nx, nz } of brazos) {
    if (!labio.size) continue
    const fila = Array.from(labio.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([, v]) => v)
    const punto = (v: Muestra, t: number): Punto => {
      const lateral = v.z * nx - v.x * nz
      const anchoBoca = lateral * (1 + 0.38 * t)
      const r = APOTHEM + 0.32 * t
      const y = v.y + altura - unidad(v.d / ripio) * (altura + 0.001)
      return [nx * r - nz * anchoBoca, y + (NIVEL_LAGO - 0.007 - y) * t ** 1.3, nz * r + nx * anchoBoca]
    }
    for (let i = 1; i < fila.length; i++) {
      const a = fila[i - 1],
        b = fila[i]
      const seco = Math.max(a.d, b.d) > 0.0001
      const tono = seco ? barro : Math.abs(a.d + b.d) < 0.19 ? vertiente : turquesa
      const pasos = [0, 0.2, 0.75, 1]
      for (let j = 1; j < pasos.length; j++) {
        const t = pasos[j - 1],
          u = pasos[j]
        const tinte = !seco && j === 3 ? reflejo : tono
        const p = punto(a, t),
          q = punto(b, t),
          r = punto(a, u),
          s = punto(b, u)
        for (const v of [p, q, r, q, s, r]) vertice(v, tinte)
      }
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  geo.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  geo.computeVertexNormals()
  return geo
}
