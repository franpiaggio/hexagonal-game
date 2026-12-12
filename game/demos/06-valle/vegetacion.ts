// Una sola malla por Celda. Las copas y los troncos se pintan de abajo hacia arriba.
import { BufferGeometry, Color, Float32BufferAttribute, IcosahedronGeometry } from 'three'
import { createRng, valueNoise } from '../../src/shared/random.ts'
import type { Placed } from '../05-juego/rules.ts'
import { APOTHEM, sampleAt, sampleOwn, toBoard, type Field, WATER_LEVEL } from '../05-juego/terrain.ts'

const stone = new IcosahedronGeometry(1, 0).getAttribute('position')
const TAU = Math.PI * 2
const cypresses = ['#155747', '#235f42', '#427044', '#1e5247', '#326847', '#194137']
const coihues = ['#658237', '#69913f', '#417539', '#547935']
const lenga = [
  ['#cb5931', '#d44d2b', '#ad392a', '#e36831'],
  ['#de7a2b', '#f4ad3f', '#e99627', '#f2be45'],
]
const lupines = ['#7f4ab6', '#8d6bde', '#e877a6', '#ac85e8']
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
  // Pehuén de copa abierta. Cada par de ramas forma un brazo curvado
  // con dos ramillas gruesas, dejando huecos entre los pisos de follaje.
  function pehuen(x: number, y: number, z: number, h: number) {
    const phase = rng() * TAU
    const levels = 0.56 + rng() * 0.11
    for (let i = 0; i < 9; i++) {
      const a = phase + i * 2.4
      const dx = Math.cos(a) * h,
        dz = Math.sin(a) * h
      const r = (0.265 + rng() * 0.061) * (1 - i * 0.046)
      const base = levels + i * 0.032
      const at = (u: number, v: number, dy: number): Point => [x + dx * u - dz * v, y + h * (base + dy), z + dz * u + dx * v]
      const stem = at(0, 0, 0),
        mid = at(r * 0.61, 0, -0.026)
      const tip = at(r, 0, 0.068 + rng() * 0.065)
      for (const side of [-1, 1]) {
        const edge = at(r * 0.68, side * 0.072, -0.052)
        c.set(i < 4 ? '#174e3d' : '#387c46')
        vertex(stem, 0.59)
        vertex(edge, 0.92)
        vertex(mid, 1.15)
        vertex(mid, 1.15)
        vertex(edge, 0.92)
        vertex(tip, 1.48)
        vertex(mid, 1.06)
        vertex(edge, 0.93)
        vertex(at(r * 0.8, side * 0.106, 0.054), 1.4)
      }
    }
    spire(x, y + h * 0.81, z, h * 0.14, h * 0.19, 7, '#507c42', 1.09)
  }
  function tree(x: number, y: number, z: number, h: number, family: 'lenga' | 'cipres' | 'pehuen' | 'coihue', warm: number) {
    darken(x, z, h * 0.32)
    // En la ladera se hunde el pie del tronco para absorber la pendiente.
    const root = y > 0.15 ? 0.21 : 0.1
    spire(x, y - root, z, h * 0.048, h * 0.84 + root, 5, '#613f2d', 1)
    if (family === 'pehuen') {
      pehuen(x, y, z, h)
    } else if (family === 'coihue') {
      // Copa ancha con una rama lateral más baja hacia el claro.
      const color = rng.pick(coihues)
      clump(x, y + h * 0.57, z, h * 0.32, h * 0.29, color)
      clump(x - h * 0.12, y + h * 0.76, z + h * 0.033, h * 0.22, h * 0.25, color, 1.24)
      clump(x + h * 0.17, y + h * 0.65, z - h * 0.056, h * 0.2, h * 0.24, color, 1.09)
    } else if (family === 'lenga') {
      const color = rng.pick(lenga[warm > 0.52 ? 1 : 0])
      clump(x, y + 0.57 * h, z, 0.319 * h, 0.38 * h, color)
      clump(x + 0.062 * h, y + 0.76 * h, z + 0.038 * h, 0.235 * h, 0.28 * h, color, 1.16)
    } else {
      const color = rng.pick(cypresses)
      spire(x, y + h * 0.15, z, h * 0.204, h * 0.46, 7, color, 0.78)
      spire(x, y + h * 0.35, z, h * 0.174, h * 0.43, 6, color, 1.01)
      spire(x, y + h * 0.54, z, h * 0.132, h * 0.46, 6, color, 1.33)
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
    // Pastizal junto al alambrado: las dos ovejas giran con el lote.
    function sheep(u: number, v: number, direction: number) {
      const [x, y, z] = at(u, v, 0)
      darken(x, z, 0.23)
      for (const du of [-0.08, 0.08]) {
        for (const dv of [-0.06, 0.06]) {
          const [sx, sy, sz] = at(u + du, v + dv, -0.017)
          spire(sx, sy, sz, 0.027, 0.17, 4, '#4d3327', 1)
        }
        clump(...at(u + du * 0.71, v, 0.147), 0.14, 0.141, '#fff6db')
      }
      clump(x, y + 0.18, z, 0.126, 0.143, '#fffce9')
      clump(...at(u + direction * 0.184, v + 0.031, 0.133), 0.084, 0.085, '#49342c')
      for (const side of [-1, 1]) clump(...at(u + direction * 0.16, v + 0.031 + side * 0.067, 0.171), 0.043, 0.025, '#50382d')
    }
    sheep(-0.34, 1.31, 1)
    sheep(0.31, 1.4, -1)
  }
  // Cada sucesión de candidatos pertenece a la ficha. Los vecinos modifican
  // el apoyo en el Terreno sin volver a sortear todo el bosque.
  const layout = createRng(Math.imul(p.def.id + 127, 997))
  const [ox, oz] = own.shapes.center
  const step = 0.342
  // La pradera sembrada conserva el lote y el corral libres. Una cortina
  // baja de árboles sigue el borde exterior de los surcos.
  const touchesCrop = (lx: number, lz: number) => {
    const u = Math.cos(-0.34) * lx - Math.sin(-0.34) * lz
    const v = Math.cos(-0.34) * lz + Math.sin(-0.34) * lx
    return v > 0.74 || (Math.abs(u) < 1.4 && v > (u < 0 ? -1.14 : -0.89))
  }
  if (!village)
    for (let i = 0; i < 11; i++) {
      for (let j = 0; j < 11; j++) {
        const lx = (i - 5 + (layout() - 0.5) * 0.72) * step
        const lz = (j - 5 + (layout() - 0.5) * 0.72) * step
        const pick = layout(),
          scale = layout(),
          group = layout()
        if (!inside(lx, lz, 0.125) || (gold && touchesCrop(lx, lz))) continue
        const [x, z] = toBoard(own, lx, lz)
        const s = sampleOwn(own, x, z)
        const roadClearance = bridge ? 0.46 : 0.26
        if (s.water < 0.18 || s.plaza < 0.47 || s.road < roadClearance || s.mountain > 0.93) continue
        const thick = s.forest > 0.31
        const slope = s.mountain > 0.06
        const bank = s.water < 0.79 || s.road < 0.78
        // Grupos separados por claros en la estepa, corredores en las riberas
        // y un cinturón de árboles más bajos al pie de los macizos.
        const patch = valueNoise((ox + lx) * 0.94, (oz + lz) * 0.94, 67)
        const density = thick ? 0.96 : slope ? 0.74 : bank ? 0.54 : gold ? 0.5 : bare ? 0.11 : 0.2
        if (pick > density + (patch - 0.5) * (thick ? 0.15 : 0.99)) continue
        const ground = sampleAt(fields, x, z)
        const y = ground.h
        if (y <= WATER_LEVEL + 0.029 || y > 0.9 || ground.water < 0.15 || ground.road < roadClearance) continue
        // Los manchones de lenga conservan el tono al girar o cambiar la ficha de lugar.
        const grove = valueNoise((ox + lx) * 0.77, (oz + lz) * 0.77, 17)
        const hue = valueNoise((ox + lx) * 0.57, (oz + lz) * 0.57, 93)
        const clearance = Math.min(ground.water, ground.road, s.road, s.water)
        const isPehuen = !gold && clearance > 0.53 && y < 0.47 && group < (thick ? 0.07 : 0.18) && inside(lx, lz, 0.33)
        const autumn = grove + (group - 0.5) * 0.35 < (slope ? 0.34 : 0.43)
        const broad = !gold && !slope && group > 0.74 && clearance > 0.35
        const family = isPehuen ? 'pehuen' : autumn ? 'lenga' : broad ? 'coihue' : 'cipres'
        const stature = thick ? 1 : gold ? 0.58 : bank ? 0.78 : 0.83
        const low = 1 - Math.max(0, y - 0.31) * 0.69
        const size = (family === 'cipres' ? 1.06 + scale * 0.78 : 0.78 + scale * 0.65) * stature * low
        // Acotar las copas junto al agua y dejar una vista despejada del camino.
        const limit = clearance * (family === 'cipres' ? 4.2 : family === 'coihue' ? 2.6 : 3)
        const h = Math.min(isPehuen ? 1.69 + scale * 0.51 : size, limit, s.road * 2.15)
        tree(x, y, z, h, family, hue)
      }
    }

  const flowery = !village && !gold && p.def.edges.includes('pradera')
  let flowers = flowery && !bridge ? 2 : 0
  for (let i = 0; i < (flowery || gold ? 145 : 74); i++) {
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
    } else if (flowers && s.water > 0.26 && s.road > 0.21 && s.mountain < 0.04 && s.forest < 0.05 && inside(lx, lz, 0.25)) {
      flowers--
      // Racimos de lupinos en los claros. Una roseta sostiene cinco espigas.
      const tint = rng.pick(lupines)
      darken(x, z, 0.19)
      spire(x, y - 0.017, z, 0.21, 0.15, 8, '#51804c', 1.1)
      for (let j = 0; j < 5; j++) {
        const angle = j * 2.4
        const r = j * 0.042
        const sx = x + Math.cos(angle) * r,
          sz = z + Math.sin(angle) * r
        const h = 0.28 + rng() * 0.16 - r * 0.52
        spire(sx, y, sz, 0.035, h * 0.62, 3, '#527b41', 0.93)
        spire(sx, y + h * 0.27, sz, 0.069, h * 0.76, 5, j === 3 ? '#ff95ad' : tint, 1.32)
      }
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
