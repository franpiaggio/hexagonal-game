import { BufferGeometry, Color, Float32BufferAttribute, Vector3 } from 'three'

type Point = [number, number, number]
type Zona = 'bariloche' | 'lacar'
const tau = Math.PI * 2,
  yaw = -0.08,
  agua = -0.38
const iron = 0x213a45,
  black = 0x1c2832,
  navy = 0x153954,
  lake = 0x226683
const brass = 0xd69a42,
  white = 0xfff9e5,
  eggshell = 0xe4e3d7,
  amber = 0xffbe53
const vermilion = 0xe64121,
  blue = 0x43b5e9,
  rope = 0xe5c48c
const oak = 0x925635,
  dark = 0x563933,
  pine = 0xcb8c51,
  metal = 0xb2c5c6

// Mismo sistema de coordenadas locales que el puerto de Bahía. El muelle,
// las amarras y la excursión se hornean en una única geometría.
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

  bar(tint: number, a: Point, b: Point, r: number, n = 4) {
    const axis = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()
    const u = new Vector3(0, Math.abs(axis.y) > 0.96 ? 0 : 1, Math.abs(axis.y) > 0.96 ? 1 : 0)
      .cross(axis)
      .normalize()
      .multiplyScalar(r)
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
    const pos = geometry.getAttribute('position')
    for (let i = 0; i < pos.count; i++) pos.setY(i, Math.max(agua, pos.getY(i)))
    geometry.computeVertexNormals()
    return geometry
  }
}

// Anillos en el costado visible: neumáticos entre pilotes y casco, y
// salvavidas con cuatro tramos de cinta blanca en las barandas.
function aro(b: Port, x: number, y: number, z: number, r: number, goma = false) {
  const pt = (i: number, j: number): Point => {
    const a = (i * tau) / 16,
      d = (j * tau) / 5
    const v = r * (1 + 0.28 * Math.cos(d))
    return [x + Math.cos(a) * v, y + Math.sin(a) * v, z + r * 0.28 * Math.sin(d)]
  }
  for (let i = 0; i < 16; i++) {
    const tint = goma ? black : i % 4 === 0 ? white : vermilion
    for (let j = 0; j < 5; j++) b.face(tint, pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1))
  }
}

function banderines(b: Port, x: number, z: number, fin: number, y: number, color: number) {
  const point = (t: number, down = 0): Point => [
    x + 0.045 * t + down * 0.34,
    y - 0.44 * t * (1 - t) - down,
    z + (fin - z) * t + down * 0.127,
  ]
  const tones = [vermilion, 0xffbe38, white, color]
  for (let i = 0; i < 10; i++) {
    const u = i / 10
    b.bar(dark, point(u), point(u + 0.1), 0.005, 3)
    b.face(tones[i % 4], point(u + 0.017), point(u + 0.086), point(u + 0.039, 0.113))
  }
}

function embarcadero(b: Port, andino: boolean) {
  // Desde la orilla son 2,8 unidades hasta el extremo de la T.
  const planks = andino ? [0xcc925d, 0xbe824d, 0xc98c55, 0xb77e50] : [0xb47a48, 0xc58b50, 0xd39757, 0xc18148]
  for (const side of [-1, 1]) {
    const x = side * 0.262
    b.box(dark, x, -0.046, 1.11, 0.093, 0.111, 2.22)
    for (let i = 0; i <= 4; i++) {
      const z = 0.121 + i * 0.505
      b.box(oak, x, -0.225, z, 0.071, 0.96, 0.073)
      b.box(pine, x, 0.269, z, 0.079, 0.032, 0.081)
      if (i === 4) break
      b.line([x, 0.229, z], [x, 0.229, z + 0.505], 0.046, 0.011)
      b.bar(oak, [x, -0.353, z], [x, -0.085, z + 0.505], 0.036)
    }
  }
  for (let j = 0; j < 23; j++) b.box(planks[j % 4], 0, 0.013, (j + 0.5) * 0.095, 0.655, 0.054, 0.091)
  for (const z of [2.242, 2.736]) {
    b.box(dark, 0.161, -0.064, z, 2.3, 0.134, 0.096)
    for (let j = 0; j <= 5; j++) {
      const x = -0.909 + j * 0.428
      b.box(oak, x, -0.283, z, 0.092, 0.803, 0.103)
      b.box(pine, x, 0.113, z, 0.104, 0.037, 0.108)
      if (j < 5) b.bar(oak, [x, -0.302, z], [x + 0.428, -0.108, z], 0.037)
      if (z > 2.5 && (j === 1 || j === 4)) aro(b, x, -0.177, z + 0.091, 0.098, true)
    }
  }
  for (let i = 0; i < 25; i++) b.box(planks[(i * 3) % 4], -0.99 + (i + 0.5) * 0.092, 0.011, 2.494, 0.088, 0.058, 0.607)
  // Pasamanos con entrada libre al centro, luces a cada extremo.
  for (const sign of [-1, 1]) {
    const x = sign === 1 ? 1.189 : -0.887
    b.box(dark, x, 0.356, 2.258, 0.061, 0.712, 0.061)
    b.box(iron, x, 0.69, 2.258, 0.122, 0.044, 0.118)
    b.box(amber, x, 0.772, 2.258, 0.093, 0.132, 0.095)
    b.box(iron, x, 0.85, 2.258, 0.142, 0.041, 0.14)
    b.box(brass, x, 0.887, 2.258, 0.051, 0.042, 0.051)
    b.line([x, 0.304, 2.254], [sign * 0.268, 0.245, 2.145], 0.063, 0.012)
    b.box(iron, x, 0.107, 2.682, 0.075, 0.134, 0.075)
    b.box(iron, x, 0.179, 2.682, 0.14, 0.036, 0.054)
  }
  aro(b, 1.187, 0.395, 2.314, 0.102)
  const x = andino ? -0.28 : 0.28
  b.box(oak, x, 0.48, 0.544, 0.049, 0.971, 0.05)
  b.box(oak, x + 0.045, 0.48, 2.133, 0.049, 0.971, 0.05)
  banderines(b, x, 0.544, 2.133, 0.924, andino ? blue : 0x27a99d)
  // Las amarras terminan en las cornamusas de babor.
  for (const [x0, x1] of [
    [-0.887, -0.521],
    [1.189, 0.904],
  ])
    b.line([x0, 0.144, 2.683], [x1, -0.068, andino ? 3.033 : 3.081], 0.078, 0.012)
}

// El espejo y las bandas de pintura siguen las cuadernas, que se van
// estrechando y levantando hacia proa. La franja azul llega al agua.
function casco(b: Port, andino: boolean) {
  const accent = andino ? 0x069ab9 : vermilion
  const hats = andino ? [-0.289, 0.289] : [0]
  const xs = [-1.196, -1.09, -0.8, 0.39, 0.71, 0.935, 1.114, 1.243]
  const anchos = [0.79, 0.94, 1, 1, 0.96, 0.815, 0.46, 0.06]
  const perfil = (idx: number, h: number, s: number, z: number, f: number): Point => {
    const taper = Math.max(0, (idx - 4) / 3)
    const a = andino ? 0.164 : 0.411
    return [xs[idx] + taper * (h - 0.29) * 0.38, h + taper * taper * 0.072, z + s * anchos[idx] * a * f]
  }
  const capas = [
    [-0.15, 0.58],
    [0.031, 0.875],
    [0.087, 0.96],
    [0.11, 0.968],
    [0.217, 1],
    [0.247, 1],
    [0.286, 0.975],
  ]
  const colores = [black, navy, accent, white, navy, eggshell]
  for (const z of hats) {
    for (let layer = 0; layer < colores.length; layer++) {
      const ring = (i: number, s: number, k: number) => perfil(i, capas[k][0], s, z, capas[k][1])
      for (const s of [-1, 1])
        for (let i = 0; i < xs.length - 1; i++) {
          b.face(colores[layer], ring(i, s, layer), ring(i + 1, s, layer), ring(i + 1, s, layer + 1), ring(i, s, layer + 1))
          if (layer === colores.length - 1)
            b.face(
              eggshell,
              ring(i, s, layer + 1),
              ring(i + 1, s, layer + 1),
              [xs[i + 1] - 0.001, 0.286 + Math.max(0, (i + 1 - 4) / 3) ** 2 * 0.072, z],
              [xs[i] - 0.001, 0.286 + Math.max(0, (i - 4) / 3) ** 2 * 0.072, z],
            )
        }
      for (const i of [0, xs.length - 1])
        b.face(colores[layer], ring(i, -1, layer), ring(i, 1, layer), ring(i, 1, layer + 1), ring(i, -1, layer + 1))
    }
  }
  const w = andino ? 0.426 : 0.378
  b.box(eggshell, -0.193, 0.245, 0, 1.92, 0.108, 2 * w)
  b.box(navy, -0.193, 0.199, 0, 1.933, 0.033, 2 * w + 0.011)
  if (andino) b.box(white, 0.841, 0.268, 0, 0.34, 0.085, 0.635)
  // Balcón perimetral y defensas con cabos cortos.
  for (const side of [-1, 1]) {
    const run: Point[] = [
      [-1.114, 0.437, 0],
      [-1.114, 0.437, w * side],
      [-0.864, 0.437, w * side],
    ]
    for (const x of [0.68, 0.923, 1.116])
      run.push([x, 0.438 + (x - 0.68) * 0.108, side * (x > 0.99 ? (andino ? 0.321 : 0.115) : w - (x - 0.68) * 0.15)])
    run.push([1.125, 0.486, 0])
    for (const [i, v] of run.entries()) {
      if (i === 0 && side < 0) continue
      if (i === run.length - 1 && (side < 0 || andino)) continue
      b.bar(white, [v[0], i < 3 ? 0.286 : 0.26, v[2]], v, 0.011)
    }
    for (const i of [0, 1, 3, 4, 5]) b.bar(white, run[i], run[i + 1], 0.012)
    for (const x of [-0.687, 0.738]) {
      b.box(iron, x, 0.312, side * (w - 0.03), 0.094, 0.028, 0.034)
      if (side < 0) continue
      b.line([x, 0.326, w - 0.024], [x + 0.038, 0.192, w + 0.043], 0.018, 0.007)
      b.bar(0xe37a30, [x + 0.038, 0.103, w + 0.043], [x + 0.038, 0.232, w + 0.043], 0.031, 7)
    }
  }
}

// La cabina tiene laterales continuos y parabrisas inclinado. Los montantes
// se interpolan sobre las mismas aristas del vidrio para evitar parpadeos.
function cabina(b: Port, base: number, rear: number, bow: number, w: number, altura: number, ventanas: number, trim: number) {
  const lo = base + 0.064,
    hi = base + altura - 0.041
  const corte = Math.min(0.186, altura * 0.57)
  const topFront = bow - corte,
    topRear = rear + 0.036
  b.box(white, (bow + rear) / 2, base + 0.035, 0, bow - rear, 0.079, w * 2)
  b.box(trim, (bow + rear) / 2, base + 0.049, 0, bow - rear + 0.007, 0.022, w * 2 + 0.014)
  for (const s of [-1, 1]) {
    const panel = (t: number, u: number): Point => [
      (1 - u) * (rear + (bow - rear) * t) + u * (topRear + (topFront - topRear) * t),
      lo + (hi - lo) * u,
      s * (w - 0.016 * u),
    ]
    for (let i = 0; i < ventanas; i++) {
      const a = i / ventanas,
        d = (i + 1) / ventanas
      b.face(i % 3 === 0 ? navy : lake, panel(a, 0), panel(d, 0), panel(d, 1), panel(a, 1))
      // Banda de cielo reflejada en el vidrio y una lámpara en el interior.
      const point = (t: number, u: number): Point => {
        const p = panel(t, u)
        p[2] += 0.004 * s
        return p
      }
      b.face(0x6098aa, point(a, 0.82), point(d, 0.62), point(d, 0.94), point(a, 0.94))
      if (i % 3 === 1) b.face(amber, point(a + 0.015, 0.09), point(d - 0.01, 0.09), point(d - 0.01, 0.29), point(a + 0.015, 0.42))
      b.bar(i === 0 || i === ventanas - 1 ? white : iron, panel(a, 0), panel(a, 1), 0.013)
    }
    b.bar(white, panel(1, 0), panel(1, 1), 0.016)
    const x = s === 1 ? bow : rear,
      at = s === 1 ? topFront : topRear
    const cristal = (t: number, u: number): Point => [x + (at - x) * u, lo + u * (hi - lo), t * (w - u * 0.016)]
    for (let j = -2; j < 2; j++) {
      const t = j / 2
      b.face(j === -2 && s < 0 ? amber : navy, cristal(t, 0), cristal(t + 0.5, 0), cristal(t + 0.5, 1), cristal(t, 1))
      b.bar(iron, cristal(t, 0), cristal(t, 1), 0.011)
    }
  }
  const mid = (topRear + topFront) * 0.5
  b.box(white, mid, hi + 0.018, 0, topFront - topRear + 0.132, 0.054, 2 * w + 0.06)
  b.box(trim, mid, hi + 0.017, 0, topFront - topRear + 0.142, 0.014, 2 * w + 0.068)
}

function pabellon(b: Port, x: number, y: number) {
  b.bar(white, [x, y - 0.042, 0], [x, y + 0.351, 0], 0.013, 6)
  const pt = (i: number, j: number): Point => [x - i * 0.077, y + 0.34 - j * 0.052 - 0.019 * i, 0.054 * Math.sin(i * 1.415)]
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) b.face(j === 1 ? white : blue, pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1))
  b.box(brass, x - 0.153, y + 0.224, 0.013, 0.024, 0.023, 0.023)
}

function paseo(b: Port, andino: boolean) {
  const trim = andino ? 0x178b9e : 0xbe3924
  casco(b, andino)
  const w = andino ? 0.361 : 0.333
  const deck = andino ? 0.607 : 0.574
  cabina(b, 0.292, -0.925, 0.796, w, deck - 0.292, 8, trim)
  cabina(b, deck, -0.073, 0.618, w - 0.077, andino ? 0.255 : 0.239, 4, trim)
  // La cubierta del Cau Cau lleva asientos al aire libre, la del Lácar
  // tiene botes salvavidas en cunas metálicas y un pequeño toldo a popa.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const x = -0.895 + 0.197 * i
      b.bar(white, [x, deck, s * w], [x, deck + 0.157, s * w], 0.009)
      if (i < 4) for (const y of [deck + 0.083, deck + 0.153]) b.bar(white, [x, y, s * w], [x + 0.197, y, s * w], 0.01)
      if (!andino && i < 2) b.bar(iron, [x, deck, s * w], [x, deck + 0.231, s * w], 0.011)
    }
    b.bar(white, [-0.895, deck + 0.153, s * w], [-0.895, deck + 0.153, 0], 0.012)
    for (let i = 0; i < 3; i++) {
      const x = -0.776 + i * 0.224
      if (andino) {
        b.box(0x24819c, x, deck + 0.052, s * 0.155, 0.115, 0.083, 0.201)
        b.box(navy, x - 0.049, deck + 0.105, s * 0.155, 0.033, 0.104, 0.201)
      } else {
        b.box(metal, x, deck + 0.043, s * 0.192, 0.147, 0.075, 0.174)
        b.bar(white, [x, deck + 0.122, s * 0.065], [x, deck + 0.122, s * 0.298], 0.078, 9)
        b.box(eggshell, x, deck + 0.122, s * 0.302, 0.119, 0.125, 0.011)
        b.box(iron, x, deck + 0.122, s * 0.186, 0.155, 0.157, 0.019)
      }
    }
    aro(b, -0.799, 0.441, s * (w + 0.035), 0.075)
    if (andino) aro(b, -0.306, deck + 0.104, s * (w + 0.015), 0.067)
  }
  if (!andino) b.box(trim, -0.735, deck + 0.232, 0, 0.425, 0.039, w * 2 + 0.056)
  const high = andino ? 0.86 : 0.812
  b.box(white, 0.098, high + 0.038, 0, 0.098, 0.086, 0.059)
  b.box(eggshell, 0.098, high + 0.091, 0, 0.039, 0.032, 0.339)
  b.box(amber, 0.091, high + 0.111, 0, 0.03, 0.019, 0.029)
  pabellon(b, -0.881, deck)
}

export function muelle(zona: Zona): BufferGeometry {
  const b = new Port()
  b.at(-1.1, 0, 1.2, yaw)
  const andino = zona === 'bariloche'
  embarcadero(b, andino)
  b.at(...b.world([0.166, agua, 3.429]), yaw)
  paseo(b, andino)
  return b.mesh()
}
