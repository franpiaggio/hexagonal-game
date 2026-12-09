// The five standalone houses (models/casas_5), merged into one vertex-coloured geometry each.
// Adapted from demo 01 (tiles.ts): bake meshopt quantization, bake material colours,
// lift trim so coplanar faces never z-fight, flip roof sheets modelled facing down.

import { BufferAttribute, BufferGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

const FILES = ['01_cabana_alerce', '02_chalet_balcon', '03_casa_piedra', '04_casa_en_l', '05_casa_galeria']
/** Modelled in metres; this sits them beside trees about 1 unit tall. */
const HOUSE_SCALE = 0.06

const LAYERS: [RegExp, number][] = [
  [/^Testa/, 4],
  [/^Carpinter/, 3],
  [/^(Hierro|Vidrio)/, 2],
  [/^(Alerce|Chapa)/, 1],
]
const LAYER_STEP = 0.012

export type House = { geometry: BufferGeometry; radius: number }

function bakeQuantization(mesh: Mesh) {
  const geometry = mesh.geometry
  for (const name of ['position', 'normal'] as const) {
    const attr = geometry.getAttribute(name)
    if (!attr || attr.array instanceof Float32Array) continue
    const floats = new Float32Array(attr.count * attr.itemSize)
    for (let i = 0; i < attr.count; i++) {
      for (let c = 0; c < attr.itemSize; c++) floats[i * attr.itemSize + c] = attr.getComponent(i, c)
    }
    geometry.setAttribute(name, new BufferAttribute(floats, attr.itemSize))
  }
  geometry.applyMatrix4(mesh.matrixWorld)
}

function settleFaces(g: BufferGeometry, lift: number, faceUp: boolean) {
  const pos = g.getAttribute('position')
  const nor = g.getAttribute('normal')
  const a = new Vector3()
  const b = new Vector3()
  const c = new Vector3()
  const n = new Vector3()
  for (let t = 0; t < pos.count; t += 3) {
    a.fromBufferAttribute(pos, t)
    b.fromBufferAttribute(pos, t + 1)
    c.fromBufferAttribute(pos, t + 2)
    n.subVectors(b, a).cross(c.clone().sub(a)).normalize()
    if (faceUp && n.y < -0.05) {
      pos.setXYZ(t + 1, c.x, c.y, c.z)
      pos.setXYZ(t + 2, b.x, b.y, b.z)
      const nb = new Vector3().fromBufferAttribute(nor, t + 1)
      const nc = new Vector3().fromBufferAttribute(nor, t + 2)
      nor.setXYZ(t, -nor.getX(t), -nor.getY(t), -nor.getZ(t))
      nor.setXYZ(t + 1, -nc.x, -nc.y, -nc.z)
      nor.setXYZ(t + 2, -nb.x, -nb.y, -nb.z)
      n.negate()
    }
    if (lift) for (let k = 0; k < 3; k++) pos.setXYZ(t + k, pos.getX(t + k) + n.x * lift, pos.getY(t + k) + n.y * lift, pos.getZ(t + k) + n.z * lift)
  }
}

function mergeHouse(root: Group): House {
  const pieces: BufferGeometry[] = []
  root.updateMatrixWorld(true)
  root.traverse((node) => {
    const mesh = node as Mesh
    if (!mesh.isMesh) return
    bakeQuantization(mesh)
    const src = mesh.geometry
    const g = new BufferGeometry()
    g.setAttribute('position', src.getAttribute('position'))
    g.setAttribute('normal', src.getAttribute('normal'))
    if (src.index) g.setIndex(src.index)
    const flat = g.index ? g.toNonIndexed() : g
    const material = mesh.material as MeshStandardMaterial
    const count = flat.getAttribute('position').count
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < colors.length; i += 3) colors.set([material.color.r, material.color.g, material.color.b], i)
    flat.setAttribute('color', new BufferAttribute(colors, 3))
    flat.setAttribute('leaf', new BufferAttribute(new Float32Array(count), 1))
    const lift = (LAYERS.find(([re]) => re.test(material.name))?.[1] ?? 0) * LAYER_STEP
    settleFaces(flat, lift, material.name.startsWith('Chapa'))
    pieces.push(flat)
  })
  const geometry = mergeGeometries(pieces)!
  geometry.scale(HOUSE_SCALE, HOUSE_SCALE, HOUSE_SCALE)
  geometry.computeBoundingBox()
  const box = geometry.boundingBox!
  geometry.translate(-(box.min.x + box.max.x) / 2, -box.min.y - 0.01, -(box.min.z + box.max.z) / 2)
  geometry.computeBoundingBox()
  const b = geometry.boundingBox!
  return { geometry, radius: Math.hypot(b.max.x - b.min.x, b.max.z - b.min.z) / 2 }
}

export async function loadHouses(baseUrl: string): Promise<House[]> {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  return Promise.all(FILES.map(async (f) => mergeHouse((await loader.loadAsync(`${baseUrl}${f}.glb`)).scene)))
}
