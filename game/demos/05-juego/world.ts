// Turns placed tiles into meshes: terrain, soil block, water, and the tile's props merged
// into one mesh per material.
//
// Everything a tile shows is decided in its own frame and seeded by the tile (terrain.ts), so
// the tile in the hand, the preview and the placed tile carry the same landscape and props.
// Placing a tile rebuilds its neighbours only so their rims blend with it.

import { BufferGeometry, Group, type Material, Matrix4, Mesh, Quaternion, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { key, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng, type Rng } from '../../src/shared/random.ts'
import { BRIDGE, MIRADOR, ROCKS } from './flora.ts'
import type { Kit, KitTree } from './kit.ts'
import { createFloraMaterial, createGroundMaterial, createSoilMaterial, createWaterMaterial } from './materials.ts'
import { edgeOf, joinsBarrio, type Placed } from './rules.ts'
import { APOTHEM, R, WATER_LEVEL, buildTile, dirOf, fieldOf, sampleAt, sampleOwn, toBoard, withStreets, type Field } from './terrain.ts'
import type { House } from './village.ts'

export const materials = {
  ground: createGroundMaterial(WATER_LEVEL),
  soil: createSoilMaterial(),
  water: createWaterMaterial(),
  props: createFloraMaterial(false),
}

/** What the board says about a tile, beyond its edges: for props. */
export type TileState = { level: number }

export type TileView = { group: Group; placed: Placed }

const HOUSES_BY_LEVEL = [0, 2, 4, 6]
/** Spacing of the forest's planting grid. */
const FOREST_STEP = 0.23
const up = new Vector3(0, 1, 0)

function insideHex(x: number, z: number, margin: number) {
  for (let k = 0; k < 6; k++) {
    const [dx, dz] = dirOf(k)
    if (x * dx + z * dz > APOTHEM - margin) return false
  }
  return true
}

class PropSet {
  private readonly lists = new Map<Material, BufferGeometry[]>()

  add(geometry: BufferGeometry, material: Material, x: number, y: number, z: number, yaw: number, scale: number) {
    const g = geometry.clone()
    g.applyMatrix4(new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromAxisAngle(up, yaw), new Vector3(scale, scale, scale)))
    const list = this.lists.get(material)
    if (list) list.push(g)
    else this.lists.set(material, [g])
  }

  meshes(): Mesh[] {
    return [...this.lists].map(([material, list]) => {
      const mesh = new Mesh(mergeGeometries(list)!, material)
      mesh.castShadow = true
      mesh.receiveShadow = true
      return mesh
    })
  }
}

/**
 * Props for one tile. Where they go is decided from the tile's own landscape and a generator
 * seeded by the tile, in its own frame; only their height comes from the blended board.
 */
function props(p: Placed, own: Field, fields: Field[], state: TileState, kit: Kit, houses: House[]): Mesh[] {
  const set = new PropSet()
  const rng: Rng = createRng(1 + Math.abs(p.def.id * 7919 + 104729))
  const turn = (p.rot * Math.PI) / 3
  const conifers = kit.trees.filter((t) => !t.leafy)
  const lengas = kit.trees.filter((t) => t.leafy)
  const clear = (s: ReturnType<typeof sampleOwn>, r: number) => s.water > 0.1 + r && s.road > 0.08 + r && s.plaza > 0.15 + r

  /** Offset in the tile's frame to a board point, the tile's own sample there and the board height. */
  const spot = (lx: number, lz: number) => {
    const [x, z] = toBoard(own, lx, lz)
    return { x, z, own: sampleOwn(own, x, z), y: sampleAt(fields, x, z).h }
  }
  const tree = (t: KitTree, x: number, y: number, z: number, yaw: number, scale: number, trunk = true) => {
    for (const part of t.parts) if (trunk || part.kind !== 'wood') set.add(part.geometry, kit.materials[part.kind], x, y, z, yaw, scale)
  }

  // Forest: a jittered grid over the tile's forest, right up to the rim so it runs on into the
  // next forest tile. Mostly conifers, with lengas mixed in.
  for (let gx = -R; gx <= R; gx += FOREST_STEP) {
    for (let gz = -R; gz <= R; gz += FOREST_STEP) {
      const lx = gx + (rng() - 0.5) * FOREST_STEP * 0.8
      const lz = gz + (rng() - 0.5) * FOREST_STEP * 0.8
      const pick = rng()
      const keep = 0.12 + rng() * 0.35
      const trunk = rng()
      const yaw = rng() * Math.PI * 2
      const scale = 0.85 + rng() * 0.3
      if (!insideHex(lx, lz, 0.05)) continue
      const s = spot(lx, lz)
      if (s.own.forest < keep || !clear(s.own, 0.04) || s.own.mountain > 0.75 || s.y < WATER_LEVEL + 0.03) continue
      const pool = lengas.length && pick < 0.3 ? lengas : conifers
      // Deep in the wood the trunks hide under the crowns: skip most of them (~800 triangles each).
      tree(pool[Math.floor((pick * 997) % pool.length)], s.x, s.y, s.z, yaw, scale, s.own.forest < 0.85 || trunk < 0.35)
    }
  }

  const edges = p.def.edges
  const meadow = edges.filter((e) => e === 'pradera').length
  const mountain = edges.filter((e) => e === 'montana').length

  // A few loose lengas in open meadow and on the lower slopes.
  const loose = (meadow >= 3 ? 2 : 0) + (mountain ? 3 : 0)
  for (let i = 0; i < loose * 3 && i < 30; i++) {
    const lx = (rng() * 2 - 1) * R
    const lz = (rng() * 2 - 1) * R
    const keep = rng()
    const yaw = rng() * Math.PI * 2
    const scale = 0.7 + rng() * 0.25
    if (!insideHex(lx, lz, 0.25)) continue
    const s = spot(lx, lz)
    if (!clear(s.own, 0.15) || s.own.forest > 0.2) continue
    const onSlope = s.own.mountain > 0.12 && s.own.mountain < 0.55
    if (!onSlope && !(s.own.mountain < 0.05 && keep < 0.35)) continue
    const pool = lengas.length ? lengas : conifers
    tree(pool[i % pool.length], s.x, s.y, s.z, yaw, scale)
  }

  const rocks = mountain * 3 + (p.def.center === 'naciente' ? 6 : 1)
  for (let i = 0; i < rocks; i++) {
    let lx = (rng() * 2 - 1) * R
    let lz = (rng() * 2 - 1) * R
    const yaw = rng() * 6.3
    const scale = 0.7 + rng() * 0.9
    if (p.def.center === 'naciente' && i < 6) {
      const a = (i / 6) * Math.PI * 2 + rng() * 0.4
      lx = Math.cos(a) * 0.3
      lz = Math.sin(a) * 0.3
    }
    if (!insideHex(lx, lz, 0.15)) continue
    const s = spot(lx, lz)
    if (s.own.road < 0.05 || s.own.plaza < 0.1) continue
    set.add(ROCKS[i % ROCKS.length], materials.props, s.x, s.y - 0.01, s.z, yaw, scale)
  }

  // Stones along the steep stretches of shore, half in the water; beaches stay clean.
  if (edges.includes('lago')) {
    for (let i = 0; i < 160; i++) {
      const lx = (rng() * 2 - 1) * R
      const lz = (rng() * 2 - 1) * R
      const keep = rng()
      const yaw = rng() * 6.3
      const scale = 0.45 + rng() * 0.6
      if (!insideHex(lx, lz, 0.12)) continue
      const s = spot(lx, lz)
      if (s.own.lake < -0.08 || s.own.lake > 0.1 || keep > s.own.steep * 0.7) continue
      if (s.own.road < 0.1 || s.own.plaza < 0.15) continue
      set.add(ROCKS[i % ROCKS.length], materials.props, s.x, s.y - 0.03, s.z, yaw, scale)
    }
  }

  // Village: houses along its roads and streets and round the plaza, fronts to the way. More
  // with each level; a pueblo in a barrio lines its streets towards the neighbours.
  if (p.def.center === 'pueblo') {
    const n = HOUSES_BY_LEVEL[state.level] ?? 6
    const way = (lx: number, lz: number) => {
      const [x, z] = toBoard(own, lx, lz)
      const s = sampleOwn(own, x, z)
      return Math.min(s.road, s.plaza)
    }
    const spots: { lx: number; lz: number; yaw: number }[] = []
    for (let tries = 0; spots.length < n && tries < 160; tries++) {
      const lx = (rng() * 2 - 1) * R * 0.9
      const lz = (rng() * 2 - 1) * R * 0.9
      const house = houses[Math.floor(rng() * houses.length)]
      const facing = (rng() - 0.5) * 0.25
      if (!insideHex(lx, lz, house.radius + 0.08)) continue
      // Just off the way: close enough to front it, clear of it and of the other houses.
      const d = way(lx, lz)
      if (d < house.radius * 0.9 || d > house.radius + 0.28) continue
      if (spots.some((o) => Math.hypot(o.lx - lx, o.lz - lz) < house.radius * 2.1)) continue
      const s = spot(lx, lz)
      if (s.own.water < 0.1 + house.radius || s.own.mountain > 0.15) continue
      const h = 0.05
      const gx = way(lx + h, lz) - way(lx - h, lz)
      const gz = way(lx, lz + h) - way(lx, lz - h)
      // The house front (+z in the model) turns down the slope of the distance: towards the way.
      const yaw = Math.atan2(-gx, -gz) + facing
      spots.push({ lx, lz, yaw })
      set.add(house.geometry, materials.props, s.x, s.y, s.z, yaw + turn, 1)
    }
  }

  if (p.def.center === 'mirador') {
    const s = spot(0, 0)
    set.add(MIRADOR, materials.props, s.x, s.y, s.z, 0.6 + turn, 1)
  }
  if (p.def.center === 'puente') {
    const road = edges.indexOf('camino')
    set.add(BRIDGE, materials.props, own.cx, WATER_LEVEL + 0.09, own.cz, (road * Math.PI) / 3 + turn, 1)
  }
  return set.meshes()
}

export class World {
  readonly group = new Group()
  private readonly fields = new Map<string, Field>()
  private readonly views = new Map<string, TileView>()
  private readonly kit: Kit
  private readonly houses: House[]

  constructor(kit: Kit, houses: House[]) {
    this.kit = kit
    this.houses = houses
  }

  clear() {
    for (const v of this.views.values()) dispose(v.group)
    this.group.clear()
    this.views.clear()
    this.fields.clear()
  }

  view(cell: Axial) {
    return this.views.get(key(cell.q, cell.r))
  }

  /** Add a tile, and rebuild its neighbours so their rims blend with it. Returns the new tile's view. */
  add(p: Placed, stateOf: (p: Placed) => TileState): TileView {
    const cells = [p.cell, ...[0, 1, 2, 3, 4, 5].map((k) => neighbor(p.cell, k))]
    this.fields.set(key(p.cell.q, p.cell.r), this.fieldFor(p, p))
    // A pueblo next door gets a street to this one.
    for (const c of cells.slice(1)) {
      const old = this.views.get(key(c.q, c.r))
      if (old) this.fields.set(key(c.q, c.r), this.fieldFor(old.placed, p))
    }
    let made: TileView | undefined
    for (const c of cells) {
      const old = this.views.get(key(c.q, c.r))
      const placed = c === p.cell ? p : old?.placed
      if (!placed) continue
      const v = this.build(placed, stateOf(placed))
      if (old) {
        v.group.position.copy(old.group.position)
        v.group.scale.copy(old.group.scale)
        this.group.remove(old.group)
        dispose(old.group)
      }
      this.views.set(key(c.q, c.r), v)
      this.group.add(v.group)
      if (c === p.cell) made = v
    }
    return made!
  }

  /** Rebuild one tile (a village grew). */
  refresh(cell: Axial, state: TileState) {
    const old = this.views.get(key(cell.q, cell.r))
    if (!old) return
    const v = this.build(old.placed, state)
    v.group.position.copy(old.group.position)
    this.group.remove(old.group)
    dispose(old.group)
    this.views.set(key(cell.q, cell.r), v)
    this.group.add(v.group)
  }

  /** A tile's field, with a street to every pueblo it makes a barrio with (`extra` is not on the board yet). */
  private fieldFor(p: Placed, extra: Placed): Field {
    const base = fieldOf(p)
    if (p.def.center !== 'pueblo') return base
    const streets: number[] = []
    for (let k = 0; k < 6; k++) {
      const c = neighbor(p.cell, k)
      const id = key(c.q, c.r)
      const other = id === key(extra.cell.q, extra.cell.r) ? extra : this.views.get(id)?.placed
      // A road already on that edge is the street.
      if (other && joinsBarrio(p, other, k) && edgeOf(p.def, p.rot, k) !== 'camino') streets.push(k)
    }
    return withStreets(base, streets)
  }

  /** The placed tile at `cell` and its neighbours' fields. */
  private around(p: Placed): Field[] {
    const own = this.fields.get(key(p.cell.q, p.cell.r)) ?? fieldOf(p)
    const out = [own]
    for (let k = 0; k < 6; k++) {
      const n = neighbor(p.cell, k)
      const f = this.fields.get(key(n.q, n.r))
      if (f) out.push(f)
    }
    return out
  }

  private build(p: Placed, state: TileState): TileView {
    const fields = this.around(p)
    return { group: tileGroup(p, fields[0], fields, state, this.kit, this.houses), placed: p }
  }

  /** A tile as it would sit at `cell`, for the hover preview. */
  preview(p: Placed): Group {
    const fields = this.around(p)
    return tileGroup(p, fields[0], fields, { level: 1 }, this.kit, this.houses)
  }

  /** A tile on its own, centred on the origin and unrotated: for the hand. */
  standalone(p: Placed): Group {
    const at0 = { ...p, rot: 0, cell: { q: 0, r: 0 } }
    const own = fieldOf(at0)
    return tileGroup(at0, own, [own], { level: 1 }, this.kit, this.houses)
  }
}

function tileGroup(p: Placed, own: Field, fields: Field[], state: TileState, kit: Kit, houses: House[]) {
  const meshes = buildTile(own, fields)
  const group = new Group()
  const ground = new Mesh(meshes.ground, materials.ground)
  ground.receiveShadow = true
  const soil = new Mesh(meshes.soil, materials.soil)
  soil.receiveShadow = true
  group.add(ground, soil)
  if (meshes.water) {
    const water = new Mesh(meshes.water, materials.water)
    water.renderOrder = 1
    group.add(water)
  }
  for (const m of props(p, own, fields, state, kit, houses)) group.add(m)
  return group
}

export function dispose(group: Group) {
  group.traverse((o) => {
    const m = o as Mesh
    if (m.isMesh) m.geometry.dispose()
  })
}
