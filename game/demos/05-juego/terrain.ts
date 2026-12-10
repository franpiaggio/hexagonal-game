// Procedural terrain for tiles.
//
// A tile's look belongs to the tile, not to where it lands: its shapes (lake coasts, river and
// road curves meeting the middle of each edge, mountain peaks, forest sectors) and its noise live
// in the tile's own frame, seeded by the tile, and turn with it. The tile in the hand, the
// preview and the placed tile are the same landscape.
//
// Only a thin band along the rim blends with the neighbours: every point weighs each tile by how
// far inside it is (`BLEND`), so both sides of a shared edge compute the same height and colour
// and the board reads as one landscape. Past the band a tile ignores its neighbours.

import { BufferAttribute, BufferGeometry, Color } from 'three'
import { axialToWorld } from '../../src/shared/hex.ts'
import { fbm, valueNoise } from '../../src/shared/random.ts'
import type { Placed, TileDef } from './rules.ts'

export const R = 2
export const APOTHEM = (R * Math.sqrt(3)) / 2
export const WATER_LEVEL = -0.05
/** How far the soil block reaches below the surface. */
export const SOIL_DEPTH = 0.9
const SUB = 18
const SEAM = 0.004
/** Half-width of the band along the rim where a tile blends with its neighbours. */
const BLEND = 0.3
/** The wider band where lake coasts blend. */
const LAKE_BLEND = 0.65
/** Signed distances are clamped here: far is far, and blending stays finite. */
const FAR = 1.5

export type Curve = { pts: [number, number][]; hw: number }
export type Shapes = {
  /** Small round ponds (the naciente's spring). */
  lakes: { x: number; z: number; r: number }[]
  /** The lake of a tile with lake edges; null when it has none. */
  coast: Coast | null
  rivers: Curve[]
  roads: Curve[]
  peaks: { x: number; z: number; h: number; s: number }[]
  plazas: { x: number; z: number; r: number }[]
  /** Centre of the tile in its own frame, and its forest edges (forest fills those sectors). */
  center: [number, number]
  woods: number[]
}

/** A tile's shapes in its own frame, and where that frame sits on the board. */
export type Field = { shapes: Shapes; cx: number; cz: number; rot: number }

const dirOf = (k: number): [number, number] => [Math.cos((k * Math.PI) / 3), -Math.sin((k * Math.PI) / 3)]
const cornerOf = (i: number, r = R): [number, number] => {
  const a = ((60 * i + 30) * Math.PI) / 180
  return [Math.cos(a) * r, -Math.sin(a) * r]
}

/** Quadratic curve from the middle of edge a, bending through `via`, to the middle of edge b. */
function curveBetween(cx: number, cz: number, a: number, b: number | null, via: [number, number], hw: number, wander = 0): Curve {
  const [ax, az] = dirOf(a)
  // Start a little past the rim so the neighbour's curve overlaps instead of leaving a gap.
  const start: [number, number] = [cx + ax * (APOTHEM + 0.12), cz + az * (APOTHEM + 0.12)]
  const mid: [number, number] = [cx + ax * APOTHEM, cz + az * APOTHEM]
  let end: [number, number]
  let endOut: [number, number] | null = null
  if (b === null) end = [cx + via[0], cz + via[1]]
  else {
    const [bx, bz] = dirOf(b)
    end = [cx + bx * APOTHEM, cz + bz * APOTHEM]
    endOut = [cx + bx * (APOTHEM + 0.12), cz + bz * (APOTHEM + 0.12)]
  }
  const ctrl: [number, number] = [cx + via[0], cz + via[1]]
  const pts: [number, number][] = [start]
  const n = 14
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const u = 1 - t
    if (b === null) pts.push([mid[0] + (end[0] - mid[0]) * t, mid[1] + (end[1] - mid[1]) * t])
    else pts.push([u * u * mid[0] + 2 * u * t * ctrl[0] + t * t * end[0], u * u * mid[1] + 2 * u * t * ctrl[1] + t * t * end[1]])
  }
  // Wander sideways with the tile's own noise, still at both ends so the next tile picks it up.
  if (wander) {
    const seed = cx * 0.011 + cz * 0.017 + a * 3.7 + (b ?? 6) * 1.3
    for (let i = 2; i < pts.length - (endOut ? 2 : 1); i++) {
      const t = (i - 1) / n
      const [px, pz] = pts[i - 1]
      const [qx, qz] = pts[i + 1]
      const l = Math.hypot(qx - px, qz - pz) || 1
      const off = wander * Math.pow(Math.sin(Math.PI * t), 1.5) * (valueNoise(t * 2.4 + seed, seed, 53) - 0.5) * 2
      pts[i] = [pts[i][0] - ((qz - pz) / l) * off, pts[i][1] + ((qx - px) / l) * off]
    }
  }
  if (endOut) pts.push(endOut)
  return { pts, hw }
}

/** Linear features (rivers, roads): pairs through the centre; one edge alone ends at the centre. */
function linesFor(cx: number, cz: number, edges: number[], hw: number, wander: number, endAt: [number, number] = [0, 0]): Curve[] {
  if (edges.length === 1) return [curveBetween(cx, cz, edges[0], null, endAt, hw, wander)]
  if (edges.length === 2) return [curveBetween(cx, cz, edges[0], edges[1], [0, 0], hw, wander)]
  return edges.map((k) => curveBetween(cx, cz, k, null, [0, 0], hw, wander))
}

/**
 * A lake as a smooth field over the tile, negative in the water. Each edge has a value (lake -1,
 * anything else +1), each corner the mean of its two edges, and the middle the mean of all six,
 * nudged per tile. The rim runs through edges and corners, the inside eases from the rim to the
 * middle, and the coast is where the field crosses zero. Two tiles agree along a shared edge
 * except right at its corners, where the third tile decides: no necks at the seams, no bulbs, and
 * a lone lake edge opens a shallow bay as wide as the edge.
 */
export type Coast = { nodes: [number, number, number][]; seed: number }

function coastOf(def: TileDef, cx: number, cz: number): Coast | null {
  const v = def.edges.map((e) => (e === 'lago' ? -1 : 1))
  if (!v.includes(-1)) return null
  const mean = v.reduce((a, b) => a + b, 0) / 6
  const seed = cx * 0.013 + cz * 0.007
  // Lean the middle towards the side with more of it, and nudge it per tile so no two coasts match.
  // A lone lake edge holds a small lake of its own, not a dent in the rim.
  const lean = v.filter((x) => x < 0).length === 1 ? 0.3 : mean * 1.15
  const c = Math.max(-1, Math.min(1, lean + (valueNoise(seed, 3.1, 41) - 0.5) * 0.5))
  const nodes: [number, number, number][] = [[0, 0, c]]
  for (let e = 0; e < 6; e++) {
    const [ax, az] = cornerOf(e + 5)
    const [bx, bz] = cornerOf(e)
    const c0 = (v[(e + 5) % 6] + v[e]) / 2
    const c1 = (v[e] + v[(e + 1) % 6]) / 2
    // Corner, quarter, middle and three-quarter points: the rim runs through them.
    for (const t of [0, 0.25, 0.5, 0.75]) {
      const val = c0 * (1 - t) * (1 - 2 * t) + 4 * v[e] * t * (1 - t) + c1 * t * (2 * t - 1)
      nodes.push([ax + (bx - ax) * t, az + (bz - az) * t, val])
    }
  }
  return { nodes, seed }
}

/** The lake field at an offset from the tile's centre, in its own frame: a smooth weighted mean of the nodes. */
function coastField(k: Coast, dx: number, dz: number) {
  let sum = 0
  let total = 0
  let wet = Infinity
  for (let i = 0; i < k.nodes.length; i++) {
    const [nx, nz, val] = k.nodes[i]
    const d2 = (dx - nx) ** 2 + (dz - nz) ** 2
    // The middle only leans the field: weighed like the rim it flattens into a wide shallow plateau.
    const w = Math.exp(-d2 / 0.35) * (i === 0 ? 0.3 : 1)
    sum += val * w
    total += w
    if (val < -0.5) wet = Math.min(wet, d2)
  }
  // Far from any lake edge it is land: no stray puddles inland.
  return sum / total + 0.6 * smoothstep(1.4, 2.2, Math.sqrt(wet))
}

/** Signed distance (roughly) to the coast, negative in the water. */
function lakeDist(k: Coast, cx: number, cz: number, x: number, z: number) {
  // Wander the coast with the tile's own noise; still at the rim, where the tiles must agree.
  const dx0 = x - cx
  const dz0 = z - cz
  let rim = 0
  for (let i = 0; i < 6; i++) {
    const [ex, ez] = dirOf(i)
    rim = Math.max(rim, dx0 * ex + dz0 * ez)
  }
  const free = 1 - smoothstep(APOTHEM * 0.6, APOTHEM * 0.95, rim)
  const field = (ax: number, az: number) => {
    const wx = (fbm(ax * 0.4 + 3, az * 0.4, 43) - 0.5) * 0.8 * free
    const wz = (fbm(ax * 0.4, az * 0.4 + 7, 47) - 0.5) * 0.8 * free
    return coastField(k, ax - cx + wx, az - cz + wz)
  }
  const f = field(x, z)
  const h = 0.03
  const gx = (field(x + h, z) - field(x - h, z)) / (2 * h)
  const gz = (field(x, z + h) - field(x, z - h)) / (2 * h)
  return f / Math.max(Math.hypot(gx, gz), 0.35)
}

/** Where a tile's own frame sits: far apart per tile, so each tile has its own noise. */
function originOf(def: TileDef): [number, number] {
  const h = Math.abs((def.id + 7) * 2654435761) % 994009
  return [60 + (h % 997) * 7.3, 60 + Math.floor(h / 997) * 7.3]
}

/** A tile's shapes, in its own frame (unrotated, centred on its origin). */
function shapesOf(def: TileDef): Shapes {
  const [cx, cz] = originOf(def)
  const ks = [0, 1, 2, 3, 4, 5]
  const of = (e: string) => ks.filter((k) => def.edges[k] === e)
  const s: Shapes = { lakes: [], coast: null, rivers: [], roads: [], peaks: [], plazas: [], center: [cx, cz], woods: of('bosque') }
  const jitter = (i: number) => valueNoise(i * 1.7, cx * 0.013 + cz * 0.007, 11) - 0.5

  const lakes = of('lago')
  s.coast = coastOf(def, cx, cz)
  const rivers = of('rio')
  if (rivers.length) {
    // A river that ends in the tile runs into its lake, or springs from the naciente.
    let endAt: [number, number] = [0, 0]
    if (lakes.length) {
      const [lx, lz] = lakes.map(dirOf).reduce(([ax, az], [bx, bz]) => [ax + bx, az + bz], [0, 0])
      const l = Math.hypot(lx, lz) || 1
      endAt = [(lx / l) * APOTHEM * 0.4, (lz / l) * APOTHEM * 0.4]
    }
    const hw = 0.28
    if (def.center === 'puente') {
      s.rivers.push(curveBetween(cx, cz, rivers[0], rivers[1], [0, 0], hw))
    } else s.rivers.push(...linesFor(cx, cz, rivers, hw, 0.5, endAt))
  }

  const roads = of('camino')
  if (roads.length) {
    if (def.center === 'pueblo' || def.center === 'mirador') s.roads.push(...roads.map((k) => curveBetween(cx, cz, k, null, [0, 0], 0.13, 0.4)))
    else if (def.center === 'puente') s.roads.push(...linesFor(cx, cz, roads, 0.13, 0))
    else s.roads.push(...linesFor(cx, cz, roads, 0.13, 0.4))
  }
  if (def.center === 'pueblo') s.plazas.push({ x: cx, z: cz, r: 0.42 })
  if (def.center === 'mirador') s.plazas.push({ x: cx, z: cz, r: 0.3 })
  if (def.center === 'naciente') s.lakes.push({ x: cx, z: cz, r: 0.2 })

  const mountains = of('montana')
  mountains.forEach((k, i) => {
    const [dx, dz] = dirOf(k)
    const out = 0.42 + jitter(i) * 0.15
    s.peaks.push({ x: cx + dx * APOTHEM * out, z: cz + dz * APOTHEM * out, h: 0.95 + jitter(i + 7) * 0.4, s: 0.55 })
  })
  if (mountains.length >= 4 && def.center === 'none') s.peaks.push({ x: cx + jitter(3) * 0.3, z: cz + jitter(4) * 0.3, h: 1.1 + mountains.length * 0.06, s: 0.65 })
  if (def.center === 'mirador' || def.center === 'naciente') {
    // Keep the centre lower so the lookout and the spring sit on a shoulder of the hill.
    for (const pk of s.peaks) pk.h *= 0.8
  }

  return s
}

const fieldCache = new WeakMap<TileDef, Shapes>()

export function fieldOf(p: Placed): Field {
  let shapes = fieldCache.get(p.def)
  if (!shapes) fieldCache.set(p.def, (shapes = shapesOf(p.def)))
  const [cx, cz] = axialToWorld(p.cell.q, p.cell.r, R)
  return { shapes, cx, cz, rot: p.rot }
}

/**
 * A pueblo with streets to its neighbours in a barrio: a lane from the plaza to each of those
 * board edges, joining the neighbour's lane at the middle of the shared edge.
 */
export function withStreets(f: Field, edges: number[]): Field {
  if (!edges.length) return f
  const [cx, cz] = f.shapes.center
  const lanes = edges.map((k) => curveBetween(cx, cz, (((k - f.rot) % 6) + 6) % 6, null, [0, 0], 0.11, 0.18))
  return { ...f, shapes: { ...f.shapes, roads: [...f.shapes.roads, ...lanes] } }
}

/** Board point to the tile's own frame. */
export function toLocal(f: Field, x: number, z: number): [number, number] {
  const a = (-f.rot * Math.PI) / 3
  const dx = x - f.cx
  const dz = z - f.cz
  const [ox, oz] = f.shapes.center
  return [ox + dx * Math.cos(a) + dz * Math.sin(a), oz + dz * Math.cos(a) - dx * Math.sin(a)]
}

/** Offset from the tile's centre, in its own frame, to a board point. */
export function toBoard(f: Field, lx: number, lz: number): [number, number] {
  const a = (f.rot * Math.PI) / 3
  return [f.cx + lx * Math.cos(a) + lz * Math.sin(a), f.cz + lz * Math.cos(a) - lx * Math.sin(a)]
}

/** How far inside the hexagon of `f` a board point is (negative outside). */
function inset(f: Field, x: number, z: number) {
  let ap = -Infinity
  for (let k = 0; k < 6; k++) {
    const [dx, dz] = dirOf(k)
    ap = Math.max(ap, (x - f.cx) * dx + (z - f.cz) * dz)
  }
  return APOTHEM - ap
}

/** A tile's own landscape at a board point, ignoring its neighbours. */
export function sampleOwn(f: Field, x: number, z: number): Sample {
  const [lx, lz] = toLocal(f, x, z)
  return sample(f.shapes, lx, lz)
}

const KEYS = ['h', 'ground', 'steep', 'water', 'lake', 'river', 'road', 'plaza', 'forest', 'mountain', 'dry', 'warm'] as const

/** The board at a point: the tiles in `fields`, blended along their shared rims. */
export function sampleAt(fields: Field[], x: number, z: number): Sample {
  const out: Sample = { h: 0, ground: 0, steep: 0, water: 0, lake: 0, river: 0, road: 0, plaza: 0, forest: 0, mountain: 0, dry: 0, warm: 0 }
  let total = 0
  const near: Sample[] = []
  const weights: number[] = []
  let lake = 0
  let lakeTotal = 0
  let coasts = 0
  for (const f of fields) {
    const d = inset(f, x, z)
    // Coasts blend over a wider band than the rest: where tiles meet, the shore of one bends into
    // the shore of the next instead of meeting it at a point.
    const wl = smoothstep(-LAKE_BLEND, LAKE_BLEND, d)
    if (wl <= 0) continue
    const s = sampleOwn(f, x, z)
    // Next to a lake, a tile without one offers its river: the channel opens into the lake.
    // Far land counts as merely land: it should not drag a nearby coast far into the water.
    lake += Math.min(f.shapes.coast ? s.lake : s.water, 0.6) * wl
    lakeTotal += wl
    if (f.shapes.coast) coasts++
    const w = smoothstep(-BLEND, BLEND, d)
    if (w <= 0) continue
    for (const k of KEYS) out[k] += s[k] * w
    total += w
    near.push(s)
    weights.push(w)
  }
  if (total === 0) return sampleOwn(fields[0], x, z)
  for (const k of KEYS) out[k] /= total
  if (coasts) out.lake = lake / lakeTotal
  // Rivers take the nearest channel of any tile, not the average: averaged, a river meeting the
  // next tile's lake reads as a strip of shore across the channel. A tile only counts as it
  // fades in, so nothing pops at the edge of the band. Lakes stay averaged: where three tiles
  // meet and only one of them has water in that corner, the land of the other two wins and the
  // coast runs past the corner instead of poking a round notch into it.
  // Where a river runs into the next tile's lake, neither one reaches across the seam on its own:
  // averaged, the tiles' own water bridges the channel into the lake.
  let own = 0
  for (let i = 0; i < near.length; i++) own += near[i].water * weights[i]
  own /= total
  let river = own
  for (let i = 0; i < near.length; i++) river = Math.min(river, near[i].river + (1 - weights[i]) * 2)
  out.river = river
  out.water = Math.min(out.lake, river)
  out.h = dig(out.ground, out.lake, out.river, out.steep)
  return out
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function distToCurve(x: number, z: number, c: Curve) {
  let best = Infinity
  for (let i = 0; i < c.pts.length - 1; i++) {
    const [ax, az] = c.pts[i]
    const [bx, bz] = c.pts[i + 1]
    const vx = bx - ax
    const vz = bz - az
    const t = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz || 1)))
    best = Math.min(best, Math.hypot(x - ax - vx * t, z - az - vz * t))
  }
  return best - c.hw
}

export type Sample = {
  h: number
  /** Height before lakes and rivers dig in. */
  ground: number
  /** 0 = gentle beach, 1 = steep bank: how the shore meets the water here. */
  steep: number
  /** Signed distance to open water (negative inside). */
  water: number
  lake: number
  river: number
  road: number
  plaza: number
  forest: number
  mountain: number
  /** Colour noise: dry grass patches, warm rock. */
  dry: number
  warm: number
}

function sample(s: Shapes, x: number, z: number): Sample {
  const warp = (fbm(x * 0.6, z * 0.6, 5) - 0.5) * 0.22
  let lake = Infinity
  if (s.coast) {
    lake = Math.max(lakeDist(s.coast, s.center[0], s.center[1], x, z), -1.4)
    // A fine wobble so the coast reads as drawn by water, not by a ruler.
    lake += (fbm(x * 1.6 + 5, z * 1.6, 17) - 0.5) * 0.05
  }
  for (const l of s.lakes) lake = smin(lake, Math.hypot(x - l.x, z - l.z) - l.r * (0.75 + fbm(x * 2.2 + 13, z * 2.2, 37) * 0.6), 0.7)
  lake += warp * 0.4
  let river = Infinity
  for (const c of s.rivers) river = Math.min(river, distToCurve(x, z, c))
  river += warp * 0.25
  let road = Infinity
  for (const c of s.roads) road = Math.min(road, distToCurve(x, z, c))
  let plaza = Infinity
  // Plazas are trodden ground, not drawn with a compass: the edge comes and goes.
  for (const p of s.plazas) plaza = Math.min(plaza, Math.hypot(x - p.x, z - p.z) - p.r * (0.8 + fbm(x * 1.7 + 11, z * 1.7, 31) * 0.5))
  // Forest fills the sectors facing its forest edges, right up to the rim, so two forest edges
  // that meet always continue each other. Inside the tile, noise opens a few clearings.
  let forest = 0
  if (s.woods.length) {
    const dx = x - s.center[0]
    const dz = z - s.center[1]
    const r = Math.hypot(dx, dz) || 1e-4
    let rim = 0
    for (let k = 0; k < 6; k++) {
      const [ex, ez] = dirOf(k)
      rim = Math.max(rim, dx * ex + dz * ez)
    }
    for (const k of s.woods) {
      const [ex, ez] = dirOf(k)
      forest = Math.max(forest, smoothstep(0.6, 0.82, (dx * ex + dz * ez) / r))
    }
    if (s.woods.length >= 4) forest = Math.max(forest, 0.9)
    else forest *= smoothstep(0.15, 0.5, r / APOTHEM)
    const clearing = smoothstep(0.28, 0.5, fbm(x * 0.9 + 3, z * 0.9, 7) + 0.18)
    forest *= lerp(clearing, 1, smoothstep(APOTHEM - 0.7, APOTHEM - 0.25, rim))
  }

  // Where a river meets a lake the channel flares into it instead of ending in a notch.
  if (s.rivers.length) river = smin(river, lake + 0.05, 0.6)
  const water = Math.min(lake, river)
  let mountain = 0
  for (const pk of s.peaks) {
    const d = Math.hypot(x - pk.x, z - pk.z)
    mountain += pk.h * Math.exp(-(d * d) / (2 * pk.s * pk.s)) * smoothstep(2.3, 1.5, d)
  }
  // Neighbouring peaks merge into one massif instead of stacking: soft cap on the height.
  const CAP = 1.7
  mountain = CAP * (1 - Math.exp(-mountain / CAP))
  mountain *= smoothstep(-0.1, 0.7, water) * smoothstep(-0.05, 0.5, plaza)
  const ridged = 1 - Math.abs(fbm(x * 1.4, z * 1.4, 9) * 2 - 1)
  const crags = fbm(x * 3.1, z * 3.1, 21) - 0.5
  mountain *= 1 + ((ridged - 0.5) * 0.8 + crags * 0.35) * smoothstep(0.1, 0.7, mountain)

  let ground = (fbm(x * 0.45, z * 0.45, 3) - 0.5) * 0.08 + mountain
  // Flat plazas and gently sunk roads.
  ground = lerp(ground, 0.01, smoothstep(0.25, -0.05, plaza))
  ground = lerp(ground, Math.min(ground, ground * 0.5 + 0.005), smoothstep(0.08, -0.04, road))
  // Stretches of shore alternate between long beaches and short steep banks; mountains make it steep.
  const steep = Math.min(1, smoothstep(0.42, 0.62, fbm(x * 0.7 + 21, z * 0.7, 23)) + smoothstep(0.05, 0.4, mountain))
  const far = (v: number) => Math.min(v, FAR)
  lake = far(lake)
  river = far(river)
  return {
    h: dig(ground, lake, river, steep),
    ground,
    steep,
    water: far(water),
    lake,
    river,
    road: far(road),
    plaza: far(plaza),
    forest,
    mountain,
    dry: fbm(x * 0.5 + 9, z * 0.5, 13),
    warm: fbm(x * 1.1, z * 1.1, 17),
  }
}

/** Lake beds and river channels dug into the ground, with a bank whose slope follows `steep`. */
function dig(ground: number, lake: number, river: number, steep: number) {
  // A beach slopes in from far up the shore and stays shallow a while; a steep bank drops at once.
  const reach = lerp(0.42, 0.1, steep)
  const shelf = lerp(0.5, 0.12, steep)
  const lakeBed = WATER_LEVEL - 0.03 - 0.23 * smoothstep(0, 1.3, -lake) * smoothstep(0, shelf, -lake)
  let h = lerp(ground, lakeBed, smoothstep(reach, -0.06, lake))
  const riverBed = WATER_LEVEL - 0.05 - 0.08 * smoothstep(0, 0.18, -river)
  h = lerp(h, riverBed, smoothstep(0.18, -0.05, river))
  return h
}

// ---------------------------------------------------------------- colours

const GRASS = new Color('#8e9a75')
const GRASS_DRY = new Color('#a6a47a')
const FOREST_FLOOR = new Color('#6c7350')
const SAND = new Color('#b9ae8c')
const MUD = new Color('#6b6250')
const WET_SAND = new Color('#948a6c')
const ROCK = new Color('#8a8b86')
const ROCK_WARM = new Color('#857a6a')
const SCREE = new Color('#9a9686')
const GRAVEL = new Color('#b0a587')
const GRAVEL_EDGE = new Color('#8f8a6c')
const PLAZA = new Color('#a89c82')

function colorAt(s: Sample, slope: number, out: Color) {
  out.copy(GRASS).lerp(GRASS_DRY, smoothstep(0.45, 0.75, s.dry) * 0.6)
  out.lerp(FOREST_FLOOR, s.forest * 0.85)
  const rock = Math.max(smoothstep(0.25, 0.75, s.mountain) * smoothstep(0.15, 0.45, slope), smoothstep(0.9, 1.4, s.mountain))
  if (rock > 0) {
    const stone = ROCK.clone().lerp(ROCK_WARM, s.warm).lerp(SCREE, smoothstep(0.3, 0.1, slope) * 0.5)
    out.lerp(stone, rock)
  }
  // Shore: a wide pale beach with a darker wet strip at the waterline, or a narrow stony bank.
  const reach = lerp(0.45, 0.14, s.steep)
  const bank = smoothstep(reach, 0.03, s.water) * smoothstep(WATER_LEVEL - 0.03, WATER_LEVEL + 0.01, s.h)
  const shoreTone = SAND.clone().lerp(GRAVEL_EDGE, s.steep * 0.8).lerp(ROCK, smoothstep(0.6, 1, s.steep) * 0.5)
  out.lerp(shoreTone, bank * lerp(0.9, 0.75, s.steep))
  out.lerp(WET_SAND, smoothstep(0.1, 0.0, s.water) * smoothstep(WATER_LEVEL - 0.03, WATER_LEVEL + 0.005, s.h) * (1 - s.steep) * 0.6)
  out.lerp(MUD, smoothstep(WATER_LEVEL + 0.005, WATER_LEVEL - 0.05, s.h))
  const road = smoothstep(0.03, -0.02, s.road)
  if (road > 0) out.lerp(GRAVEL_EDGE, road * 0.6).lerp(GRAVEL, smoothstep(-0.02, -0.07, s.road))
  out.lerp(PLAZA, smoothstep(0.04, -0.04, s.plaza) * 0.85)
}

// ---------------------------------------------------------------- geometry

/** Points of a subdivided hexagon: six fans of triangles, shared vertices merged. */
function hexGrid(cx: number, cz: number) {
  const pos: number[] = []
  const index: number[] = []
  const ids = new Map<string, number>()
  const vertex = (x: number, z: number) => {
    const id = `${Math.round(x * 1e4)},${Math.round(z * 1e4)}`
    let i = ids.get(id)
    if (i === undefined) {
      i = pos.length / 3
      ids.set(id, i)
      pos.push(x, 0, z)
    }
    return i
  }
  for (let f = 0; f < 6; f++) {
    const [ax, az] = cornerOf(f)
    const [bx, bz] = cornerOf(f + 1)
    const at = (i: number, j: number) => {
      // i steps from the centre towards the rim, j along the rim.
      const u = i / SUB
      const v = i === 0 ? 0 : j / i
      const ex = ax + (bx - ax) * v
      const ez = az + (bz - az) * v
      return vertex(cx + ex * u, cz + ez * u)
    }
    for (let i = 0; i < SUB; i++) {
      for (let j = 0; j <= i; j++) {
        // Counter-clockwise seen from above, so normals point up.
        index.push(at(i, j), at(i + 1, j), at(i + 1, j + 1))
        if (j < i) index.push(at(i, j), at(i + 1, j + 1), at(i, j + 1))
      }
    }
  }
  return { pos, index }
}

export type TileMeshes = {
  ground: BufferGeometry
  soil: BufferGeometry
  water: BufferGeometry | null
}

/** Ground, soil walls and water for the tile `own`, blended with its neighbours in `fields`. */
export function buildTile(own: Field, fields: Field[]): TileMeshes {
  const { cx, cz } = own
  const { pos, index } = hexGrid(cx, cz)
  const count = pos.length / 3
  const samples: Sample[] = []
  for (let i = 0; i < count; i++) {
    const s = sampleAt(fields, pos[i * 3], pos[i * 3 + 2])
    samples.push(s)
    pos[i * 3 + 1] = s.h
  }

  const ground = new BufferGeometry()
  ground.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3))
  ground.setIndex(index)
  ground.computeVertexNormals()
  const normals = ground.getAttribute('normal')
  const colors = new Float32Array(count * 3)
  const c = new Color()
  for (let i = 0; i < count; i++) {
    colorAt(samples[i], 1 - normals.getY(i), c)
    colors.set([c.r, c.g, c.b], i * 3)
  }
  ground.setAttribute('color', new BufferAttribute(colors, 3))
  // Neighbouring tiles are separate meshes: push the rim out a hair so they overlap.
  const gp = ground.getAttribute('position')
  for (let i = 0; i < count; i++) {
    const x = gp.getX(i) - cx
    const z = gp.getZ(i) - cz
    let ap = 0
    for (let k = 0; k < 6; k++) {
      const [dx, dz] = dirOf(k)
      ap = Math.max(ap, x * dx + z * dz)
    }
    if (APOTHEM - ap < 1e-3) {
      const grow = (APOTHEM + SEAM) / APOTHEM
      gp.setXYZ(i, cx + x * grow, gp.getY(i), cz + z * grow)
    }
  }

  // Soil walls: down from the rim profile to the bottom of the block.
  const wall: number[] = []
  const rim: [number, number, number][] = []
  for (let f = 0; f < 6; f++) {
    const [ax, az] = cornerOf(f)
    const [bx, bz] = cornerOf(f + 1)
    for (let j = 0; j < SUB; j++) {
      const t = j / SUB
      const x = cx + ax + (bx - ax) * t
      const z = cz + az + (bz - az) * t
      rim.push([x, sampleAt(fields, x, z).h, z])
    }
  }
  for (let i = 0; i < rim.length; i++) {
    const a = rim[i]
    const b = rim[(i + 1) % rim.length]
    const bottom = -SOIL_DEPTH
    // Outward-facing quads (the corners run clockwise seen from above).
    wall.push(a[0], a[1], a[2], b[0], bottom, b[2], a[0], bottom, a[2])
    wall.push(a[0], a[1], a[2], b[0], b[1], b[2], b[0], bottom, b[2])
  }
  const soil = new BufferGeometry()
  soil.setAttribute('position', new BufferAttribute(new Float32Array(wall), 3))
  soil.computeVertexNormals()

  // Water: the triangles that dip below the surface, with depth and distance to the bank.
  let water: BufferGeometry | null = null
  const wet = (i: number) => samples[i].h < WATER_LEVEL + 0.004
  const wIndex: number[] = []
  for (let t = 0; t < index.length; t += 3) {
    if (wet(index[t]) || wet(index[t + 1]) || wet(index[t + 2])) wIndex.push(index[t], index[t + 1], index[t + 2])
  }
  if (wIndex.length) {
    const wPos = new Float32Array(count * 3)
    const depth = new Float32Array(count)
    const shore = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      wPos.set([gp.getX(i), WATER_LEVEL, gp.getZ(i)], i * 3)
      depth[i] = Math.max(0, WATER_LEVEL - samples[i].h)
      shore[i] = Math.min(samples[i].lake, samples[i].river * 2)
    }
    water = new BufferGeometry()
    water.setAttribute('position', new BufferAttribute(wPos, 3))
    water.setAttribute('depth', new BufferAttribute(depth, 1))
    water.setAttribute('shore', new BufferAttribute(shore, 1))
    water.setIndex(wIndex)
    water.computeVertexNormals()
  }
  return { ground, soil, water }
}

export { cornerOf, dirOf }
