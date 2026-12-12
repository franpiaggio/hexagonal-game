// Los lotes se cuentan desde el vértice noreste, en las mismas coordenadas
// del Mapa que las casas. Todos los Props de la plaza comparten una malla.
import { BufferGeometry, Color, Float32BufferAttribute, Vector3 } from 'three'
import { createRng } from '../../src/shared/random.ts'
import type { Placed } from '../05-juego/rules.ts'
import { APOTHEM, sampleAt, type Field } from '../05-juego/terrain.ts'

type Point = [x: number, y: number, z: number]
export type Plantar = (
  at: Point,
  h: number,
  leafy: boolean,
  color: number,
  angle: number,
  positions: number[],
  colors: number[],
) => { inicio: number; fin: number; x: number; y: number; z: number }
type Ring = [height: number, radius: number, brightness: number]
const tau = Math.PI * 2
const cos30 = Math.sqrt(3) / 2
const amber = 0xffc458
const iron = 0x293f40

function jardin(plantar?: Plantar) {
  const arboles: ReturnType<Plantar>[] = []
  const positions: number[] = [],
    colors: number[] = []
  const tint = new Color()
  const vertex = (pt: Point, light: number) => {
    positions.push(...pt)
    colors.push(tint.r * light, tint.g * light, tint.b * light)
  }

  // Perfil de revolución con sombreado por anillo. Las puntas tienen radio
  // cero y se unen con un único triángulo por lado.
  function profile([x, y, z]: Point, color: number, sides: number, rings: Ring[], phase = 0, irregular = 0) {
    tint.setHex(color)
    let previous: Point[] = []
    for (const [k, [height, radius, light]] of rings.entries()) {
      const next: Point[] = []
      for (let j = 0; j < sides; j++) {
        const a = phase + (j * tau) / sides
        const r = radius * (1 + irregular * Math.cos(3 * a + k))
        next.push([x + r * Math.cos(a), y + height + irregular * radius * Math.sin(2 * a), z - r * Math.sin(a)])
      }
      if (k > 0) {
        const [, lastRadius, lastLight] = rings[k - 1]
        for (let j = 0; j < sides; j++) {
          const n = (j + 1) % sides
          if (lastRadius) {
            vertex(previous[j], lastLight)
            vertex(previous[n], lastLight)
            vertex(next[j], light)
          }
          if (radius) {
            vertex(previous[n], lastLight)
            vertex(next[n], light)
            vertex(next[j], light)
          }
        }
      }
      previous = next
    }
  }

  function foliage(base: Point, color: number, r: number, h: number, phase: number) {
    profile(
      base,
      color,
      6,
      [
        [0, 0, 0.48],
        [h * 0.39, r, 0.84],
        [h * 0.76, r * 0.73, 1.14],
        [h, 0, 1.38],
      ],
      phase,
      0.09,
    )
  }

  function tree(at: Point, h: number, leafy: boolean, color: number, angle: number) {
    if (plantar) {
      arboles.push(plantar(at, h, leafy, color, angle, positions, colors))
      return
    }
    const [x, y, z] = at
    profile(at, 0x68402c, 5, [
      [-0.06, 0.045, 0.62],
      [h * 0.58, 0.022, 1],
    ])
    if (leafy) {
      foliage([x, y + h * 0.27, z], color, h * 0.26, h * 0.73, angle)
      foliage([x + h * 0.17 * Math.cos(angle), y + h * 0.31, z + h * 0.17 * Math.sin(angle)], color, h * 0.14, h * 0.42, angle + 1)
    } else {
      for (let j = 0; j < 3; j++) {
        const r = h * (0.217 - j * 0.037),
          b = h * (0.18 + j * 0.19)
        profile(
          at,
          color,
          7 - j,
          [
            [b - 0.03, 0, 0.42],
            [b, r, 0.65 + 0.13 * j],
            [b + h * 0.44, 0, 1.07 + 0.22 * j],
          ],
          angle + j,
          0.11,
        )
      }
    }
  }

  function lantern(at: Point) {
    profile(at, 0x78614a, 6, [
      [-0.035, 0.071, 0.7],
      [0.064, 0.066, 1],
      [0.081, 0.026, 1.15],
    ])
    profile(at, iron, 5, [
      [0.065, 0.029, 0.84],
      [0.393, 0.02, 1],
      [0.423, 0.075, 1],
    ])
    profile(
      at,
      amber,
      4,
      [
        [0.417, 0.058, 1.9],
        [0.545, 0.071, 2.7],
      ],
      Math.PI / 4,
    )
    profile(
      at,
      iron,
      4,
      [
        [0.542, 0.096, 0.8],
        [0.611, 0.019, 1.3],
        [0.646, 0, 1.5],
      ],
      Math.PI / 4,
    )
  }

  function lupines([x, y, z]: Point, color: number, phase: number) {
    profile([x, y, z], 0x598636, 6, [
      [-0.016, 0.105, 0.6],
      [0.091, 0, 1.25],
    ])
    for (let j = 0; j < 4; j++) {
      const a = phase + j * 2.4,
        r = j === 0 ? 0 : 0.075
      const at: Point = [x + r * Math.cos(a), y, z + r * Math.sin(a)]
      const h = 0.33 - j * 0.049
      profile(at, 0x578536, 3, [
        [-0.016, 0.019, 0.75],
        [h * 0.52, 0.014, 1],
      ])
      profile(
        at,
        j === 2 ? 0xff9bbd : color,
        4,
        [
          [h * 0.32, 0, 0.73],
          [h * 0.47, 0.042, 1],
          [h, 0, 1.6],
        ],
        a,
      )
    }
  }

  function quad(color: number, a: Point, b: Point, c: Point, d: Point) {
    tint.setHex(color)
    for (const p of [a, b, c, a, c, d]) vertex(p, 1)
  }

  function finish() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(positions, 3))
    g.setAttribute('color', new Float32BufferAttribute(colors, 3))
    g.computeVertexNormals()
    if (plantar) g.userData.arboles = arboles
    return g
  }

  return { profile, tree, foliage, lantern, lupines, quad, finish, empty: () => !positions.length }
}

export function plaza(p: Placed, own: Field, fields: Field[], ocupados: readonly number[], plantar?: Plantar): BufferGeometry | null {
  const { profile, tree, foliage, lantern, lupines, finish, empty } = jardin(plantar)
  const seed = Math.imul(p.def.id + 1681, 1759)
  // Una casa nueva sólo desplaza los Props de su propio lote.
  const free = createRng(seed)
    .shuffle([0, 1, 2, 3, 4, 5])
    .filter((s) => !ocupados.includes(s))
  let lamps = 0
  for (const sector of free) {
    const rng = createRng(seed + sector * 821)
    const a = ((sector + 0.5) * Math.PI) / 3
    const cx = Math.cos(a),
      sz = Math.sin(a)
    const reserved: { out: number; side: number; r: number }[] = []
    // El círculo completo de la copa o el arbusto debe caber dentro de su
    // sector de 60 grados, entre el borde de la plaza y los dos lados del hexágono.
    function reserve(out: number, side: number, r: number): Point | null {
      if (out * 0.5 - Math.abs(side) * cos30 < r || out * cos30 + Math.abs(side) * 0.5 + r > APOTHEM - 0.015) return null
      if (reserved.some((t) => Math.hypot(t.out - out, t.side - side) < r + t.r)) return null
      const x = own.cx + cx * out + sz * side,
        z = own.cz - sz * out + cx * side
      const s = sampleAt(fields, x, z)
      if (s.road < r + 0.025 || s.plaza < r || s.water < r || s.h > 0.17) return null
      reserved.push({ out, side, r })
      return [x, s.h, z]
    }

    const leafy = (sector + seed) % 2 === 0
    const color = leafy ? rng.pick([0xd33e21, 0xf59c20, 0xeb571d, 0xf5b527]) : rng.pick([0x1b6241, 0x255749, 0x40713c])
    const h = (leafy ? 0.83 : 1) + rng() * 0.25
    const side = rng() < 0.5 ? 1 : -1
    const width = h * (leafy ? 0.33 : 0.245)
    const trunk = reserve(1.25 + rng() * 0.13, side * 0.11, width) ?? reserve(1.41, 0, width)
    if (trunk) tree(trunk, h, leafy, color, a + rng())

    if (lamps < 2) {
      const lamp = reserve(0.71, side * 0.15, 0.1) ?? reserve(0.75, -side * 0.16, 0.1)
      if (lamp) {
        lantern(lamp)
        lamps++
      }
    }
    const bush = reserve(1.26, -side * 0.386, 0.148) ?? reserve(1.59, -side * 0.173, 0.145)
    if (bush) foliage(bush, rng.pick([0x65913b, 0x8dad3d, 0x91a83c]), 0.13, 0.23, a)
    const flowers = reserve(0.933, -side * 0.175, 0.12) ?? reserve(1.1, side * 0.364, 0.12)
    if (flowers) lupines(flowers, rng.pick([0xa57ce2, 0xff709a, 0xb373c4]), a)
  }

  // En una plaza sin calles, un cantero bajo de piedra deja ver las fachadas.
  const site = sampleAt(fields, own.cx, own.cz)
  if (site.road > 0.24 && site.water > 0.24) {
    profile([own.cx, site.h, own.cz], 0xb19570, 8, [
      [-0.03, 0.137, 0.75],
      [0.08, 0.162, 1],
      [0.08, 0, 0.68],
    ])
    foliage([own.cx, site.h + 0.07, own.cz], 0x82a139, 0.127, 0.12, 0)
  }
  return empty() ? null : finish()
}

// Patio de manzana. La glorieta tiene dos entradas enfrentadas, de modo que
// el camino sigue bajo el techo y se ve el jardín del otro lado.
export function patio(own: Field, fields: Field[], plantar?: Plantar): BufferGeometry {
  const { profile, tree, foliage, lantern, lupines, quad, finish } = jardin(plantar)
  const { cx, cz } = own
  const y = sampleAt(fields, cx, cz).h
  const centre: Point = [cx, y, cz]
  const wood = 0x904827,
    cedar = 0xc68342,
    trim = 0xffe4a4
  const angle = (j: number) => ((j + 0.5) * tau) / 8
  const at = (a: number, r: number, h: number): Point => [cx + Math.cos(a) * r, y + h, cz - Math.sin(a) * r]
  function floor(a: number, r: number, h = 0): Point {
    const [x, , z] = at(a, r, 0)
    return [x, sampleAt(fields, x, z).h + h, z]
  }

  // Los adoquines siguen la pendiente del pasto. Las dos hileras de piedra
  // más oscura bordean un sendero de grava clara con juntas muy finas.
  const paving = [0xe9b978, 0xf1c480, 0xffd28b, 0xeabd7e, 0xf3cd8e]
  for (let j = 0; j < 48; j++) {
    const a = (j * tau) / 48,
      b = ((j + 1) * tau) / 48
    const stone = j % 3 ? 0xb78b61 : 0xbc976e
    const innerA = floor(a, 0.79, 0.021),
      innerB = floor(b, 0.79, 0.021)
    const outerA = floor(a, 1.035, 0.021),
      outerB = floor(b, 1.035, 0.021)
    quad(stone, innerA, innerB, floor(b, 0.73, 0.008), floor(a, 0.73, 0.008))
    quad(paving[j % 5], outerA, outerB, innerB, innerA)
    quad(stone, floor(a, 1.087, 0.008), floor(b, 1.087, 0.008), outerB, outerA)
  }

  // Perfiles octogonales. Dos escalones de piedra, tarima de madera,
  // cenefa de marfil y una cubierta de chapa verde con linterna de cobre.
  const phase = Math.PI / 8
  profile(
    centre,
    0x987859,
    8,
    [
      [-0.065, 0.807, 0.56],
      [0.058, 0.807, 0.9],
      [0.058, 0.721, 1.1],
      [0.11, 0.721, 0.79],
      [0.11, 0.61, 1],
    ],
    phase,
  )
  profile(
    centre,
    cedar,
    8,
    [
      [0.099, 0.647, 0.72],
      [0.16, 0.647, 1],
      [0.16, 0, 1.13],
    ],
    phase,
  )
  profile(
    centre,
    wood,
    8,
    [
      [0.765, 0, 0.59],
      [0.765, 0.698, 0.87],
      [0.826, 0.698, 0.92],
    ],
    phase,
  )
  profile(
    centre,
    trim,
    8,
    [
      [0.809, 0.69, 0.74],
      [0.809, 0.71, 0.93],
      [0.846, 0.71, 1.1],
    ],
    phase,
  )
  profile(
    centre,
    0x207862,
    8,
    [
      [0.84, 0.7, 0.55],
      [0.84, 0.74, 0.67],
      [0.878, 0.74, 0.89],
      [0.962, 0.492, 1.12],
      [1.17, 0.173, 1.18],
    ],
    phase,
  )
  profile(
    centre,
    iron,
    8,
    [
      [1.153, 0.184, 0.84],
      [1.188, 0.184, 1],
      [1.188, 0.11, 1],
    ],
    phase,
  )
  profile(
    centre,
    amber,
    8,
    [
      [1.186, 0.121, 1.6],
      [1.311, 0.121, 2],
    ],
    phase,
  )
  profile(
    centre,
    0x195744,
    8,
    [
      [1.305, 0.11, 0.57],
      [1.305, 0.176, 0.78],
      [1.339, 0.176, 1.05],
      [1.476, 0, 1.32],
    ],
    phase,
  )
  profile(centre, 0xffb645, 6, [
    [1.43, 0.021, 0.85],
    [1.497, 0.021, 1.24],
    [1.535, 0, 1.32],
  ])
  // Lámpara colgante bajo la glorieta.
  profile(centre, iron, 5, [
    [0.648, 0.102, 0.75],
    [0.689, 0.019, 1],
    [0.767, 0.014, 1],
  ])
  profile(centre, amber, 6, [
    [0.515, 0, 1.6],
    [0.572, 0.074, 2.6],
    [0.661, 0.063, 1.8],
  ])

  // Listones de sección cuadrada. Las puntas quedan embutidas en los postes.
  function beam(a: Point, b: Point, color: number, size: number) {
    const u = new Vector3().fromArray(b).sub(new Vector3().fromArray(a)).normalize()
    const v = new Vector3(-u.z, 0, u.x).setLength(size)
    const w = new Vector3().crossVectors(u, v)
    const ring = [v, w, v.clone().negate(), w.clone().negate()]
    const tip = (pt: Point, j: number): Point => {
      const d = ring[j % 4]
      return [pt[0] + d.x, pt[1] + d.y, pt[2] + d.z]
    }
    for (let j = 0; j < 4; j++) quad(color, tip(a, j), tip(a, j + 1), tip(b, j + 1), tip(b, j))
  }
  for (let j = 0; j < 8; j++) {
    const a = angle(j),
      b = angle(j + 1)
    const post = (h: number) => at(a, 0.523, h)
    const other = (h: number) => at(b, 0.523, h)
    profile(
      post(0),
      wood,
      4,
      [
        [0.157, 0.061, 0.84],
        [0.23, 0.061, 1],
        [0.234, 0.042, 0.88],
        [0.77, 0.042, 1.1],
      ],
      a,
    )
    profile(
      post(0),
      trim,
      4,
      [
        [0.697, 0.048, 0.9],
        [0.737, 0.068, 1],
        [0.766, 0.068, 1.13],
      ],
      a,
    )
    beam(post(0.538), at(a + 0.325, 0.49, 0.774), cedar, 0.024)
    beam(other(0.538), at(b - 0.325, 0.49, 0.774), cedar, 0.024)
    if (j !== 1 && j !== 5) {
      beam(post(0.396), other(0.396), trim, 0.024)
      beam(post(0.19), other(0.393), wood, 0.016)
      beam(other(0.19), post(0.393), wood, 0.016)
    }
    beam(at(a, 0.74, 0.879), at(a, 0.493, 0.964), 0x4a9d7a, 0.015)
    beam(at(a, 0.493, 0.964), at(a, 0.165, 1.17), 0x4a9d7a, 0.015)
    profile(
      at(a, 0.122, 0),
      iron,
      4,
      [
        [1.182, 0.014, 1],
        [1.32, 0.014, 1],
      ],
      a,
    )
  }

  // Dos lengas, un ciprés y canteros de lupinos. Los tallos más altos
  // quedan al fondo y los accesos a la glorieta permanecen abiertos.
  const az = (slot: number) => (slot * tau) / 24
  tree(floor(az(1), 1.25), 0.85, true, 0xef531e, 2.3)
  tree(floor(az(8), 1.26), 1.08, false, 0x246448, 1.4)
  tree(floor(az(13), 1.25), 0.82, true, 0xfca623, 0.14)
  for (const slot of [5, 17]) lantern(floor(az(slot), 1.25))
  const blooms = [0x985ae0, 0xf16097, 0x8774dd, 0xc172cd]
  for (const [i, slot] of [3, 4, 10, 11, 15, 16, 20, 21, 22].entries()) {
    lupines(floor(az(slot), i % 2 ? 1.24 : 1.36), blooms[i % 4], az(slot))
  }
  for (const slot of [0, 2, 7, 9, 12, 14, 19, 23])
    foliage(floor(az(slot), 1.35, -0.02), slot % 2 ? 0x5e9037 : 0x8eac30, 0.132, 0.226, az(slot))
  return finish()
}
