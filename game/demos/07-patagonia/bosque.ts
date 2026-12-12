import { BufferAttribute, BufferGeometry, Color } from 'three'
import { createRng, valueNoise, type Rng } from '../../src/shared/random.ts'
import type { MoodId } from '../05-juego/maps.ts'
import type { Placed } from '../05-juego/rules.ts'
import { APOTHEM, WATER_LEVEL, sampleAt, sampleOwn, toBoard, type Field } from '../05-juego/terrain.ts'

type Point = [number, number, number]
const TAU = Math.PI * 2
const PHYLLOTAXIS = 2.399963
const pine = [0x24533e, 0x315d44, 0x406548, 0x2d5647]
const coihue = [0x3e6739, 0x577938, 0x687c44, 0x486e3f]
const lenga = {
  dia: [0x729044, 0x819b50, 0x8a9e56, 0x719245],
  otono: [0xae4732, 0xd67936, 0xdf9b44, 0xb34c2d],
  atardecer: [0x979d51, 0x9f984a, 0x80883e, 0x718546],
}
const rock = [0x928978, 0x797871, 0x6f7071, 0x9b9383]
const grass = [0xb3b566, 0x89944d, 0xc1b579, 0x829253]

function inside(x: number, z: number, margin: number) {
  return Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254) < APOTHEM - margin
}

/** One vertex-coloured mesh per Celda, in the same coordinates as the ground. */
export function bosque(
  p: Placed,
  own: Field,
  fields: Field[],
  ground: BufferGeometry,
  mood: MoodId,
  plots?: { x: number; z: number; radius: number }[],
): BufferGeometry | null {
  const { center, id } = p.def
  if (!plots && (center === 'pueblo' || center === 'mirador' || center === 'puente')) return null
  const occupied = (x: number, z: number) => plots?.some((o) => Math.hypot(x - o.x, z - o.z) < o.radius + 0.14)

  // Most tiles need fewer than 4096 triangles. Grow in blocks for the denser woods.
  let positions = new Float32Array(4096 * 9)
  let colors = new Float32Array(positions.length)
  let used = 0
  function grow(buffer: Float32Array) {
    const larger = new Float32Array(buffer.length * 2)
    larger.set(buffer)
    return larger
  }
  const paint = new Color()
  const vertex = (v: Point, light: number) => {
    if (used === positions.length) {
      positions = grow(positions)
      colors = grow(colors)
    }
    positions[used] = v[0]
    positions[used + 1] = v[1]
    positions[used + 2] = v[2]
    colors[used] = paint.r * light
    colors[used + 1] = paint.g * light
    colors[used + 2] = paint.b * light
    used += 3
  }
  const turn = (p.rot * Math.PI) / 3
  const around = ([x, y, z]: Point, a: number, r: number, rise: number): Point => [x + Math.cos(a) * r, y + rise, z - Math.sin(a) * r]

  // The soil darkens under the crown, most strongly at the roots. Overlapping
  // patches take the deepest shade rather than multiplying to black.
  const soil = ground.getAttribute('position')
  const tint = ground.getAttribute('color')
  const shade = new Float32Array(soil.count)
  function contact(x: number, z: number, radius: number, strength: number) {
    const rr = radius * radius
    for (let i = 0; i < soil.count; i++) {
      const dx = x - soil.getX(i)
      if (Math.abs(dx) > radius) continue
      const dz = z - soil.getZ(i)
      const t = 1 - (dx * dx + dz * dz) / rr
      if (t > 0) shade[i] = Math.max(shade[i], t * t * strength)
    }
  }

  // Six folded sprays per branch. Gaps between the sprays reveal the twigs
  // below and break up the silhouette without a texture or alpha testing.
  function tuft(rng: Rng, at: Point, a: number, r: number, height: number, light: number) {
    const base = around(at, a, -r * 0.15, -height * 0.79)
    for (let k = 0; k < 6; k++) {
      const angle = a + (TAU * k) / 6
      const width = 0.6 + rng() * 0.41
      const side = around(at, angle + width, r * (0.67 + rng() * 0.65), height * (rng() - 0.82))
      const outer = around(at, angle, r * (0.67 + rng() * 0.91), height * (rng() * 1.32 - 0.42))
      const tone = light * (0.55 + rng() * 0.89)
      vertex(outer, tone)
      vertex(side, tone * 0.57)
      vertex(around(at, angle - 0.38, r * 0.53, height * (0.4 + rng() * 0.56)), light * 1.53)
      vertex(side, tone * 0.84)
      vertex(outer, tone * 0.69)
      vertex(base, light * 0.33)
    }
  }

  function pebble(rng: Rng, at: Point, a: number, r: number, height: number, light: number) {
    const top = around(at, a, r * 0.23, height)
    const base = around(at, a, -r * 0.15, -height * 0.79)
    const count = 6
    const first = around(at, a, r, 0)
    let prev = first
    for (let i = 1; i <= count; i++) {
      const angle = a + (i * TAU) / count
      const next = i === count ? first : around(at, angle, r * (0.65 + rng() * 0.65), height * (rng() - 0.5) * 0.83)
      const tone = light * (0.71 + rng() * 0.53)
      vertex(prev, tone * 0.84)
      vertex(next, tone)
      vertex(top, light * 1.48)
      vertex(next, tone * 0.75)
      vertex(prev, tone * 0.69)
      vertex(base, light * 0.33)
      prev = next
    }
  }

  function tree(seed: number, x: number, y: number, z: number, h: number, species: 'pine' | 'coihue' | 'lenga') {
    const rng = createRng(seed)
    const angle = turn + rng() * TAU
    const conifer = species === 'pine'
    const wide = species === 'coihue'
    const lean = (conifer ? 0.028 : 0.084) * rng()
    const root: Point = [x, y, z]
    const axis = (t: number) => around(root, angle, lean * t * h, t * h)
    contact(x, z, h * (wide ? 0.49 : 0.41), 0.68)

    // Slender, tapering trunk. Sink it slightly into the slopes.
    paint.setHex(0x624934)
    const bottom = axis(-0.12)
    const tip = axis(conifer ? 0.94 : 0.83)
    for (let i = 0; i < 4; i++) {
      const a = angle + (i * TAU) / 4
      const b = a + TAU / 4
      const left = around(bottom, a, h * 0.017, 0)
      const right = around(tip, b, h * 0.006, 0)
      vertex(left, 0.46)
      vertex(around(bottom, b, h * 0.017, 0), 0.46)
      vertex(right, 1.19)
      vertex(left, 0.46)
      vertex(right, 1.19)
      vertex(around(tip, a, h * 0.006, 0), 1.19)
    }

    if (conifer) {
      // Descending boughs with two projecting sprays of needles at each end.
      paint.setHex(rng.pick(pine))
      for (let i = 0; i < 14; i++) {
        const t = i / 14
        const a = angle + i * PHYLLOTAXIS
        const length = h * (0.245 - 0.18 * t) * (0.78 + rng() * 0.4)
        const origin = axis(0.4 + t * 0.58)
        const ridge = around(origin, a, length * 0.29, length * 0.076)
        const end = around(origin, a, length, -length * (0.22 + rng() * 0.45))
        const light = (0.69 + t * 0.62) * (0.79 + rng() * 0.46)
        for (const sign of [-1, 1]) {
          const edge = around(origin, a + sign * 0.54, length * 0.73, -length * 0.28)
          const outer = around(origin, a + sign * 0.36, length * (0.69 + rng() * 0.4), -length * (0.18 + 0.5 * rng()))
          vertex(origin, light * 0.45)
          vertex(edge, light * 0.68)
          vertex(ridge, light * 1.49)
          vertex(ridge, light * 1.49)
          vertex(edge, light * 0.68)
          vertex(outer, light)
          vertex(ridge, light * 1.32)
          vertex(outer, light)
          vertex(end, light * 0.78)
        }
      }
      tuft(rng, axis(0.9), angle, h * 0.052, h * 0.125, 1.17)
      return
    }

    const color = rng.pick(wide ? coihue : lenga[mood])
    const branches = wide ? 6 : 5
    for (let i = 0; i < branches; i++) {
      const t = i / branches
      const a = angle + i * PHYLLOTAXIS + rng() * 0.27
      const origin = axis(0.28 + t * 0.35)
      const spread = (wide ? 0.225 : 0.171) * (1 - t * 0.46) * (0.79 + rng() * 0.4)
      const end = around(axis(0.51 + t * 0.34 + rng() * 0.065), a, spread * h, 0)
      paint.setHex(0x624934)
      for (let j = 0; j < 3; j++) {
        vertex(around(origin, a + (j * TAU) / 3, h * 0.013, 0), 0.68)
        vertex(around(origin, a + ((j + 1) * TAU) / 3, h * 0.013, 0), 0.68)
        vertex(end, 1.18)
      }
      paint.setHex(color)
      tuft(rng, end, a, (wide ? 0.151 : 0.124) * h, h * (0.113 + rng() * 0.059), 0.72 + t * 0.51)
    }
    tuft(rng, axis(0.83), angle, (wide ? 0.158 : 0.129) * h, h * (wide ? 0.14 : 0.17), 1.2)
  }

  // Relative coordinates and independent seeds keep the same grove, including
  // its branch silhouettes, as a tile is previewed, turned and placed.
  const seed = Math.imul(17389, id + 239)
  const layout = createRng(seed)
  const [ox, oz] = own.shapes.center
  const bearing = layout() * TAU
  const dx = Math.cos(bearing),
    dz = Math.sin(bearing)
  const meadow = p.def.kind === 'pradera'
  const town = center === 'pueblo'
  const caleta = p.def.kind === 'caleta'
  // The inlet and jetty leave very little land for the village trees.
  const townDensity = caleta ? 0.68 : 0.42
  const extent = caleta ? 9 : 7
  const spacing = caleta ? 0.2 : 0.255
  for (let i = -extent; i <= extent; i++) {
    for (let j = -extent; j <= extent; j++) {
      const lx = (i + (layout() - 0.5) * 0.86) * spacing
      const lz = (j + (layout() - 0.5) * 0.86) * spacing
      const chance = layout()
      const size = layout()
      const kind = layout()
      if (!inside(lx, lz, 0.081)) continue
      const [x, z] = toBoard(own, lx, lz)
      if (occupied(x, z)) continue
      const s = sampleOwn(own, x, z)
      if (s.water < 0.135 || s.road < 0.16 || s.mountain > 0.84 || s.plaza < 0.14) continue
      const u = ox + lx
      const v = oz + lz
      const patch = valueNoise(u * 1.44, v * 1.44, 197)
      const slope = s.mountain > 0.075
      const wood = s.forest > 0.24
      const wet = s.water < 0.67
      // Two groves, separated by an open meadow.
      const grove = meadow && Math.hypot(Math.abs(lx * dx - lz * dz) - 1.04, lx * dz + lz * dx) < 0.52
      const density = wood ? 0.78 : grove ? 0.63 : slope ? 0.32 : town ? townDensity : wet ? 0.23 : 0.034
      if (chance > density + (patch - 0.5) * (wood ? 0.91 : 0.61)) continue
      const srf = sampleAt(fields, x, z)
      if (srf.h < WATER_LEVEL + 0.03 || srf.water < 0.12 || srf.road < 0.15) continue
      const zone = valueNoise(u * 0.86, v * 0.86, 861)
      const mixed = kind * 0.54 + zone * 0.46
      const species = mixed < (slope || caleta ? 0.53 : 0.37) ? 'pine' : mixed < 0.59 ? 'lenga' : 'coihue'
      const scale = (wood ? 1 : town ? 0.86 : 0.83) * (1 - Math.max(0, srf.h - 0.22) * 0.76)
      const h = (species === 'pine' ? 0.49 + size * 0.42 : 0.39 + size * 0.33) * scale
      const clearance = Math.min(srf.water, srf.road, s.water, s.road)
      tree(seed + i * 31 + j, x, srf.h, z, Math.min(h, clearance * 2.14), species)
    }
  }

  // Clumps of tussock grass, reeds at the waterline, and scree on the slopes.
  const detail = createRng(seed ^ 971)
  for (let i = 0; i < 232; i++) {
    const lx = layout() * 3.46 - 1.73
    const lz = layout() * 4 - 2
    if (!inside(lx, lz, 0.078)) continue
    const [x, z] = toBoard(own, lx, lz)
    if (occupied(x, z)) continue
    const s = sampleOwn(own, x, z)
    if (s.road < 0.063 || s.plaza < 0.09 || s.forest > 0.48 || s.water < -0.09) continue
    const shore = s.water < 0.16
    const stone = detail() < (shore ? 0.24 + 0.57 * s.steep : s.mountain > 0.18 ? 0.38 : 0.062)
    if (!shore && !stone && (s.mountain > 0.46 || detail() > 0.39)) continue
    const y = sampleAt(fields, x, z).h
    if (y < WATER_LEVEL - 0.056) continue
    const origin: Point = [x, y, z]
    const a = turn + detail() * TAU
    if (stone) {
      const r = (shore ? 0.04 : 0.056) + detail() * (s.mountain > 0.18 ? 0.128 : 0.069)
      paint.setHex(detail.pick(rock))
      pebble(detail, origin, a, r, r * 0.71, 1)
      pebble(detail, around(origin, a, r * 1.13, -0.014), a, r * 0.51, r * 0.41, 0.85)
      contact(x, z, r * 1.65, 0.57)
    } else {
      const h = (shore ? 0.125 : 0.058) + detail() * 0.071
      paint.setHex(shore ? 0x79854c : detail.pick(grass))
      for (let j = 0; j < 7; j++) {
        const dir = a + j * PHYLLOTAXIS
        const base = around(origin, dir, h * detail() * 0.23, -0.012)
        vertex(around(base, dir - 1.57, 0.011, 0), 0.46)
        vertex(around(base, dir + 1.57, 0.011, 0), 0.46)
        vertex(around(base, dir, h * (shore ? 0.18 : 0.46), h * (0.55 + detail() * 0.66)), 1.65)
      }
    }
  }
  if (used === 0) return null
  for (let i = 0; i < shade.length; i++) {
    const light = 1 - shade[i]
    tint.setXYZ(i, tint.getX(i) * light, tint.getY(i) * light, tint.getZ(i) * light)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(positions.slice(0, used), 3))
  g.setAttribute('color', new BufferAttribute(colors.slice(0, used), 3))
  g.computeVertexNormals()
  return g
}
