// Antigua Intendencia del Parque Nacional Lanín, Emilio Frey 749.
// La galería volada, los postigos y las lucarnas dan escala a la maqueta.
// El origen es el centro de la Celda. El frente de la casa mira hacia +Z.
import { BufferGeometry, Color, Float32BufferAttribute, IcosahedronGeometry, Vector3 } from 'three'
import { createRng } from '../../src/shared/random.ts'

type Point = [number, number, number]
const tau = Math.PI * 2
const dark = 0x462c24,
  timber = 0x794022,
  honey = 0xc18448,
  trim = 0xffedc2
const bottle = 0x1e5544,
  green = 0x3b7657,
  iron = 0x30423d
const lit = 0xffbe53,
  glass = 0x3c5963
const mortar = 0xc8b391
const granite = [0x948877, 0x877968, 0xb39e80, 0x8e8881, 0xac8c6e, 0x94816e, 0x767775]
const cedar = [0x93512b, 0x8d4923, 0xa45d32, 0x804227, 0x99572c]
const shingles = [0x786556, 0x847260, 0x716456, 0x8d7965, 0x69594d]
const unit = new IcosahedronGeometry(1, 0).getAttribute('position')

class Taller {
  rng = createRng(749)
  private xyz: number[] = []
  private rgb: number[] = []
  private col = new Color()
  private ox = 0
  private oz = 0
  private c = 1
  private s = 0

  frame(x = 0, z = 0, yaw = 0) {
    this.ox = x
    this.oz = z
    this.c = Math.cos(yaw)
    this.s = Math.sin(yaw)
  }

  face(color: number, a: Point, b: Point, c: Point, d?: Point) {
    const tint = this.col.setHex(color)
    for (const [x, y, z] of d ? [a, b, c, a, c, d] : [a, b, c]) {
      this.xyz.push(this.ox + this.c * x + this.s * z, y, this.oz + this.c * z - this.s * x)
      this.rgb.push(tint.r, tint.g, tint.b)
    }
  }

  panel(color: number, x: number, y: number, z: number, w: number, h: number) {
    this.face(color, [x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z])
  }

  box(color: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const l = x - w / 2,
      r = x + w / 2,
      low = y - h / 2,
      high = y + h / 2,
      f = z + d / 2,
      b = z - d / 2
    this.panel(color, x, y, f, w, h)
    this.panel(color, x, y, b, -w, h)
    this.face(color, [r, low, f], [r, low, b], [r, high, b], [r, high, f])
    this.face(color, [l, low, b], [l, low, f], [l, high, f], [l, high, b])
    this.face(color, [l, high, f], [r, high, f], [r, high, b], [l, high, b])
    this.face(color, [l, low, b], [r, low, b], [r, low, f], [l, low, f])
  }

  bar(color: number, a: Point, b: Point, r: number, n = 4, tip = r) {
    const axis = new Vector3().fromArray(b).sub(new Vector3().fromArray(a)).normalize()
    const u = new Vector3(0, Math.abs(axis.y) > 0.95 ? 0 : 1, Math.abs(axis.y) > 0.95 ? 1 : 0).cross(axis).normalize()
    const v = new Vector3().crossVectors(axis, u)
    const edge = ([x, y, z]: Point, i: number, size: number): Point => {
      const q = (i * tau) / n,
        c = Math.cos(q) * size,
        s = Math.sin(q) * size
      return [x + u.x * c + v.x * s, y + u.y * c + v.y * s, z + u.z * c + v.z * s]
    }
    for (let i = 0; i < n; i++)
      this.face(color, edge(a, i, r), edge(a, i + 1, r), edge(b, i + 1, tip), tip ? edge(b, i, tip) : undefined)
  }

  tuft(color: number, x: number, y: number, z: number, r: number, h = r) {
    const at = (i: number): Point => [x + r * unit.getX(i), y + h * unit.getY(i), z + r * unit.getZ(i)]
    for (let i = 0; i < unit.count; i += 3) this.face(color, at(i), at(i + 1), at(i + 2))
  }

  finish() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.xyz, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.rgb, 3))
    g.computeVertexNormals()
    g.userData.chimneys = [[0.354, 2.333, -0.248]]
    return g
  }
}

// Cada paño comparte el origen de su cara exterior. Las juntas se traban
// entre hiladas y las cantoneras sobresalen levemente de la madera de fondo.
function piedra(b: Taller, x: number, y: number, w: number, h: number, rows: number) {
  const dy = h / rows
  for (let j = 0; j < rows; j++) {
    let left = x - w / 2
    while (left < x + w / 2 - 0.01) {
      const length = dy * (1.18 + 0.95 * b.rng()) * (left === x - w / 2 && j % 2 ? 0.57 : 1)
      const right = x + w / 2 - left - length < 0.055 ? x + w / 2 : left + length
      const top = y + (j + 1) * dy - 0.004,
        bot = y + j * dy + 0.003
      const z = 0.005 + b.rng() * 0.008
      b.face(b.rng.pick(granite), [left + 0.004, bot, z], [right - 0.004, bot, z], [right - 0.005, top, z], [left + 0.005, top, z])
      left = right
    }
  }
}

function tablas(b: Taller, w: number, top = 1.385, rows = 12) {
  const dy = (top - 0.698) / rows
  for (let j = 0; j < rows; j++) {
    const bot = 0.698 + j * dy
    b.face(
      b.rng.pick(cedar),
      [-w / 2, bot + 0.003, 0.014],
      [w / 2, bot + 0.003, 0.014],
      [w / 2, bot + dy, 0.003],
      [-w / 2, bot + dy, 0.003],
    )
  }
}

function ventana(b: Taller, x: number, y: number, w: number, h: number, on: boolean, shutters = true) {
  b.box(dark, x, y, 0.018, w + 0.055, h + 0.049, 0.041)
  b.panel(honey, x, y, 0.04, w + 0.025, h + 0.023)
  b.panel(on ? lit : glass, x, y, 0.042, w, h)
  const cols = w > 0.29 ? 4 : 2
  for (let i = 1; i < cols; i++)
    b.panel(i === cols / 2 ? trim : 0xead3b1, x + w * (i / cols - 0.5), y, 0.044, i === cols / 2 ? 0.014 : 0.007, h)
  for (const i of [-1, 1]) b.panel(trim, x, y + (i * h) / 6, 0.045, w, 0.009)
  b.box(0xc59259, x, y - h / 2 - 0.021, 0.039, w + 0.088, 0.028, 0.072)
  if (!shutters) return
  const sw = Math.min(0.104, w * 0.39)
  for (const sign of [-1, 1]) {
    const xx = x + sign * (w / 2 + 0.031 + sw / 2)
    b.box(bottle, xx, y, 0.024, sw, h + 0.044, 0.023)
    b.panel(green, xx, y, 0.037, sw - 0.018, h + 0.024)
    for (let j = 0; j < 6; j++) b.panel(bottle, xx, y + ((j - 2.5) * h) / 6, 0.039, sw - 0.022, 0.012)
    for (const side of [-1, 1]) b.panel(iron, xx, y + h * 0.37 * side, 0.041, sw, 0.013)
  }
}

// Tejuelas a matajunta. El vuelo de cada hilada deja una franja oscura
// incluso cuando la cámara ve el faldón casi de frente.
function faldon(b: Taller, span: number, eave: number, run: number, top: number, rows: number) {
  const slope = (top - eave) / run
  const p = (x: number, z: number, offset = 0): Point => [x, top - z * slope + offset, z]
  b.face(dark, p(-span, run), p(span, run), p(span, 0), p(-span, 0))
  const step = run / rows,
    pitch = span / Math.ceil(span / 0.096)
  for (let j = 0; j < rows; j++) {
    const l = j * step,
      r = l + step
    for (let i = j % 2 ? -0.5 : 0; i < (2 * span) / pitch - 1e-6; i++) {
      const a = Math.max(-span, -span + i * pitch) + 0.001
      const d = Math.min(span, -span + (i + 1) * pitch) - 0.001
      b.face(b.rng.pick(shingles), p(a, r, 0.012), p(d, r, 0.012), p(d, l + 0.002, 0.004), p(a, l + 0.002, 0.004))
    }
  }
  b.box(dark, 0, eave - 0.015, run, span * 2 + 0.036, 0.047, 0.029)
  b.box(honey, 0, eave + 0.005, run + 0.013, span * 2 + 0.04, 0.014, 0.013)
  for (const sign of [-1, 1]) b.bar(timber, p(sign * span, run, -0.011), p(sign * span, 0, -0.011), 0.036)
}

// Las tres lucarnas interrumpen la silueta de la cubierta larga.
function lucarna(b: Taller, x: number, z: number, w: number, base: number, top: number, peak: number, depth: number) {
  b.frame(x, z)
  b.box(timber, 0, (base + top) / 2, -depth / 2, w * 2, top - base, depth)
  b.face(0x95552c, [-w, top, 0], [w, top, 0], [0, peak, 0])
  for (let i = -4; i <= 4; i++) {
    const xx = i * w * 0.2,
      h = (peak - top) * (1 - Math.abs(i) * 0.2)
    b.panel(i % 2 ? timber : 0xab6538, xx, top + h / 2, 0.003, 0.024, h)
  }
  ventana(b, 0, (base + top) / 2, w * 1.25, top - base - 0.06, true, false)
  for (const side of [-1, 1]) {
    const e = w + 0.049,
      rise = (peak - top) / w
    const y = peak - e * rise
    const f = 0.059
    const at = (u: number, v: number): Point => [side * e * u, peak - e * u * rise + 0.008, v]
    b.face(0x624230, at(0, f), at(1, f), at(1, -depth), at(0, -depth))
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 6; i++) {
        const a = f - ((depth + f) * i) / 6,
          c = f - ((depth + f) * (i + 1)) / 6
        const p = (u: number, v: number): Point => [side * e * u, peak - e * u * rise + 0.014, v]
        b.face(b.rng.pick(shingles), p(j / 4, a), p((j + 1) / 4, a), p((j + 1) / 4, c), p(j / 4, c))
      }
    }
    b.bar(dark, [side * e, y, f], [0, peak, f], 0.03)
    b.bar(honey, [side * e, y + 0.014, f + 0.016], [0, peak + 0.014, f + 0.016], 0.012)
    b.box(dark, side * e, y, -depth / 2 + 0.027, 0.026, 0.042, depth + f)
  }
  b.bar(dark, [0, peak + 0.014, 0.075], [0, peak + 0.014, -depth], 0.024)
}

function casa(b: Taller) {
  const z = -0.25,
    front = 0.326,
    back = 2 * z - front,
    side = 1.281
  b.box(0x736351, 0, 0.004, z, 2 * side + 0.059, 0.208, front - back + 0.048)
  b.box(mortar, 0, 0.379, z, 2 * side, 0.63, front - back)
  b.box(dark, 0, 1.07, z, 2 * side, 0.78, front - back)
  for (const k of [-1, 1]) {
    b.frame(0, k === 1 ? front : back, k === 1 ? 0 : Math.PI)
    piedra(b, 0, 0.09, side * 2, 0.594, 7)
    tablas(b, 2 * side)
    b.box(dark, 0, 0.688, 0.023, side * 2 + 0.052, 0.065, 0.074)
    for (const s of [-1, 1]) {
      ventana(b, s * 0.908, 0.401, 0.342, 0.322, s === 1 || k === 1)
      ventana(b, s * 0.913, 1.025, 0.276, 0.274, s === -1)
    }
    if (k === -1) {
      ventana(b, 0, 0.397, 0.38, 0.31, true)
      ventana(b, 0, 1.02, 0.379, 0.263, false)
    }
    b.frame(k * side, z, (k * Math.PI) / 2)
    piedra(b, 0, 0.09, front - back, 0.594, 7)
    tablas(b, front - back)
    b.box(dark, 0, 0.688, 0.022, front - back + 0.064, 0.065, 0.078)
    b.face(timber, [-0.64, 1.35, 0.001], [0.64, 1.35, 0.001], [0, 2.011, 0.001])
    for (let j = 0; j < 10; j++) {
      const r = 0.61 - j * 0.058
      b.panel(b.rng.pick(cedar), 0, 1.393 + j * 0.058, 0.011, 2 * r, 0.052)
    }
    for (const s of [-1, 1]) {
      ventana(b, s * 0.28, 0.401, 0.234, 0.317, s === 1)
      ventana(b, s * 0.28, 1.025, 0.205, 0.274, s === -1)
      b.box(dark, s * 0.574, 1.033, 0, 0.059, 0.698, 0.071)
    }
    ventana(b, 0, 1.583, 0.19, 0.215, true, false)
  }
  // Saliente de madera sobre el acceso, sostenida por columnas de ciprés.
  b.frame()
  b.box(dark, 0, 1.015, 0.514, 1.062, 0.721, 0.422)
  for (const k of [-1, 1]) {
    b.frame()
    const x = k * 0.53
    b.face(timber, [x, 1.333, z], [x, 1.333, 0.725], [x, 1.38, 0.725], [x, 2.011, z])
    b.frame(0.53 * k, 0.514, (k * Math.PI) / 2)
    tablas(b, 0.416, 1.35)
    ventana(b, 0, 1.007, 0.167, 0.285, false, false)
  }
  b.frame(0, 0.725)
  tablas(b, 1.062, 1.348)
  b.box(dark, 0, 0.685, 0.014, 1.134, 0.067, 0.063)
  ventana(b, 0, 1.037, 0.445, 0.34, true, false)
  for (const k of [-1, 1]) {
    ventana(b, k * 0.377, 1.037, 0.159, 0.339, k === 1, false)
    b.box(honey, k * 0.502, 1.027, 0.024, 0.03, 0.582, 0.035)
  }
  b.box(timber, 0, 0.803, 0.08, 0.919, 0.081, 0.136)
  for (let i = -7; i <= 7; i++) b.tuft(i % 3 ? 0xe93030 : 0xf9975a, i * 0.059, 0.867, 0.101, 0.034, 0.041)

  b.frame()
  b.box(0x937966, 0, 0.06, 0.557, 1.039, 0.184, 0.544)
  for (let i = 0; i < 3; i++) b.box(0xb8a17f, 0, 0.097 - i * 0.044, 0.839 + i * 0.079, 0.882, 0.102, 0.103)
  b.frame(0, front)
  b.box(dark, 0, 0.392, 0.024, 0.569, 0.516, 0.066)
  for (const s of [-1, 1]) {
    b.panel(0x96532c, s * 0.12, 0.389, 0.059, 0.224, 0.468)
    b.panel(lit, s * 0.12, 0.457, 0.063, 0.176, 0.257)
    for (const j of [-1, 0, 1]) b.panel(dark, s * 0.12, 0.461 + j * 0.071, 0.065, 0.182, 0.009)
    b.panel(dark, s * 0.12, 0.457, 0.066, 0.011, 0.266)
    b.panel(timber, s * 0.12, 0.25, 0.064, 0.172, 0.104)
    b.box(0xd4aa56, s * 0.04, 0.337, 0.074, 0.021, 0.048, 0.027)
    const x = s * 0.436
    b.box(0x91826a, x, 0.196, 0.364, 0.157, 0.179, 0.165)
    b.bar(timber, [x, 0.246, 0.364], [x, 0.683, 0.364], 0.066, 8, 0.055)
    b.bar(dark, [x, 0.466, 0.364], [x - s * 0.191, 0.662, 0.364], 0.036, 6)
    b.bar(dark, [x, 0.466, 0.364], [x, 0.662, 0.152], 0.036, 6)
  }

  b.frame(0, z)
  faldon(b, 1.414, 1.332, 0.706, 2.011, 11)
  b.frame(0, z, Math.PI)
  faldon(b, 1.414, 1.332, 0.706, 2.011, 11)
  b.frame(0, z)
  faldon(b, 0.609, 1.317, 1.083, 2.011, 14)
  b.bar(0x614230, [-1.436, 2.019, 0], [1.436, 2.019, 0], 0.028, 6)
  for (const k of [-1, 1]) lucarna(b, k * 0.913, 0.374, 0.162, 1.404, 1.673, 1.865, 0.554)
  lucarna(b, 0, 0.696, 0.196, 1.397, 1.724, 1.969, 0.918)
  b.frame()
  b.box(mortar, 0.354, 1.971, z, 0.219, 0.626, 0.227)
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    b.frame(0.354 + 0.11 * Math.sin(a), z + 0.114 * Math.cos(a), a)
    piedra(b, 0, 1.937, 0.215, 0.332, 5)
  }
  b.frame()
  b.box(0x695446, 0.354, 2.28, z, 0.279, 0.055, 0.28)
  b.box(0xb9a18a, 0.354, 2.316, z, 0.25, 0.022, 0.253)
}

function bandera(b: Taller) {
  b.frame(1.079, 0.91)
  b.box(0x70675a, 0, 0.014, 0, 0.208, 0.135, 0.207)
  b.box(0xb1a28d, 0, 0.095, 0, 0.15, 0.074, 0.151)
  b.bar(trim, [0, 0.12, 0], [0, 1.606, 0], 0.015, 8, 0.009)
  b.bar(0xe0c188, [0.037, 0.202, 0.006], [0.01, 1.573, 0.003], 0.003)
  b.tuft(0xe6ac35, 0, 1.608, 0, 0.024)
  const cloth = (u: number, v: number): Point => [
    0.012 + 0.57 * u,
    1.562 - 0.333 * v - 0.052 * u + 0.021 * Math.sin(6 * u),
    0.05 * Math.sin(8 * u) * (0.32 + 0.68 * u) + 0.012 * v,
  ]
  for (let i = 0; i < 12; i++) {
    const u = i / 12,
      v = (i + 1) / 12
    for (let row = 0; row < 3; row++) {
      const a = row / 3,
        d = (row + 1) / 3
      b.face(row === 1 ? 0xfffdf4 : 0x63bafa, cloth(u, d), cloth(v, d), cloth(v, a), cloth(u, a))
    }
  }
  const [x, y, z] = cloth(0.5, 0.5)
  b.tuft(0xe9a52a, x, y, z, 0.041, 0.039)
}

function cartel(b: Taller) {
  b.frame(-0.796, 1.164, 0.122)
  for (const x of [-0.29, 0.29]) b.bar(dark, [x, -0.05, 0], [x, 0.427, 0], 0.032, 6)
  b.box(timber, 0, 0.299, 0, 0.769, 0.225, 0.066)
  b.box(dark, 0, 0.421, 0, 0.815, 0.039, 0.096)
  b.panel(0x673821, 0, 0.295, 0.035, 0.723, 0.169)
  // Letras de madera sobre la tabla del parque.
  const glyphs = [
    [
      [0, 1],
      [0, 0],
      [1, 0],
    ],
    [
      [0, 0],
      [0.5, 1],
      [1, 0],
      [0.79, 0.414],
      [0.21, 0.414],
    ],
    [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ],
    [
      [0.5, 0],
      [0.5, 1],
    ],
    [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ],
  ]
  const point = (i: number, [x, y]: number[]): Point => [-0.216 + i * 0.103 + x * 0.069, 0.236 + y * 0.112, 0.042]
  glyphs.forEach((path, i) => {
    for (let j = 1; j < path.length; j++) b.bar(trim, point(i, path[j - 1]), point(i, path[j]), 0.01)
  })
  b.bar(trim, point(3, [0.45, 1.125]), point(3, [0.77, 1.306]), 0.008)
  b.face(trim, [-0.346, 0.257, 0.041], [-0.247, 0.257, 0.041], [-0.299, 0.348, 0.041])
  b.face(0x548858, [-0.351, 0.25, 0.044], [-0.243, 0.25, 0.044], [-0.294, 0.311, 0.044])
}

function jardin(b: Taller) {
  b.frame()
  for (let i = 0; i < 7; i++) {
    const z = 1.081 + i * 0.129,
      w = 0.411 - i * 0.045
    for (let k = 0; k < 2; k++) {
      const x = (k - 0.5) * w
      b.box(b.rng.pick([0xdebd8c, 0xc2ab8b, 0xdac298]), x, 0.001, z, w - 0.009, 0.019, 0.124)
    }
  }
  // Canteros con lupinos y matas de notro. El sendero se estrecha hasta
  // el vértice de la ficha, dejando el frente y las dos ventanas libres.
  for (const s of [-1, 1]) {
    for (let k = 0; k < 10; k++) {
      const x = s * (0.552 + 0.087 * k),
        z = 0.528 + b.rng() * 0.053
      const h = 0.08 + b.rng() * 0.047
      b.tuft(k % 2 ? 0x507537 : 0x6a9239, x, h * 0.58, z, 0.083, h)
      b.tuft(k % 3 ? 0xff4e24 : 0xefb23d, x + 0.034, h * 1.39, z + 0.044, 0.045)
    }
    for (let k = 0; k < 7; k++) {
      const x = s * (0.405 + 0.085 * k),
        z = 1.367 - 0.062 * k
      b.tuft(k % 2 ? 0x708c37 : 0x87a138, x, 0.058, z, 0.083, 0.082)
      for (const i of [-1, 1]) {
        const h = 0.147 + b.rng() * 0.176
        const u = x + i * 0.022,
          v = z + i * 0.037
        b.bar(0x557638, [u, 0.031, v], [u, h * 0.65, v], 0.011, 3)
        b.bar(i === 1 ? 0x9f71ed : 0xff85c7, [u, h * 0.39, v], [u, h, v], 0.034, 5, 0)
      }
    }
  }
  // Cipreses a ambos lados de la casa. Las copas permanecen debajo
  // de la cumbrera para que se lean las tres lucarnas desde la plaza.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = 1.527 * s,
        z = -0.71 + i * 0.523
      const h = i === 0 ? 1.49 : i === 1 ? 0.964 : 0.741
      b.bar(0x5a3324, [x, -0.042, z], [x, h * 0.9, z], 0.041, 6, 0.015)
      for (let j = 0; j < 4; j++) {
        const r = 0.188 - j * 0.031,
          a = h * (0.142 + 0.159 * j)
        b.bar([0x154237, 0x14583e, 0x236746, 0x3b7740][j], [x, a, z], [x + 0.011, a + h * 0.38, z], r, 8, 0)
      }
    }
  }
  for (const s of [-1, 1]) {
    const x = s * 1.38,
      z = 0.81
    const h = s === 1 ? 0.8 : 1.17
    b.bar(0x61422f, [x, -0.034, z], [x, h * 0.84, z], 0.046, 7, 0.025)
    for (let j = 0; j < 7; j++) {
      const a = j * 2.4,
        r = 0.138 * (1 - j / 8)
      const pt: Point = [x + Math.cos(a) * r, h * (0.465 + j * 0.076), z + Math.sin(a) * r]
      b.bar(0x75462a, [x, pt[1] - 0.218, z], pt, 0.018)
      b.tuft((s === 1 ? [0xc95422, 0xee7223, 0xffa429] : [0xc98519, 0xeea51c, 0xffcb47])[j % 3], ...pt, 0.142, 0.159)
    }
  }
  // Jardín posterior. Los cipreses enmarcan el banco de madera del patio.
  for (const s of [-1, 1]) {
    const x = 0.684 * s
    b.bar(timber, [x, -0.037, -1.236], [x, 1.261, -1.236], 0.049, 6, 0.02)
    for (let j = 0; j < 4; j++) {
      const h = 0.221 + 0.215 * j
      b.bar([0x194636, 0x286345, 0x2b7240, 0x4d8843][j], [x, h, -1.236], [x - 0.021, h + 0.608, -1.236], 0.231 - 0.029 * j, 8, 0)
    }
    for (let i = 0; i < 6; i++) {
      const u = s * (0.164 + i * 0.176)
      b.tuft(0x548443, u, 0.095, -0.989, 0.129, 0.133)
      b.tuft(i % 2 ? 0xd85c43 : 0xe2a63b, u, 0.19, -1.035, 0.047)
    }
    b.box(iron, 0.199 * s, 0.118, -1.366, 0.042, 0.265, 0.045)
    b.box(iron, 0.199 * s, 0.047, -1.445, 0.042, 0.127, 0.045)
  }
  for (let i = 0; i < 3; i++) b.box(honey, 0, 0.113, -1.397 - 0.043 * i, 0.532, 0.024, 0.04)
  for (let i = 0; i < 2; i++) b.box(timber, 0, 0.189 + 0.061 * i, -1.39, 0.532, 0.048, 0.024)
  cartel(b)
  bandera(b)
}

export function lanin(): BufferGeometry {
  const b = new Taller()
  casa(b)
  jardin(b)
  return b.finish()
}
