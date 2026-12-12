// A single vertex-coloured miniature. The local +Z side of each volume
// faces the plaza. All the relief, clock hands and openings are geometric.
import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { createRng } from '../../src/shared/random.ts'

type P = [number, number, number]
const tau = Math.PI * 2,
  slate = 0x394452,
  lead = 0x27313b,
  metal = 0x282924,
  brass = 0xc99344
const dark = 0x492b20,
  bark = 0x714027,
  cedar = 0x9c5632,
  shutters = 0xc67130,
  trim = 0xe2bf84
const amber = 0xffbe53,
  blue = 0x355567,
  grey = 0x817368,
  pale = 0xc5b69e
const granite = [0xb1a18a, 0xa99680, 0xa7998b, 0x998f82, 0xc3ae96, 0x918476, 0xb29b82]
const slabs = [0xc2b59f, 0xbbae99, 0xccc1af, 0xc5b79d, 0xb7a995]

class Model {
  private positions: number[] = []
  private colors: number[] = []
  private color = new Color()
  private x = 0
  private z = 0
  private c = 1
  private s = 0
  random = createRng(19400317)

  at(x = 0, z = 0, angle = 0) {
    this.x = x
    this.z = z
    this.c = Math.cos(angle)
    this.s = Math.sin(angle)
  }

  face(tint: number, a: P, b: P, c: P, d?: P, light = 1) {
    const color = this.color.setHex(tint).multiplyScalar(light)
    for (const [x, y, z] of d ? [a, b, c, a, c, d] : [a, b, c]) {
      this.positions.push(this.x + x * this.c + z * this.s, y, this.z + z * this.c - x * this.s)
      this.colors.push(color.r, color.g, color.b)
    }
  }

  panel(tint: number, x: number, y: number, z: number, w: number, h: number) {
    const l = x - w / 2,
      r = x + w / 2,
      b = y - h / 2,
      t = y + h / 2
    this.face(tint, [l, b, z], [r, b, z], [r, t, z], [l, t, z])
  }

  box(tint: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const l = x - w / 2,
      r = x + w / 2,
      b = y - h / 2,
      t = y + h / 2,
      f = z + d / 2,
      a = z - d / 2
    this.panel(tint, x, y, f, w, h)
    this.panel(tint, x, y, a, w, h)
    this.face(tint, [l, b, f], [l, b, a], [l, t, a], [l, t, f])
    this.face(tint, [r, b, f], [r, b, a], [r, t, a], [r, t, f])
    this.face(tint, [l, t, f], [r, t, f], [r, t, a], [l, t, a])
  }

  // Narrow joints and chipped upper edges break up the masonry in close-up.
  masonry(x: number, z: number, w: number, y: number, height: number, rows: number) {
    const rng = this.random,
      dy = height / rows
    for (let i = 0; i < rows; i++) {
      let u = x - w / 2
      const end = x + w / 2
      while (u < end - 0.001) {
        const length = dy * (1.02 + rng() * 1.55)
        const v = u + length > end - dy * 0.51 ? end : u + length
        const tone = rng.pick(granite)
        const a = y + i * dy + 0.002,
          b = a + dy - 0.005,
          d = z + 0.003 + 0.004 * rng()
        const l = u + 0.002,
          r = v - 0.002
        this.face(tone, [l, a, d], [r, a, d], [r, b - 0.006, d], [l, b - 0.004, d])
        this.face(tone, [l, b - 0.004, d], [r, b - 0.006, d], [r - 0.003, b, z + 0.001], [l + 0.003, b, z + 0.001], 1.21)
        u = v
      }
    }
  }

  finish() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    g.computeVertexNormals()
    return g
  }
}

function windowPane(b: Model, x: number, y: number, z: number, w: number, h: number, lit: boolean, blinds = true) {
  b.panel(dark, x, y, z + 0.01, w + 0.027, h + 0.025)
  b.panel(lit ? amber : blue, x, y, z + 0.016, w, h)
  b.panel(trim, x, y, z + 0.019, 0.009, h)
  b.panel(trim, x, y + h * 0.12, z + 0.02, w, 0.009)
  if (blinds) {
    for (const s of [-1, 1]) {
      const a = x + s * (w * 0.69 + 0.014)
      b.box(shutters, a, y, z + 0.015, w * 0.34, h + 0.016, 0.021)
      for (const k of [-1, 1]) b.panel(cedar, a, y + k * h * 0.32, z + 0.028, w * 0.34, 0.012)
    }
    b.box(trim, x, y - h / 2 - 0.014, z + 0.021, w + 0.041, 0.019, 0.044)
  }
}

// A vaulted passage with actual clearance between the piers. Stone voussoirs
// continue around the inner surface of the arch, visible from both sides.
function arcade(b: Model, left: number, right: number, d: number, n: number, top: number) {
  const step = (right - left) / n,
    r = step * 0.381,
    spring = top - r - 0.072
  for (let j = 0; j <= n; j++) {
    const x = left + j * step
    b.box(grey, x, top / 2 - 0.05, 0, step - 2 * r, top + 0.1, d * 2)
    b.box(pale, x, 0.061, 0, step - 2 * r + 0.026, 0.19, d * 2 + 0.016)
    b.masonry(x, d, step - 2 * r, 0.144, top - 0.144, 6)
  }
  for (let j = 0; j < n; j++) {
    const x = left + (j + 0.5) * step
    const edge = (i: number, radius: number, z: number): P => [
      x + radius * Math.cos((i * Math.PI) / 13),
      spring + radius * Math.sin((i * Math.PI) / 13),
      z,
    ]
    for (let i = 0; i < 13; i++) {
      const a = edge(i, r, d),
        c = edge(i + 1, r, d)
      b.face(i % 2 ? grey : 0x68594c, a, c, edge(i + 1, r, -d), edge(i, r, -d))
      for (const s of [-1, 1]) {
        const z = s * d,
          lo = edge(i, r, z),
          hi = edge(i + 1, r, z)
        b.face(grey, lo, hi, [hi[0], top, z], [lo[0], top, z])
        const outer = r + (i === 6 ? 0.068 : 0.047)
        b.face(
          i === 6 ? pale : granite[i % 7],
          edge(i, r, z + s * 0.009),
          edge(i + 1, r, z + s * 0.009),
          edge(i + 1, outer, z + s * 0.009),
          edge(i, outer, z + s * 0.009),
        )
      }
    }
  }
}

// Dark slates in shallow courses; the two small fascias overhang the gables.
function pitched(b: Model, x: number, z: number, w: number, d: number, edge: number, tip: number) {
  const steps = w > 0.28 ? 6 : 2
  for (const s of [-1, 1]) {
    for (let i = 0; i < steps; i++) {
      const a = i / steps,
        c = (i + 1) / steps
      const u = z + s * d * a,
        v = z + s * d * c,
        hi = tip + (edge - tip) * a,
        lo = tip + (edge - tip) * c
      b.face(slate, [x - w, hi, u], [x + w, hi, u], [x + w, lo, v], [x - w, lo, v], i % 2 ? 0.96 : 1.04)
      b.face(lead, [x - w, lo, v], [x + w, lo, v], [x + w, lo - 0.009, v], [x - w, lo - 0.009, v])
    }
    b.box(dark, x, edge - 0.012, z + s * d, 2 * w, 0.026, 0.019)
    for (const sign of [-1, 1]) {
      const end = x + sign * w
      b.face(cedar, [end, tip, z], [end, edge, z + s * d], [end, edge - 0.035, z + s * d], [end, tip - 0.035, z])
    }
  }
  b.box(lead, x, tip + 0.002, z, 2 * w, 0.015, 0.024)
}

function dormer(b: Model, x: number, d: number, top: number) {
  const z = d * 0.782
  b.box(bark, x, top + 0.085, z - 0.061, 0.147, 0.158, 0.122)
  b.face(cedar, [x - 0.074, top + 0.164, z], [x + 0.074, top + 0.164, z], [x, top + 0.235, z])
  windowPane(b, x, top + 0.119, z, 0.093, 0.081, true, false)
  for (const s of [-1, 1]) {
    const end = x + s * 0.091
    b.face(lead, [x, top + 0.239, z + 0.023], [end, top + 0.155, z + 0.023], [end, top + 0.155, 0.01], [x, top + 0.239, 0.01])
    b.face(
      trim,
      [x, top + 0.239, z + 0.023],
      [end, top + 0.155, z + 0.023],
      [end, top + 0.139, z + 0.023],
      [x, top + 0.223, z + 0.023],
    )
  }
}

// Museum, library and civic offices share their granite arcades, log walls
// and orange shutters, with different rhythms and rooflines on each wing.
function wing(b: Model, w: number, d: number, n: number, high: boolean, arches: number) {
  const ground = high ? 0.534 : 0.442,
    h = ground + (high ? 0.341 : 0.299)
  const tip = h + (high ? 0.379 : 0.34)
  if (arches) arcade(b, -w + 0.043, w - 0.043, d, arches, ground)
  else {
    b.box(grey, 0, (ground - 0.1) / 2, 0, w * 2, ground + 0.1, d * 2)
    b.masonry(0, d, w * 2, 0.009, ground - 0.012, 6)
    b.masonry(0, -d - 0.01, w * 2, 0.009, ground - 0.012, 6)
  }
  b.box(bark, 0, (ground + h) / 2, 0, w * 2, h - ground, d * 2)
  for (const s of [-1, 1]) {
    const x = w * s
    b.face(bark, [x, h, d], [x, h, -d], [x, tip, 0])
    if (!arches) {
      b.box(grey, x, ground / 2, 0, 0.019, ground, d * 2)
    }
    b.panel(dark, 0, ground, d * s, w * 2 + 0.057, 0.055)
    for (let i = 0; i < 6; i++) {
      const y = ground + ((h - ground) * (i + 0.51)) / 6
      b.panel(i % 2 ? 0x804929 : 0x724028, 0, y, s * (d + 0.003), 2 * w, (h - ground) / 6 - 0.006)
    }
    b.box(dark, 0, ground, d * s, 2 * w + 0.053, 0.046, 0.063)
    b.box(dark, 0, h - 0.014, d * s, 2 * w + 0.048, 0.035, 0.052)
    b.box(dark, x, (h + ground) / 2, s * d, 0.045, h - ground, 0.042)
  }
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w * 2) / n - w
    const lit = i % 3 !== 2
    windowPane(b, x, (h + ground) / 2, d, 0.121, 0.176, lit)
    b.panel(dark, x, (h + ground) / 2, -d - 0.009, 0.151, 0.197)
    b.panel(blue, x, (h + ground) / 2, -d - 0.016, 0.12, 0.16)
    if (!arches) {
      windowPane(b, x, 0.241, d, 0.109, 0.171, !lit, false)
      if (i % 2 === 0) {
        b.panel(dark, x, 0.247, -d - 0.012, 0.147, 0.19)
        b.panel(lit ? blue : amber, x, 0.247, -d - 0.016, 0.117, 0.157)
        b.panel(trim, x, 0.247, -d - 0.02, 0.009, 0.157)
      }
    }
    if (high && i % 2 === 0) dormer(b, x, d, h)
  }
  pitched(b, 0, 0, w + 0.043, d + 0.063, h - 0.041, tip + 0.014)
  for (const k of [-1, 1]) {
    const x = w * 0.61 * k
    b.box(grey, x, tip - 0.058, -0.092, 0.103, 0.361, 0.104)
    b.box(lead, x, tip + 0.119, -0.092, 0.131, 0.038, 0.129)
  }
}

function clock(b: Model, y: number, z: number) {
  const n = 40
  const p = (i: number, r: number, d: number): P => [r * Math.sin((tau * i) / n), y + r * Math.cos((tau * i) / n), z + d]
  for (let i = 0; i < n; i++) {
    b.face(metal, p(i, 0.269, 0), p(i + 1, 0.269, 0), p(i + 1, 0.269, 0.035), p(i, 0.269, 0.035))
    b.face(brass, p(i, 0.269, 0.035), p(i + 1, 0.269, 0.035), p(i + 1, 0.249, 0.046), p(i, 0.249, 0.046))
    b.face(metal, p(i, 0.249, 0.046), p(i + 1, 0.249, 0.046), p(i + 1, 0.229, 0.046), p(i, 0.229, 0.046))
    b.face(0xfff1c9, p(i, 0.229, 0.046), p(i + 1, 0.229, 0.046), [0, y, z + 0.046])
  }
  // Small radial strokes and four physical clock faces keep the dial legible
  // when the camera orbits the plaza. The hands are set to ten past ten.
  const stroke = (a: number, x: number, h: number, u: number, k: number, w: number, d: number) => {
    const point = (s: number, r: number): P => [Math.cos(a) * s + Math.sin(a) * r, y + Math.cos(a) * r - Math.sin(a) * s, z + d]
    b.face(0x211f20, point(x - w, h), point(x + w, h), point(u + w, k), point(u - w, k))
  }
  const roman = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12,
      letters = roman[i]
    const widths: number[] = [...letters].map((l) => (l === 'I' ? 0.014 : 0.032))
    let offset = -widths.reduce((a, b) => a + b) / 2
    for (let j = 0; j < letters.length; j++) {
      const x = offset + widths[j] / 2,
        l = letters[j]
      if (l === 'I') stroke(a, x, 0.166, x, 0.211, 0.0047, 0.05)
      else {
        const r = l === 'V' ? 0 : 0.011
        stroke(a, x + r, 0.166, x - 0.011, 0.211, 0.005, 0.05)
        stroke(a, x - r, 0.166, x + 0.011, 0.211, 0.005, 0.05)
      }
      offset += widths[j]
    }
  }
  stroke((tau * 10.17) / 12, 0, -0.029, 0, 0.113, 0.016, 0.057)
  stroke(tau / 6, 0, -0.033, 0, 0.165, 0.012, 0.061)
  for (let i = 0; i < 8; i++) b.face(brass, p(i * 5, 0.021, 0.067), p(i * 5 + 5, 0.021, 0.067), [0, y, z + 0.067])
}

// A tiny enamel badge with a snowy mountain above the lake.
function shield(b: Model, z: number) {
  const y = 1.319
  for (const [r, tint, d] of [
    [0.118, brass, 0.012],
    [0.102, 0x22644b, 0.018],
  ]) {
    b.panel(tint, 0, y, z + d, 2 * r, 1.49 * r)
    b.face(tint, [-r, y - r * 0.74, z + d], [r, y - r * 0.74, z + d], [0, y - 1.37 * r, z + d])
  }
  b.face(0xf4e8c9, [-0.09, y - 0.027, z + 0.024], [0.067, y - 0.027, z + 0.024], [-0.028, y + 0.044, z + 0.024])
  b.face(0x72b4cf, [-0.09, y - 0.028, z + 0.025], [0.086, y - 0.028, z + 0.025], [0, y - 0.116, z + 0.025])
  b.panel(brass, 0.052, y + 0.032, z + 0.026, 0.034, 0.037)
}

function tower(b: Model) {
  const x = 0.268,
    z = -0.619,
    w = 0.362,
    h = 2.283
  b.at(x, z)
  b.box(0x746a5f, 0, (h - 0.1) / 2, 0, w * 2, h + 0.1, w * 2)
  for (let side = 0; side < 4; side++) {
    b.at(x, z, (side * tau) / 4)
    b.masonry(0, w, w * 2, 0.029, h - 0.047, 31)
    for (const s of [-1, 1]) {
      for (let i = 0; i < 19; i++) {
        const height = 0.117
        b.panel(granite[(i + side) % 7], (w - 0.038) * s, 0.063 + i * height, w + 0.008, 0.078, height - 0.004)
      }
    }
    clock(b, 1.924, w + 0.008)
    b.box(dark, 0, 1.531, w + 0.014, 0.292, 0.134, 0.041)
    for (const s of [-1, 1]) {
      b.panel(cedar, s * 0.063, 1.532, w + 0.039, 0.119, 0.105)
      b.panel(trim, s * 0.027, 1.532, w + 0.041, 0.011, 0.024)
    }
    b.box(lead, 0, 1.46, w + 0.031, 0.343, 0.028, 0.082)
    if (side === 0) shield(b, w)
    if (side !== 0) continue
    b.box(dark, 0, 0.369, w + 0.016, 0.316, 0.573, 0.044)
    for (const s of [-1, 1]) {
      b.panel(cedar, s * 0.074, 0.368, w + 0.041, 0.138, 0.536)
      b.panel(amber, s * 0.074, 0.476, w + 0.045, 0.094, 0.184)
      b.panel(brass, s * 0.032, 0.299, w + 0.048, 0.014, 0.052)
      windowPane(b, s * 0.208, 0.899, w, 0.087, 0.244, true, false)
    }
    windowPane(b, 0, 0.899, w, 0.102, 0.244, false, false)
    b.box(dark, 0, 0.714, w + 0.038, 0.536, 0.072, 0.161)
    for (let j = 0; j < 4; j++) b.box(j % 2 ? pale : grey, 0, 0.019 + j * 0.034, w + 0.209 - 0.049 * j, 0.514, 0.05 + j * 0.015, 0.059)
  }

  // A high slate cap with a short ridge and overhanging timber cornice.
  b.at(x, z)
  b.box(dark, 0, h - 0.02, 0, 0.828, 0.086, 0.828)
  b.box(lead, 0, h + 0.022, 0, 0.879, 0.043, 0.879)
  for (let s = 0; s < 4; s++) {
    b.at(x, z, (s * tau) / 4)
    for (let i = -3; i <= 3; i++) b.box(bark, 0.112 * i, h - 0.061, 0.386, 0.033, 0.075, 0.079)
    const p = (j: number, r: number): P => {
      const t = j / 8,
        a = 0.444 - 0.403 * t
      return [r * a, h + 0.043 + t * 0.451, a]
    }
    for (let i = 0; i < 8; i++) b.face(slate, p(i, -1), p(i, 1), p(i + 1, 1), p(i + 1, -1), i % 2 ? 1 : 0.91)
  }
  b.box(lead, 0, h + 0.481, 0, 0.102, 0.046, 0.102)
  b.box(brass, 0, h + 0.551, 0, 0.025, 0.129, 0.025)
  b.box(metal, 0, h + 0.58, 0, 0.018, 0.018, 0.145)
}

function flag(b: Model) {
  b.at(-0.522, 0.533)
  b.box(grey, 0, 0.065, 0, 0.237, 0.137, 0.237)
  b.box(pale, 0, 0.154, 0, 0.185, 0.052, 0.185)
  b.box(metal, 0, 0.9, 0, 0.026, 1.468, 0.026)
  b.box(brass, 0, 1.644, 0, 0.044, 0.051, 0.044)
  const pt = (i: number, j: number): P => [
    -0.111 * i,
    1.605 - 0.125 * j - 0.012 * i + 0.027 * Math.sin(i * 1.4),
    0.069 * Math.sin(i * 1.91) + 0.046 * j * Math.min(i, 1),
  ]
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 3; j++) b.face(j === 1 ? 0xfffdf0 : 0x60b9eb, pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1))
  const [x, y, z] = pt(3, 1.5)
  const edge = (i: number): P => {
    const u = Math.sin((i * tau) / 12),
      v = Math.cos((i * tau) / 12)
    return [x + 0.044 * u, y + 0.046 * v, z + 0.025 - 0.017 * v - 0.024 * u]
  }
  for (let i = 0; i < 12; i++) b.face(0xffb527, edge(i), edge(i + 1), [x, y, z + 0.025])
}

// Two low beds of lupines flank the path without blocking the sightlines.
function jardinera(b: Model, s: number) {
  b.at(1.071 * s, 1.108, (s * Math.PI) / 6)
  b.box(grey, 0, 0.047, 0, 0.468, 0.099, 0.177)
  b.box(pale, 0, 0.096, 0, 0.489, 0.031, 0.193)
  b.box(dark, 0, 0.108, 0, 0.446, 0.014, 0.146)
  for (let j = 0; j < 12; j++) {
    const x = (j - 5.5) * 0.035,
      z = j % 2 ? 0.03 : -0.028,
      h = 0.16 + b.random() * 0.043
    const foliage = b.random.pick([0x57733b, 0x728835, 0x486136])
    const flower = b.random.pick([0xa07bcd, 0xdf86a5, 0x7865ac, 0xfce4c5])
    const tip: P = [x + b.random() * 0.02 - 0.01, h + 0.045 + b.random() * 0.089, z]
    const ring = (i: number, r: number, y: number): P => [x + Math.cos((i * tau) / 5) * r, y, z + Math.sin((i * tau) / 5) * r]
    for (let i = 0; i < 5; i++) {
      b.face(foliage, ring(i, 0.061, 0.113), ring(i + 1, 0.061, 0.113), [x, h, z])
      b.face(flower, ring(i, 0.02, h - 0.013), ring(i + 1, 0.02, h - 0.013), tip)
    }
  }
}

function plaza(b: Model) {
  b.at()
  // Inset paving in alternating rows of dressed granite. Taper the last
  // few rows to keep the open end of the plaza within the point of the hex.
  for (let j = 0; j < 27; j++) {
    const z = -0.509 + 0.087 * j
    const w = Math.min(1.123, (1.965 - z - 0.043) * Math.sqrt(3))
    const n = Math.ceil(w * 11)
    for (let i = 0; i < n; i++) {
      const x = -w + (2 * w * i) / n + 0.002,
        u = -w + (2 * w * (i + 1)) / n - 0.002
      b.face(b.random.pick(slabs), [x, 0.026, z - 0.042], [x, 0.026, z + 0.042], [u, 0.026, z + 0.042], [u, 0.026, z - 0.042])
    }
  }
  for (const s of [-1, 1]) {
    b.box(grey, 0.884 * s, 0.007, 0.293, 0.043, 0.052, 1.657)
    b.box(grey, 0, 0.008, 0.343 + s * 0.729, 1.797, 0.053, 0.044)
    b.box(grey, 0.123 * s, 0.007, 0.468, 0.027, 0.052, 2.166)
    b.box(grey, 0, 0.007, 0.313 * s + 0.351, 2.117, 0.052, 0.026)
  }
  const at = (i: number, r: number): P => [Math.sin((i * tau) / 24) * r, 0.043, 0.386 + Math.cos((i * tau) / 24) * r]
  for (let i = 0; i < 24; i++) {
    b.face(i % 3 === 2 ? grey : slate, at(i, 0.387), at(i + 1, 0.387), at(i + 1, 0.347), at(i, 0.347))
    b.face(i % 2 ? pale : 0x9f8872, at(i, 0.345), at(i + 1, 0.345), [0, 0.043, 0.386])
  }
  for (const s of [-1, 1]) {
    jardinera(b, s)
    for (const z of [0.012, 0.768]) {
      b.at(s * 0.761, z, (-s * Math.PI) / 2)
      for (const x of [-0.133, 0.133]) b.box(metal, x, 0.107, 0, 0.023, 0.174, 0.055)
      b.box(cedar, 0, 0.112, 0.018, 0.361, 0.023, 0.102)
      b.box(bark, 0, 0.181, -0.033, 0.366, 0.066, 0.023)
    }
    b.at(0.758 * s, 1.168)
    b.box(grey, 0, 0.059, 0, 0.11, 0.135, 0.11)
    b.box(metal, 0, 0.308, 0, 0.025, 0.41, 0.025)
    b.box(metal, 0, 0.514, 0, 0.118, 0.028, 0.118)
    b.box(amber, 0, 0.586, 0, 0.093, 0.118, 0.093)
    b.box(metal, 0, 0.655, 0, 0.141, 0.024, 0.141)
    for (let i = 0; i < 4; i++) {
      const x = i < 2 ? -0.071 : 0.071,
        z = i === 1 || i === 2 ? -0.071 : 0.071
      b.face(metal, [x, 0.664, z], [-z, 0.664, x], [0, 0.731, 0])
    }
  }
}

export function civico(): BufferGeometry {
  const b = new Model()
  plaza(b)
  b.at(-0.073, -0.858)
  wing(b, 1.303, 0.226, 10, true, 6)
  for (const s of [-1, 1]) {
    const x = s * 1.312
    b.at(x, 0.021, (-s * Math.PI) / 2)
    wing(b, 0.91, 0.266, 7, s < 0, s < 0 ? 3 : 0)
    // Projecting end gables face the lake.
    b.at(x, 0.931)
    const stone = s < 0 ? 0.04 : 0.013
    b.masonry(0, stone, 0.527, 0.033, s < 0 ? 0.489 : 0.394, 7)
    for (const k of [-1, 1]) {
      windowPane(b, k * 0.117, 0.237, stone, 0.095, 0.161, true, false)
      windowPane(b, k * 0.122, s < 0 ? 0.706 : 0.584, 0.011, 0.104, 0.171, k === s)
    }
    windowPane(b, 0, s < 0 ? 0.987 : 0.853, 0.018, 0.09, 0.105, true, false)
    b.box(dark, 0, s < 0 ? 0.536 : 0.444, 0.026, 0.549, 0.046, 0.093)
  }
  tower(b)
  flag(b)
  return b.finish()
}
