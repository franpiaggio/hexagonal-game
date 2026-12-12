import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshLambertMaterial, Vector3 } from 'three'

type Point = [number, number, number]
const lamp: Point = [-0.43, 2.37, 3.18]
const sea = -0.55
const tau = 2 * Math.PI
const iron = 0x253841,
  slate = 0x3a555b,
  ivory = 0xf2e7cb,
  red = 0xca4332,
  vermilion = 0xe55434
const oak = 0x916042,
  dark = 0x533832,
  pine = 0xc7945e,
  brass = 0xd8a149,
  rope = 0xd6b57c,
  stone = 0x878278
const glass = 0x305368,
  honey = 0xffb656,
  white = 0xfff5dc

// Build all the painted surfaces in the same mesh. Each building or vessel
// works in a local frame, while ropes between them use their world endpoints.
class Port {
  private positions: number[] = []
  private colors: number[] = []
  private paint = new Color()
  private x = 0
  private y = 0
  private z = 0
  private c = 1
  private s = 0

  at(x = 0, y = 0, z = 0, yaw = 0) {
    this.x = x
    this.y = y
    this.z = z
    this.c = Math.cos(yaw)
    this.s = Math.sin(yaw)
  }

  world([x, y, z]: Point): Point {
    return [this.x + x * this.c + z * this.s, this.y + y, this.z + z * this.c - x * this.s]
  }

  face(tint: number, a: Point, b: Point, c: Point, d?: Point, light = 1) {
    const col = this.paint.setHex(tint).multiplyScalar(light)
    for (const p of d ? [a, b, c, a, c, d] : [a, b, c]) {
      this.positions.push(...this.world(p))
      this.colors.push(col.r, col.g, col.b)
    }
  }

  box(tint: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const l = x - w / 2,
      r = x + w / 2,
      f = z + d / 2,
      b = z - d / 2,
      lo = y - h / 2,
      hi = y + h / 2
    this.face(tint, [l, lo, f], [r, lo, f], [r, hi, f], [l, hi, f])
    this.face(tint, [r, lo, b], [l, lo, b], [l, hi, b], [r, hi, b])
    this.face(tint, [l, lo, b], [l, lo, f], [l, hi, f], [l, hi, b])
    this.face(tint, [r, lo, f], [r, lo, b], [r, hi, b], [r, hi, f])
    this.face(tint, [l, hi, f], [r, hi, f], [r, hi, b], [l, hi, b])
  }

  // Truncated cones share rings so the tower's bands meet without cracks.
  drum(tint: number, y: number, r: number, top: number, rt = r, n = 16, cap = false, light = 1) {
    for (let i = 0; i < n; i++) {
      const a = (tau * i) / n,
        d = (tau * (i + 1)) / n
      const at = (angle: number, h: number, radius: number): Point => [Math.sin(angle) * radius, h, Math.cos(angle) * radius]
      const p = at(a, top, rt),
        q = at(d, top, rt)
      this.face(tint, at(a, y, r), at(d, y, r), q, p, light)
      if (cap) this.face(tint, p, q, [0, top, 0], undefined, light)
    }
  }

  bar(tint: number, a: Point, b: Point, r: number, n = 4) {
    const axis = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()
    const u = new Vector3(0, Math.abs(axis.y) > 0.96 ? 0 : 1, Math.abs(axis.y) > 0.96 ? 1 : 0).cross(axis).normalize().multiplyScalar(r)
    const v = new Vector3().crossVectors(axis, u)
    const edge = ([x, y, z]: Point, i: number): Point => {
      const c = Math.cos((tau * i) / n),
        s = Math.sin((tau * i) / n)
      return [x + u.x * c + v.x * s, y + u.y * c + v.y * s, z + u.z * c + v.z * s]
    }
    for (let i = 0; i < n; i++) this.face(tint, edge(a, i), edge(a, i + 1), edge(b, i + 1), edge(b, i))
  }

  line(a: Point, b: Point, sag: number, r = 0.007, tint = rope) {
    let prev = a
    for (let i = 1; i <= 5; i++) {
      const t = i / 5
      const next: Point = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 4 * sag * t * (1 - t), a[2] + (b[2] - a[2]) * t]
      this.bar(tint, prev, next, r, 3)
      prev = next
    }
  }

  mesh() {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    geometry.computeVertexNormals()
    const mesh = new Mesh(geometry, new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }))
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  }
}

function lighthouse(b: Port) {
  const [x, , z] = lamp
  b.at(x, 0, z)
  b.drum(0x68665f, -0.095, 0.555, 0.105, 0.517, 12, true)
  b.drum(stone, 0.104, 0.482, 0.169, 0.461, 16, true)
  b.drum(iron, 0.166, 0.437, 0.203, 0.431, 16, true)
  b.drum(ivory, 0.202, 0.421, 0.681, 0.38)
  b.drum(red, 0.681, 0.38, 1.125, 0.342)
  b.drum(ivory, 1.125, 0.342, 1.574, 0.304)
  b.drum(red, 1.574, 0.304, 1.958, 0.271)
  // The cast-iron balcony carries a double rail and the lantern house.
  b.drum(iron, 1.952, 0.29, 2.033, 0.403)
  b.drum(slate, 2.033, 0.421, 2.093, 0.421, 16, true)
  b.drum(brass, 2.061, 0.423, 2.077)
  for (let i = 0; i < 12; i++) {
    const railing = (j: number, h: number, r = 0.389): Point => [r * Math.cos((tau * j) / 12), h, r * Math.sin((tau * j) / 12)]
    b.bar(iron, railing(i, 2.09), railing(i, 2.261), 0.011)
    for (const h of [2.173, 2.26]) b.bar(iron, railing(i, h), railing(i + 1, h), 0.009)
    b.bar(iron, railing(i, 1.889, 0.269), railing(i, 2.047), 0.016)
  }
  b.drum(iron, 2.09, 0.239, 2.198, 0.239, 12, true)
  b.drum(brass, 2.181, 0.249, 2.213, 0.249, 12, true)
  // The warm glass is bright in the CPU renderer as well as in WebGL.
  b.drum(0xff9826, 2.209, 0.211, 2.297, 0.211, 12, false, 1.9)
  b.drum(0xffd860, 2.297, 0.211, 2.442, 0.211, 12, false, 2.65)
  b.drum(0xffac32, 2.442, 0.211, 2.534, 0.211, 12, false, 1.9)
  for (let i = 0; i < 8; i++) {
    const u = Math.sin((i * tau) / 8) * 0.219,
      v = Math.cos((i * tau) / 8) * 0.219
    b.box(iron, u, 2.369, v, 0.021, 0.346, 0.021)
  }
  b.drum(iron, 2.529, 0.274, 2.57, 0.274, 16, true)
  b.drum(red, 2.57, 0.295, 2.726, 0.103)
  b.drum(0x9b3527, 2.726, 0.103, 2.746, 0.093, 12, true)
  b.drum(iron, 2.745, 0.055, 2.821, 0.045, 8, true)
  b.drum(brass, 2.821, 0.026, 2.942, 0.012, 8, true)

  // Windows follow different faces of the taper, like a spiral stair.
  for (const [angle, y, r] of [
    [0.57, 0.888, 0.357],
    [1.36, 1.364, 0.313],
    [-0.33, 1.371, 0.314],
    [-2.08, 0.871, 0.351],
    [3.04, 1.341, 0.315],
  ]) {
    b.at(x, 0, z, angle)
    b.box(iron, 0, y, r, 0.134, 0.224, 0.057)
    b.box(honey, 0, y, r + 0.03, 0.087, 0.167, 0.017)
    b.box(iron, 0, y + 0.025, r + 0.04, 0.103, 0.013, 0.013)
    b.box(ivory, 0, y - 0.114, r + 0.023, 0.167, 0.026, 0.074)
  }
  b.at(x, 0, z, 0.48)
  b.box(iron, 0, 0.391, 0.387, 0.252, 0.446, 0.077)
  b.box(0x276065, 0, 0.384, 0.43, 0.202, 0.397, 0.022)
  b.box(brass, 0.067, 0.344, 0.448, 0.031, 0.033, 0.021)
  b.box(honey, 0, 0.496, 0.448, 0.129, 0.069, 0.016)
  b.box(red, 0, 0.625, 0.441, 0.298, 0.047, 0.145)
  for (let i = 0; i < 3; i++) b.box(stone, 0, 0.063 - i * 0.025, 0.497 + i * 0.081, 0.34, 0.251 - i * 0.05, 0.095)
}

// Weatherboard boat shed and the keeper's smaller cottage.
function cabin(b: Port, shed: boolean) {
  const w = shed ? 0.423 : 0.356,
    d = shed ? 0.398 : 0.287,
    h = shed ? 0.46 : 0.341,
    peak = h + (shed ? 0.293 : 0.242)
  const siding = shed ? oak : 0xac4933,
    roof = shed ? 0xa64430 : slate
  b.box(stone, 0, 0.002, 0, 2 * w + 0.018, 0.158, 2 * d + 0.019)
  b.box(siding, 0, h / 2 + 0.02, 0, 2 * w, h - 0.04, 2 * d)
  const trim = shed ? dark : ivory
  const front = d + 0.082,
    back = -d - 0.061
  for (const side of [-1, 1]) {
    b.face(siding, [-w * side, h, d * side], [w * side, h, d * side], [0, peak, d * side])
    b.box(trim, 0, h - 0.013, d * side, 2 * w + 0.034, 0.03, 0.024)
    for (const s of [-1, 1]) {
      b.box(trim, s * w, h / 2, d * side, 0.034, h, 0.033)
      const x = w * side,
        z = d * 0.47 * s
      b.box(trim, x, 0.204, z, 0.024, 0.153, 0.159)
      b.box(shed ? glass : honey, x + 0.014 * side, 0.204, z, 0.018, 0.116, 0.122)
      b.box(trim, x + 0.024 * side, 0.211, z, 0.016, 0.013, 0.123)
    }
    // Parallel battens and hand-folded sheets pick up the grazing light.
    for (let j = -4; j <= 4; j++) b.box(shed ? 0x744835 : 0x933826, w * side, h / 2 + 0.021, (j * d) / 5, 0.017, h - 0.113, 0.016)
    const edge = (w + 0.059) * side,
      lo = h - (0.059 * (peak - h)) / w
    for (let i = 0; i < 10; i++) {
      const z = (j: number) => (side > 0 ? back : front) + (side * (front - back) * j) / 10
      const lift = i % 2 ? 0.007 : 0
      b.face(
        roof,
        [0, peak + lift, z(i)],
        [0, peak + 0.007 - lift, z(i + 1)],
        [edge, lo + 0.007 - lift, z(i + 1)],
        [edge, lo + lift, z(i)],
        i % 2 ? 0.94 : 1.08,
      )
    }
    b.box(iron, edge, lo - 0.011, (front + back) / 2, 0.028, 0.025, front - back)
    for (const z of [front, back]) b.face(ivory, [0, peak, z], [edge, lo, z], [edge, lo - 0.033, z], [0, peak - 0.033, z])
  }
  b.box(iron, 0, peak + 0.006, (front + back) / 2, 0.032, 0.025, front - back)
  b.box(trim, 0, h + 0.094, d, 0.152, 0.122, 0.027)
  b.box(honey, 0, h + 0.094, d + 0.021, 0.112, 0.083, 0.021)
  b.box(trim, 0, h + 0.094, d + 0.034, 0.015, 0.083, 0.012)
  if (shed) {
    b.box(dark, 0, 0.214, d, 0.545, 0.412, 0.031)
    for (const s of [-1, 1]) {
      b.box(0x3f7373, s * 0.125, 0.205, d + 0.024, 0.242, 0.372, 0.023)
      for (const y of [0.042, 0.372]) b.box(ivory, s * 0.127, y, d + 0.038, 0.233, 0.023, 0.019)
      b.face(ivory, [0, 0.049, d + 0.049], [s * 0.229, 0.368, d + 0.049], [s * 0.229, 0.33, d + 0.049], [0, 0.011, d + 0.049])
      b.box(brass, 0.034 * s, 0.201, d + 0.055, 0.028, 0.028, 0.018)
    }
    b.box(pine, 0, 0.028, d + 0.083, 0.567, 0.109, 0.114)
  } else {
    b.box(trim, 0, 0.142, d, 0.163, 0.284, 0.04)
    b.box(slate, 0, 0.133, d + 0.028, 0.127, 0.254, 0.028)
    for (const s of [-1, 1]) {
      b.box(trim, s * 0.201, 0.195, d, 0.146, 0.143, 0.027)
      b.box(honey, s * 0.201, 0.195, d + 0.021, 0.116, 0.106, 0.02)
    }
    b.box(stone, -0.145, peak - 0.062, -0.124, 0.107, 0.412, 0.108)
    b.box(iron, -0.145, peak + 0.147, -0.124, 0.137, 0.033, 0.13)
  }
}

function quay(b: Port) {
  // Steps down over the end of the grassy headland, with the lower landing
  // high enough to see daylight between the water and the deck.
  b.at()
  const deck = (i: number) => 0.068 - 0.054 * Math.min(4, Math.max(0, i - 10))
  for (let i = 0; i < 28; i++) {
    const w = i >= 24 ? 1.048 : 0.507
    b.box([0xb37d4e, pine, 0xba8658, pine, 0xac764e][i % 5], 0, deck(i), 4.055 + i * 0.1, w, 0.054, 0.096)
  }
  for (const s of [-1, 1]) {
    b.box(dark, s * 0.194, 0.015, 4.557, 0.053, 0.063, 1.11)
    b.box(dark, s * 0.194, -0.201, 6.111, 0.063, 0.065, 1.369)
    b.bar(oak, [s * 0.19, 0.016, 5.046], [s * 0.19, -0.203, 5.466], 0.043)
    let prev: Point | undefined
    for (let i = 0; i <= 24; i += 4) {
      const x = s * 0.221,
        y = deck(i),
        z = 4.055 + i * 0.1
      const top: Point = [x, y + 0.131, z]
      b.box(oak, x, (y - 0.639) / 2, z, 0.069, 0.921 + y, 0.069)
      b.box(dark, x, y + 0.143, z, 0.083, 0.026, 0.082)
      if (prev && i <= 16) b.line(prev, top, 0.053, 0.011)
      prev = top
    }
    for (const z of [6.483, 6.712]) {
      b.box(oak, s * 0.489, -0.373, z, 0.079, 0.777, 0.079)
      b.box(brass, s * 0.489, 0.017, z, 0.083, 0.022, 0.082)
    }
    b.box(dark, s * 0.441, -0.196, 6.595, 0.056, 0.075, 0.383)
  }
  // White and orange lifebuoy hanging on the end of the landing.
  const ring = (i: number): Point => [0.273 + 0.116 * Math.cos((tau * i) / 16), -0.171 + 0.116 * Math.sin((tau * i) / 16), 6.809]
  for (let i = 0; i < 16; i++) b.bar(i % 4 < 2 ? vermilion : white, ring(i), ring(i + 1), 0.029, 6)
  b.box(iron, 0.274, -0.101, 6.783, 0.043, 0.126, 0.053)
}

function buoy(b: Port, x: number, z: number) {
  b.at(x, sea, z)
  b.drum(red, -0.039, 0.073, 0.049, 0.103, 10)
  b.drum(white, 0.049, 0.103, 0.094, 0.087, 10)
  b.drum(vermilion, 0.094, 0.087, 0.158, 0.043, 10, true)
  b.drum(iron, 0.157, 0.012, 0.261, 0.011, 6, true)
  b.drum(brass, 0.237, 0.027, 0.284, 0.021, 6, true)
}

function harbour(b: Port) {
  b.at(-1.18, 0, 2.53, 0.285)
  cabin(b, false)
  b.at(0.895, 0, 3.061, -0.269)
  cabin(b, true)
  // Supplies next to the slip and the warehouse doors.
  for (const [x, y, z, a] of [
    [0.331, 0.002, 3.631, 0.24],
    [0.54, 0.002, 3.788, -0.09],
    [0.396, 0.219, 3.678, 0.03],
  ]) {
    b.at(x, y, z, a)
    b.box(pine, 0, 0.098, 0, 0.218, 0.202, 0.208)
    for (const s of [-1, 1]) {
      b.box(oak, 0.086 * s, 0.105, 0, 0.023, 0.217, 0.22)
      b.box(oak, 0, 0.104 + s * 0.084, 0.106, 0.206, 0.021, 0.019)
    }
  }
  for (const [x, z] of [
    [1.125, 3.721],
    [1.356, 3.513],
  ]) {
    b.at(x, 0, z)
    b.drum(oak, -0.036, 0.095, 0.143, 0.117, 10)
    b.drum(0xaa7144, 0.143, 0.117, 0.294, 0.096, 10, true)
    for (const y of [0.07, 0.224]) b.drum(iron, y, 0.113, y + 0.024, 0.114, 10)
  }
  // Basalt stepping stones connect the keeper's door to the jetty.
  for (const [x, z] of [
    [-0.138, 3.832],
    [0.074, 3.859],
    [-0.063, 4.012],
    [0.163, 3.638],
    [0.252, 3.422],
    [0.142, 3.222],
  ]) {
    b.at(x, 0, z, 7 * x)
    b.drum(stone, -0.054, 0.129, 0.029, 0.106, 7, true)
  }
  quay(b)
  buoy(b, -1.15, 5.76)
  buoy(b, -0.936, 6.731)
}

// Triangular panels curve away from the rigging at the belly of each sail.
// A stitched stripe near the foot gives the prow a small flash of colour.
function sail(b: Port, fore: boolean) {
  const side = fore ? 1 : -1,
    y = fore ? 0.294 : 0.461,
    span = fore ? 0.738 : 0.684
  const point = (i: number, j: number): Point => {
    const u = i / 8,
      v = j / 8
    return [
      0.028 + side * (0.035 + span * u),
      y + (fore ? 1.219 : 1.292) * v + 0.053 * u,
      0.027 * u - 0.131 * Math.sin(Math.PI * u) * (1 - v),
    ]
  }
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 8 - i; j++) {
      const tint = fore ? (j === 1 ? 0xbe4934 : 0xf1d6a5) : white
      const a = point(i, j),
        c = point(i + 1, j),
        d = point(i, j + 1)
      const light = (fore ? 1.41 : 1.18) - j * 0.009
      b.face(tint, a, c, d, undefined, light)
      if (i + j < 7) b.face(tint, c, point(i + 1, j + 1), d, undefined, light)
    }
}

function ensign(b: Port) {
  const cloth = (i: number, j: number): Point => [
    0.033 - i * 0.105,
    1.834 - j * 0.077 - 0.014 * i,
    0.063 * Math.sin(i * 1.62) + 0.048 * j * Math.min(i, 1),
  ]
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) {
      b.face(j === 1 ? white : 0x67bce7, cloth(i, j), cloth(i + 1, j), cloth(i + 1, j + 1), cloth(i, j + 1))
    }
  b.box(0xf8b733, -0.177, 1.691, 0.064, 0.055, 0.057, 0.045)
}

function cutter(b: Port) {
  b.at(1.15, sea, 5.875, 0.348)
  const stations = [
    [-0.701, 0.165, 0.186],
    [-0.498, 0.243, 0.165],
    [-0.142, 0.284, 0.147],
    [0.207, 0.258, 0.152],
    [0.511, 0.183, 0.183],
    [0.733, 0.079, 0.218],
    [0.854, 0, 0.248],
  ]
  for (let i = 1; i < stations.length; i++) {
    const [x, r, h] = stations[i - 1],
      [u, s, k] = stations[i]
    for (const side of [-1, 1]) {
      const a: Point = [x, h, side * r],
        c: Point = [u, k, side * s]
      const d: Point = [u, k - 0.053, side * s],
        e: Point = [x, h - 0.053, side * r]
      const f: Point = [u, 0.029, side * s * 0.896],
        g: Point = [x, 0.029, side * r * 0.896]
      b.face(ivory, a, c, d, e)
      b.face(0x214965, e, d, f, g)
      b.face(0x933c2a, f, g, [x, -0.063, side * r * 0.69], [u, -0.063, side * s * 0.69])
      b.face(pine, [x, h, 0], a, c, s ? [u, k, 0] : undefined)
      b.bar(oak, a, c, 0.013)
    }
  }
  b.box(0x25465a, -0.701, 0.063, 0, 0.017, 0.236, 0.324)
  b.box(ivory, -0.706, 0.169, 0, 0.021, 0.046, 0.331)
  b.box(dark, -0.449, 0.167, 0, 0.316, 0.036, 0.284)
  for (const x of [-0.56, -0.335]) b.box(pine, x, 0.194, 0, 0.061, 0.037, 0.296)
  b.box(white, 0.009, 0.234, 0, 0.486, 0.172, 0.331)
  for (const s of [-1, 1]) {
    for (const u of [-0.126, 0.01, 0.146]) b.box(glass, u, 0.261, s * 0.167, 0.103, 0.069, 0.016)
    b.box(oak, 0, 0.329, s * 0.182, 0.537, 0.023, 0.029)
    b.box(glass, s * 0.244, 0.261, 0, 0.017, 0.067, 0.216)
  }
  b.box(ivory, 0, 0.337, 0, 0.528, 0.04, 0.38)
  b.box(0xd3a56c, 0.032, 1.013, 0, 0.031, 1.735, 0.03)
  b.box(oak, -0.319, 0.437, 0, 0.724, 0.027, 0.03)
  b.box(brass, 0.032, 1.881, 0, 0.044, 0.045, 0.043)
  b.bar(rope, [-0.682, 0.18, 0], [0.032, 1.749, 0], 0.005)
  b.bar(rope, [0.852, 0.242, 0], [0.032, 1.662, 0], 0.006)
  sail(b, false)
  sail(b, true)
  ensign(b)
  // The stern is close to the pier. A longer spring line holds the bow.
  const stern = b.world([-0.644, 0.19, 0.071]),
    bow = b.world([0.569, 0.19, -0.131])
  b.at()
  b.line([0.222, -0.016, 6.056], stern, 0.073, 0.009)
  b.line([0.222, -0.016, 5.655], bow, 0.089, 0.009)
}

export function puerto(): Group {
  const b = new Port()
  lighthouse(b)
  harbour(b)
  cutter(b)
  const group = new Group()
  group.userData.lamp = [...lamp]
  group.add(b.mesh())
  return group
}
