// A settlement is baked once in board coordinates. The small parts share the
// same vertex colours and draw call as the trees, on GPU and software alike.
import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { barrio, type Casa } from '../../src/shared/barrio.ts'
import type { MoodId } from '../05-juego/maps.ts'
import type { Placed } from '../05-juego/rules.ts'
import { sampleAt, toBoard, WATER_LEVEL, type Field } from '../05-juego/terrain.ts'

type Point = [number, number, number]
type Plot = { x: number; z: number; radius: number }
const turn = Math.PI / 3
const timber = 0x514237,
  cedar = 0x927052,
  plank = 0xb19871,
  stone = 0x85867a,
  iron = 0x414946
const canvas = 0xeee5cd,
  rust = 0x945b43,
  slate = 0x4d6166
const palette = new Map<number, Color>()

class Batch {
  readonly plots: Plot[] = []
  private positions: number[] = []
  private colors: number[] = []
  private chimneys: Point[] = []
  private ox = 0
  private oy = 0
  private oz = 0
  private c = 1
  private s = 0
  private scale = 1

  at(x: number, y: number, z: number, angle: number, scale = 1) {
    this.ox = x
    this.oy = y
    this.oz = z
    this.c = Math.cos(angle) * scale
    this.s = Math.sin(angle) * scale
    this.scale = scale
  }

  private point([x, y, z]: Point): Point {
    return [this.ox + x * this.c + z * this.s, this.oy + y * this.scale, this.oz + z * this.c - x * this.s]
  }

  chimney(top: Point) {
    if (this.chimneys.length < 2) this.chimneys.push(this.point(top))
  }

  face(tint: number, a: Point, b: Point, c: Point, d?: Point, shade = 1) {
    let color = palette.get(tint)
    if (!color) palette.set(tint, (color = new Color(tint)))
    for (const p of d ? [a, b, c, a, c, d] : [a, b, c]) {
      this.positions.push(...this.point(p))
      this.colors.push(color.r * shade, color.g * shade, color.b * shade)
    }
  }

  // Bottom is always below ground or hidden by the upper faces.
  box(tint: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const l = x - w / 2,
      r = x + w / 2,
      lo = y - h / 2,
      hi = y + h / 2,
      f = z + d / 2,
      b = z - d / 2
    this.face(tint, [l, lo, f], [r, lo, f], [r, hi, f], [l, hi, f])
    this.face(tint, [r, lo, b], [l, lo, b], [l, hi, b], [r, hi, b])
    this.face(tint, [l, lo, b], [l, lo, f], [l, hi, f], [l, hi, b])
    this.face(tint, [r, lo, f], [r, lo, b], [r, hi, b], [r, hi, f])
    this.face(tint, [l, hi, f], [r, hi, f], [r, hi, b], [l, hi, b])
  }

  finish() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    g.computeVertexNormals()
    // Reserved ground for the woodland pass. All plots and chimney caps
    // are expressed in board coordinates before batching and recentring.
    if (this.plots.length) g.userData.plots = this.plots
    g.userData.chimneys = this.chimneys
    return g
  }
}

// Each roof is built in a local frame, with its ridge on the V axis.
// Turning that frame by 90° lets a wing run into the main pitch.
function roof(
  b: Batch,
  tint: number,
  x: number,
  z: number,
  w: number,
  d: number,
  eave: number,
  rise: number,
  across = false,
  mono = false,
) {
  const point = (u: number, h: number, v: number): Point => (across ? [x + v, h, z - u] : [x + u, h, z + v])
  const peak = eave + rise
  const overhang = Math.min(0.034, w * 0.19)
  const end = d + overhang
  const ridge = mono ? w : 0
  const strip = (color: number, u: number, y: number, width: number, height: number) => {
    if (across) b.box(color, x, y, z - u, end * 2, height, width)
    else b.box(color, x + u, y, z, width, height, end * 2)
  }
  if (mono) {
    // A high timber wall closes the tall side of the single pitch.
    if (across) b.box(cedar, x, eave + rise / 2, z - w + 0.006, d * 2, rise, 0.012)
    else b.box(cedar, x + w - 0.006, eave + rise / 2, z, 0.012, rise, d * 2)
  }
  for (const side of [-1, 1]) {
    const v = d * side
    b.face(cedar, point(-w * side, eave, v), point(w * side, eave, v), point(ridge, peak, v))
    if (mono && side > 0) continue
    const u0 = mono ? w + overhang : 0
    const u1 = (w + overhang) * side
    const pitch = rise / (mono ? 2 * w : w)
    const low = eave + 0.007 - overhang * pitch
    const high = peak + 0.007 + u0 * pitch
    const count = w < 0.16 ? 4 : 8
    for (let i = 0; i < count; i++) {
      const a = ((2 * i) / count - 1) * end * side
      const c = ((2 * (i + 1)) / count - 1) * end * side
      const lift = i % 2 ? 0.002 : 0
      b.face(
        tint,
        point(u0, high + lift, a),
        point(u0, high + 0.002 - lift, c),
        point(u1, low + 0.002 - lift, c),
        point(u1, low + lift, a),
        i % 2 ? 1.04 : 0.96,
      )
    }
    strip(iron, u1, low - 0.008, 0.014, 0.018)
    for (const v of [-end, end])
      b.face(timber, point(u0, high, v), point(u1, low, v), point(u1, low - 0.018, v), point(u0, high - 0.018, v))
  }
  strip(iron, mono ? w + overhang : 0, peak + 0.012 + (mono ? (overhang * rise) / (2 * w) : 0), 0.021, 0.013)
}

function windowAt(b: Batch, glass: number, x: number, y: number, z: number, side: number, end: boolean, half = 0.041, h = 0.04) {
  const pane = (color: number, r: number, height: number, inset: number) => {
    const point = (u: number, v: number): Point => (end ? [x + side * u, y + v, z + side * inset] : [x + side * inset, y + v, z - side * u])
    b.face(color, point(-r, -height), point(r, -height), point(r, height), point(-r, height))
  }
  pane(timber, half + 0.01, h + 0.01, 0.002)
  pane(glass, half, h, 0.005)
  pane(plank, 0.004, h, 0.008)
}

function belfry(b: Batch, tint: number, z: number, peak: number) {
  const deck = peak + 0.126
  b.box(0xc8c4b3, 0, deck / 2, z, 0.163, deck, 0.162)
  b.box(stone, 0, 0.027, z, 0.178, 0.074, 0.178)
  b.box(timber, 0, 0.108, z + 0.083, 0.097, 0.172, 0.015)
  const cap: Point = [0, deck + 0.227, z]
  for (const s of [-1, 1]) {
    b.box(iron, 0.08 * s, deck - 0.083, z, 0.013, 0.092, 0.067)
    b.box(iron, 0, deck - 0.083, z + 0.081 * s, 0.068, 0.091, 0.014)
    const a = 0.121 * s
    b.face(tint, [-a, deck, z + a], [a, deck, z + a], cap)
    b.face(tint, [a, deck, z + a], [a, deck, z - a], cap)
  }
  b.box(timber, 0, deck - 0.014, z, 0.243, 0.028, 0.243)
  b.box(0xb69456, 0, deck + 0.259, z, 0.014, 0.105, 0.014)
  b.box(0xb69456, 0, deck + 0.278, z, 0.066, 0.014, 0.014)
}

// A lower roof and contrasting siding make the joint between the two
// volumes readable from overhead. The left and right plans mirror each other.
function wing(b: Batch, c: Casa, side: number, inner: number, wall: number, tint: number, glass: number) {
  const outer = 0.451
  const shed = c.forma === 'galpon'
  const x = (side * (outer + inner)) / 2,
    z = shed ? -0.077 : 0.061,
    w = (outer - inner) / 2,
    d = 0.121
  const eave = c.pisos === 3 ? 0.347 : 0.183
  b.box(stone, x, 0.005, z, w * 2 + 0.012, 0.063, d * 2 + 0.013)
  b.box(wall, x, eave / 2, z, w * 2, eave, d * 2)
  b.box(timber, x, eave - 0.009, z, w * 2 + 0.012, 0.017, d * 2 + 0.014)
  // Continue the inner end under the main roof to close the valley.
  roof(b, tint, (outer * side) / 2, z, d, outer / 2, eave, shed ? 0.073 : 0.117, true, shed)
  for (let i = 0; i < Math.max(1, c.pisos - 1); i++) {
    const y = 0.102 + i * 0.157
    windowAt(b, glass, outer * side, y, z, side, false, 0.059)
    for (const s of [-1, 1]) windowAt(b, glass, x + side * 0.025, y, z + s * d, s, true, 0.048)
  }
}

function veranda(b: Batch, w: number, d: number, tint: number, rear: boolean) {
  const s = rear ? -1 : 1
  const start = s * d,
    end = s * 0.415
  const mid = (start + end) / 2,
    length = Math.abs(start - end)
  b.box(timber, 0, 0.003, mid, 2 * w, 0.057, length)
  for (let i = 0; i < 5; i++)
    b.box(i % 2 ? cedar : plank, 0, 0.034, start + ((end - start) * (i + 0.5)) / 5, 2 * w, 0.012, length / 5 - 0.003)
  for (const side of [-1, 1]) {
    const x = (w - 0.018) * side
    const h = rear ? 0.133 : 0.202
    b.box(timber, x, h / 2, end - s * 0.014, 0.019, h, 0.019)
    b.box(cedar, x, 0.098, mid, 0.017, 0.016, length)
  }
  if (rear) {
    // A sheltered back yard with a bench and slatted fencing.
    b.box(plank, 0, 0.069, end + 0.046, 2 * w - 0.044, 0.052, 0.046)
    b.box(timber, 0, 0.121, end + 0.014, 2 * w, 0.019, 0.012)
    for (let i = -2; i <= 2; i++) b.box(cedar, w * i * 0.31, 0.084, end + 0.014, 0.019, 0.091, 0.011)
  } else {
    const l = w + 0.036
    b.face(tint, [-l, 0.194, end + 0.017], [l, 0.194, end + 0.017], [l, 0.246, start - 0.012], [-l, 0.246, start - 0.012])
    b.box(timber, 0, 0.189, end + 0.017, 2 * l, 0.014, 0.015)
  }
}

function logs(b: Batch, x: number) {
  for (let i = 0; i < 3; i++) {
    const y = 0.014 + i * 0.025,
      length = 0.253 - i * 0.033
    b.box(i === 1 ? timber : cedar, x, y, 0, 0.079, 0.024, length)
    for (const s of [-1, 1]) {
      const z = s * (length / 2 + 0.001)
      b.face(plank, [x - 0.036, y - 0.01, z], [x + 0.036, y - 0.01, z], [x + 0.036, y + 0.01, z], [x - 0.036, y + 0.01, z])
    }
  }
}

// Half widths, half depths, first-floor eaves and roof rises, in the
// proportions of the original Patagonian models. The front faces local +Z.
const dimensions = {
  cabana: [0.229, 0.214, 0.218, 0.18],
  hosteria: [0.258, 0.201, 0.229, 0.212],
  capilla: [0.163, 0.24, 0.265, 0.222],
  galpon: [0.251, 0.23, 0.245, 0.106],
  refugio: [0.177, 0.232, 0.187, 0.246],
}
const walls = [0xc8c4b3, 0xa88461, 0x949487, 0x89664c, 0xc8c4b3]
const roofs = [slate, rust, 0x4c514e, 0x795747, 0x4b5b50]

function cabin(b: Batch, c: Casa, mood: MoodId) {
  const inn = c.forma === 'hosteria',
    barn = c.forma === 'galpon'
  const mono = c.techo === 'unaAgua',
    crossed = c.techo === 'cruzado'
  const side = c.anexo === 'alaIzq' ? -1 : c.anexo === 'alaDer' ? 1 : 0
  const gallery = c.anexo === 'galeria'
  const [w, d, base, pitch] = dimensions[c.forma]
  const x = -0.058 * side
  const eave = base + 0.16 * (c.pisos - 1),
    rise = mono ? 0.123 : pitch
  const peak = eave + rise
  const wall = walls[c.paleta],
    tint = roofs[c.paleta]
  const glass = mood === 'atardecer' ? 0xffc36c : 0x35505a
  b.box(stone, x, -0.011, 0, 2 * w + 0.012, 0.098, 2 * d + 0.014)
  b.box(wall, x, (base + 0.034) / 2, 0, 2 * w, base - 0.034, 2 * d)
  if (c.pisos > 1) b.box(cedar, x, (base + eave) / 2, 0, 2 * w, eave - base, 2 * d)
  for (let i = 0; i < c.pisos; i++) {
    const top = base + 0.16 * i
    b.box(timber, x, top - 0.009, 0, 2 * w + 0.014, 0.018, 2 * d + 0.014)
    for (const s of [-1, 1]) {
      if (!barn || i > 0) windowAt(b, glass, x + w * 0.62 * s, top - 0.093, d, 1, true, w * 0.161)
      windowAt(b, glass, x + w * 0.45 * s, top - 0.093, -d, -1, true, w * 0.16)
      if (s !== side || i > 0) {
        const h = c.forma === 'capilla' ? 0.069 : 0.039
        for (const sign of [-1, 1]) windowAt(b, glass, x + w * s, top - 0.09, d * 0.46 * sign, s, false, 0.045, h)
      }
    }
  }
  for (const u of [-w, w]) for (const v of [-d, d]) b.box(timber, x + u, eave / 2, v, 0.018, eave, 0.019)
  if (barn) {
    b.box(timber, x, 0.111, d + 0.008, 0.277, 0.215, 0.023)
    for (const s of [-1, 1]) {
      b.box(cedar, x + s * 0.063, 0.108, d + 0.023, 0.122, 0.189, 0.013)
      b.face(plank, [x, 0.017, d + 0.031], [x + 0.119 * s, 0.182, d + 0.031], [x + 0.119 * s, 0.201, d + 0.031], [x, 0.036, d + 0.031])
    }
  } else if (c.techo !== 'torre') {
    b.box(timber, x, 0.107, d + 0.005, 0.079, 0.145, 0.019)
    if (!gallery) b.box(plank, x, 0.01, d + 0.058, 0.128, 0.069, 0.114)
  }
  roof(b, tint, x, 0, w, d, eave, rise, false, mono)
  if (crossed) {
    // A second, perpendicular gable above the upper storey. Its ridge
    // sinks into the main roof, leaving two distinct gable windows.
    const z = -0.024
    b.box(cedar, x, eave - 0.026, z, w * 2 + 0.056, 0.052, 0.202)
    roof(b, tint, x, z, 0.101, w + 0.028, eave, rise * 0.82, true)
    for (const s of [-1, 1]) windowAt(b, glass, x + s * (w + 0.028), eave + 0.033, z, s, false, 0.035, 0.026)
  }
  if (c.techo === 'torre') {
    belfry(b, tint, d - 0.014, peak)
    return
  }
  if (!mono && rise > 0.15) {
    for (const s of [-1, 1]) windowAt(b, glass, x, eave + rise * 0.31, d * s, s, true, 0.041, 0.032)
  }
  if (inn && c.pisos > 1 && !gallery) {
    const y = base - 0.012
    b.box(cedar, x, y, d + 0.061, 0.403, 0.024, 0.128)
    for (const u of [-0.188, -0.114, -0.038, 0.038, 0.114, 0.188]) {
      const bottom = Math.abs(u) > 0.17 ? -0.02 : y
      b.box(timber, x + u, (y + 0.085 + bottom) / 2, d + 0.113, 0.015, y + 0.085 - bottom, 0.016)
    }
    b.box(plank, x, y + 0.077, d + 0.113, 0.393, 0.014, 0.018)
  }

  if (side) wing(b, c, side, w - 0.083, wall === 0xc8c4b3 ? cedar : 0xc8c4b3, tint, glass)
  if (gallery || c.anexo === 'patio') veranda(b, w, d, tint, !gallery)
  if (!inn && !barn && !side) logs(b, -w - 0.04)

  const chimneyX = x + w * (mono ? 0.65 : -0.54)
  const width = c.paleta === 2 ? 0.103 : 0.074
  const z = crossed ? 0.109 : -0.102
  const height = mono ? 0.21 : rise + 0.133
  b.box(stone, chimneyX, peak + 0.07 - height / 2, z, width, height, 0.076)
  b.box(iron, chimneyX, peak + 0.074, z, width + 0.016, 0.019, 0.093)
  b.chimney([chimneyX, peak + 0.084, z])
}

function settlement(b: Batch, p: Placed, own: Field, fields: Field[], level: number, mood: MoodId) {
  for (const c of barrio(p, own, fields, level, 'atlas')) {
    b.at(c.x, c.y, c.z, c.angle, c.scale)
    cabin(b, c, mood)
    b.plots.push({ x: c.x, z: c.z, radius: c.radius })
  }
}

// Local +X points to the bow. The same flared hull serves a dinghy at the
// jetty and the larger cruiser offshore, both cut off below the waterline.
function boat(b: Batch, sailing: boolean) {
  const stations = [
    [-0.5, 0.095],
    [-0.32, 0.145],
    [0.062, 0.164],
    [0.302, 0.11],
    [0.534, 0],
  ]
  for (let i = 1; i < stations.length; i++) {
    const [x, r] = stations[i - 1],
      [u, s] = stations[i]
    for (const side of [-1, 1]) {
      const a: Point = [x, 0.097, side * r],
        c: Point = [u, 0.097, side * s]
      b.face(canvas, a, c, [u, 0.065, side * s], [x, 0.065, side * r])
      b.face(sailing ? slate : rust, [x, 0.065, side * r], [u, 0.065, side * s], [u, -0.03, side * s * 0.68], [x, -0.03, side * r * 0.68])
      b.face(sailing ? plank : timber, [x, 0.097, 0], a, c, s ? [u, 0.097, 0] : undefined)
    }
  }
  b.box(sailing ? slate : rust, -0.499, 0.037, 0, 0.009, 0.12, 0.19)
  if (!sailing) {
    for (const x of [-0.23, 0, 0.22]) b.box(plank, x, 0.109, 0, 0.085, 0.022, 0.257)
    return
  }

  b.box(canvas, -0.056, 0.141, 0, 0.305, 0.091, 0.193)
  b.box(iron, -0.056, 0.156, 0, 0.264, 0.034, 0.204)
  b.box(cedar, 0.032, 0.659, 0, 0.022, 1.174, 0.022)
  b.box(timber, -0.195, 0.267, 0, 0.485, 0.019, 0.021)
  for (const side of [-1, 1]) {
    const x = 0.032 + side * 0.026,
      y = side < 0 ? 0.285 : 0.176
    const tint = side < 0 ? 0xfff9e9 : 0xe3d5b7
    const clew: Point = [x + side * 0.452, y + 0.027, 0.055]
    const tack: Point = [x, y, 0],
      head: Point = [x, side < 0 ? 1.162 : 1.024, 0]
    const belly: Point = [x + 0.138 * side, y + 0.266, -0.109]
    const mid: Point = [x + 0.261 * side, y, -0.074]
    b.face(tint, tack, mid, belly)
    b.face(tint, mid, clew, belly)
    b.face(tint, clew, head, belly)
    b.face(tint, head, tack, belly)
  }
  b.face(0xb34b38, [0.032, 1.181, 0], [0.032, 1.266, 0], [-0.191, 1.218, 0.048])
}

function jetty(b: Batch, own: Field, fields: Field[]) {
  let edge = 0.28
  while (edge < 1.27 && sampleAt(fields, ...toBoard(own, edge, 0)).water > 0.052) edge += 0.049
  const [landX, landZ] = toBoard(own, edge, 0)
  b.plots.push({ x: landX, z: landZ, radius: 0.14 })
  const start = edge - 0.13
  const n = Math.ceil((1.5 - start) / 0.057),
    step = (1.5 - start) / n
  const angle = own.rot * turn
  b.at(own.cx, WATER_LEVEL + 0.073, own.cz, angle)
  b.box(timber, (1.5 + start) / 2, -0.023, 0, 1.5 - start, 0.052, 0.185)
  for (let i = 0; i < n; i++) {
    const width = i >= n - 4 ? 0.536 : 0.22
    b.box(i % 4 === 0 ? 0x9e7958 : plank, start + (i + 0.5) * step, 0.006, 0, step - 0.003, 0.023, width)
  }
  for (const side of [-1, 1]) {
    for (let x = 1.19; x > start; x -= 0.277) b.box(timber, x, -0.092, 0.102 * side, 0.028, 0.309, 0.028)
    for (const x of [1.312, 1.48]) b.box(cedar, x, -0.087, 0.245 * side, 0.034, 0.324, 0.034)
  }
  const [x, z] = toBoard(own, 1.024, -0.243)
  if (sampleAt(fields, x, z).water < -0.092) {
    b.at(x, WATER_LEVEL, z, angle + 0.11, 0.398)
    boat(b, false)
  }
}

function bridge(b: Batch) {
  for (let i = -11; i <= 11; i++) {
    b.box(i % 3 ? cedar : plank, i * 0.055, 0, 0, 0.053, 0.036, 0.36)
  }
  for (const side of [-1, 1]) {
    b.box(stone, side * 0.61, -0.083, 0, 0.116, 0.128, 0.368)
    b.box(cedar, side * 0.678, -0.021, 0, 0.091, 0.036, 0.358)
    const z = side * 0.164
    b.box(timber, 0, -0.026, z, 1.27, 0.037, 0.04)
    b.box(cedar, 0, 0.139, z, 1.246, 0.02, 0.027)
    b.box(cedar, 0, 0.062, z, 1.246, 0.014, 0.017)
    for (let i = -2; i <= 2; i++) b.box(timber, 0.302 * i, -0.062, z, 0.028, 0.476, 0.028)
  }
}

function lookout(b: Batch) {
  b.box(cedar, 0, 0.333, 0, 0.469, 0.04, 0.469)
  // The access stairs face +X, towards the path down the hillside.
  for (let i = 0; i < 6; i++) {
    b.box(cedar, 0.247 + i * 0.059, 0.286 - i * 0.051, 0, 0.057, 0.05, 0.224)
  }
  for (const z of [-0.107, 0.107]) {
    b.face(timber, [0.22, 0.302, z], [0.595, -0.02, z], [0.595, -0.066, z], [0.22, 0.256, z])
  }
  for (const s of [-1, 1]) {
    const d = s * 0.193
    if (s < 0) b.box(timber, d, 0.45, 0, 0.024, 0.026, 0.398)
    b.box(timber, 0, 0.45, d, 0.398, 0.026, 0.024)
    for (const side of [-1, 1]) {
      const t = side * 0.193
      b.box(timber, t, 0.234, d, 0.031, 0.806, 0.031)
      b.face(cedar, [-t, 0.007, d], [t, 0.286, d], [t, 0.325, d], [-t, 0.046, d])
      b.face(cedar, [d, 0.007, -t], [d, 0.286, t], [d, 0.325, t], [d, 0.046, -t])
    }
    const r = 0.289 * s,
      apex: Point = [0, 0.839, 0]
    b.box(timber, r, 0.618, 0, 0.021, 0.028, 0.578)
    b.box(timber, 0, 0.618, r, 0.578, 0.028, 0.021)
    b.face(rust, [-r, 0.632, r], [r, 0.632, r], apex)
    b.face(rust, [r, 0.632, r], [r, 0.632, -r], apex)
  }
  b.box(iron, 0, 0.84, 0, 0.051, 0.026, 0.051)
}

export function caserio(p: Placed, own: Field, fields: Field[], level: number, mood: MoodId): BufferGeometry | null {
  const { center, kind, id } = p.def
  const b = new Batch()
  if (center === 'pueblo') {
    settlement(b, p, own, fields, level, mood)
    if (kind === 'caleta') jetty(b, own, fields)
  } else if (center === 'puente' || center === 'mirador') {
    const angle = (own.rot + p.def.edges.indexOf('camino')) * turn
    const ground = sampleAt(fields, own.cx, own.cz).ground
    b.plots.push({ x: own.cx, z: own.cz, radius: center === 'puente' ? 0.68 : 0.41 })
    b.at(own.cx, ground + (center === 'puente' ? 0.046 : 0), own.cz, angle)
    if (center === 'puente') bridge(b)
    else lookout(b)
  } else if (kind === 'lago' && id < 0 && (mood !== 'dia' || p.cell.q === 1)) {
    b.at(own.cx - 0.47, WATER_LEVEL, own.cz + 0.19, 0.34)
    boat(b, true)
  } else return null
  return b.finish()
}
