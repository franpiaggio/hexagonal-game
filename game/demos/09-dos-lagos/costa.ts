import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { axialToWorld, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng, fbm, type Rng, valueNoise } from '../../src/shared/random.ts'

type Zona = 'bariloche' | 'lacar'
type Punto = [number, number, number]
const tau = 2 * Math.PI
const apotema = Math.sqrt(3)
const lago = -0.38
const muelle = -1.1
const saturar = (t: number) => Math.max(0, Math.min(1, t))
const suave = (t: number) => saturar(t) ** 2 * (3 - 2 * saturar(t))
const blanco = 0xfff5d9

// Un solo lote de caras planas, con colores lineales también en los degradados.
class Paisaje {
  pos: number[] = []
  rgb: number[] = []
  color = new Color()

  punto(p: Punto, color: number, luz: number) {
    this.pos.push(...p)
    const c = this.color.setHex(color)
    this.rgb.push(c.r * luz, c.g * luz, c.b * luz)
  }

  cara(t: number, a: Punto, b: Punto, c: Punto, luz = 1, alto = luz) {
    this.punto(a, t, luz)
    this.punto(b, t, luz)
    this.punto(c, t, alto)
  }

  plano(t: number, a: Punto, b: Punto, c: Punto, d: Punto, luz = 1) {
    this.cara(t, a, b, c, luz)
    this.cara(t, a, c, d, luz)
  }

  caja(t: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const l = x - w / 2,
      r = x + w / 2,
      a = z + d / 2,
      b = z - d / 2,
      u = y + h
    this.plano(t, [l, y, a], [r, y, a], [r, u, a], [l, u, a])
    this.plano(t, [r, y, a], [r, y, b], [r, u, b], [r, u, a])
    this.plano(t, [r, y, b], [l, y, b], [l, u, b], [r, u, b])
    this.plano(t, [l, y, b], [l, y, a], [l, u, a], [l, u, b])
    this.plano(t, [l, u, a], [r, u, a], [r, u, b], [l, u, b])
  }

  // Dos anillos desplazados dan volumen tanto al follaje como a los cantos rodados.
  copa(t: number, x: number, y: number, z: number, w: number, h: number, d: number, n = 5) {
    const punto = (i: number, alto: boolean): Punto => {
      const a = (tau * i) / n + (alto ? 0.48 : 0)
      const r = alto ? 0.83 : 1
      return [x + w * Math.sin(a) * r, y + (alto ? 0.72 : 0.31) * h, z + d * Math.cos(a) * r]
    }
    for (let i = 0; i < n; i++) {
      const a = punto(i, false),
        b = punto(i + 1, false),
        c = punto(i, true),
        e = punto(i + 1, true)
      this.cara(t, b, a, [x, y, z], 0.77, 0.38)
      this.cara(t, a, b, c, 0.8, 1.06)
      this.cara(t, e, c, b, 1.06, 0.8)
      this.cara(t, c, e, [x + 0.12 * w, y + h, z], 1.06, 1.23)
    }
  }

  construir() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.pos, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.rgb, 3))
    g.computeVertexNormals()
    return g
  }
}

function orilla(x: number, sur: boolean) {
  const curva = sur ? 0.52 * Math.sin(x * 0.48 + 0.24) + 0.21 * Math.cos(x * 0.86) : 0.086 * Math.cos(x * 1.8)
  const bahia = suave((Math.abs(x) - 8) / 17) * (3.8 + 2.8 * Math.cos(0.43 * x))
  return (sur ? 2.88 : 2.56) + curva + bahia
}

function altura(x: number, z: number, sur: boolean) {
  const lado = suave((Math.abs(x) - 8.72) / 14)
  const fondo = suave((-z - 11.1) / 12)
  const pliegue = fbm(x * 0.116, z * 0.14, sur ? 78 : 351)
  const loma = (lado * 4.9 + fondo * 1.15) * (0.33 + pliegue * 0.96) * suave((0.8 - z) / 8)
  const fin = orilla(x, sur)
  const playa = saturar((z - 2.01) / (fin - 2.01))
  return -0.075 + loma + (lago + 0.075) * playa - Math.max(z - fin, 0) * 0.68
}

// Las filas junto al lago siguen la curva de la playa. El apoyo entero del
// Mapa queda plano. Las últimas filas regresan al agua detrás de las lomas.
function suelo(m: Paisaje, sur: boolean) {
  const xs = []
  for (let i = -46; i <= 46; i++) xs.push((i * apotema) / 4 + Math.sign(i) * Math.max(0, Math.abs(i) - 24) * 0.67)
  const filas = [-34, -30, -28, -26, -24, -22, -20, -18, -16, -14, -12, -11.1, -10, -8, -6, -4, -2, -1, 0, 1, 1.55, 2.01]
  const tintes = sur ? [0x859448, 0xbfba5b, 0xcfa055] : [0x40794d, 0x81ae4f, 0xc5ca5d]
  const pigmento = new Color()
  const vertices = xs.map((x) => {
    const fin = orilla(x, sur)
    return [...filas, ...[0.3, 0.72, 0.92, 1].map((t) => 2.01 + (fin - 2.01) * t)].map((z, fila) => {
      const erosion = valueNoise(x * 0.31, z * 0.31, 971)
      const col = pigmento.setHex(tintes[0]).lerp(new Color(tintes[1]), erosion)
      col.lerp(new Color(tintes[2]), suave((z + 4) / 5) * 0.66)
      if (z >= 1) col.lerp(new Color(sur ? 0xf1c684 : 0xcdaf8a), suave((z - 1) / 0.8))
      if (fila >= filas.length + 1) col.lerp(new Color(sur ? 0xce9563 : 0x736e66), fila === filas.length + 1 ? 0.36 : 0.82)
      const y = altura(x, z, sur) - 8 * (suave((Math.abs(x) - 29) / 5) + suave((-z - 28) / 6))
      return { p: [x, y, z] as Punto, t: col.getHex(), luz: 0.88 + valueNoise(1.8 * x, 1.8 * z, 75) * 0.22 }
    })
  })
  for (let i = 1; i < xs.length; i++) {
    for (let j = 1; j < vertices[i].length; j++) {
      const a = vertices[i - 1][j],
        b = vertices[i][j],
        c = vertices[i][j - 1],
        d = vertices[i - 1][j - 1]
      for (const v of [a, b, c, a, c, d]) m.punto(v.p, v.t, v.luz)
    }
  }
}

const pinos = [0x145849, 0x156350, 0x235e3e, 0x358044, 0x408842, 0x226949]
const coihues = [0x5f9c39, 0x91b747, 0xa5c844, 0x609c48, 0x467f36]
const lengas = [0xa53729, 0xdb5425, 0xe16a29, 0xf09a29, 0xe8b333, 0xb74826]

// Talud bajo en el contorno exacto de las 18 Celdas. Las dos aristas
// incidentes aportan su normal para que el talud cierre también en las puntas.
function margen(m: Paisaje, sur: boolean, rng: Rng) {
  type Vertice = { x: number; z: number; dx: number; dz: number }
  const mapa = new Map<string, Vertice>()
  const tramos: [Vertice, Vertice][] = []
  const dentro = ({ q, r }: Axial) => r >= 0 && r <= 3 && Math.abs(q + r / 2) <= 2
  for (let r = 0; r < 4; r++)
    for (let q = -4; q <= 2; q++) {
      if (!dentro({ q, r })) continue
      const [cx, cz] = axialToWorld(q, r, 2)
      for (let k = 0; k < 6; k++) {
        if (dentro(neighbor({ q, r }, k))) continue
        const angulo = (k * tau) / 6
        const extremo = (a: number) => {
          const x = cx + 2 * Math.cos(a),
            z = cz - 2 * Math.sin(a)
          const key = Math.round(x / apotema) + ',' + Math.round(z)
          const p = mapa.get(key) ?? { x, z, dx: 0, dz: 0 }
          p.dx += Math.cos(angulo)
          p.dz -= Math.sin(angulo)
          mapa.set(key, p)
          return p
        }
        tramos.push([extremo(angulo - tau / 12), extremo(angulo + tau / 12)])
      }
    }
  for (const [a, b] of tramos) {
    const punto = (u: number, d: number): Punto => {
      const x = (a.x + d * a.dx) * (1 - u) + (b.x + d * b.dx) * u
      const z = (a.z + d * a.dz) * (1 - u) + (b.z + d * b.dz) * u
      const y = d === 0 ? (fbm(x * 0.45, z * 0.45, 3) - 0.5) * 0.08 - 0.002 : -0.084
      return [x, y, z]
    }
    const frente = a.z >= 1 && b.z >= 1
    const tinte = frente ? 0xbec368 : sur ? 0x9ea247 : 0x82ad4d
    for (let i = 0; i < 10; i++) {
      const u = i / 10,
        v = (i + 1) / 10
      m.plano(tinte, punto(u, 0), punto(u, 0.131), punto(v, 0.131), punto(v, 0))
      if (frente || rng() > 0.59) continue
      const [x, y, z] = punto(u, 0.33 + rng() * 0.31)
      const r = 0.084 + 0.21 * rng()
      m.copa(rng.pick(sur ? lengas : coihues), x, y - 0.046, z, r, r * 1.72, r * 0.88, 4)
    }
  }
}

function arbol(m: Paisaje, x: number, y: number, z: number, h: number, sur: boolean, rng: Rng) {
  const pino = rng.chance(sur ? 0.29 : 0.77)
  const ancho = (pino ? 0.195 : 0.29) * h * (0.9 + 0.36 * rng())
  const color = rng.pick(pino ? pinos : sur ? lengas : coihues)
  const base = y - 0.11 * h
  const palo = h * 0.036
  for (const i of [0, 1]) {
    const a = palo * (1 - i),
      b = palo * i
    m.plano(
      0x513b2f,
      [x - a, base, z - b],
      [x + a, base, z + b],
      [x + a * 0.56, y + 0.59 * h, z + b * 0.56],
      [x - a * 0.56, y + 0.59 * h, z - b * 0.56],
    )
  }
  if (!pino) {
    m.copa(color, x, y + h * 0.19, z, ancho, h * 0.81, ancho * 0.89)
    if (z > -13) m.copa(color, x + ancho * 0.56, y + h * 0.25, z + ancho * 0.46, ancho * 0.65, h * 0.48, ancho * 0.68, 4)
    return
  }
  const fase = rng() * tau
  for (let j = 0; j < 3; j++) {
    const w = ancho * (1 - 0.176 * j)
    const bajo = y + (0.16 + 0.197 * j) * h
    const punta: Punto = [x, y + (0.61 + 0.195 * j) * h, z]
    const rama = (k: number): Punto => {
      const a = fase + (k * tau) / 6 + 0.42 * j
      return [x + w * Math.sin(a), bajo + 0.045 * h * (k % 2), z + w * Math.cos(a)]
    }
    for (let k = 0; k < 6; k++) m.cara(color, rama(k), rama(k + 1), punta, 0.57 + j * 0.13, 1.06 + j * 0.16)
  }
}

function bosque(m: Paisaje, sur: boolean, rng: Rng) {
  // Parches tupidos en los dos flancos. En el valle central queda una
  // ventana baja, con copas que nunca superan los tres metros del modelo.
  for (let fila = 0; fila < 24; fila++) {
    for (let col = 0; col < 49; col++) {
      const x = (col - 24 + rng() * 0.8 - 0.4) * 1.15
      const z = 0.33 - (fila + rng() * 0.8) * 1.14
      const lateral = Math.abs(x)
      if (lateral < 9.11 && z > -11.56) continue
      const claro = valueNoise(0.24 * x, 0.22 * z, 358)
      if (rng() > 0.84 + claro * 0.3 - (claro < 0.24 ? 0.61 : 0)) continue
      const y = altura(x, z, sur)
      const borde = Math.max(lateral - 8.67, -z - 11)
      const h = Math.min(1.26 + 1.51 * rng() + claro * 0.72, 2.97 - y + 6 * suave((lateral - 7.9) / 9), borde * 2.15)
      arbol(m, x, y, z, h, sur, rng)
    }
  }
}

function orillas(m: Paisaje, sur: boolean, rng: Rng) {
  // Líneas de espuma discontinuas que siguen la misma curva que la playa.
  for (let i = 0; i < 122; i++) {
    const x = (i - 61) * 0.235
    if (Math.abs(x - muelle) < 0.69) continue
    const ola = rng() * 0.36 + 0.052
    const largo = 0.11 + rng() * 0.44
    const punto = (u: number, d: number): Punto => [x + u, lago + 0.013, orilla(x + u, sur) + ola + d]
    m.plano(0xe3f1db, punto(0, 0), punto(largo * 0.38, 0.042), punto(largo, 0), punto(largo * 0.39, -0.012))
    for (let j = 0; j < 3; j++) {
      const a = x + rng() * 0.26
      const z = orilla(a, sur) - rng() * (sur ? 0.26 : 0.31) + 0.043
      const r = 0.025 + rng() ** 3 * 0.107
      const centro = altura(a, z, sur)
      const tinte = rng.pick([0xdbba96, 0x9b7763, 0xad9890, 0x6f665e, 0x6e7576, 0xb39174])
      const p: Punto = [a, centro + r * 0.65, z]
      const borde = (k: number): Punto => [a + r * Math.sin((k * tau) / 5), centro - r * 0.37, z + r * 0.77 * Math.cos((k * tau) / 5)]
      for (let k = 0; k < 5; k++) m.cara(tinte, borde(k), borde(k + 1), p, 0.74, 1.16)
    }
  }
}

function paseo(m: Paisaje, rng: Rng) {
  const piedra = [0xa39082, 0xc8b297, 0x928075, 0xb5a28a, 0x806e66]
  const hierro = 0x253942
  for (const [inicio, fin] of [
    [-10.2, muelle - 0.68],
    [muelle + 0.68, 10.2],
  ]) {
    const x = (inicio + fin) / 2
    const w = fin - inicio
    m.caja(0xc9ae89, x, -0.094, 1.68, w, 0.034, 1.05)
    m.caja(0x5c524f, x, -0.33, 2.098, w, 0.27, 0.18)
    // Hiladas de lajas trabadas y albardilla de piedra clara.
    for (let i = 0; i < 4; i++) {
      let a = inicio
      while (a < fin) {
        const b = Math.min(fin, a + 0.14 + rng() * 0.24)
        if (i === 3) m.caja(0xdfc8a8, (a + b) / 2, -0.065, 2.145, b - a - 0.003, 0.052, 0.218)
        else {
          const y = -0.31 + i * 0.083
          const z = 2.194 + rng() * 0.014
          m.plano(rng.pick(piedra), [a, y, z], [b - 0.009, y, z], [b - 0.009, y + 0.076, z], [a, y + 0.076, z])
        }
        a = b
      }
    }
    for (let a = inicio + 0.3; a < fin; a += 0.41) m.caja(0xb29b80, a, -0.061, 1.62, 0.012, 0.003, 0.853)
  }
  // Los bancos y las farolas aprovechan las entradas entre puntas del frente de Celdas.
  for (const x of [-8.5, -5.14, -2.14, 0.46, 3.91, 7.39]) {
    const z = 2.025
    m.caja(hierro, x, -0.07, z, 0.115, 0.16, 0.115)
    m.caja(hierro, x, 0.082, z, 0.042, 0.67, 0.042)
    m.caja(0xb38c54, x, 0.627, z, 0.073, 0.048, 0.073)
    m.caja(hierro, x, 0.706, z, 0.148, 0.036, 0.148)
    m.caja(0xffc35f, x, 0.739, z, 0.113, 0.151, 0.113)
    m.caja(hierro, x, 0.884, z, 0.196, 0.034, 0.196)
    for (const a of [-1, 1]) {
      m.caja(hierro, x + a * 0.057, 0.74, z + 0.058, 0.012, 0.15, 0.012)
      m.cara(hierro, [x - 0.098, 0.918, z + a * 0.098], [x + 0.098, 0.918, z + a * 0.098], [x, 1.011, z])
      m.cara(hierro, [x + a * 0.098, 0.918, z - 0.098], [x + a * 0.098, 0.918, z + 0.098], [x, 1.011, z])
    }
  }
  for (const x of [-4.8, 1.66, 5.12]) {
    for (const t of [-1, 1]) {
      m.caja(hierro, x + t * 0.246, -0.06, 1.79, 0.046, 0.164, 0.17)
      m.caja(hierro, x + t * 0.246, 0.065, 1.684, 0.036, 0.2, 0.036)
    }
    for (let i = 0; i < 3; i++) {
      m.caja(0xae592e, x, 0.096, 1.702 + i * 0.079, 0.71, 0.032, 0.071)
      m.caja(0xc57740, x, 0.137 + i * 0.052, 1.68, 0.71, 0.044, 0.033)
    }
  }
  for (const x of [-7.77, -4.11, -2.53, 0.96, 2.59, 5.92, 8.05]) {
    m.caja(0x986950, x, -0.06, 1.945, 0.56, 0.117, 0.198)
    m.caja(0xc78e6d, x, 0.043, 1.945, 0.591, 0.033, 0.22)
    for (let j = -2; j <= 2; j++) {
      const a = x + 0.098 * j
      m.copa(0x44782e, a, 0.047, 1.949, 0.089, 0.136, 0.086, 4)
      m.copa(rng.pick([0xff5330, 0xffc537, blanco, 0xe63843]), a + 0.021, 0.132, 1.976, 0.061, 0.078, 0.058, 4)
    }
  }
  // Dos pabellones celestes y blancos, con las franjas plegadas por el viento.
  for (const x of [-5.98, 6.06]) {
    m.caja(hierro, x, -0.06, 2.045, 0.041, 1.74, 0.041)
    m.copa(0xffc555, x, 1.656, 2.045, 0.043, 0.078, 0.043)
    const punta = (u: number, v: number): Punto => [
      x + u * 0.64,
      1.608 - v * 0.342 - 0.084 * u + 0.029 * Math.sin(8 * u),
      2.045 + 0.076 * Math.sin(10 * u),
    ]
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 3; j++) {
        const a = i / 8,
          b = (i + 1) / 8,
          c = j / 3,
          d = (j + 1) / 3
        m.plano(j === 1 ? blanco : 0x5ebceb, punta(a, d), punta(b, d), punta(b, c), punta(a, c))
      }
    m.copa(0xffb428, x + 0.32, 1.323, 1.992, 0.036, 0.071, 0.021)
  }
}

function playa(m: Paisaje) {
  for (const [x, z, t] of [
    [-8.32, 1.876, 0x1d96a6],
    [-5.25, 1.708, 0xef5b34],
    [1.87, 1.738, 0xf0a520],
    [5.38, 1.684, 0xd74531],
    [8.69, 1.76, 0x198a8c],
  ]) {
    const r = 0.427
    m.caja(0xb88451, x, -0.09, z, 0.032, 0.82, 0.032)
    const panel = (k: number, q: number, y: number): Punto => [
      x + r * q * Math.sin((k * tau) / 12),
      y,
      z + r * q * Math.cos((k * tau) / 12),
    ]
    for (let k = 0; k < 12; k++) {
      const color = k % 2 ? t : blanco
      m.cara(color, panel(k, 0.48, 0.67), panel(k + 1, 0.48, 0.67), [x, 0.73, z])
      m.plano(color, panel(k, 1, 0.523), panel(k + 1, 1, 0.523), panel(k + 1, 0.48, 0.67), panel(k, 0.48, 0.67))
      m.cara(color, panel(k, 1, 0.523), panel(k + 0.5, 0.967, 0.47), panel(k + 1, 1, 0.523))
    }
    m.caja(t, x + 0.27, -0.074, z + 0.09, 0.29, 0.014, 0.4)
    for (const s of [-1, 1]) m.caja(blanco, x + 0.27, -0.062, z + 0.09 + s * 0.148, 0.29, 0.005, 0.024)
  }
  for (const [x, z, t] of [
    [-4.18, 2.346, 0xe14827],
    [2.91, 2.553, 0xf8ab18],
    [4.39, 2.315, 0x0697a6],
  ]) {
    const punto = (u: number, v: number, h: number): Punto => {
      const a = x + u * 0.677,
        b = z + v * 0.137 + 0.09 * u
      return [a, altura(a, b, true) + h + u * u * 0.057, b]
    }
    for (let j = 0; j < 10; j++) {
      const a = j / 5 - 1,
        b = (j + 1) / 5 - 1
      const ancho = (u: number) => 1 - u ** 2
      for (const lado of [-1, 1]) {
        const l = ancho(a) * lado,
          r = ancho(b) * lado
        m.plano(t, punto(a, l, 0.076), punto(b, r, 0.076), punto(b, 0, 0.119), punto(a, 0, 0.119))
        m.plano(t, punto(a, 0, -0.035), punto(b, 0, -0.035), punto(b, r, 0.076), punto(a, l, 0.076))
      }
    }
    m.copa(0x263641, x, altura(x, z, true) + 0.081, z, 0.198, 0.071, 0.081, 8)
  }
}

export function costa(zona: Zona): BufferGeometry {
  const sur = zona === 'lacar'
  const rng = createRng(sur ? 718 : 452)
  const m = new Paisaje()
  suelo(m, sur)
  bosque(m, sur, rng)
  orillas(m, sur, rng)
  if (sur) playa(m)
  else paseo(m, rng)
  margen(m, sur, rng)
  // El lago está pintado en una segunda pasada. No proyectar fondo seco
  // por delante de su reflejo, ni siquiera desde el ángulo más bajo.
  const bruma = new Color(sur ? 0x788783 : 0x5d8782)
  for (let i = 0; i < m.pos.length; i += 3) {
    m.pos[i + 1] = Math.max(lago, m.pos[i + 1])
    const d = suave((-m.pos[i + 2] - 8) / 19) * 0.64
    m.rgb[i] += d * (bruma.r - m.rgb[i])
    m.rgb[i + 1] += d * (bruma.g - m.rgb[i + 1])
    m.rgb[i + 2] += d * (bruma.b - m.rgb[i + 2])
  }
  return m.construir()
}
