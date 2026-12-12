// The whole settlement (or crossing) goes into one vertex-coloured mesh. Work in
// each building's local frame, with its door facing +Z and the ridge along Z.
import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { barrio, type Casa } from '../../src/shared/barrio.ts'
import { createRng } from '../../src/shared/random.ts'
import type { Placed } from '../05-juego/rules.ts'
import { type Field, APOTHEM, sampleAt, sampleOwn, toBoard, WATER_LEVEL } from '../05-juego/terrain.ts'

type Point = [number, number, number]
const turn = Math.PI / 3
const wood = 0x874625,
  beam = 0x4f3026,
  pine = 0xcca066,
  white = 0xffefd0,
  stone = 0x887762,
  glass = 0x2c3937,
  amber = 0xffbe53
const walls = [0xb87749, 0xc98e54, 0x9b5535, 0xffe1ab, 0x81482c]
const roofs = [0xb73725, 0xdf5731, 0x683b2b, 0x226765, 0x993b27]
const colors = new Map<number, Color>()

class Buildings {
  private readonly positions: number[] = []
  private readonly shades: number[] = []
  private readonly chimneys: Point[] = []
  private x = 0
  private y = 0
  private z = 0
  private cos = 1
  private sin = 0
  private size = 1

  at(x: number, y: number, z: number, angle: number, size = 1) {
    this.x = x
    this.y = y
    this.z = z
    this.cos = Math.cos(angle) * size
    this.sin = Math.sin(angle) * size
    this.size = size
  }

  chimney(x: number, y: number, z: number) {
    if (this.chimneys.length === 2) return
    this.chimneys.push([this.x + x * this.cos + z * this.sin, this.y + y * this.size, this.z + z * this.cos - x * this.sin])
  }

  face(tint: number, a: Point, b: Point, c: Point, d?: Point) {
    let col = colors.get(tint)
    if (!col) colors.set(tint, (col = new Color(tint)))
    for (const [x, y, z] of d ? [a, b, c, a, c, d] : [a, b, c]) {
      this.positions.push(this.x + x * this.cos + z * this.sin, this.y + y * this.size, this.z + z * this.cos - x * this.sin)
      this.shades.push(col.r, col.g, col.b)
    }
  }

  box(tint: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const l = x - w / 2,
      r = x + w / 2,
      lo = y - h / 2,
      hi = y + h / 2,
      f = z + d / 2,
      b = z - d / 2
    this.face(tint, [l, lo, f], [r, lo, f], [r, hi, f], [l, hi, f])
    this.face(tint, [r, lo, b], [l, lo, b], [l, hi, b], [r, hi, b])
    this.face(tint, [l, lo, b], [l, lo, f], [l, hi, f], [l, hi, b])
    this.face(tint, [r, lo, f], [r, lo, b], [r, hi, b], [r, hi, f])
    this.face(tint, [l, hi, f], [r, hi, f], [r, hi, b], [l, hi, b])
    this.face(tint, [l, lo, b], [r, lo, b], [r, lo, f], [l, lo, f])
  }

  spire(tint: number, z: number, y: number, r: number, height: number) {
    const apex: Point = [0, y + height, z]
    const rim: Point[] = [
      [-r, y, z + r],
      [r, y, z + r],
      [r, y, z - r],
      [-r, y, z - r],
    ]
    for (let i = 0; i < 4; i++) this.face(tint, rim[i], rim[(i + 1) % 4], apex)
    this.box(beam, 0, y - 0.017, z, 2 * r, 0.034, 2 * r)
  }

  finish() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    g.setAttribute('color', new Float32BufferAttribute(this.shades, 3))
    // Board coordinates, before the landscape recentres and batches the geometry.
    g.userData.chimneys = this.chimneys
    g.computeVertexNormals()
    return g
  }
}

// Un marco oscuro deja leer el vidrio a la distancia de una miniatura.
// En las fachadas, offset mide X. Sobre el lateral mide Z.
function ventana(b: Buildings, frente: boolean, plano: number, offset: number, y: number, vidrio: number, ancho = 0.13) {
  const point = (u: number, v: number, d: number): Point => {
    const pared = plano + Math.sign(plano) * d
    return frente ? [offset + u, y + v, pared] : [pared, y + v, offset + u]
  }
  for (const [tint, r, d] of [
    [beam, ancho / 2 + 0.02, 0.004],
    [vidrio, ancho / 2, 0.011],
  ]) {
    b.face(tint, point(-r, -r, d), point(r, -r, d), point(r, r, d), point(-r, r, d))
  }
}

// Dos pliegues de chapa por faldón. La misma pieza sirve para una cubierta
// de una sola caída o para una mitad de una cubierta simétrica.
function faldon(b: Buildings, roof: number, x0: number, y0: number, x1: number, y1: number, d: number) {
  const folds = [-d, -0.15, -0.13, -0.11, 0.11, 0.13, 0.15, d]
  const height = (i: number) => (i === 2 || i === 5 ? 0.014 : 0)
  for (let i = 1; i < folds.length; i++) {
    const u = folds[i - 1],
      v = folds[i],
      a = height(i - 1),
      c = height(i)
    b.face(roof, [x0, y0 + a, u], [x1, y1 + a, u], [x1, y1 + c, v], [x0, y0 + c, v])
  }
  for (const z of [-d, d]) b.face(white, [x0, y0, z], [x0, y0 - 0.036, z], [x1, y1 - 0.036, z], [x1, y1, z])
}

// Una cumbrera perpendicular corta el techo principal. Puede asomar como
// buhardilla o prolongarse por encima de un ala completa de la casa.
function transversal(b: Buildings, roof: number, x: number, z: number, base: number, tip: number) {
  const side = Math.sign(x),
    end = x + 0.047 * side
  b.face(wood, [x, base, z - 0.156], [x, tip, z], [x, base, z + 0.156])
  ventana(b, false, x, z, base + 0.079, amber, 0.069)
  for (const s of [-1, 1]) {
    const edge = z + s * 0.19
    b.face(roof, [0, tip, z], [end, tip, z], [end, base - 0.025, edge], [0, base - 0.025, edge])
    b.face(white, [end, tip, z], [end, tip - 0.029, z], [end, base - 0.054, edge], [end, base - 0.025, edge])
    b.box(beam, end / 2, base - 0.033, edge, Math.abs(end), 0.025, 0.018)
  }
}

// El balcón superior y la galería comparten la plataforma con barandas.
// La galería se abre a la calle. El patio queda detrás, hacia el bosque.
function galeria(b: Buildings, d: number, y: number, roof: number, balcon: boolean) {
  const end = balcon ? d + 0.113 : 0.552
  const width = balcon ? 0.216 : 0.292
  b.box(pine, 0, y, (end + d) / 2, 2 * width, 0.053, end - d + 0.01)
  for (const s of [-1, 1]) {
    const x = s * (width - 0.019)
    const post = balcon ? 0.17 : 0.31
    b.box(beam, x, y + post / 2, end - 0.018, 0.031, post, 0.031)
    b.box(wood, x, y + 0.136, (end + d) / 2, 0.025, 0.026, end - d)
    b.box(wood, x * 0.73, y + 0.126, end - 0.018, width * 0.53, 0.025, 0.03)
    b.box(beam, x * 0.49, y + 0.069, end - 0.018, 0.022, 0.138, 0.022)
  }
  if (balcon) {
    b.box(pine, 0, y + 0.14, end - 0.018, 2 * width, 0.027, 0.031)
    return
  }
  b.face(roof, [-0.308, y + 0.399, d], [0.308, y + 0.399, d], [0.308, y + 0.3, 0.571], [-0.308, y + 0.3, 0.571])
  b.box(beam, 0, y + 0.295, 0.563, 0.616, 0.028, 0.02)
  b.box(stone, 0, 0.016, 0.567, 0.194, 0.057, 0.082)
}

function patio(b: Buildings, d: number) {
  b.box(stone, 0, 0.002, -(0.568 + d) / 2, 0.54, 0.069, 0.568 - d)
  for (const x of [-0.257, 0, 0.257]) b.box(wood, x, 0.095, -0.556, 0.026, 0.195, 0.033)
  for (const h of [0.079, 0.151]) b.box(pine, 0, h, -0.556, 0.54, 0.032, 0.029)
  // Leñero bajo un pequeño alero y jardinera de lupinos.
  for (const y of [0.069, 0.123, 0.177]) b.box(wood, -0.141, y, -0.423, 0.2, 0.048, 0.137)
  b.face(beam, [-0.26, 0.26, -d], [-0.023, 0.26, -d], [-0.023, 0.212, -0.52], [-0.26, 0.212, -0.52])
  b.box(pine, 0.143, 0.077, -0.433, 0.194, 0.081, 0.117)
  b.box(0x428239, 0.143, 0.12, -0.433, 0.167, 0.055, 0.104)
  for (const x of [0.104, 0.154, 0.198]) b.box(0xbf7bde, x, 0.168, -0.433, 0.036, 0.078, 0.04)
}

// Semiancho, semifondo, alto de planta baja y desnivel de la cumbrera.
// La huella completa, incluido el alero, entra en el radio del lote.
const volumes: Record<Casa['forma'], [number, number, number, number]> = {
  cabana: [0.284, 0.324, 0.419, 0.397],
  hosteria: [0.321, 0.283, 0.436, 0.336],
  galpon: [0.336, 0.266, 0.394, 0.24],
  refugio: [0.246, 0.332, 0.338, 0.573],
  capilla: [0.282, 0.314, 0.434, 0.332],
}

type Vivienda = Omit<Casa, 'pisos'> & { pisos: number }
function casa(b: Buildings, c: Vivienda) {
  const [w, d, planta, rise] = volumes[c.forma]
  const pared = c.forma === 'capilla' ? white : walls[c.paleta]
  const roof = roofs[c.paleta],
    h = planta + (c.pisos - 1) * 0.316
  const single = c.techo === 'unaAgua'
  const wing = c.anexo === 'alaIzq' ? -1 : c.anexo === 'alaDer' ? 1 : 0
  const tip = h + (single ? 0.248 : rise)
  const e = w + 0.047,
    edge = d + 0.052
  const slope = (tip - h - 0.012) / (single ? 2 * w : w)
  const gutter = h + 0.012 - slope * (e - w)
  b.box(pared, 0, h / 2 - 0.04, 0, 2 * w, h + 0.08, 2 * d)
  b.box(stone, 0, 0.034, 0, 2 * w + 0.022, 0.104, 2 * d + 0.02)
  if (single) {
    b.box(wood, -w + 0.015, (h + tip) / 2, 0, 0.03, tip - h, 2 * d - 0.004)
    faldon(b, roof, -e, tip + slope * (e - w), e, gutter, edge)
  } else {
    for (const s of [-1, 1]) faldon(b, roof, 0, tip, s * e, gutter, edge)
    b.box(roof, 0, tip, 0, 0.041, 0.04, edge * 2 + 0.01)
  }
  for (const s of [-1, 1]) {
    const x = s * w
    b.face(c.forma === 'capilla' ? white : wood, [-w, h, s * d], [w, h, s * d], [single ? -w : 0, tip, s * d])
    b.box(beam, s * e, (single && s < 0 ? tip : gutter) - 0.012, 0, 0.019, 0.034, edge * 2)
    if (!single && (s < 0 || c.techo !== 'torre')) ventana(b, true, s * d, 0, h + rise * 0.355, amber, Math.min(0.14, 0.34 * rise))
    for (const side of [-1, 1]) b.box(beam, x, h / 2, side * d, 0.022, h, 0.025)
    for (let floor = 0; floor < c.pisos; floor++) {
      const y = floor ? planta + (floor - 0.5) * 0.316 : planta * 0.53
      const lintel = planta + floor * 0.316 - 0.009
      b.box(beam, 0, lintel, s * d, 2 * w, 0.026, 0.03)
      b.box(beam, x, lintel, 0, 0.027, 0.028, 2 * d)
      for (const side of [-1, 1]) {
        if (wing !== s || floor > 0) ventana(b, false, x, side * d * 0.46, y, side > 0 ? amber : glass, 0.114)
        if (side < 0 || c.forma !== 'galpon') ventana(b, true, side * d, s * w * 0.617, y, side > 0 ? amber : glass, 0.101)
      }
    }
    const extended = wing === s
    if (c.techo === 'cruzado' || extended) {
      const base = c.techo === 'cruzado' ? h : 0.297
      const peak = c.techo === 'cruzado' ? tip - 0.035 : base + 0.211
      const z = extended ? 0.072 : 0
      const end = extended ? 0.538 : w + 0.034
      const bottom = extended ? -0.048 : base - 0.074
      b.box(extended ? pared : wood, (x + s * end) / 2, (base + bottom) / 2, z, end - w + 0.021, base - bottom, 0.312)
      transversal(b, roof, s * end, z, base, peak)
      if (extended) {
        const floors = c.techo === 'cruzado' ? c.pisos : 1
        const middle = (x + s * end) / 2
        for (let i = 0; i < floors; i++) {
          const top = base - (floors - i - 1) * 0.316
          const y = i ? top - 0.158 : top * 0.51
          ventana(b, false, s * (end + 0.011), z, y, amber, 0.118)
          for (const face of [-1, 1]) {
            ventana(b, true, z + face * 0.156, middle, y, face > 0 ? amber : glass, 0.093)
            b.box(beam, middle, top - 0.012, z + face * 0.156, end - w + 0.029, 0.026, 0.022)
          }
          b.box(beam, s * (end + 0.011), top - 0.012, z, 0.023, 0.026, 0.329)
        }
      }
    }
  }

  if (c.forma === 'galpon') {
    for (const s of [-1, 1]) {
      const x = s * 0.112
      b.box(beam, x, 0.181, d + 0.014, 0.22, 0.315, 0.028)
      b.box(wood, x, 0.175, d + 0.029, 0.189, 0.278, 0.01)
      const z = d + 0.039
      b.face(pine, [x - 0.093, 0.039, z], [x - 0.093, 0.069, z], [x + 0.093, 0.313, z], [x + 0.093, 0.283, z])
    }
  } else {
    b.box(beam, 0, 0.135, d + 0.01, 0.13, 0.268, 0.034)
    b.box(pine, 0, 0.039, d + 0.059, 0.196, 0.061, 0.079)
  }
  if (c.anexo === 'galeria') galeria(b, d, 0.066, roof, false)
  else if (c.anexo === 'patio') patio(b, d)
  if (c.forma === 'hosteria' && c.pisos > 1) galeria(b, d, h - 0.31, roof, true)

  if (c.techo === 'torre') {
    const z = d - 0.093
    b.box(white, 0, tip, z, 0.231, 0.66, 0.23)
    for (const s of [-1, 1]) {
      b.box(beam, s * 0.116, tip + 0.191, z, 0.012, 0.156, 0.092)
      b.box(beam, 0, tip + 0.191, z + s * 0.116, 0.092, 0.156, 0.012)
    }
    b.spire(0x285266, z, tip + 0.344, 0.162, 0.36)
    b.box(0xf8bc59, 0, tip + 0.719, z, 0.023, 0.21, 0.023)
    b.box(0xf8bc59, 0, tip + 0.761, z, 0.115, 0.022, 0.022)
  } else if (c.forma !== 'galpon') {
    const x = single ? -0.151 : 0.144 * (wing || 1)
    b.box(stone, x, tip - 0.098, -0.203, 0.119, 0.511, 0.111)
    b.box(0xb29f84, x, tip + 0.05, -0.203, 0.127, 0.058, 0.12)
    b.box(beam, x, tip + 0.172, -0.203, 0.149, 0.042, 0.146)
    b.chimney(x, tip + 0.193, -0.203)
  }
}

// La demo 08 combina estas mismas viviendas con módulos entre Celdas.
// Dibujar una sola permite conservar su identidad al cambiar la manzana.
export function vivienda(c: Vivienda): BufferGeometry {
  const b = new Buildings()
  b.at(c.x, c.y, c.z, c.angle, c.scale)
  casa(b, c)
  return b.finish()
}

function village(b: Buildings, p: Placed, own: Field, fields: Field[], level: number) {
  const built: Point[] = []
  for (const c of barrio(p, own, fields, level, 'valle')) {
    b.at(c.x, c.y, c.z, c.angle, c.scale)
    casa(b, c)
    built.push([c.x, c.z, c.radius / 0.49])
  }
  faroles(b, p, own, fields, built)
  grove(b, p, own, fields, built)
  if (p.def.edges.includes('lago')) harbor(b, p, own, fields)
  if (p.def.kind === 'cruce' && p.def.id < 0) {
    const [x, z] = toBoard(own, -0.21, -0.33)
    b.at(x, sampleAt(fields, x, z).h, z, own.rot * turn)
    flag(b)
  }
}

// withStreets adjunta las calles del barrio al final de la lista de caminos.
// Probamos las dos veredas y reservamos el lugar antes de plantar los árboles.
function faroles(b: Buildings, p: Placed, own: Field, fields: Field[], lots: Point[]) {
  const routes = p.def.edges.filter((e) => e === 'camino').length
  const [cx, cz] = own.shapes.center
  for (const { pts } of own.shapes.roads.slice(routes)) {
    let placed = false
    for (let i = 2; i <= 9 && !placed; i++) {
      const [ax, az] = pts[i - 1],
        [bx, bz] = pts[i + 1]
      const length = Math.hypot(bx - ax, bz - az) || 1
      for (const side of [1, -1]) {
        const nx = (side * (az - bz)) / length,
          nz = (side * (bx - ax)) / length
        const [x, z] = toBoard(own, pts[i][0] - cx + nx * 0.245, pts[i][1] - cz + nz * 0.245)
        if (lots.some(([ox, oz, size]) => Math.hypot(ox - x, oz - z) < size * 0.49 + 0.09)) continue
        const s = sampleAt(fields, x, z)
        if (s.water < 0.16 || s.road < 0.085 || s.plaza < 0.1) continue
        b.at(x, s.h, z, own.rot * turn + Math.atan2(-nx, -nz))
        b.box(stone, 0, 0.041, 0, 0.113, 0.147, 0.113)
        b.box(wood, 0, 0.333, 0, 0.056, 0.617, 0.056)
        b.box(beam, 0, 0.585, 0.094, 0.062, 0.047, 0.292)
        b.box(glass, 0, 0.539, 0.168, 0.024, 0.126, 0.024)
        b.spire(glass, 0.168, 0.485, 0.087, 0.054)
        b.box(0xffdf78, 0, 0.407, 0.168, 0.114, 0.117, 0.114)
        b.box(glass, 0, 0.346, 0.168, 0.131, 0.024, 0.131)
        lots.push([x, z, 0.39])
        placed = true
        break
      }
    }
  }
}

// Los cipreses y las lengas siguen los huecos que dejan los patios, no los
// bordes de bosque. Pertenecen a la aldea incluso al girar la ficha.
function grove(b: Buildings, p: Placed, own: Field, fields: Field[], lots: Point[]) {
  const rng = createRng(7757 + p.def.id * 173)
  const planted: Point[] = []
  const warm = [
    [0xbd4527, 0xf0762f, 0xffad3c],
    [0xc57623, 0xf3aa35, 0xffcd53],
    [0xa33529, 0xdb4726, 0xed7130],
  ]
  const green = [
    [0x164839, 0x206547, 0x368251],
    [0x1d5848, 0x34745a, 0x589154],
    [0x235844, 0x3f7444, 0x719541],
  ]
  // Light, faceted crowns. Trees in the same small copse share a palette.
  function plant(lx: number, lz: number, h: number, deciduous: boolean, palette: number[]) {
    const radius = h * (deciduous ? 0.29 : 0.22)
    if (Math.max(Math.abs(lx), Math.abs(lx) * 0.5 + Math.abs(lz) * 0.8660254) > APOTHEM - radius * 0.72) return
    const [x, z] = toBoard(own, lx, lz)
    if (lots.some(([ox, oz, size]) => Math.hypot(ox - x, oz - z) < 0.465 * size + radius * 0.84)) return
    if (planted.some(([ox, oz, r]) => Math.hypot(ox - x, oz - z) < (r + radius) * 0.8)) return
    const s = sampleOwn(own, x, z)
    if (s.road < radius * 0.68 || s.water < radius * 0.83 || s.plaza < radius * 0.75) return
    const y = sampleAt(fields, x, z).h
    if (y < WATER_LEVEL + 0.026 || y > 0.3) return
    planted.push([x, z, radius])
    b.at(x, y, z, own.rot * turn + rng() * 2 * Math.PI, h)
    b.box(beam, 0, 0.17, 0, 0.063, 0.46, 0.063)
    function rim(i: number, r: number, height: number): Point {
      const a = i * turn
      return [Math.cos(a) * r, height + 0.012 * Math.sin(a * 3.5), Math.sin(a) * r]
    }
    for (let i = 0; i < 6; i++) {
      if (deciduous) {
        const a = rim(i, 0.29, 0.55),
          d = rim(i + 1, 0.29, 0.55)
        const e = rim(i, 0.205, 0.825),
          f = rim(i + 1, 0.205, 0.825)
        b.face(palette[0], a, d, [0, 0.202, 0])
        b.face(palette[1], a, e, f, d)
        b.face(palette[2], e, [0.055, 1.01, 0], f)
      } else {
        for (let k = 0; k < 3; k++) {
          const r = 0.22 - 0.033 * k,
            y = 0.16 + k * 0.175
          b.face(palette[k], rim(i, r, y), [0.03, y + 0.49, 0], rim(i + 1, r, y))
        }
      }
    }
    return true
  }
  for (let i = 0; i < 110 && planted.length < 15; i++) {
    const a = i * 2.39996323 + rng() * 0.41
    const r = i % 3 === 0 ? 0.72 + 0.6 * rng() : 1.36 + 0.27 * rng()
    const x = Math.cos(a) * r,
      z = Math.sin(a) * r
    const autumn = rng() < 0.39
    const h = (0.76 + 0.46 * rng()) * (autumn ? 0.77 : 1)
    const palette = rng.pick(autumn ? warm : green)
    if (!plant(x, z, h, autumn, palette)) continue
    for (let j = 0; j < 4; j++) {
      const angle = a + j * 1.57
      plant(x + Math.cos(angle) * 0.37, z + Math.sin(angle) * 0.37, h * (0.56 + 0.26 * rng()), autumn, palette)
    }
  }
}

function flag(b: Buildings) {
  b.box(stone, 0, 0.038, 0, 0.173, 0.125, 0.173)
  b.box(white, 0, 0.83, 0, 0.032, 1.57, 0.032)
  b.box(0xffca47, 0, 1.626, 0, 0.055, 0.056, 0.055)
  const bands = [0x48bafa, 0xfffef0, 0x48bafa]
  const cloth = (i: number, j: number): Point => [
    0.185 * i,
    1.586 - 0.146 * j - 0.014 * i,
    i === 0 ? 0 : 0.105 * Math.sin(i * 1.54) + 0.065 * j,
  ]
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) {
      b.face(bands[j], cloth(i, j), cloth(i + 1, j), cloth(i + 1, j + 1), cloth(i, j + 1))
    }
  for (const side of [-1, 1]) {
    const center: Point = [0.37, 1.339, 0.104 + side * 0.014]
    const edge = (i: number): Point => [
      center[0] + 0.056 * Math.cos(i * turn),
      center[1] + 0.058 * Math.sin(i * turn),
      center[2] - 0.03 * Math.cos(i * turn) - 0.026 * Math.sin(i * turn),
    ]
    for (let i = 0; i < 6; i++) b.face(0xffaf22, center, edge(i), edge(i + 1))
  }
}

// A small roofed landing on the sheltered side of the longer piers.
// Its four posts stand below lake level, opposite the moored sailboat.
function boatShelter(b: Buildings) {
  b.box(pine, 1.22, 0, -0.311, 0.61, 0.045, 0.46)
  for (const x of [0.96, 1.47]) {
    for (const z of [-0.49, -0.17]) b.box(wood, x, 0.031, z, 0.045, 0.625, 0.045)
    b.face(wood, [x, 0.33, -0.53], [x, 0.33, -0.13], [x, 0.545, -0.33])
    b.box(white, x, 0.317, -0.33, 0.048, 0.043, 0.371)
  }
  for (const z of [-0.57, -0.09]) {
    b.face(0xb73725, [0.89, 0.547, -0.33], [1.55, 0.547, -0.33], [1.55, 0.301, z], [0.89, 0.301, z])
    b.box(beam, 1.22, 0.298, z, 0.66, 0.032, 0.026)
  }
  b.box(0xd95833, 1.22, 0.547, -0.33, 0.686, 0.022, 0.031)
}

function harbor(b: Buildings, p: Placed, own: Field, fields: Field[]) {
  const a = p.def.edges.indexOf('lago') * turn
  const dx = Math.cos(a),
    dz = -Math.sin(a)
  let shore = 0.36
  while (shore < 1.3) {
    const [x, z] = toBoard(own, shore * dx, shore * dz)
    if (sampleAt(fields, x, z).water < 0) break
    shore += 0.06
  }
  b.at(own.cx, WATER_LEVEL + 0.085, own.cz, own.rot * turn + a)
  for (let x = shore - 0.16; x < 1.51; x += 0.071) b.box(pine, x, 0, 0, 0.067, 0.037, 0.21)
  for (const z of [-0.084, 0.084]) {
    b.box(wood, (shore + 1.35) / 2, -0.027, z, 1.67 - shore, 0.03, 0.028)
    for (let x = 1.46; x >= shore - 0.12; x -= 0.35) b.box(beam, x, -0.115, z, 0.04, 0.36, 0.04)
  }
  if (shore < 0.8 && p.def.edges.filter((e) => e === 'lago').length > 1) boatShelter(b)
  const [x, z] = toBoard(own, 1.33 * dx - 0.34 * dz, 1.33 * dz + 0.34 * dx)
  if (sampleAt(fields, x, z).water > -0.15) return
  b.at(x, WATER_LEVEL, z, own.rot * turn + a + 0.11)
  b.box(0x7c3428, -0.06, 0.011, 0, 0.46, 0.094, 0.201)
  b.box(white, -0.06, 0.064, 0, 0.48, 0.029, 0.22)
  b.box(wood, 0, 0.34, 0, 0.019, 0.64, 0.019)
  for (const s of [-1, 1]) {
    b.face(0x7c3428, [0.17, -0.024, 0.1 * s], [0.33, 0.084, 0], [0.17, 0.084, 0.1 * s])
    b.face(white, [0.17, 0.084, 0.1 * s], [0.33, 0.084, 0], [0.17, 0.084, 0])
    b.face(white, [s * 0.021, 0.128, 0], [s * 0.24, 0.128, 0], [s * 0.021, 0.565 - s * 0.035, 0])
  }
  b.face(0xeb381e, [0, 0.58, 0], [0, 0.654, 0], [-0.147, 0.62, 0])
}

// Un velero de crucero en el lago central. El foque y la mayor tienen
// curvatura y puntas desiguales para que se lean desde ambas orillas.
function sailboat(b: Buildings) {
  const keel = 0x24475a
  const deck = 0xffda9c
  const stations = [
    [-0.72, 0.154],
    [-0.42, 0.245],
    [0.14, 0.253],
    [0.52, 0.164],
    [0.845, 0],
  ]
  for (let i = 0; i < stations.length - 1; i++) {
    const [x0, z0] = stations[i],
      [x1, z1] = stations[i + 1]
    for (const sign of [-1, 1]) {
      const a: Point = [x0, 0.169, z0 * sign],
        d: Point = [x1, 0.169, z1 * sign]
      const c: Point = [x0, 0.122, z0 * sign],
        e: Point = [x1, 0.122, z1 * sign]
      b.face(white, a, d, e, c)
      b.face(keel, c, e, [x1, -0.038, z1 * 0.71 * sign], [x0, -0.038, z0 * 0.71 * sign])
      b.face(deck, [x0, 0.169, 0], a, d, z1 ? [x1, 0.169, 0] : undefined)
    }
  }
  b.box(keel, -0.72, 0.065, 0, 0.023, 0.199, 0.302)
  b.box(wood, -0.168, 0.232, 0, 0.404, 0.124, 0.293)
  b.box(white, -0.168, 0.303, 0, 0.426, 0.031, 0.321)
  b.box(beam, 0, 0.97, 0, 0.041, 1.72, 0.041)
  b.box(wood, -0.35, 0.37, 0, 0.73, 0.031, 0.031)
  for (const side of [-1, 1]) {
    const y = side > 0 ? 0.263 : 0.403,
      peak = side > 0 ? 1.52 : 1.698
    const foot: Point = [0.043 * side, y, 0],
      head: Point = [0.043 * side, peak, 0]
    const clew: Point = [0.676 * side, y + 0.024, 0.033]
    const belly: Point = [0.195 * side, y + 0.39, -0.154],
      midpoint: Point = [0.347 * side, y, -0.106]
    const tint = side > 0 ? 0xe35327 : 0xfff4dc
    b.face(tint, foot, midpoint, belly)
    b.face(tint, midpoint, clew, belly)
    b.face(tint, clew, head, belly)
    b.face(tint, head, foot, belly)
  }
  b.face(0xf24820, [0, 1.743, 0], [0, 1.884, 0], [-0.334, 1.79, 0.026])
}

function bridge(b: Buildings) {
  const deck = (x: number) => 0.105 - x * x * 0.19
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.074
    b.box(i % 3 === 0 ? 0xad632e : pine, x, deck(x), 0, 0.071, 0.048, 0.466)
  }
  for (const z of [-0.205, 0.205]) {
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.314
      b.box(beam, x, deck(x) - 0.081, z, 0.046, 0.57, 0.046)
      if (i === 2) break
      const next = x + 0.314,
        y = deck(x),
        y2 = deck(next)
      for (const h of [-0.045, 0.14]) {
        for (const side of [-0.014, 0.014]) {
          b.face(wood, [x, y + h, z + side], [next, y2 + h, z + side], [next, y2 + h + 0.038, z + side], [x, y + h + 0.038, z + side])
        }
        b.face(
          pine,
          [x, y + h + 0.038, z - 0.014],
          [x, y + h + 0.038, z + 0.014],
          [next, y2 + h + 0.038, z + 0.014],
          [next, y2 + h + 0.038, z - 0.014],
        )
      }
    }
  }
}

function lookout(b: Buildings) {
  b.box(wood, 0, 0.7, 0, 0.69, 0.086, 0.69)
  for (const s of [-1, 1]) {
    const e = s * 0.263
    b.box(pine, 0, 0.924, e, 0.54, 0.049, 0.032)
    b.box(pine, e, 0.924, 0, 0.032, 0.049, 0.54)
    for (const side of [-1, 1]) {
      b.box(beam, e, 0.474, side * 0.263, 0.063, 1.5, 0.063)
      const d = side * 0.26
      b.face(wood, [-d, 0.08, e], [d, 0.57, e], [d, 0.65, e], [-d, 0.16, e])
      b.face(wood, [e, 0.08, -d], [e, 0.57, d], [e, 0.65, d], [e, 0.16, -d])
    }
  }
  b.spire(0xcd3e1f, 0, 1.225, 0.393, 0.323)
  b.box(beam, 0, 1.655, 0, 0.025, 0.36, 0.025)
  b.face(0xea441d, [0, 1.83, 0], [0, 1.67, 0], [0.325, 1.76, 0.046])
}

export function construcciones(p: Placed, own: Field, fields: Field[], level: number): BufferGeometry | null {
  if (p.def.kind === 'lago' && p.def.id < 0 && p.cell.q === 0 && p.cell.r === 0) {
    const b = new Buildings()
    b.at(own.cx + 0.26, WATER_LEVEL, own.cz + 0.19, 0.23)
    sailboat(b)
    return b.finish()
  }
  if (p.def.center === 'puente' || p.def.center === 'mirador') {
    const b = new Buildings()
    b.at(own.cx, sampleAt(fields, own.cx, own.cz).ground, own.cz, (own.rot + p.def.edges.indexOf('camino')) * turn)
    if (p.def.center === 'puente') bridge(b)
    else lookout(b)
    return b.finish()
  }
  if (p.def.center !== 'pueblo') return null
  const b = new Buildings()
  village(b, p, own, fields, level)
  return b.finish()
}
