// Una sola malla por Celda. Las copas y los troncos se pintan de abajo hacia arriba.
import { BufferGeometry, Color, Float32BufferAttribute, IcosahedronGeometry } from 'three'
import { createRng, valueNoise } from '../../src/shared/random.ts'
import type { Placed } from '../05-juego/rules.ts'
import { APOTHEM, sampleAt, sampleOwn, toBoard, type Field, WATER_LEVEL } from '../05-juego/terrain.ts'

const stone = new IcosahedronGeometry(1, 0).getAttribute('position')
const TAU = Math.PI * 2
const pines = ['#1a6355', '#30734e', '#45804c', '#245c50', '#316449', '#1d5243']
const leaves = ['#d68529', '#eab135', '#c55624', '#a9ae36', '#efbb44', '#d16329', '#9aab31']
const meadow = ['#faecb5', '#ffcd44', '#ebaf26', '#df8043', '#e9b84b']
const stones = ['#aaa293', '#898b87', '#666e6a', '#a29986']
type Point = [number, number, number]

export function vegetacion(p: Placed, own: Field, fields: Field[], terrain: BufferGeometry) {
  const rng = createRng(Math.imul(p.def.id + 713, 9883))
  const vertices: number[] = [],
    colors: number[] = []
  const c = new Color()
  const vertex = (a: Point, light: number) => {
    vertices.push(a[0], a[1], a[2])
    colors.push(c.r * light, c.g * light, c.b * light)
  }

  function clump(x: number, y: number, z: number, w: number, h: number, color: string, light = 1) {
    c.set(color)
    for (let i = 0; i < stone.count; i++) {
      const yy = stone.getY(i)
      vertex([x + stone.getX(i) * w, y + yy * h, z + stone.getZ(i) * w], (0.94 + yy * 0.38) * light)
    }
  }

  // Corona escalonada con ramas irregulares y punta desplazada por el viento.
  function spire(x: number, y: number, z: number, radius: number, h: number, n: number, color: string, brightness: number) {
    c.set(color)
    const tip: Point = [x + radius * 0.13, y + h, z]
    const angle = rng() * TAU
    let previous: Point | undefined
    let first: Point | undefined
    for (let i = 0; i <= n; i++) {
      const a = angle + (i * TAU) / n
      const rad = radius * (0.8 + rng() * 0.34)
      const now: Point = i === n ? first! : [x + rad * Math.cos(a), y + rng() * h * 0.11, z - rad * Math.sin(a)]
      if (previous) {
        vertex(previous, 0.64 * brightness)
        vertex(now, 0.7 * brightness)
        vertex(tip, 1.48 * brightness)
      } else first = now
      previous = now
    }
  }

  const shade = new Map<number, number>()
  const pos = terrain.getAttribute('position'),
    rgb = terrain.getAttribute('color')
  function darken(x: number, z: number, radius: number) {
    for (let i = 0; i < pos.count; i++) {
      const dx = x - pos.getX(i),
        dz = z - pos.getZ(i)
      const f = 0.4 + (0.6 * (dx * dx + dz * dz)) / (radius * radius)
      if (f < 1 && f < (shade.get(i) ?? 1)) shade.set(i, f)
    }
  }
  function tree(x: number, y: number, z: number, h: number, autumn: boolean) {
    darken(x, z, h * 0.42)
    spire(x, y - 0.09, z, h * 0.058, h * 0.88, 5, '#58352a', 1)
    if (autumn) {
      const color = rng.pick(leaves)
      clump(x, y + 0.57 * h, z, 0.28 * h, 0.39 * h, color)
      clump(x - 0.11 * h, y + 0.52 * h, z + 0.09 * h, 0.19 * h, 0.235 * h, color, 1.09)
      clump(x + 0.05 * h, y + 0.78 * h, z, 0.2 * h, 0.27 * h, color, 1.15)
    } else {
      const color = rng.pick(pines)
      spire(x, y + h * 0.16, z, h * 0.236, h * 0.49, 9, color, 0.76)
      spire(x, y + h * 0.33, z, h * 0.215, h * 0.48, 8, color, 1)
      spire(x, y + h * 0.51, z, h * 0.166, h * 0.49, 7, color, 1.3)
    }
  }

  const inside = (x: number, z: number, margin: number) =>
    Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254) < APOTHEM - margin
  const village = p.def.center === 'pueblo'
  const bridge = p.def.center === 'puente'
  const bare = p.def.kind === 'pradera'
  const gold = bare && p.def.id % 3 !== 0
  if (gold) {
    // Dos cuadros sembrados, calle central y un alambrado de madera.
    const wheat = new Color('#e6a33b'),
      honey = new Color('#ffd962')
    const turn = (p.rot * Math.PI) / 3 - 0.34
    const ct = Math.cos(turn),
      st = Math.sin(turn)
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) - own.cx,
        z = pos.getZ(i) - own.cz
      const u = ct * x - st * z,
        v = ct * z + st * x
      const d = Math.max(Math.abs(u) - 1.21, Math.abs(v) - (u < 0 ? 0.93 : 0.67), 0.034 - Math.abs(u))
      const w = Math.max(0, Math.min(1, (0.07 - d) * 9))
      c.fromBufferAttribute(rgb, i).lerp(u < 0 ? wheat : honey, w)
      rgb.setXYZ(i, c.r, c.g, c.b)
    }
    const at = (u: number, v: number, h: number): Point => {
      const x = own.cx + u * ct + v * st,
        z = own.cz + v * ct - u * st
      return [x, sampleAt(fields, x, z).h + h, z]
    }
    for (let k = 0; k < 16; k++) {
      const u = (k < 8 ? -1.2 : 0.06) + (k % 8) * 0.15
      const end = k < 8 ? 0.92 : 0.66
      c.set(k < 8 ? '#ffd454' : '#e99931')
      for (let j = 0; j < 8; j++) {
        const a = -end + end * 0.25 * j,
          b = a + end * 0.25
        const h = 0.048 + rng() * 0.023
        const ll = at(u, a, 0),
          lr = at(u, b, 0),
          hl = at(u + 0.063, a, h),
          hr = at(u + 0.063, b, h)
        vertex(ll, 0.68)
        vertex(lr, 0.75)
        vertex(hl, 1.2)
        vertex(hl, 1.2)
        vertex(lr, 0.75)
        vertex(hr, 1.25)
      }
    }
    c.set('#7c4623')
    for (let i = 0; i < 8; i++) {
      const u = -1.23 + i * 0.35
      const [x, y, z] = at(u, 1.02, 0)
      spire(x, y - 0.02, z, 0.056, 0.29, 5, '#79482d', 1)
      if (i === 7) continue
      const a = at(u, 1.02, 0.11),
        b = at(u + 0.35, 1.02, 0.11)
      const d = at(u, 1.02, 0.16),
        e = at(u + 0.35, 1.02, 0.16)
      vertex(a, 0.8)
      vertex(b, 0.85)
      vertex(d, 1.2)
      vertex(d, 1.2)
      vertex(b, 0.85)
      vertex(e, 1.25)
    }
  }
  // Cada sucesión de candidatos pertenece a la ficha. Los vecinos modifican
  // el apoyo en el Terreno sin volver a sortear todo el bosque.
  const layout = createRng(Math.imul(p.def.id + 127, 997))
  const step = 0.435
  if (!village)
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        const lx = (i - 4 + (layout() - 0.5) * 0.63) * step
        const lz = (j - 4 + (layout() - 0.5) * 0.63) * step
        const pick = layout(),
          scale = layout(),
          group = layout()
        if (!inside(lx, lz, 0.12)) continue
        const [x, z] = toBoard(own, lx, lz)
        const s = sampleOwn(own, x, z)
        if (s.water < 0.14 || s.plaza < 0.35 || s.road < (bridge ? 0.42 : 0.15) || s.mountain > 0.52) continue
        const thick = s.forest > 0.38
        if (!thick && (pick > (s.mountain > 0.07 ? 0.52 : 0.065) || gold)) continue
        if (thick && pick > 0.92) continue
        const y = sampleAt(fields, x, z).h
        if (y <= WATER_LEVEL + 0.02 || y > 0.64) continue
        const autumn = group + (valueNoise(x * 0.49, z * 0.49, 17) - 0.5) * 1.1 < (thick ? 0.29 : 0.65)
        const h = (0.64 + scale * 0.62) * (autumn ? 0.78 : 1) * (thick ? 1 : 0.84)
        tree(x, y, z, h, autumn)
      }
    }

  const flowery = !village && !gold && p.def.edges.includes('pradera')
  for (let i = 0; i < (flowery || gold ? 190 : 74); i++) {
    const lx = layout() * 3.46 - 1.73,
      lz = layout() * 4 - 2
    if (!inside(lx, lz, 0.08)) continue
    const [x, z] = toBoard(own, lx, lz)
    const s = sampleOwn(own, x, z)
    if (s.road < 0.08 || s.plaza < 0.4 || s.forest > 0.5 || s.mountain > 0.7) continue
    const y = sampleAt(fields, x, z).h
    if (y < WATER_LEVEL - 0.07) continue
    if (s.water < 0.12 || (s.mountain > 0.15 && rng() < 0.65)) {
      const w = 0.06 + rng() * 0.125
      clump(x, y - 0.02, z, w, w * 0.8, rng.pick(stones))
    } else if (gold || flowery) {
      const h = 0.045 + rng() * 0.08
      c.set(gold || rng() < 0.36 ? rng.pick(meadow) : rng.pick(['#97a733', '#cad659', '#6c9c34', '#eac744']))
      vertex([x - 0.032, y - 0.01, z], 0.66)
      vertex([x + 0.032, y - 0.01, z], 0.85)
      vertex([x + 0.047, y + h, z - 0.03], 1.25)
    }
  }
  for (const [i, v] of shade) rgb.setXYZ(i, rgb.getX(i) * v, rgb.getY(i) * v, rgb.getZ(i) * v)
  if (!vertices.length) return null
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  return geometry
}
