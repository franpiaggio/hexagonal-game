// The whole settlement (or crossing) goes into one vertex-coloured mesh. Work in
// each building's local frame, with its door facing +Z and the ridge along Z.
import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { createRng } from '../../src/shared/random.ts'
import type { Placed } from '../05-juego/rules.ts'
import { type Field, sampleAt, sampleOwn, toBoard, WATER_LEVEL } from '../05-juego/terrain.ts'

type Point = [number, number, number]
const turn = Math.PI / 3
const wood = 0x874625,
  beam = 0x4f3026,
  pine = 0xcca066,
  white = 0xffefd0,
  stone = 0x887762,
  glass = 0x2c3937,
  amber = 0xffbe53
const walls = [0xb87749, 0xc98e54, 0x9b5535, 0xffe1ab, 0x81482c]
const roofs = [0xb73725, 0xdf5731, 0x683b2b, 0x226765, 0x993b27]
const colors = new Map<number, Color>()

class Buildings {
  private readonly positions: number[] = []
  private readonly shades: number[] = []
  private x = 0
  private y = 0
  private z = 0
  private cos = 1
  private sin = 0
  private size = 1

  at(x: number, y: number, z: number, angle: number, size = 1) {
    this.x = x
    this.y = y
    this.z = z
    this.cos = Math.cos(angle) * size
    this.sin = Math.sin(angle) * size
    this.size = size
  }

  face(tint: number, a: Point, b: Point, c: Point, d?: Point) {
    let col = colors.get(tint)
    if (!col) colors.set(tint, (col = new Color(tint)))
    for (const [x, y, z] of d ? [a, b, c, a, c, d] : [a, b, c]) {
      this.positions.push(this.x + x * this.cos + z * this.sin, this.y + y * this.size, this.z + z * this.cos - x * this.sin)
      this.shades.push(col.r, col.g, col.b)
    }
  }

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
    this.face(tint, [l, lo, b], [r, lo, b], [r, lo, f], [l, lo, f])
  }

  spire(tint: number, z: number, y: number, r: number, height: number) {
    const apex: Point = [0, y + height, z]
    const rim: Point[] = [
      [-r, y, z + r],
      [r, y, z + r],
      [r, y, z - r],
      [-r, y, z - r],
    ]
    for (let i = 0; i < 4; i++) this.face(tint, rim[i], rim[(i + 1) % 4], apex)
    this.box(beam, 0, y - 0.017, z, 2 * r, 0.034, 2 * r)
  }

  finish() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.shades, 3))
    g.computeVertexNormals()
    return g
  }
}

// A complete window takes only a few faces. The dark reveal around each
// amber pane keeps it visible even on a light wall in a small thumbnail.
function windowPane(b: Buildings, side: number, pos: number, y: number, pane: number, gable: boolean, size = 0.135) {
  function square(color: number, half: number, depth: number) {
    const pt = (u: number, v: number): Point =>
      gable ? [pos + u, y + v, side * (0.33 + depth)] : [side * (0.285 + depth), y + v, pos + u]
    b.face(color, pt(-half, -half), pt(half, -half), pt(half, half), pt(-half, half))
  }
  square(beam, size / 2 + 0.023, 0.004)
  square(pane, size / 2, 0.011)
}

// Fold each roof plane into broad metal panels. At this scale two shallow
// seams catch the sun as the camera turns without fine stripes or textures.
function roofPitch(b: Buildings, roof: number, side: number, tip: number, gutter: number) {
  const e = side * 0.345
  const folds = [-0.395, -0.15, -0.13, -0.11, 0.11, 0.13, 0.15, 0.395]
  const height = (i: number) => (i === 2 || i === 5 ? 0.014 : 0)
  for (let i = 1; i < folds.length; i++) {
    const u = folds[i - 1],
      v = folds[i],
      a = height(i - 1),
      c = height(i)
    b.face(roof, [0, tip + a, u], [e, gutter + a, u], [e, gutter + c, v], [0, tip + c, v])
  }
  b.box(beam, e, gutter - 0.018, 0, 0.023, 0.037, 0.79)
  for (const z of [-0.395, 0.395]) {
    b.face(white, [0, tip, z], [0, tip - 0.039, z], [e, gutter - 0.039, z], [e, gutter, z])
  }
}

function house(b: Buildings, wall: number, roof: number, h: number, chapel: boolean) {
  const rise = chapel ? 0.33 : roof === 0x226765 ? 0.51 : 0.44
  const tip = h + rise
  const gutter = tip - ((rise - 0.018) * 0.345) / 0.285
  b.box(wall, 0, h / 2 - 0.04, 0, 0.57, h + 0.08, 0.66)
  b.box(stone, 0, 0.037, 0, 0.592, 0.106, 0.68)
  for (const s of [-1, 1]) {
    b.face(chapel ? white : wood, [-s * 0.285, h, s * 0.33], [s * 0.285, h, s * 0.33], [0, tip, s * 0.33])
    roofPitch(b, roof, s, tip, gutter)
    b.box(beam, 0, h - 0.015, s * 0.331, 0.577, 0.034, 0.024)
    if (!chapel || s < 0) windowPane(b, s, 0, h + rise * 0.36, amber, true, 0.145)
    for (const side of [-1, 1]) {
      b.box(beam, s * 0.278, h / 2, side * 0.326, 0.025, h, 0.026)
      windowPane(b, s, side * 0.147, h * 0.5, side > 0 ? amber : glass, false)
      b.box(pine, s * 0.292, h * 0.5 - 0.085, side * 0.147, 0.04, 0.019, 0.19)
      windowPane(b, side, s * 0.177, h * 0.5, side > 0 || s > 0 ? amber : glass, true, 0.111)
    }
  }
  b.box(roof, 0, tip, 0, 0.041, 0.04, 0.8)
  b.box(beam, 0, 0.127, 0.338, 0.135, 0.254, 0.03)
  b.box(pine, 0, 0.038, 0.388, 0.205, 0.06, 0.077)
  if (chapel) {
    b.box(white, 0, 0.76, 0.23, 0.231, 0.66, 0.23)
    for (const s of [-1, 1]) {
      b.box(beam, s * 0.116, 0.943, 0.23, 0.012, 0.156, 0.092)
      b.box(beam, 0, 0.943, 0.23 + s * 0.116, 0.092, 0.156, 0.012)
    }
    b.spire(0x285266, 0.23, 1.1, 0.162, 0.36)
    b.box(0xf8bc59, 0, 1.47, 0.23, 0.023, 0.21, 0.023)
    b.box(0xf8bc59, 0, 1.517, 0.23, 0.115, 0.022, 0.022)
  } else {
    // Rubble-stone stack with a projecting cap. Embed its base into the
    // pitch so no part of the chimney hovers above a steep roof.
    b.box(stone, 0.149, tip - 0.09, -0.208, 0.123, 0.5, 0.127)
    b.box(0xb29f84, 0.149, tip + 0.05, -0.208, 0.13, 0.058, 0.133)
    b.box(beam, 0.149, tip + 0.176, -0.208, 0.162, 0.043, 0.168)
    b.box(roof, 0, 0.281, 0.38, 0.205, 0.035, 0.123)
  }
}

// Leave room for the jetty in a waterfront settlement. The other lots sit
// between the possible street exits. Try a small turn for a winding street.
function village(b: Buildings, p: Placed, own: Field, fields: Field[], level: number) {
  const rng = createRng(16847 + p.def.id * 97)
  const count = [0, 3, 4, 6][level] ?? 6
  const lakes = p.def.edges.filter((e) => e === 'lago').length
  const start = Math.max(0, p.def.edges.indexOf('lago')) * turn
  const lots = lakes === 2 ? [121, 169, 216, 294] : lakes === 1 ? [56, 108, 160, 213, 264] : [30, 90, 150, 210, 270, 330]
  const built: [number, number, number][] = []
  // Neighbouring settlements can add streets to a coastal village. A
  // second pass fills the narrower spaces between those lanes.
  const extra = lakes && own.shapes.roads.length > 1 ? [150, 210, 270] : []
  for (const degrees of [...rng.shuffle(lots), ...extra]) {
    if (built.length >= count) break
    const radius = 1.03 + rng() * 0.175
    for (const offset of [0, -8, 8]) {
      const a = start + ((degrees + offset) * Math.PI) / 180
      const r = offset === 0 ? radius : 1.225
      const [x, z] = toBoard(own, r * Math.cos(a), -r * Math.sin(a))
      const s = sampleOwn(own, x, z)
      const spacing = Math.min(...built.map(([ox, oz, size]) => Math.hypot(ox - x, oz - z) / 0.49 - size))
      const scale = Math.min(spacing, s.road * 2.16, s.water * 2.1, s.plaza * 2.2)
      if (scale < 0.73) continue
      const chapel = !built.length && (p.def.kind === 'cruce' || level >= 2)
      const size = Math.min(0.94 + rng() * 0.11, scale)
      b.at(x, sampleAt(fields, x, z).h, z, own.rot * turn + a - Math.PI / 2 + (rng() - 0.5) * 0.3, size)
      const wall = rng.pick(walls),
        roof = roofs[rng.int(0, built.length === 0 ? 1 : 4)]
      house(b, chapel ? white : wall, roof, 0.39 + rng() * 0.114, chapel)
      if (r < 1.17 && s.water > 0.7 && s.road > 0.55) {
        for (const post of [-0.34, 0, 0.34]) b.box(wood, post, 0.067, -0.508, 0.03, 0.212, 0.03)
        for (const rail of [0.05, 0.127]) b.box(pine, 0, rail, -0.502, 0.714, 0.025, 0.021)
      }
      built.push([x, z, size])
      break
    }
  }
  if (lakes) harbor(b, p, own, fields)
}

// A small roofed landing on the sheltered side of the longer piers.
// Its four posts stand below lake level, opposite the moored sailboat.
function boatShelter(b: Buildings) {
  b.box(pine, 1.22, 0, -0.311, 0.61, 0.045, 0.46)
  for (const x of [0.96, 1.47]) {
    for (const z of [-0.49, -0.17]) b.box(wood, x, 0.031, z, 0.045, 0.625, 0.045)
    b.face(wood, [x, 0.33, -0.53], [x, 0.33, -0.13], [x, 0.545, -0.33])
    b.box(white, x, 0.317, -0.33, 0.048, 0.043, 0.371)
  }
  for (const z of [-0.57, -0.09]) {
    b.face(0xb73725, [0.89, 0.547, -0.33], [1.55, 0.547, -0.33], [1.55, 0.301, z], [0.89, 0.301, z])
    b.box(beam, 1.22, 0.298, z, 0.66, 0.032, 0.026)
  }
  b.box(0xd95833, 1.22, 0.547, -0.33, 0.686, 0.022, 0.031)
}

function harbor(b: Buildings, p: Placed, own: Field, fields: Field[]) {
  const a = p.def.edges.indexOf('lago') * turn
  const dx = Math.cos(a),
    dz = -Math.sin(a)
  let shore = 0.36
  while (shore < 1.3) {
    const [x, z] = toBoard(own, shore * dx, shore * dz)
    if (sampleAt(fields, x, z).water < 0) break
    shore += 0.06
  }
  b.at(own.cx, WATER_LEVEL + 0.085, own.cz, own.rot * turn + a)
  for (let x = shore - 0.16; x < 1.51; x += 0.071) b.box(pine, x, 0, 0, 0.067, 0.037, 0.21)
  for (const z of [-0.084, 0.084]) {
    b.box(wood, (shore + 1.35) / 2, -0.027, z, 1.67 - shore, 0.03, 0.028)
    for (let x = 1.46; x >= shore - 0.12; x -= 0.35) b.box(beam, x, -0.115, z, 0.04, 0.36, 0.04)
  }
  if (shore < 0.8 && p.def.edges.filter((e) => e === 'lago').length > 1) boatShelter(b)
  const [x, z] = toBoard(own, 1.33 * dx - 0.34 * dz, 1.33 * dz + 0.34 * dx)
  if (sampleAt(fields, x, z).water > -0.15) return
  b.at(x, WATER_LEVEL, z, own.rot * turn + a + 0.11)
  b.box(0x7c3428, -0.06, 0.011, 0, 0.46, 0.094, 0.201)
  b.box(white, -0.06, 0.064, 0, 0.48, 0.029, 0.22)
  b.box(wood, 0, 0.34, 0, 0.019, 0.64, 0.019)
  for (const s of [-1, 1]) {
    b.face(0x7c3428, [0.17, -0.024, 0.1 * s], [0.33, 0.084, 0], [0.17, 0.084, 0.1 * s])
    b.face(white, [0.17, 0.084, 0.1 * s], [0.33, 0.084, 0], [0.17, 0.084, 0])
    b.face(white, [s * 0.021, 0.128, 0], [s * 0.24, 0.128, 0], [s * 0.021, 0.565 - s * 0.035, 0])
  }
  b.face(0xeb381e, [0, 0.58, 0], [0, 0.654, 0], [-0.147, 0.62, 0])
}

function bridge(b: Buildings) {
  const deck = (x: number) => 0.105 - x * x * 0.19
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.074
    b.box(i % 3 === 0 ? 0xad632e : pine, x, deck(x), 0, 0.071, 0.048, 0.466)
  }
  for (const z of [-0.205, 0.205]) {
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.314
      b.box(beam, x, deck(x) - 0.081, z, 0.046, 0.57, 0.046)
      if (i === 2) break
      const next = x + 0.314,
        y = deck(x),
        y2 = deck(next)
      for (const h of [-0.045, 0.14]) {
        for (const side of [-0.014, 0.014]) {
          b.face(wood, [x, y + h, z + side], [next, y2 + h, z + side], [next, y2 + h + 0.038, z + side], [x, y + h + 0.038, z + side])
        }
        b.face(
          pine,
          [x, y + h + 0.038, z - 0.014],
          [x, y + h + 0.038, z + 0.014],
          [next, y2 + h + 0.038, z + 0.014],
          [next, y2 + h + 0.038, z - 0.014],
        )
      }
    }
  }
}

function lookout(b: Buildings) {
  b.box(wood, 0, 0.7, 0, 0.69, 0.086, 0.69)
  for (const s of [-1, 1]) {
    const e = s * 0.263
    b.box(pine, 0, 0.924, e, 0.54, 0.049, 0.032)
    b.box(pine, e, 0.924, 0, 0.032, 0.049, 0.54)
    for (const side of [-1, 1]) {
      b.box(beam, e, 0.474, side * 0.263, 0.063, 1.5, 0.063)
      const d = side * 0.26
      b.face(wood, [-d, 0.08, e], [d, 0.57, e], [d, 0.65, e], [-d, 0.16, e])
      b.face(wood, [e, 0.08, -d], [e, 0.57, d], [e, 0.65, d], [e, 0.16, -d])
    }
  }
  b.spire(0xcd3e1f, 0, 1.225, 0.393, 0.323)
  b.box(beam, 0, 1.655, 0, 0.025, 0.36, 0.025)
  b.face(0xea441d, [0, 1.83, 0], [0, 1.67, 0], [0.325, 1.76, 0.046])
}

export function construcciones(p: Placed, own: Field, fields: Field[], level: number): BufferGeometry | null {
  if (p.def.center === 'puente' || p.def.center === 'mirador') {
    const b = new Buildings()
    b.at(own.cx, sampleAt(fields, own.cx, own.cz).ground, own.cz, (own.rot + p.def.edges.indexOf('camino')) * turn)
    if (p.def.center === 'puente') bridge(b)
    else lookout(b)
    return b.finish()
  }
  if (p.def.center !== 'pueblo') return null
  const b = new Buildings()
  village(b, p, own, fields, level)
  return b.finish()
}
