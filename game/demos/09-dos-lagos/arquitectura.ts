import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import type { Edificio, Barrio } from './barrios.ts'
import { hosteria } from '../08-bahia/hosteria.ts'

type Zona = 'bariloche' | 'lacar'
type Punto = [number, number, number]
const marco = 0x493127,
  viga = 0x68432d,
  cipres = 0xb37442,
  luz = 0xffbe53,
  vidrio = 0x345159,
  marfil = 0xffe6bc
const laja = [0x988880, 0x857770, 0xb5a28b, 0x726863, 0xbda588, 0x786f6a, 0xa49381]
const paleta = {
  bariloche: {
    muro: [0xa5673f, 0xc68850, 0x89482d, 0xffe2b9, 0x945831],
    techo: [0x9d4032, 0x674639, 0x585861, 0x346461, 0x894331],
  },
  lacar: {
    muro: [0xbd7646, 0xe3a763, 0x995338, 0xf6dcb5, 0x8c5838],
    techo: [0xd54226, 0xaf3420, 0x317064, 0x37605b, 0xad5037],
  },
}
const colores = new Map<number, Color>()
function color(c: number) {
  let v = colores.get(c)
  if (!v) colores.set(c, (v = new Color(c)))
  return v
}

// Construimos en el marco local de cada solar. Las casas individuales
// miran a la plaza (+Z), las alas apuntan hacia su medianera compartida.
class Taller {
  pos: number[] = []
  rgb: number[] = []
  bocas: Punto[] = []
  private cos: number
  private sin: number
  private x: number
  private z: number
  constructor(e: Edificio) {
    const a = e.ala?.angle ?? e.casa.angle
    const planta = e.retiroVial ? 0.8 : 1
    this.cos = Math.cos(a) * planta
    this.sin = Math.sin(a) * planta
    this.x = e.x
    this.z = e.z
  }
  punto(x: number, y: number, z: number): Punto {
    return [this.x + this.cos * x + this.sin * z, y, this.z + this.cos * z - this.sin * x]
  }
  cara(t: number, a: Punto, b: Punto, c: Punto, d?: Punto) {
    const rgb = color(t)
    for (const p of d ? [a, b, c, a, c, d] : [a, b, c]) {
      this.pos.push(...this.punto(...p))
      this.rgb.push(rgb.r, rgb.g, rgb.b)
    }
  }
  caja(t: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const l = x - w / 2,
      r = x + w / 2,
      b = z - d / 2,
      f = z + d / 2,
      lo = y - h / 2,
      hi = y + h / 2
    this.cara(t, [l, lo, f], [r, lo, f], [r, hi, f], [l, hi, f])
    this.cara(t, [r, lo, b], [l, lo, b], [l, hi, b], [r, hi, b])
    this.cara(t, [r, lo, f], [r, lo, b], [r, hi, b], [r, hi, f])
    this.cara(t, [l, lo, b], [l, lo, f], [l, hi, f], [l, hi, b])
    this.cara(t, [l, hi, f], [r, hi, f], [r, hi, b], [l, hi, b])
    this.cara(t, [l, lo, b], [r, lo, b], [r, lo, f], [l, lo, f])
  }
  terminar() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.pos, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.rgb, 3))
    g.userData.chimneys = this.bocas
    g.computeVertexNormals()
    return g
  }
}
type Panel = (c: number, left: number, bottom: number, right: number, top: number, out: number) => void
function fachada(b: Taller, lateral: boolean, plane: number): Panel {
  const s = Math.sign(plane)
  const p = (x: number, y: number, z: number): Punto => (lateral ? [plane + z * s, y, -x * s] : [x * s, y, plane + z * s])
  return (c, x, y, r, t, out) => b.cara(c, p(x, y, out), p(r, y, out), p(r, t, out), p(x, t, out))
}

// Hiladas con juntas alternadas. Se reservan unos milímetros de relieve
// entre la piedra, el marco y el vidrio para no hacer parpadear las caras.
function piedra(p: Panel, l: number, r: number, bajo: number, alto: number, n: number) {
  const step = (alto - bajo) / n
  for (let j = 0; j < n; j++) {
    const y = bajo + j * step
    let x = l,
      i = 0
    while (x < r - 0.006) {
      const ancho = i === 0 && j % 2 ? 0.073 : 0.111 + 0.022 * ((3 * i + j) % 4)
      const fin = r - x - ancho < 0.045 ? r : x + ancho
      p(laja[(j * 3 + i * 5) % laja.length], x + 0.003, y + 0.003, fin - 0.003, y + step - 0.003, 0.003)
      x = fin
      i++
    }
  }
}

function ventana(p: Panel, x: number, y: number, w: number, h: number, t: number, claro: boolean) {
  const l = x - w / 2,
    r = x + w / 2,
    hi = y + h / 2,
    lo = y - h / 2
  p(marco, l - 0.022, lo - 0.022, r + 0.022, hi + 0.022, 0.007)
  p(t, l, lo, r, hi, 0.011)
  const c = claro ? marfil : cipres
  p(c, x - 0.006, lo, x + 0.006, hi, 0.014)
  p(c, l, y + 0.011, r, y + 0.022, 0.015)
  p(c, l - 0.026, lo - 0.023, r + 0.026, lo - 0.007, 0.017)
}

// En las lomas del Lácar, remate recortado de la cumbrera en "cola de pato".
// En Bariloche cada línea de tejuelas asoma sobre la hilada inferior.
function cubierta(b: Taller, ancho: number, largo: number, h: number, alto: number, t: number, chapa: boolean, corte: boolean) {
  const c = corte ? 0.134 : 0
  const slope = alto / ancho,
    punta = h + alto,
    w = ancho + 0.062,
    d = largo + 0.07
  const borde = (u: number) => d - Math.max(0, c - u)
  const y = (u: number) => punta - slope * u
  const franjas = chapa ? 5 : 6
  for (const s of [-1, 1]) {
    // Se corta la primera franja justo donde termina el faldón pequeño.
    const xs = chapa ? (c ? [0, c, w] : [0, w]) : Array.from({ length: franjas + 1 }, (_, i) => (w * i) / franjas)
    for (let i = 1; i < xs.length; i++) {
      const p = (u: number, v: number, lift: number): Punto => [s * u, y(u) + lift, s * (2 * v - 1) * borde(u)]
      const a = xs[i - 1],
        z = xs[i]
      if (chapa) {
        for (let j = 0; j < franjas; j++) {
          const l = j / franjas,
            r = (j + 1) / franjas
          b.cara(t, p(a, l, 0.01), p(a, l + 0.016, 0), p(z, l + 0.016, 0), p(z, l, 0.01))
          b.cara(t, p(a, l + 0.016, 0), p(a, r - 0.016, 0), p(z, r - 0.016, 0), p(z, l + 0.016, 0))
          b.cara(t, p(a, r - 0.016, 0), p(a, r, 0.01), p(z, r, 0.01), p(z, r - 0.016, 0))
        }
      } else {
        b.cara(t, p(a, 0, 0), p(a, 1, 0), p(z, 1, 0.012), p(z, 0, 0.012))
        b.cara(marco, p(z, 0, 0.012), p(z, 1, 0.012), p(z, 1, 0), p(z, 0, 0))
      }
    }
    b.caja(marco, s * w, y(w) - 0.015, 0, 0.026, 0.038, d * 2 + 0.01)
    for (const v of [-1, 1]) {
      b.cara(
        chapa ? marfil : cipres,
        [s * c, y(c), v * d],
        [s * w, y(w), v * d],
        [s * w, y(w) - 0.035, v * d],
        [s * c, y(c) - 0.035, v * d],
      )
      b.cara(
        marco,
        [s * c, y(c) - 0.035, v * d],
        [s * w, y(w) - 0.035, v * d],
        [s * w, y(w) - 0.035, v * largo],
        [s * c, y(c) - 0.035, v * largo],
      )
    }
    if (c) {
      b.cara(t, [-c * s, y(c), s * d], [c * s, y(c), s * d], [0, punta + 0.006, s * (d - c)])
      b.caja(marfil, 0, y(c) - 0.016, s * d, 2 * c, 0.034, 0.026)
    }
  }
  b.caja(t, 0, punta + 0.008, 0, 0.041, 0.035, 2 * (d - c) + 0.02)
}

function lucarna(b: Taller, s: number, w: number, h: number, rise: number, t: number) {
  const x = s * (w + 0.022),
    z = 0.048,
    y = h + rise * 0.27
  const a = 0.137
  b.caja(viga, s * w * 0.6, y - 0.082, z, Math.abs(x) * 2 - w * 1.2, 0.17, 2 * a)
  b.cara(cipres, [x, y, z + a * s], [x, y, z - a * s], [x, y + 0.137, z])
  ventana(fachada(b, true, x), -z * s, y - 0.032, 0.104, 0.119, luz, true)
  for (const v of [-1, 1]) {
    const e = z + v * (a + 0.027)
    const end = x + s * 0.041
    b.cara(t, [0, y + 0.158, z], [end, y + 0.158, z], [end, y - 0.016, e], [0, y - 0.016, e])
    b.cara(marfil, [end, y + 0.158, z], [end, y - 0.016, e], [end, y - 0.043, e], [end, y + 0.131, z])
  }
}

// Deck, postes gruesos, barandas y macetero de flores en la planta alta.
function balcon(b: Taller, w: number, d: number, y: number, galeria: boolean, t: number) {
  const end = d + (galeria ? 0.157 : 0.107),
    h = galeria ? 0.319 : 0.17
  b.caja(cipres, 0, y, (end + d) / 2, 2 * w, 0.041, end - d + 0.021)
  for (const s of [-1, 1]) {
    const x = s * (w - 0.026)
    b.caja(viga, x, y + h / 2, end - 0.018, 0.038, h, 0.038)
    b.caja(marco, x, y + 0.128, (d + end) / 2, 0.026, 0.027, end - d)
    b.caja(cipres, x * 0.694, y + 0.128, end - 0.014, w * 0.593, 0.027, 0.027)
    b.caja(viga, x * 0.477, y + 0.069, end - 0.016, 0.025, 0.128, 0.025)
  }
  if (galeria) {
    b.cara(
      t,
      [-w - 0.028, y + 0.411, d],
      [w + 0.028, y + 0.411, d],
      [w + 0.028, y + 0.329, end + 0.022],
      [-w - 0.028, y + 0.329, end + 0.022],
    )
    b.caja(marco, 0, y + 0.314, end + 0.015, w * 2 + 0.056, 0.034, 0.029)
    b.caja(laja[0], 0, 0.037, end + 0.04, 0.198, 0.084, 0.102)
  } else {
    b.caja(marco, 0, y + 0.128, end - 0.013, w * 0.926, 0.027, 0.027)
    for (const x of [-0.051, 0, 0.051]) b.caja(cipres, x, y + 0.073, end - 0.011, 0.022, 0.097, 0.022)
    b.caja(viga, 0, y + 0.087, end + 0.021, 0.216, 0.051, 0.054)
    b.caja(0x467236, 0, y + 0.128, end + 0.023, 0.194, 0.037, 0.057)
    for (let i = 0; i < 4; i++)
      b.caja(i % 2 ? 0xff5c3c : 0xf4778a, (i - 1.5) * 0.049, y + 0.152 + (i % 2) * 0.012, end + 0.03, 0.041, 0.045, 0.042)
  }
}

function capilla(b: Taller, h: number, d: number, t: number) {
  const top = h + 0.42,
    r = 0.149
  b.caja(laja[6], 0, top - 0.257, d - 0.092, 0.234, 0.524, 0.245)
  b.caja(viga, 0, top, d - 0.092, 0.262, 0.055, 0.27)
  b.caja(marfil, 0, top + 0.091, d - 0.092, 0.197, 0.16, 0.197)
  const punto = (i: number): Punto => [(i === 1 || i === 2 ? 1 : -1) * r, top + 0.177, d - 0.092 + (i < 2 ? 1 : -1) * r]
  for (let i = 0; i < 4; i++) {
    b.cara(t, punto(i), punto((i + 1) % 4), [0, top + 0.455, d - 0.092])
    const s = i % 2 === 0 ? -1 : 1
    b.caja(
      marco,
      i < 2 ? s * 0.101 : 0,
      top + 0.091,
      d - 0.092 + (i < 2 ? 0 : s * 0.101),
      i < 2 ? 0.012 : 0.087,
      0.109,
      i < 2 ? 0.087 : 0.012,
    )
  }
  b.caja(viga, 0, top + 0.468, d - 0.092, 0.019, 0.178, 0.019)
  b.caja(viga, 0, top + 0.504, d - 0.092, 0.093, 0.019, 0.019)
}

// El cuerpo trasero de la casa en L gira 90° y baja respecto de la
// cumbrera principal. El frente queda libre para llegar desde el patio.
function alaCorta(b: Taller, h: number, pared: number, t: number) {
  const y = h - 0.082,
    x = 0.423,
    z = -0.122,
    a = 0.173
  b.caja(laja[2], 0.26, 0.035, z, 0.325, 0.216, 2 * a)
  b.caja(pared, 0.26, (y + 0.14) / 2, z, 0.325, y - 0.14, 2 * a)
  b.cara(pared, [x, y, z + a], [x, y, z - a], [x, y + 0.243, z])
  const p = fachada(b, true, x)
  ventana(p, -z, y - 0.138, 0.215, 0.154, luz, true)
  for (const side of [-1, 1]) {
    const borde = z + side * (a + 0.039)
    b.cara(t, [0, y + 0.261, z], [x + 0.039, y + 0.261, z], [x + 0.039, y - 0.031, borde], [0, y - 0.031, borde])
    b.cara(marfil, [x + 0.039, y + 0.261, z], [x + 0.039, y - 0.031, borde], [x + 0.039, y - 0.061, borde], [x + 0.039, y + 0.231, z])
    b.caja(marco, x, y / 2, z + side * a, 0.029, y, 0.03)
  }
  b.caja(t, 0.23, y + 0.26, z, 0.47, 0.034, 0.037)
}

// Un solo faldón sube hacia el agua. Bajo el vuelo queda el paño de
// vidrios a todo el ancho del estar, con parantes de madera clara.
function costa(b: Taller, w: number, d: number, h: number, t: number, pared: number) {
  const alto = h + 0.316,
    x = w + 0.063,
    z = d + 0.07
  for (const j of [-1, 1]) {
    b.cara(pared, [w * j, h, d], [w * j, h, -d], [w * j, alto, -d])
  }
  const p = fachada(b, false, -d)
  p(marco, -w, h - 0.37, w, alto, 0.022)
  for (let i = 0; i < 4; i++) {
    const l = -w + 0.016 + i * (w * 0.5)
    p(i === 1 ? luz : vidrio, l, h - 0.332, l + 0.5 * w - 0.032, alto - 0.036, 0.024)
    p(cipres, l - 0.015, h + 0.038, l + 0.5 * w, h + 0.064, 0.027)
  }
  b.cara(t, [-x, alto + 0.041, -z], [-x, h - 0.035, z], [x, h - 0.035, z], [x, alto + 0.041, -z])
  for (let i = -2; i <= 2; i++) {
    const fila = (i * x) / 2
    b.cara(
      marco,
      [fila - 0.008, alto + 0.042, -z],
      [fila - 0.008, h - 0.034, z],
      [fila + 0.008, h - 0.034, z],
      [fila + 0.008, alto + 0.042, -z],
    )
  }
  b.caja(marfil, 0, alto + 0.021, -z, 2 * x, 0.044, 0.023)
  b.caja(marco, 0, h - 0.052, z, 2 * x, 0.044, 0.023)
}

// Alero sin postes sobre la vereda. La ménsula y el cartel quedan
// en la cara exterior, nunca dentro de la galería que une dos solares.
function alero(b: Taller, z: number, w: number, t: number, tienda: boolean) {
  const s = Math.sign(z),
    fin = z + s * (tienda ? 0.137 : 0.102)
  const alto = tienda ? 0.444 : 0.396
  b.cara(t, [-w, alto, z], [w, alto, z], [w, alto - 0.043, fin], [-w, alto - 0.043, fin])
  b.caja(tienda ? crema : marco, 0, alto - 0.055, fin, 2 * w, 0.033, 0.021)
  for (const j of [-1, 1]) b.caja(viga, j * (w - 0.021), alto - 0.066, z + 0.054 * s, 0.022, 0.038, 0.091)
  if (tienda) {
    b.caja(marco, 0, alto - 0.105, fin, 0.245, 0.076, 0.035)
    b.caja(0xffbc4d, 0, alto - 0.105, fin + s * 0.021, 0.187, 0.032, 0.012)
  }
}

// La casa del borde recibe el sendero desde la plaza a 30° del umbral.
// Del lado opuesto, una terraza de ciprés mira al bosque o a la caleta.
function terraza(b: Taller, d: number, mano: number, flores: number) {
  b.caja(laja[3], mano * 0.057, 0.028, d + 0.085, 0.342, 0.094, 0.166)
  b.caja(cipres, mano * 0.057, 0.086, d + 0.076, 0.351, 0.027, 0.161)
  const fin = -d - 0.237
  b.caja(viga, 0, 0.056, fin + 0.12, 0.543, 0.044, 0.253)
  for (let i = 0; i < 5; i++) b.caja(i % 2 ? 0xb9804b : 0xd3995c, 0, 0.084, fin + i * 0.049 + 0.021, 0.553, 0.017, 0.043)
  for (const s of [-1, 1]) {
    b.caja(marco, s * 0.25, 0.065, fin + 0.021, 0.038, 0.308, 0.038)
    b.caja(cipres, s * 0.25, 0.198, fin + 0.13, 0.031, 0.026, 0.217)
  }
  b.caja(cipres, 0, 0.198, fin + 0.021, 0.508, 0.026, 0.025)
  b.caja(viga, 0, 0.111, fin - 0.029, 0.449, 0.078, 0.08)
  b.caja(0x477942, 0, 0.157, fin - 0.03, 0.454, 0.047, 0.087)
  for (let i = 0; i < 7; i++) {
    b.caja(i % 2 ? flores : 0xffd17b, 0.065 * (i - 3), i % 2 ? 0.19 : 0.182, fin - 0.049, 0.049, 0.042, 0.045)
  }
}

const chapaBaja = [0x2c615c, 0x65574a, 0x7d4639, 0x426961, 0x44565a]

function individual(e: Edificio, zona: Zona) {
  const b = new Taller(e)
  const { tipo, anexo, pintura: k, vista } = e.vivienda!
  const retiro = vista !== undefined
  const lacar = zona === 'lacar',
    torre = tipo === 'capilla',
    piedraEntera = tipo === 'piedra',
    mono = tipo === 'ventanal'
  const madera = tipo === 'cabana' || tipo === 'galeria' || retiro
  const w = tipo === 'ele' ? 0.217 : tipo === 'galeria' ? 0.31 : torre ? 0.244 : 0.274
  const d = tipo === 'galeria' || retiro ? 0.202 : tipo === 'almacen' ? 0.23 : 0.267
  const h = (retiro ? 0.46 : 0.494) + (e.pisos - 1) * 0.405
  const rise = retiro
    ? 0.302
    : tipo === 'chalet'
      ? 0.479
      : tipo === 'almacen'
        ? 0.227
        : tipo === 'ele'
          ? 0.34
          : tipo === 'galeria'
            ? 0.322
            : lacar
              ? 0.397
              : 0.346
  const t = retiro ? chapaBaja[k] : paleta[zona].techo[e.casa.paleta]
  const pared = torre ? marfil : retiro ? [0xa36b43, 0xbd8653, 0x865038, 0xc08a59, 0x995b39][k] : paleta[zona].muro[k]
  const colorPostigo = [0x17706b, 0x80371f, 0xa7361b, 0x456748, 0x2c5d6b][k]
  const base = piedraEntera ? h : tipo === 'chalet' ? 0.468 : madera || lacar ? 0.135 : 0.335
  const revoque = tipo === 'chalet'
  if (h > base) b.caja(pared, 0, (h + base) / 2, 0, 2 * w, h - base, 2 * d)
  b.caja(revoque ? marfil : 0x70645b, 0, (base - 0.09) / 2, 0, 2 * w, base + 0.09, 2 * d)
  for (const s of [-1, 1]) {
    const l = s * w,
      z = s * d
    const frente = fachada(b, false, z),
      lateral = fachada(b, true, l)
    for (const [p, a] of [
      [frente, w],
      [lateral, d],
    ] as const) {
      if (!revoque) piedra(p, -a, a, -0.036, base, Math.ceil(base / 0.1))
      if (lacar && !madera && !piedraEntera) {
        for (let j = 0; j < 10; j++) {
          const x = -a + (2 * a * j) / 10
          p(viga, x, base, x + 0.007, h, 0.002)
        }
      } else {
        for (let y = base; y < h - 0.013; y += 0.072) p(viga, -a, y, a, y + 0.009, 0.002)
      }
    }
    for (const j of [-1, 1]) b.caja(marco, l, h / 2, j * d, 0.032, h, 0.034)
    if (!mono) {
      const c = tipo === 'chalet' ? 0.062 : 0
      const pico = h + rise * (1 - c / w)
      if (c) b.cara(pared, [-l, h, z], [l, h, z], [s * c, pico, z], [-s * c, pico, z])
      else b.cara(pared, [-l, h, z], [l, h, z], [0, pico, z])
      if (!torre || s < 0) {
        ventana(frente, 0, h + rise * 0.342, 0.113, Math.min(0.124, rise * 0.335), luz, lacar)
        for (const j of [-1, 1]) frente(viga, j * w * 0.48 - 0.01, h, j * w * 0.48 + 0.01, h + rise * 0.48, 0.006)
      }
    }
    for (let i = 0; i < e.pisos; i++) {
      const y = 0.265 + i * 0.405
      for (const [p, a] of [
        [frente, w],
        [lateral, d],
      ] as const)
        p(marco, -a - 0.016, y + 0.186, a + 0.016, y + 0.227, 0.017)
      for (const j of [-1, 1]) {
        const x = j * d * 0.485
        ventana(lateral, x, y, 0.134, 0.163, (i + k + j * s) % 3 ? luz : vidrio, lacar)
        if (anexo === 'postigos' || piedraEntera) {
          for (const lado of [-1, 1])
            lateral(colorPostigo, x + lado * 0.103 - 0.021, y - 0.103, x + lado * 0.103 + 0.021, y + 0.103, 0.018)
        }
        ventana(frente, j * w * 0.637, y, Math.min(0.113, w * 0.397), 0.153, s > 0 || j === 1 ? luz : vidrio, lacar)
      }
    }
  }
  b.caja(marco, 0, 0.229, d + 0.018, 0.169, 0.32, 0.038)
  b.caja(viga, 0, 0.227, d + 0.04, 0.135, 0.296, 0.014)
  b.caja(luz, 0, 0.299, d + 0.051, 0.081, 0.085, 0.015)
  b.caja(0xf6b43b, 0.046, 0.197, d + 0.059, 0.024, 0.024, 0.016)
  if (mono) costa(b, w, d, h, t, pared)
  else cubierta(b, w, d, h, rise, t, lacar || tipo === 'chalet', tipo === 'chalet')
  if (tipo === 'ele') alaCorta(b, h, pared, t)
  if (retiro) terraza(b, d, vista === e.sector ? 1 : -1, mono ? 0xd493dc : 0xec5c46)
  else if (tipo === 'galeria' || (tipo === 'cabana' && anexo === 'porche')) balcon(b, w - 0.035, d, 0.093, true, t)
  else {
    b.caja(laja[0], 0, 0.044, d + 0.066, 0.225, 0.109, 0.121)
    if (anexo === 'porche' || tipo === 'almacen')
      alero(b, d, tipo === 'almacen' ? 0.282 : 0.139, tipo === 'almacen' ? colorPostigo : t, tipo === 'almacen')
  }
  if (!retiro && (tipo === 'chalet' || anexo === 'balcon') && e.pisos > 1) balcon(b, w - 0.026, d, h - 0.423, false, t)
  if (anexo === 'lucarna') lucarna(b, 1, w, h, rise, t)
  if (torre) capilla(b, h, d, t)
  else fogon(b, -0.121, mono ? h + 0.384 : h + rise + 0.125)
  return b.terminar()
}

// Tres colores por barrio y dos chapas que pueden cruzar una medianera
// entre barrios distintos. Son los dominios de cubierta de barrios.ts.
const chapas = [0xd84827, 0xb12917, 0xe95a2b, 0x755248, 0x3d615d, 0x905333, 0x167976, 0x2d565d, 0x218c83, 0x895149, 0x365958]
const muros = {
  refugio: [0x905237, 0xb26937, 0x72452b, 0xa95931],
  mercado: [0xe8a638, 0x419696, 0xc75432, 0x85a85c],
  hosteria: [0xffedd4, 0xe5c597, 0xffdfaa, 0xeedec3],
}
const lonas = [0xd93028, 0x126a78, 0x388543, 0xef8223]
const crema = 0xfff1cb

function fogon(b: Taller, x: number, cima: number) {
  const z = -0.161
  b.caja(laja[3], x, cima - 0.252, z, 0.11, 0.52, 0.121)
  b.caja(marco, x, cima, z, 0.144, 0.048, 0.151)
  b.caja(laja[0], x, cima + 0.032, z, 0.125, 0.021, 0.13)
  b.bocas.push(b.punto(x, cima + 0.06, z))
}

// Lona con siete paños y faldones plegados sobre el mostrador. La tienda
// exenta abre a la plaza (+Z). Una tienda unida abre al lado opuesto de
// la medianera (-Z) y deja siempre libre el pasaje bajo la galería.
function puesto(b: Taller, w: number, z: number, t: number, frente: number) {
  const s = Math.sign(z),
    largo = [0.15, 0.205, 0.247][frente],
    fin = z + s * largo
  const ancho = (2 * w) / 7
  for (let i = 0; i < 7; i++) {
    const x = -w + ancho * i
    const c = i % 2 ? crema : t
    b.cara(c, [x, 0.47, z], [x + ancho, 0.47, z], [x + ancho, 0.371, fin], [x, 0.371, fin])
    b.cara(c, [x, 0.371, fin], [x + ancho, 0.371, fin], [x + ancho, 0.313, fin], [x, 0.313, fin])
    b.cara(c, [x, 0.313, fin], [x + ancho, 0.313, fin], [x + ancho / 2, 0.294, fin])
  }
  for (const j of [-1, 1]) b.caja(viga, j * (w - 0.025), 0.208, fin - 0.018 * s, 0.025, 0.35, 0.025)
  if (!frente) return
  const y = fin - 0.046 * s
  b.caja(viga, 0, 0.115, y, w * 1.6, 0.128, 0.109)
  b.caja(cipres, 0, 0.181, y, w * 1.69, 0.025, 0.124)
  for (let j = 0; j < 3; j++) {
    const x = (j - 1) * w * 0.53
    b.caja([0xe3441f, 0x78a83c, 0xffc338][j], x, 0.209, y, w * 0.45, 0.044, 0.088)
    b.caja([0xfc7d35, 0xb1d352, 0xffde74][j], x, 0.232, y, w * 0.26, 0.029, 0.067)
  }
}

// Galería de piedra y madera pintada, con baranda y jardineras.
function galeriaBlanca(b: Taller, w: number, z: number, pisos: number, t: number, frente: number, unida = false) {
  const s = Math.sign(z)
  const fin = z + s * (frente === 2 ? 0.188 : 0.134)
  const dy = unida ? 0.445 : 0.417
  const h = (unida ? 0.055 : 0.064) + dy * pisos
  for (const x of [-w, 0, w]) {
    if (!x) continue
    b.caja(crema, x, h / 2, fin, 0.037, h, 0.034)
    b.caja(laja[0], x, 0.105, fin, 0.066, 0.2, 0.065)
  }
  for (let j = 0; j < pisos; j++) {
    const y = (unida ? 0.055 : 0.064) + j * dy
    b.caja(0x9b7351, 0, y + 0.018, (fin + z) / 2, 2 * w + 0.055, 0.033, Math.abs(fin - z) + 0.057)
    b.caja(crema, 0, y + 0.156, fin, 2 * w + 0.03, 0.027, 0.031)
    for (let k = -3; k <= 3; k++) {
      if (j === 0 && Math.abs(k) <= 1) continue
      b.caja(crema, (w * k) / 4, y + 0.092, fin, 0.021, 0.113, 0.017)
    }
    if (j === 0) continue
    b.caja(viga, 0, y + 0.117, fin + 0.026 * s, 0.284, 0.063, 0.061)
    for (let k = 0; k < 5; k++) b.caja(k % 2 ? 0xf45442 : 0x547c33, (k - 2) * 0.055, y + 0.161, fin + 0.029 * s, 0.058, 0.051, 0.056)
  }
  const esquina = fin + 0.041 * s
  b.cara(t, [-w - 0.054, h + 0.028, z], [w + 0.054, h + 0.028, z], [w + 0.054, h - 0.054, esquina], [-w - 0.054, h - 0.054, esquina])
  b.caja(crema, 0, h - 0.07, esquina, 2 * w + 0.116, 0.034, 0.034)
}

// Refugio de troncos. El faldón de chapa llega casi hasta el deck.
// Cuando se piden más pisos se levanta el basamento, sin deformar el ático.
function alpina(e: Edificio) {
  const b = new Taller(e)
  const casa = e.vivienda
  const modelo = casa ? 2 : e.barrio!.modelo
  const frente = casa ? (casa.anexo === 'lucarna' ? 1 : 0) : e.barrio!.frente
  const t = casa ? paleta.lacar.techo[e.casa.paleta] : chapas[e.barrio!.cubierta],
    pared = muros.refugio[casa ? casa.pintura % 4 : e.barrio!.pintura]
  const w = casa ? 0.274 : 0.35,
    d = casa ? 0.267 : 0.344,
    h = 0.249 + (e.pisos - 1) * 0.4,
    rise = [0.772, 0.933, 0.836][modelo]
  b.caja(laja[3], 0, 0.013, 0, 2 * w, 0.2, 2 * d)
  b.caja(pared, 0, (h + 0.106) / 2, 0, 2 * w, h - 0.106, 2 * d)
  for (const s of [-1, 1]) {
    const z = s * d,
      p = fachada(b, false, z)
    b.cara(pared, [-w * s, h, z], [w * s, h, z], [0, h + rise, z])
    for (let y = 0.154; y < h + rise - 0.05; y += 0.069) {
      const radio = w * (1 - Math.max(0, y + 0.009 - h) / rise)
      p(viga, -radio, y, radio, y + 0.009, 0.003)
    }
    const ancho = modelo === 1 ? 0.172 : 0.14
    const base = h + 0.211,
      cima = h + rise - 0.126
    b.cara(vidrio, [-ancho * s, base, z + 0.01 * s], [ancho * s, base, z + 0.01 * s], [0, cima, z + 0.01 * s])
    p(marfil, -0.011, base, 0.011, cima, 0.016)
    p(marfil, -ancho - 0.01, base - 0.026, ancho + 0.01, base, 0.015)
    ventana(p, 0, h + 0.028, 0.149, 0.19, luz, true)
    for (let i = 0; i < e.pisos - 1; i++) {
      for (const j of [-1, 1]) ventana(fachada(b, true, s * w), j * 0.174, 0.27 + i * 0.4, 0.151, 0.169, luz, false)
      ventana(p, 0, 0.27 + i * 0.4, 0.177, 0.156, luz, false)
    }
  }
  b.caja(marco, 0, 0.217, d + 0.018, 0.188, 0.328, 0.037)
  b.caja(cipres, 0, 0.22, d + 0.044, 0.149, 0.29, 0.018)
  b.caja(luz, 0, 0.292, d + 0.061, 0.084, 0.089, 0.018)
  cubierta(b, w, d, h, rise, t, true, false)
  balcon(b, w - 0.073, d, 0.104, frente === 2, t)
  if (frente === 1) lucarna(b, 1, w, h, rise, t)
  fogon(b, -0.12, h + rise + 0.116)
  return b.terminar()
}

// Los puestos bajos de la feria despliegan una lona hasta los dos aleros.
// Los talleres de dos pisos conservan la cubierta de tejuelas.
function carpa(b: Taller, w: number, d: number, h: number, rise: number, t: number) {
  const punta = h + rise + 0.02
  const alero = h - 0.029
  const l = d + 0.084
  const extremo = w + 0.069
  for (const s of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const a = s * l * ((2 * i) / 7 - 1),
        z = s * l * ((2 * (i + 1)) / 7 - 1)
      const c = i % 2 ? crema : t
      const x = s * extremo
      b.cara(c, [0, punta, a], [0, punta, z], [x, alero, z], [x, alero, a])
      b.cara(c, [x, alero, a], [x, alero, z], [x, alero - 0.051, z], [x, alero - 0.051, a])
      b.cara(c, [x, alero - 0.051, a], [x, alero - 0.051, z], [x, alero - 0.083, (a + z) * 0.5])
    }
    for (const j of [-1, 1]) {
      b.cara(crema, [0, punta, j * l], [s * extremo, alero, j * l], [s * extremo, alero - 0.034, j * l], [0, punta - 0.034, j * l])
    }
  }
  b.caja(cipres, 0, punta + 0.01, 0, 0.029, 0.029, l * 2 + 0.011)
}
function local(e: Edificio, tipo: Exclude<Barrio, 'refugio'>) {
  const b = new Taller(e)
  const { modelo, frente, cubierta: indice, pintura } = e.barrio!
  const t = chapas[indice],
    pared = muros[tipo][pintura]
  const hotel = tipo === 'hosteria',
    w = hotel ? 0.354 : 0.328,
    d = hotel ? 0.293 : 0.255
  const h = 0.064 + 0.417 * e.pisos
  const rise = hotel ? (modelo === 1 ? 0.414 : 0.322) : 0.224
  const base = hotel ? 0.452 : 0.121
  b.caja(laja[3], 0, (base - 0.092) / 2, 0, 2 * w, base + 0.092, 2 * d)
  b.caja(pared, 0, (h + base) / 2, 0, 2 * w, h - base, 2 * d)
  for (const s of [-1, 1]) {
    const z = d * s,
      x = w * s,
      p = fachada(b, false, z),
      q = fachada(b, true, x)
    if (hotel) {
      piedra(p, -w, w, 0.011, base, 5)
      piedra(q, -d, d, 0.011, base, 5)
    }
    b.cara(pared, [-x, h, z], [x, h, z], [0, h + rise, z])
    ventana(p, 0, h + rise * 0.33, 0.097, 0.095, luz, true)
    for (let i = 0; i < e.pisos; i++) {
      const y = 0.272 + i * 0.417
      for (const j of [-1, 1]) {
        ventana(q, j * d * 0.46, y, 0.135, 0.167, j === s || i === 0 ? luz : vidrio, true)
        ventana(p, j * w * 0.562, y, 0.143, 0.163, luz, true)
      }
      p(hotel ? marco : crema, -w, y + 0.171, w, y + 0.197, 0.01)
      q(hotel ? marco : crema, -d, y + 0.171, d, y + 0.197, 0.01)
    }
    for (const j of [-1, 1]) b.caja(hotel ? viga : crema, x, h / 2, j * z, 0.023, h, 0.023)
  }
  b.caja(marco, 0, 0.207, d + 0.021, 0.139, 0.326, 0.041)
  b.caja(luz, 0, 0.267, d + 0.045, 0.092, 0.116, 0.011)
  if (!hotel && modelo !== 2) carpa(b, w, d, h, rise, lonas[pintura])
  else cubierta(b, w, d, h, rise, t, hotel, false)
  if (hotel) {
    galeriaBlanca(b, w - 0.023, d, e.pisos, t, frente)
    if (modelo === 1) galeriaBlanca(b, w - 0.039, -d, e.pisos, t, 1)
    lucarna(b, 1, w, h, rise, t)
    if (frente === 2) lucarna(b, -1, w, h, rise, t)
    fogon(b, -0.133, h + rise + 0.127)
  } else {
    puesto(b, w + 0.028, d, lonas[pintura], modelo === 1 ? 2 : frente)
    puesto(b, w + 0.018, -d, lonas[pintura], 0)
    if (modelo === 1 || frente === 2) {
      const base = h + rise
      b.caja(viga, 0.009, base + 0.147, 0.102, 0.018, 0.327, 0.018)
      b.cara(lonas[pintura], [0.019, base + 0.293, 0.102], [0.246, base + 0.236, 0.102], [0.019, base + 0.177, 0.102])
    }
  }
  return b.terminar()
}

const clave = (r: number, g: number, b: number) => (Math.round(r * 255) << 16) | (Math.round(g * 255) << 8) | Math.round(b * 255)
function tintes(zona: Zona) {
  const antes = [0xb73725, 0xdf5731, 0x683b2b, 0x226765, 0x993b27, 0xb87749, 0xc98e54, 0x9b5535, 0xffe1ab, 0x81482c, 0xffefd0]
  const despues = [...paleta[zona].techo, ...paleta[zona].muro, zona === 'lacar' ? marfil : cipres]
  return new Map(antes.map((t, i) => [clave(color(t).r, color(t).g, color(t).b), color(despues[i])]))
}
const materiales = { bariloche: tintes('bariloche'), lacar: tintes('lacar') }
function claveTinta(c: number) {
  const { r, g, b } = color(c)
  return clave(r, g, b)
}
const chapasBase = [0xb73725, 0xdf5731, 0x683b2b, 0x226765, 0x993b27].map(claveTinta)
const murosBase = [0xb87749, 0xc98e54, 0x9b5535, 0xffe1ab, 0x81482c].map(claveTinta)

export function edificar(e: Edificio, zona: Zona): BufferGeometry {
  const a = e.ala
  const estilo = e.barrio
  if (!a) {
    if (e.vivienda?.tipo === 'alpina') return alpina(e)
    if (!estilo || estilo.tipo === 'pueblo') return individual(e, zona)
    return estilo.tipo === 'refugio' ? alpina(e) : local(e, estilo.tipo)
  }
  // Se conserva exactamente el encuentro de las medianeras. La cara de
  // calle recibe los materiales locales sin invadir la unión ni el paso.
  const g = hosteria(a)
  const p = g.getAttribute('position'),
    rgb = g.getAttribute('color')
  const tintas = new Map(materiales[zona])
  if (e.vivienda) tintas.set(murosBase[a.paleta], color(paleta[zona].muro[e.vivienda.pintura]))
  if (estilo) {
    tintas.set(chapasBase[a.techo], color(chapas[estilo.cubierta]))
    if (estilo.tipo !== 'pueblo') tintas.set(murosBase[a.paleta], color(muros[estilo.tipo][estilo.pintura]))
  }
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) < -0.04) p.setY(i, -0.09)
    const destino = tintas.get(clave(rgb.getX(i), rgb.getY(i), rgb.getZ(i)))
    if (destino) rgb.setXYZ(i, destino.r, destino.g, destino.b)
  }
  const b = new Taller(e)
  const w = a.modo === 'mirador' ? 0.237 : 0.298
  const fin = a.modo === 'hilera' ? a.largo : a.modo === 'galeria' ? 0.216 : a.largo - 0.17
  const frente = fachada(b, false, -0.297)
  if (estilo?.tipo === 'mercado') {
    puesto(b, w + 0.027, -0.3, lonas[estilo.pintura], estilo.modelo === 1 ? 2 : estilo.frente)
  } else if (estilo?.tipo === 'refugio') {
    for (let y = 0.152; y < 0.055 + 0.445 * a.pisos; y += 0.069) frente(viga, -w, y, w, y + 0.01, 0.002)
    for (const j of [-1, 1]) b.caja(cipres, j * (w - 0.006), 0.271, -0.317, 0.039, 0.455, 0.038)
  } else if (zona === 'bariloche' || estilo?.tipo === 'hosteria' || e.vivienda?.tipo === 'piedra') {
    piedra(frente, -w, w, 0.142, 0.46, 4)
    piedra(fachada(b, true, w), -fin, 0.297, 0.142, 0.46, 4)
    piedra(fachada(b, true, -w), -0.297, fin, 0.142, 0.46, 4)
  } else {
    for (let i = -5; i <= 5; i++) frente(viga, (i * w) / 6 - 0.004, 0.142, (i * w) / 6 + 0.004, 0.055 + 0.445 * a.pisos, 0.002)
  }
  // Sólo cambia el extremo exterior de un frente unido. La cumbrera
  // común y el paso sobre la calle quedan intactos.
  if (e.vivienda) {
    const { tipo, anexo, pintura } = e.vivienda
    const t = estilo ? chapas[estilo.cubierta] : paleta[zona].techo[a.techo]
    if (tipo === 'almacen' || anexo === 'porche')
      alero(b, -0.306, 0.174, tipo === 'almacen' ? lonas[pintura % 4] : t, tipo === 'almacen')
    if (tipo === 'ventanal') {
      const h = 0.055 + 0.445 * a.pisos
      b.cara(vidrio, [-w * 0.69, h + 0.014, -0.329], [w * 0.69, h + 0.014, -0.329], [0, h + 0.307, -0.329])
      frente(marfil, -0.011, h + 0.014, 0.011, h + 0.307, 0.036)
      frente(marfil, -w * 0.69, h + 0.014, w * 0.69, h + 0.034, 0.036)
    }
    if (tipo === 'piedra' || anexo === 'postigos') {
      for (const j of [-1, 1])
        frente([0x2c5d6b, 0xa7361b][pintura % 2], j * w * 0.599 - 0.089, 0.17, j * w * 0.599 + 0.089, 0.388, 0.004)
    }
    if (tipo === 'ventanal' || tipo === 'galeria' || anexo === 'balcon' || e.vivienda.vista !== undefined) {
      const y = 0.055 + 0.445 * (a.pisos - 1) + 0.093
      for (const side of [-1, 1]) {
        const x = side * w * 0.59
        b.caja(viga, x, y, -0.344, 0.153, 0.051, 0.07)
        b.caja(0x467236, x, y + 0.038, -0.344, 0.151, 0.04, 0.069)
        for (const j of [-1, 1]) b.caja(0xfb6649, x + 0.041 * j, y + 0.064, -0.348, 0.053, 0.038, 0.061)
      }
    }
    if (anexo === 'lucarna' && a.modo === 'galeria') lucarna(b, 1, w, 0.055 + 0.445 * a.pisos, 0.361, t)
  }
  if (estilo?.tipo === 'hosteria') galeriaBlanca(b, w - 0.021, -0.299, a.pisos, chapas[estilo.cubierta], estilo.frente, true)
  // Una única malla por edificio conserva el sombreado y el picking de la obra.
  for (const [name, extra] of [
    ['position', b.pos],
    ['color', b.rgb],
  ] as const) {
    const original = g.getAttribute(name).array
    const attr = new Float32BufferAttribute(original.length + extra.length, 3)
    attr.array.set(original)
    attr.array.set(extra, original.length)
    g.setAttribute(name, attr)
  }
  g.deleteAttribute('normal')
  g.computeVertexNormals()
  return g
}
