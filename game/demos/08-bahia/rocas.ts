import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Mesh, MeshLambertMaterial } from 'three'
import { axialToWorld, hexDistance, key, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng, type Rng } from '../../src/shared/random.ts'
import type { Board } from '../05-juego/rules.ts'
import { APOTHEM, R } from '../05-juego/terrain.ts'
import { MAR } from './camara.ts'
import { FARO } from './isla.ts'

type Point = [number, number, number]
type Edge = { cell: Axial; k: number; seed: number; priority: number }
const warm = [0xb19b87, 0x887769, 0x9c8476, 0xc1aa97]
const cool = [0x6a7280, 0x747480, 0x8f9398, 0x575b6a]

// Follow the water in from outside the island. Enclosed holes stay clear
// even on maps where the player has removed a tile from the middle.
function coastline(board: Board) {
  const origin = { q: 0, r: 0 }
  let radius = 1
  for (const { cell } of board.cells.values()) radius = Math.max(radius, 1 + hexDistance(cell, origin))
  const open = [{ q: radius, r: 0 }]
  const water = new Set([key(radius, 0)])
  const edges: Edge[] = []
  let perimeter = 0
  while (open.length) {
    const sea = open.pop()!
    for (let i = 0; i < 6; i++) {
      const cell = neighbor(sea, i)
      if (board.get(cell)) {
        perimeter++
        if (cell.q === FARO.q && cell.r === FARO.r) continue
        const k = (i + 3) % 6
        const seed = (cell.q * 17 + cell.r) * 6 + k + 1021
        edges.push({ cell, k, seed, priority: createRng(seed)() })
      } else {
        const id = key(cell.q, cell.r)
        if (hexDistance(cell, origin) > radius || water.has(id)) continue
        water.add(id)
        open.push(cell)
      }
    }
  }
  // Nine stones of at most 21 triangles per edge. 47 clusters stay under
  // 9000 triangles, even on a long winding coastline.
  edges.sort((a, b) => a.priority - b.priority)
  return edges.slice(0, Math.min(47, Math.floor(perimeter * 0.38)))
}

export function rocas(board: Board): Mesh {
  const xyz: number[] = [],
    rgb: number[] = []
  const color = new Color()
  const push = ([x, y, z]: Point, tone: number) => {
    xyz.push(x, y, z)
    rgb.push(color.r * tone, color.g * tone, color.b * tone)
  }
  // Two irregular rings, slightly offset at the shoulder. The base lies
  // exactly at sea level, with a darker band of wet granite at the waterline.
  function stone(rng: Rng, x: number, z: number, r: number, tint: number) {
    const a = rng() * Math.PI * 2
    const n = r > 0.173 ? 7 : 5
    const h = r * (0.69 + rng() * 0.54)
    const top: Point = [x + r * (rng() - 0.5) * 0.32, MAR + h, z + r * (rng() - 0.5) * 0.32]
    const base: Point[] = [],
      rim: Point[] = []
    color.setHex(tint)
    for (let i = 0; i < n; i++) {
      const angle = a + (i * Math.PI * 2) / n
      const d = r * (0.84 + 0.26 * rng())
      const u = Math.cos(angle) * d,
        v = Math.sin(angle) * d
      base.push([x + u, MAR, z + v])
      const scale = 0.61 + 0.2 * rng()
      rim.push([x + u * scale - v * 0.15, MAR + h * (0.52 + 0.31 * rng()), z + v * scale + u * 0.15])
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const tone = 0.82 + 0.28 * rng()
      push(base[i], 0.41)
      push(rim[i], tone)
      push(base[j], 0.39)
      push(rim[i], tone)
      push(rim[j], tone)
      push(base[j], 0.39)
      push(rim[i], tone)
      push(top, 1.23)
      push(rim[j], tone)
    }
  }
  for (const { cell, k, seed } of coastline(board)) {
    const rng = createRng(seed ^ 0x23af16)
    const [cx, cz] = axialToWorld(cell.q, cell.r, R)
    const a = (k * Math.PI) / 3,
      nx = Math.cos(a),
      nz = -Math.sin(a)
    const centre = (rng() - 0.5) * 0.39,
      direction = rng() < 0.5 ? -1 : 1
    const palette = rng() < 0.54 ? warm : cool
    const size = 0.81 + 0.28 * rng()
    const place = (along: number, out: number, r: number) => {
      const u = centre + along * direction * size,
        v = APOTHEM + out * size
      const x = cx + nx * v - nz * u,
        z = cz + nz * v + nx * u
      const tint = rng.pick(rng() < 0.73 ? palette : rng.pick([warm, cool]))
      stone(rng, x, z, r * size, tint)
    }
    place(-0.105, 0.075, 0.255 + 0.084 * rng())
    place(0.238, 0.117, 0.168 + 0.075 * rng())
    place(-0.423, 0.099, 0.144 + 0.059 * rng())
    place(0.49, 0.082, 0.09 + 0.04 * rng())
    const extras = rng.int(2, 5)
    for (let i = 0; i < extras; i++) {
      const along = ((i + 0.5) * 1.26) / extras - 0.63 + (rng() - 0.5) * 0.115
      place(along, 0.21 + 0.21 * rng(), 0.052 + 0.081 * rng())
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  geo.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  geo.computeVertexNormals()
  const mesh = new Mesh(geo, new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }))
  mesh.receiveShadow = true
  // Touches on the water still reach the island's placement markers.
  mesh.raycast = () => {}
  return mesh
}
