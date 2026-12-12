import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import type { Ala } from './manzana.ts'

type Point = [number, number, number]
const walls = [0xb87749, 0xc98e54, 0x9b5535, 0xffe1ab, 0x81482c]
const roofs = [0xb73725, 0xdf5731, 0x683b2b, 0x226765, 0x993b27]
const wood = 0x874625,
  beam = 0x4f3026,
  pine = 0xcca066,
  white = 0xffefd0,
  stone = 0x887762
const amber = 0xffbe53,
  glass = 0x2c3937
const floorHeight = 0.445
const front = -0.297

// The local ridge points towards the common wall. Keep the two ends of
// each run explicit so the joined halves meet exactly, including the trim.
class Frame {
  private points: number[] = []
  private colors: number[] = []
  private paint = new Color()
  private cos: number
  private sin: number
  private x: number
  private z: number
  private joint: number
  readonly chimneys: Point[] = []

  constructor(c: Ala) {
    this.x = c.x
    this.z = c.z
    this.cos = Math.cos(c.angle)
    this.sin = Math.sin(c.angle)
    this.joint = c.largo
  }

  world([x, y, z]: Point): Point {
    return [this.x + x * this.cos + z * this.sin, 0.055 + y, this.z + z * this.cos - x * this.sin]
  }

  face(tint: number, a: Point, b: Point, c: Point, d?: Point) {
    this.paint.setHex(tint)
    for (const p of d ? [a, b, c, a, c, d] : [a, b, c]) {
      this.points.push(...this.world(p))
      this.colors.push(this.paint.r, this.paint.g, this.paint.b)
    }
  }

  run(tint: number, x: number, y: number, width: number, height: number, a: number, b: number) {
    const l = x - width / 2,
      r = x + width / 2,
      lo = y - height / 2,
      hi = y + height / 2
    this.face(tint, [r, lo, a], [l, lo, a], [l, hi, a], [r, hi, a])
    if (b !== this.joint) this.face(tint, [l, lo, b], [r, lo, b], [r, hi, b], [l, hi, b])
    this.face(tint, [r, lo, b], [r, lo, a], [r, hi, a], [r, hi, b])
    this.face(tint, [l, lo, a], [l, lo, b], [l, hi, b], [l, hi, a])
    this.face(tint, [l, hi, b], [r, hi, b], [r, hi, a], [l, hi, a])
  }

  finish() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.points, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    g.computeVertexNormals()
    g.userData.chimneys = this.chimneys
    return g
  }
}

// Only the glass gets the amber tint. The scene uses that exact colour to
// bring the lights up at dusk, without allocating materials per window.
function pane(b: Frame, end: boolean, plane: number, pos: number, y: number, tint: number, w = 0.123, h = 0.146) {
  const side = Math.sign(plane)
  const pt = (u: number, v: number, out: number): Point =>
    end ? [pos + u * side, y + v, plane + side * out] : [plane + side * out, y + v, pos - u * side]
  function panel(color: number, r: number, t: number, out: number) {
    b.face(color, pt(-r, -t, out), pt(r, -t, out), pt(r, t, out), pt(-r, t, out))
  }
  panel(beam, w / 2 + 0.018, h / 2 + 0.018, 0.005)
  panel(tint, w / 2, h / 2, 0.012)
  if (w > 0.11) panel(pine, 0.006, h / 2, 0.016)
}

// Shallow folds in the metal sheets give highlights at low camera angles.
// Each pitch reaches the same height on either side of the join.
function roof(b: Frame, tint: number, edge: number, tip: number, gutter: number, start: number, stop: number, joined: boolean) {
  const count = stop - start > 0.79 ? 4 : 3
  const folds: [number, number][] = [[start, 0]]
  for (let i = 1; i < count; i++) {
    const z = start + ((stop - start) * i) / count
    folds.push([z - 0.017, 0], [z, 0.012], [z + 0.017, 0])
  }
  folds.push([stop, 0])
  for (const s of [-1, 1]) {
    const x = s * edge
    for (let i = 1; i < folds.length; i++) {
      const [a, lo] = folds[i - 1],
        [c, hi] = folds[i]
      b.face(tint, [0, tip + lo, a], [0, tip + hi, c], [x, gutter + hi, c], [x, gutter + lo, a])
    }
    for (const z of joined ? [start] : [start, stop])
      b.face(white, [0, tip, z], [x, gutter, z], [x, gutter - 0.036, z], [0, tip - 0.036, z])
    b.run(beam, x, gutter - 0.014, 0.019, 0.034, start, stop)
  }
  b.run(tint, 0, tip + 0.004, 0.042, 0.035, start, stop)
}

function dormer(b: Frame, h: number, tint: number) {
  const x = 0.287,
    z = 0.163
  const top = h + 0.316
  b.run(wood, 0.23, h + 0.019, 0.114, 0.118, z - 0.129, z + 0.129)
  b.face(wood, [x, h + 0.078, z + 0.129], [x, h + 0.078, z - 0.129], [x, top, z])
  pane(b, false, x, z, h + 0.124, amber, 0.087, 0.093)
  for (const s of [-1, 1]) {
    const edge = z + 0.159 * s
    b.face(tint, [0, top, z], [0.34, top, z], [0.34, h + 0.034, edge], [0, h + 0.034, edge])
    b.face(white, [0.34, top, z], [0.34, h + 0.034, edge], [0.34, h + 0.007, edge], [0.34, top - 0.027, z])
  }
}

// An open passage at ground level, a timber bridge one floor above it.
// The long beams, handrails and roof run through the middle without end caps.
function gallery(b: Frame, from: number, to: number, tint: number) {
  const floor = floorHeight
  b.run(pine, 0, floor, 0.484, 0.061, from, to)
  b.face(wood, [-0.242, floor - 0.031, from], [0.242, floor - 0.031, from], [0.242, floor - 0.031, to], [-0.242, floor - 0.031, to])
  for (const s of [-1, 1]) {
    const x = s * 0.213
    b.run(stone, x, 0.015, 0.11, 0.24, from + 0.01, from + 0.121)
    b.run(beam, x, floor, 0.055, 0.735, from + 0.037, from + 0.094)
    // Paired diagonal knee braces form the spring of the arch.
    const a = from + 0.077,
      d = from + (to - from) * 0.72
    for (const u of [-0.022, 0.022]) {
      const v = x + u
      b.face(wood, [v, 0.142, a], [v, 0.22, a], [v, 0.448, d - 0.052], [v, 0.448, d])
    }
    b.face(wood, [x - 0.022, 0.142, a], [x + 0.022, 0.142, a], [x + 0.022, 0.448, d], [x - 0.022, 0.448, d])
    b.run(beam, x, floor - 0.048, 0.066, 0.068, from, to)
    b.run(wood, x, floor + 0.093, 0.038, 0.046, from, to)
    b.run(pine, x, floor + 0.166, 0.047, 0.041, from, to)
    b.run(beam, x, floor + 0.191, 0.034, 0.381, to - 0.079, to - 0.045)
    b.run(beam, x, 0.798, 0.057, 0.041, from, to)
    const v = x + s * 0.014
    b.face(
      beam,
      [v, floor + 0.006, from + 0.112],
      [v, floor + 0.04, from + 0.112],
      [v, floor + 0.158, to - 0.074],
      [v, floor + 0.124, to - 0.074],
    )
  }
  roof(b, tint, 0.262, 0.994, 0.802, from - 0.008, to, true)
  b.run(beam, 0, floor + 0.171, 0.149, 0.302, from, from + 0.016)
  pane(b, true, from + 0.016, 0, floor + 0.235, amber, 0.092, 0.089)
}

// Only one of the three wings supplies the shared octagonal tower. Its
// inradius encloses all three narrow roof ends, regardless of rotation.
function lookout(b: Frame, z: number, h: number, tint: number) {
  const pt = (i: number, r: number, y: number): Point => {
    const a = ((i + 0.5) * Math.PI) / 4
    return [r * Math.sin(a), y, z + r * Math.cos(a)]
  }
  const peak = h + 0.781
  for (let i = 0; i < 8; i++) {
    const ring = (color: number, r: number, low: number, high: number, upper = r) => {
      b.face(color, pt(i, r, low), pt(i + 1, r, low), pt(i + 1, upper, high), pt(i, upper, high))
    }
    ring(stone, 0.363, -0.142, 0.099)
    ring(wood, 0.353, 0.091, h + 0.421)
    ring(beam, 0.358, h + 0.39, h + 0.452, 0.367)
    ring(pine, 0.367, h + 0.452, h + 0.488, 0.32)
    ring(beam, 0.32, h + 0.481, peak)
    ring(white, 0.32, peak - 0.028, peak + 0.006, 0.366)
    // Tall panes on all eight faces, set inside the timber frame.
    const paneAt = (u: number, y: number): Point => {
      const a = pt(i, 0.329, y),
        d = pt(i + 1, 0.329, y)
      return [a[0] + (d[0] - a[0]) * u, y, a[2] + (d[2] - a[2]) * u]
    }
    b.face(
      i % 3 === 1 ? glass : amber,
      paneAt(0.11, peak - 0.244),
      paneAt(0.89, peak - 0.244),
      paneAt(0.89, peak - 0.056),
      paneAt(0.11, peak - 0.056),
    )
    b.face(tint, pt(i, 0.369, peak + 0.006), pt(i + 1, 0.369, peak + 0.006), [0, peak + 0.409, z])
  }
  b.run(beam, 0, peak + 0.418, 0.044, 0.104, z - 0.022, z + 0.022)
  b.run(0xf5b348, 0, peak + 0.482, 0.056, 0.053, z - 0.028, z + 0.028)
}

// The outward gable is the street entrance. The inner gable is only visible
// above the gallery, where the upper storeys look down onto the crossing.
function gable(b: Frame, z: number, w: number, floors: number, tip: number) {
  const side = Math.sign(z),
    h = floors * floorHeight
  b.face(wood, [-w * side, h, z], [w * side, h, z], [0, tip, z])
  pane(b, true, z, 0, h + 0.143, amber, 0.115, 0.124)
  const trim = z + 0.016 * side
  for (let i = 0; i < floors; i++) {
    const y = (i + 0.5) * floorHeight
    b.run(beam, 0, (i + 1) * floorHeight - 0.014, 2 * w + 0.018, 0.03, trim - 0.012, trim + 0.012)
    if (side > 0 && i < 2) continue
    for (const s of [-1, 1]) {
      pane(b, true, z, s * w * 0.599, y, i === 0 || s > 0 ? amber : glass, i === 0 ? 0.092 : 0.116)
      if (i === 0) continue
      const u = w * s
      b.face(wood, [u, y - 0.202, trim], [u, y - 0.161, trim], [u * 0.53, y - 0.108, trim], [u * 0.53, y - 0.15, trim])
    }
  }
  if (side < 0) {
    b.run(beam, 0, 0.182, 0.133, 0.288, front - 0.035, front)
    b.run(pine, 0, 0.041, 0.202, 0.085, -0.378, front - 0.014)
    b.run(wood, 0, 0.324, 0.191, 0.033, -0.373, front)
    b.run(amber, 0, 0.254, 0.069, 0.069, front - 0.04, front - 0.032)
    if (floors > 1) {
      // A narrow street balcony tucked under the overhang.
      const y = h - floorHeight
      b.run(pine, 0, y, 1.69 * w, 0.043, -0.378, front)
      b.run(wood, 0, y + 0.128, 1.69 * w, 0.027, -0.378, -0.354)
      for (const i of [-2, -1, 0, 1, 2]) {
        const x = i * w * 0.394
        b.face(beam, [x - 0.011, y, -0.373], [x + 0.011, y, -0.373], [x + 0.011, y + 0.128, -0.373], [x - 0.011, y + 0.128, -0.373])
      }
    }
  }
}

export function hosteria(c: Ala): BufferGeometry {
  const b = new Frame(c)
  const row = c.modo === 'hilera',
    bridge = c.modo === 'galeria'
  const h = floorHeight * c.pisos
  const roofColor = roofs[c.techo]
  const w = c.modo === 'mirador' ? 0.237 : 0.298
  const edge = w + (c.modo === 'mirador' ? 0.031 : 0.048)
  const end = row ? c.largo : bridge ? 0.216 : c.largo - 0.17
  const tip = h + (c.techo === 3 ? 0.424 : 0.375)
  const gutter = h + 0.013 - ((edge - w) * (tip - h - 0.013)) / w
  // The foundations extend below the sloping surface; all other heights
  // are shared by the whole block, independent of individual terrain samples.
  b.run(stone, 0, -0.029, 2 * w + 0.021, 0.23, front - 0.011, end)
  b.run(walls[c.paleta], 0, h / 2 + 0.04, 2 * w, h - 0.08, front, end)
  const bays = row ? 3 : 2
  for (const s of [-1, 1]) {
    const x = w * s
    for (let i = 0; i <= bays; i++) {
      const z = front + ((end - front) * i) / bays
      b.run(beam, x, h / 2, 0.023, h, z - 0.013, Math.min(z + 0.013, end))
    }
    for (let i = 0; i < c.pisos; i++) {
      const y = (i + 0.5) * floorHeight
      b.run(beam, x, (i + 1) * floorHeight - 0.015, 0.028, 0.031, front, end)
      for (let j = 0; j < bays; j++) {
        const z = front + ((end - front) * (j + 0.5)) / bays
        const light = (i + j + (s > 0 ? 1 : 0) + c.paleta) % 4
        pane(b, false, x, z, y, light ? amber : glass)
      }
    }
  }
  gable(b, front, w, c.pisos, tip)
  if (bridge) {
    gable(b, end, w, c.pisos, tip)
    gallery(b, end, c.largo, roofColor)
  }
  roof(b, roofColor, edge, tip, gutter, -0.378, bridge ? end + 0.058 : end, !bridge)
  if (row) dormer(b, h, roofColor)
  if (c.modo === 'mirador' && c.torre) lookout(b, c.largo, h, roofColor)

  const x = -w * 0.5,
    z = -0.149
  b.run(stone, x, tip - 0.085, 0.109, 0.457, z - 0.054, z + 0.054)
  b.run(beam, x, tip + 0.144, 0.139, 0.042, z - 0.071, z + 0.071)
  b.chimneys.push(b.world([x, tip + 0.165, z]))
  return b.finish()
}
