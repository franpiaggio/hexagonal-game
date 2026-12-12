import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import type { Edificio } from '../08-bahia/manzana.ts'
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
    this.cos = Math.cos(a)
    this.sin = Math.sin(a)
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

function individual(e: Edificio, zona: Zona) {
  const b = new Taller(e)
  const { forma, anexo, paleta: k, techo } = e.casa
  const lacar = zona === 'lacar',
    refugio = forma === 'refugio',
    torre = forma === 'capilla'
  const w = refugio ? 0.259 : forma === 'hosteria' ? 0.332 : 0.302,
    d = forma === 'galpon' ? 0.264 : 0.318
  const h = 0.5 + (e.pisos - 1) * 0.405,
    rise = refugio ? 0.532 : forma === 'galpon' ? 0.237 : lacar ? 0.386 : w + 0.028
  const pared = torre ? marfil : paleta[zona].muro[k],
    t = paleta[zona].techo[k]
  const recorte = lacar && !refugio && !torre && forma !== 'galpon'
  const base = lacar ? 0.126 : 0.444
  b.caja(pared, 0, (h + base) / 2, 0, 2 * w, h - base, 2 * d)
  b.caja(0x70645b, 0, (base - 0.09) / 2, 0, 2 * w, base + 0.09, 2 * d)
  for (const s of [-1, 1]) {
    const l = s * w,
      z = s * d
    const frente = fachada(b, false, z),
      lateral = fachada(b, true, l)
    for (const [p, a] of [
      [frente, w],
      [lateral, d],
    ] as const) {
      piedra(p, -a, a, -0.036, base, lacar ? 2 : 5)
      const n = lacar ? 11 : Math.ceil((h - base) / 0.077)
      for (let j = 0; j < n; j++) {
        if (lacar) {
          const x = -a + (2 * a * j) / n
          p(viga, x, base, x + 0.007, h, 0.002)
        } else {
          const y = base + ((h - base) * j) / n
          p(viga, -a, y, a, y + 0.009, 0.002)
        }
      }
    }
    for (const side of [-1, 1]) b.caja(marco, l, h / 2, s * side * d, 0.032, h, 0.034)
    // Frontón con entablonado y pequeña ventana del entretecho.
    const c = recorte ? 0.062 : 0,
      pico = h + rise * (1 - c / w)
    if (c) b.cara(pared, [-l, h, z], [l, h, z], [s * c, pico, z], [-s * c, pico, z])
    else b.cara(pared, [-l, h, z], [l, h, z], [0, pico, z])
    if (!torre || s !== 1) {
      ventana(frente, 0, h + rise * 0.348, 0.113, Math.min(0.124, 0.335 * rise), luz, lacar)
      for (const side of [-1, 1]) {
        const x = side * 0.141
        frente(viga, x - 0.009, h, x + 0.009, h + rise * (1 - 0.151 / w), 0.006)
      }
    }
    for (let i = 0; i < e.pisos; i++) {
      const y = 0.265 + i * 0.405
      const lintel = 0.471 + i * 0.405
      frente(marco, -w - 0.016, lintel - 0.021, w + 0.016, lintel + 0.021, 0.017)
      lateral(marco, -d - 0.016, lintel - 0.021, d + 0.016, lintel + 0.021, 0.017)
      for (const j of [-1, 1]) {
        ventana(lateral, j * d * 0.478, y, 0.149, 0.161, (i + k + j * s) % 3 ? luz : vidrio, lacar)
        if (forma !== 'galpon' || s < 0) ventana(frente, j * w * 0.616, y, 0.119, 0.154, s > 0 || j === 1 ? luz : vidrio, lacar)
      }
    }
  }
  const puerta = forma === 'galpon' ? 0.384 : 0.145
  b.caja(marco, 0, 0.229, d + 0.018, puerta + 0.029, 0.32, 0.038)
  b.caja(viga, 0, 0.227, d + 0.04, puerta, 0.296, 0.014)
  if (forma === 'galpon') {
    for (const s of [-1, 1]) ventana(fachada(b, false, d + 0.049), s * 0.095, 0.284, 0.116, 0.071, luz, true)
    b.caja(cipres, 0, 0.23, d + 0.057, 0.025, 0.305, 0.016)
  } else {
    b.caja(luz, 0, 0.299, d + 0.051, 0.081, 0.085, 0.015)
    b.caja(0xf6b43b, 0.046, 0.197, d + 0.059, 0.024, 0.024, 0.016)
  }
  cubierta(b, w, d, h, rise, t, lacar, recorte)
  if (anexo === 'galeria' || (lacar && forma === 'cabana')) balcon(b, w - 0.023, d, 0.096, true, t)
  else b.caja(laja[0], 0, 0.044, d + 0.066, puerta + 0.08, 0.109, 0.121)
  if (e.pisos >= 2) balcon(b, w - 0.031, d, h - 0.423, false, t)
  if (techo === 'cruzado' || anexo.startsWith('ala') || forma === 'hosteria') lucarna(b, anexo === 'alaIzq' ? -1 : 1, w, h, rise, t)
  if (torre) capilla(b, h, d, t)
  else {
    const x = (anexo === 'alaIzq' ? 1 : -1) * 0.147,
      z = -0.155
    const salida = h + rise + 0.125
    b.caja(laja[1], x, salida - 0.244, z, 0.126, 0.488, 0.134)
    for (let i = 1; i <= 3; i++) b.caja(laja[5], x, salida - i * 0.081, z, 0.129, 0.013, 0.136)
    b.caja(marco, x, salida - 0.008, z, 0.149, 0.039, 0.163)
    b.bocas.push(b.punto(x, salida + 0.013, z))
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

export function edificar(e: Edificio, zona: Zona): BufferGeometry {
  const a = e.ala
  if (!a) return individual(e, zona)
  // Se conserva exactamente el encuentro de las medianeras. La cara de
  // calle recibe los materiales locales sin invadir la unión ni el paso.
  const g = hosteria(a)
  const p = g.getAttribute('position'),
    rgb = g.getAttribute('color')
  const tintas = materiales[zona]
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) < -0.04) p.setY(i, -0.09)
    const destino = tintas.get(clave(rgb.getX(i), rgb.getY(i), rgb.getZ(i)))
    if (destino) rgb.setXYZ(i, destino.r, destino.g, destino.b)
  }
  const b = new Taller(e)
  const w = a.modo === 'mirador' ? 0.237 : 0.298
  const fin = a.modo === 'hilera' ? a.largo : a.modo === 'galeria' ? 0.216 : a.largo - 0.17
  const frente = fachada(b, false, -0.297)
  if (zona === 'bariloche') {
    piedra(frente, -w, w, 0.142, 0.46, 4)
    piedra(fachada(b, true, w), -fin, 0.297, 0.142, 0.46, 4)
    piedra(fachada(b, true, -w), -0.297, fin, 0.142, 0.46, 4)
  } else {
    for (let i = -5; i <= 5; i++) frente(viga, (i * w) / 6 - 0.004, 0.142, (i * w) / 6 + 0.004, 0.055 + 0.445 * a.pisos, 0.002)
  }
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
