// Trees from the kit's forest tile (models/, exported to public/assets/patagonia/bosque.glb).
//
// The forest tile is one model: every trunk is in the wood mesh, every crown in the needle or
// lenga-leaf mesh. This splits it into single trees so a forest can be planted anywhere on the
// board and run across tiles: trunks are found as tall connected pieces of wood, and every other
// triangle (branches, needles, leaves) goes to the nearest trunk.

import { BufferAttribute, BufferGeometry, type Material, Mesh, MeshStandardMaterial } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { createFoliageMaterial, createSnowableMaterial } from './materials.ts'

export type PartKind = 'wood' | 'needles' | 'leaves'
export type KitTree = {
  parts: { kind: PartKind; geometry: BufferGeometry }[]
  /** Crown radius and height, in board units. */
  radius: number
  height: number
  /** Broadleaf (lenga) rather than conifer. */
  leafy: boolean
}
export type Kit = { trees: KitTree[]; materials: Record<PartKind, Material> }

/** Farthest a crown triangle may sit from its trunk. */
const REACH = 0.42
const ATTRS = ['position', 'normal', 'uv', 'color'] as const

function kindOf(name: string): PartKind | null {
  if (/madera/.test(name)) return 'wood'
  if (/ac[ií]culas/.test(name)) return 'needles'
  if (/lenga/.test(name)) return 'leaves'
  return null
}

/** Plain float, non-indexed copy in board space: quantized kit attributes baked out. */
function flatten(mesh: Mesh) {
  const src = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry
  const out = new BufferGeometry()
  for (const name of ATTRS) {
    const attr = src.getAttribute(name)
    if (!attr) continue
    const size = name === 'color' ? 3 : attr.itemSize
    const floats = new Float32Array(attr.count * size)
    for (let i = 0; i < attr.count; i++) for (let c = 0; c < size; c++) floats[i * size + c] = attr.getComponent(i, c)
    out.setAttribute(name, new BufferAttribute(floats, size))
  }
  out.applyMatrix4(mesh.matrixWorld)
  return out
}

/** The triangles `tris` of a flat geometry, moved so (x, y, z) is the origin. */
function subset(g: BufferGeometry, tris: number[], x: number, y: number, z: number) {
  const out = new BufferGeometry()
  for (const name of ATTRS) {
    const attr = g.getAttribute(name)
    if (!attr) continue
    const size = attr.itemSize
    const src = attr.array as Float32Array
    const dst = new Float32Array(tris.length * 3 * size)
    tris.forEach((t, i) => dst.set(src.subarray(t * 3 * size, (t + 1) * 3 * size), i * 3 * size))
    out.setAttribute(name, new BufferAttribute(dst, size))
  }
  out.translate(-x, -y, -z)
  return out
}

/** Connected pieces of a flat geometry, as lists of triangles (vertices joined by position). */
function pieces(g: BufferGeometry): number[][] {
  const pos = g.getAttribute('position')
  const tris = pos.count / 3
  const parent = Array.from({ length: tris }, (_, i) => i)
  const find = (a: number): number => {
    while (parent[a] !== a) a = parent[a] = parent[parent[a]]
    return a
  }
  const owner = new Map<string, number>()
  for (let i = 0; i < pos.count; i++) {
    const id = `${Math.round(pos.getX(i) * 2000)},${Math.round(pos.getY(i) * 2000)},${Math.round(pos.getZ(i) * 2000)}`
    const t = Math.floor(i / 3)
    const o = owner.get(id)
    if (o === undefined) owner.set(id, t)
    else parent[find(t)] = find(o)
  }
  const groups = new Map<number, number[]>()
  for (let t = 0; t < tris; t++) {
    const r = find(t)
    const list = groups.get(r)
    if (list) list.push(t)
    else groups.set(r, [t])
  }
  return [...groups.values()]
}

export async function loadKit(url: string): Promise<Kit> {
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url)
  gltf.scene.updateMatrixWorld(true)
  const flat = new Map<PartKind, BufferGeometry>()
  const sources = new Map<PartKind, MeshStandardMaterial>()
  gltf.scene.traverse((node) => {
    const mesh = node as Mesh
    if (!mesh.isMesh) return
    const material = mesh.material as MeshStandardMaterial
    const kind = kindOf(material.name)
    if (!kind) return
    flat.set(kind, flatten(mesh))
    sources.set(kind, material)
  })
  const wood = flat.get('wood')!
  const wp = wood.getAttribute('position')

  // Trunks: wood pieces that stand on the ground and rise well above it.
  type Trunk = { x: number; y: number; z: number; tris: Record<PartKind, number[]> }
  const all = pieces(wood)
  const bounds = all.map((tris) => {
    let minY = Infinity
    let maxY = -Infinity
    for (const t of tris) for (let k = 0; k < 3; k++) {
      const y = wp.getY(t * 3 + k)
      minY = Math.min(minY, y)
      maxY = Math.max(maxY, y)
    }
    return { tris, minY, maxY }
  })
  const tallest = Math.max(...bounds.map((b) => b.maxY - b.minY))
  const trunks: Trunk[] = []
  const loose: number[] = []
  for (const b of bounds) {
    if (b.maxY - b.minY < tallest * 0.3) {
      loose.push(...b.tris)
      continue
    }
    // Foot of the trunk: the middle of its lowest vertices.
    let x = 0
    let z = 0
    let n = 0
    for (const t of b.tris) for (let k = 0; k < 3; k++) {
      const i = t * 3 + k
      if (wp.getY(i) > b.minY + 0.06) continue
      x += wp.getX(i)
      z += wp.getZ(i)
      n++
    }
    trunks.push({ x: x / n, y: b.minY, z: z / n, tris: { wood: [...b.tris], needles: [], leaves: [] } })
  }

  // Everything else goes to the nearest trunk.
  for (const [kind, g] of flat) {
    const p = g.getAttribute('position')
    const list = kind === 'wood' ? loose : Array.from({ length: p.count / 3 }, (_, t) => t)
    for (const t of list) {
      const cx = (p.getX(t * 3) + p.getX(t * 3 + 1) + p.getX(t * 3 + 2)) / 3
      const cz = (p.getZ(t * 3) + p.getZ(t * 3 + 1) + p.getZ(t * 3 + 2)) / 3
      let best: Trunk | undefined
      let bestD = REACH
      for (const tr of trunks) {
        const d = Math.hypot(cx - tr.x, cz - tr.z)
        if (d < bestD) {
          bestD = d
          best = tr
        }
      }
      best?.tris[kind].push(t)
    }
  }

  const trees: KitTree[] = []
  for (const tr of trunks) {
    const crown = tr.tris.needles.length + tr.tris.leaves.length
    if (crown < 20) continue
    const parts = (Object.keys(tr.tris) as PartKind[])
      .filter((k) => tr.tris[k].length)
      .map((kind) => ({ kind, geometry: subset(flat.get(kind)!, tr.tris[kind], tr.x, tr.y, tr.z) }))
    let radius = 0
    let height = 0
    for (const { geometry } of parts) {
      geometry.computeBoundingBox()
      const b = geometry.boundingBox!
      radius = Math.max(radius, -b.min.x, b.max.x, -b.min.z, b.max.z)
      height = Math.max(height, b.max.y)
    }
    trees.push({ parts, radius, height, leafy: tr.tris.leaves.length > tr.tris.needles.length })
  }

  const materials = {
    wood: createSnowableMaterial(sources.get('wood')!),
    needles: createFoliageMaterial(sources.get('needles')!, false),
    leaves: createFoliageMaterial(sources.get('leaves')!, true),
  }
  return { trees, materials }
}
