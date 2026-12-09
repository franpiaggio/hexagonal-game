// Small procedural props the kit has no model for: rocks, the lookout and the bridge.
// Each is one geometry with `color` and `leaf` attributes (leaf = 0), so a tile's props merge
// into one mesh. Trees come from the kit (kit.ts).

import { BufferAttribute, BufferGeometry, Color, CylinderGeometry, IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { createRng } from '../../src/shared/random.ts'

type Parts = BufferGeometry[]

function finish(g: BufferGeometry, color: Color, leaf: number, shade = 0) {
  const flat = g.index ? g.toNonIndexed() : g
  const pos = flat.getAttribute('position')
  const colors = new Float32Array(pos.count * 3)
  const leaves = new Float32Array(pos.count).fill(leaf)
  flat.computeBoundingBox()
  const box = flat.boundingBox!
  const c = new Color()
  for (let i = 0; i < pos.count; i++) {
    // Darker underneath: a painted-in ambient occlusion that reads at miniature scale.
    const t = (pos.getY(i) - box.min.y) / Math.max(1e-4, box.max.y - box.min.y)
    c.copy(color).multiplyScalar(1 - shade + shade * 1.25 * t)
    colors.set([c.r, c.g, c.b], i * 3)
  }
  flat.setAttribute('color', new BufferAttribute(colors, 3))
  flat.setAttribute('leaf', new BufferAttribute(leaves, 1))
  flat.deleteAttribute('uv')
  return flat
}

/** A tapered limb between two points. */
function limb(parts: Parts, a: Vector3, b: Vector3, r0: number, r1: number, color: Color) {
  const len = a.distanceTo(b)
  const g = new CylinderGeometry(r1, r0, len, 6, 1, true)
  g.translate(0, len / 2, 0)
  const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize())
  g.applyMatrix4(new Matrix4().compose(a, q, new Vector3(1, 1, 1)))
  parts.push(finish(g, color, 0, 0.3))
}

const v = (x: number, y: number, z: number) => new Vector3(x, y, z)


const STONE = new Color('#8b8a83')

export const ROCKS = Array.from({ length: 4 }, (_, i) => {
  const rng = createRng(77 + i)
  const g = new IcosahedronGeometry(1, 1)
  const pos = g.getAttribute('position')
  for (let k = 0; k < pos.count; k++) {
    const p = new Vector3().fromBufferAttribute(pos, k)
    const n = 0.8 + Math.sin(p.x * 3.1 + i) * 0.12 + Math.sin(p.z * 4.3 + p.y * 2) * 0.1
    pos.setXYZ(k, p.x * 0.11 * n, Math.max(-0.02, p.y * 0.07 * n), p.z * 0.09 * n)
  }
  g.computeVertexNormals()
  return finish(g, STONE.clone().offsetHSL(0, 0, (rng() - 0.5) * 0.08), 0, 0.3)
})

const WOOD = new Color('#7a5a3c')
const WOOD_DARK = new Color('#5a4029')
const ROOF = new Color('#8c3b2a')

/** A small timber lookout with a pitched roof. */
export const MIRADOR = (() => {
  const p: Parts = []
  const s = 0.16
  for (const [x, z] of [[-s, -s], [s, -s], [s, s], [-s, s]]) limb(p, v(x, -0.02, z), v(x * 0.85, 0.48, z * 0.85), 0.018, 0.016, WOOD_DARK)
  const deck = new CylinderGeometry(0.25, 0.25, 0.04, 4, 1)
  deck.rotateY(Math.PI / 4)
  deck.translate(0, 0.3, 0)
  p.push(finish(deck, WOOD, 0, 0.2))
  const roof = new CylinderGeometry(0.02, 0.27, 0.16, 4, 1)
  roof.rotateY(Math.PI / 4)
  roof.translate(0, 0.56, 0)
  p.push(finish(roof, ROOF, 0, 0.25))
  return mergeGeometries(p)!
})()

/** Timber footbridge, along +X, deck centred on the origin. */
export const BRIDGE = (() => {
  const p: Parts = []
  const len = 1.0
  const deck = new CylinderGeometry(0.5, 0.5, 1, 4, 1)
  deck.rotateY(Math.PI / 4)
  deck.scale(len * 1.414, 0.04, 0.42)
  p.push(finish(deck, WOOD, 0, 0.2))
  for (const z of [-0.16, 0.16]) {
    limb(p, v(-len / 2, 0.02, z), v(len / 2, 0.02, z), 0.012, 0.012, WOOD_DARK)
    limb(p, v(-len / 2, 0.11, z), v(len / 2, 0.11, z), 0.01, 0.01, WOOD_DARK)
    for (const x of [-0.45, -0.15, 0.15, 0.45]) limb(p, v(x, -0.1, z), v(x, 0.12, z), 0.012, 0.012, WOOD_DARK)
  }
  return mergeGeometries(p)!
})()
