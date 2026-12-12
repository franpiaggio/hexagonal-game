import { variante } from '../../src/shared/variante.ts'
import {
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshLambertMaterial,
  MeshBasicMaterial,
  ShaderMaterial,
  Vector3,
  type Material,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { key, neighbor, type Axial } from '../../src/shared/hex.ts'
import { fbm, valueNoise } from '../../src/shared/random.ts'
import { type Board, type Placed, edgeOf, joinsBarrio } from '../05-juego/rules.ts'
import { fieldOf, buildTile, withStreets, APOTHEM, type Field } from '../05-juego/terrain.ts'
import { vegetacion } from './vegetacion.ts'
import { construcciones } from './pueblos.ts'

const land = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
const blocks = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide, flatShading: true })
const objects = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
const bank = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide })
export const clock = { value: 0 }
const lake = new ShaderMaterial({
  uniforms: { t: clock },
  vertexShader: `
    attribute float depth;
    attribute float shore;
    varying vec4 surface;
    void main() {
      surface = vec4((modelMatrix*vec4(position,1.)).xz, depth, shore);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }`,
  fragmentShader: `
    varying vec4 surface;
    uniform float t;
    float hash(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * .1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    float noise(vec2 p) {
      vec2 i=floor(p), f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    void main() {
      vec2 p = surface.xy;
      float d = surface.z;
      float a = noise(p*vec2(1.,2.7)+.11*t);
      float wave = noise(p*vec2(3.8,23.)+vec2(t*.42,a*1.6))*.6 + noise(p*vec2(6.,34.)-vec2(.2,t*.9))*.4;
      vec3 col = mix(vec3(.15,.78,.65),vec3(.014,.425,.491), smoothstep(.0,.092,d));
      col = mix(col, vec3(.012,.155,.29),smoothstep(.065,.3,d + (a-.5)*.054));
      col *= .95 + .25*a + .18*(wave-.5);
      col += vec3(.64,.86,.85) * smoothstep(.68,.89,wave);
      col += vec3(.51,.64,.65) * (1.-smoothstep(.0,.022,d)) * (.4+.6*wave);
      col += vec3(.16,.25,.24) * (1.-smoothstep(.01,.024,abs(surface.w+.13+.04*sin(t+p.x*3.)+.028*a)));
      gl_FragColor = vec4(col,1.);
      #include <colorspace_fragment>
    }`,
})
export const waterTime = (time: number) => {
  clock.value = time
}
const smooth = (v: number) => Math.min(1, Math.max(0, v))
const chalk = new Color('#fffaf0'),
  slate = new Color('#595269'),
  grey = new Color('#ac8e79')
const sand = new Color('#eac98c'),
  grass = new Color('#c2bd5b'),
  green = new Color('#91af54')
const woods = new Color('#567940'),
  path = new Color('#f5c687'),
  clay = new Color('#ac733d')

// Keep shared rims, water and roads sampled by the same functions as the original game.
// Add an alpine relief in the interior, starting above the tree line.
function tintGround(g: BufferGeometry, own: Field) {
  const pos = g.getAttribute('position'),
    rgb = g.getAttribute('color')
  const c = new Color(),
    original = new Color()
  const big = own.shapes.peaks.length >= 5
  const rugged = own.shapes.peaks.length > 0
  const [ox, oz] = own.shapes.center
  const offset = valueNoise(ox, oz, 284)
  const peakHeight = own.shapes.peaks.length > 5 ? 3.84 : 2.46 + offset * 1.14
  const side = (own.rot * Math.PI) / 3
  const px = 0.34 * Math.cos(9 * offset - side),
    pz = 0.4 * Math.sin(9 * offset - side)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i)
    const dx = Math.abs(x - own.cx),
      dz = Math.abs(z - own.cz)
    const inset = APOTHEM - Math.max(dx, dx * 0.5 + dz * 0.8660254)
    const mottled = fbm(x * 1.35, z * 1.35, 264, 3)
    const n = valueNoise(x * 11, z * 11, 511)
    original.fromBufferAttribute(rgb, i)
    const red = original.r,
      ratio = red / original.g
    const foliage = smooth((0.3 - original.g) * 6)
    c.copy(green)
      .lerp(grass, smooth((original.g - 0.23) * 5.2 + (mottled - 0.5) * 0.8))
      .lerp(woods, foliage)
    if (ratio > 0.84) {
      const p = smooth((ratio - 0.84) * 6)
      c.lerp(clay, p * 0.62).lerp(y < -0.012 ? sand : path, smooth((ratio - 0.9) * 5))
    }
    if (y < -0.008) c.lerp(sand, smooth((-y - 0.008) * 25))
    if (y > 0.105) {
      const edge = smooth(inset * 1.75)
      const ux = x - own.cx - px,
        uz = z - own.cz - pz
      const a = Math.atan2(uz, ux) + side
      const ridge = 0.11 * Math.cos(5 * a + offset) + 0.14 * Math.cos(3 * a + 4 * offset) + 0.065 * Math.sin(8 * a)
      const dist = Math.hypot(ux, uz)
      // Narrow granite needles with a broken shoulder on the lee side.
      const along = ux * Math.cos(side) + uz * Math.sin(side)
      const across = uz * Math.cos(side) - ux * Math.sin(side)
      const blade = Math.hypot(along * 1.04, across * 0.86)
      const core = peakHeight * (1 - blade * (0.85 + ridge * 0.96))
      const shoulder = peakHeight * (0.72 - Math.hypot(along + 0.59, across + 0.21) * (0.98 + ridge * 0.6))
      const apron = peakHeight * (0.48 - dist * (0.26 + ridge * 0.36))
      const peak = Math.max(core, shoulder, apron) + (mottled - 0.5) * 0.8
      const crest = Math.max(y * 0.85, peak)
      const h = big ? y + edge * smooth((y - 0.24) * 3.1) * (crest - y) : y
      pos.setY(i, h)
      const rock = smooth((y + (mottled - 0.5) * 0.38 - 0.23) * 2.8)
      const snowline = (big ? peakHeight * 0.493 : 1.33) + (mottled - 0.5) * 0.86 + 0.14 * n + ridge * 1.85
      c.lerp(slate, rock).lerp(grey, rock * smooth(mottled + (n - 0.5) * 0.4 - ridge))
      c.lerp(chalk, smooth((h - snowline) * 7))
    }
    c.multiplyScalar(0.92 + 0.16 * n + 0.14 * (mottled - 0.5))
    rgb.setXYZ(i, c.r, c.g, c.b)
  }
  if (rugged) {
    g.computeVertexNormals()
    // Cool the deep slopes and preserve warm ridges in the late afternoon light.
    const normal = g.getAttribute('normal')
    for (let i = 0; i < pos.count; i++) {
      const slope = smooth((0.7 - normal.getY(i)) * 1.56) * smooth((pos.getY(i) - 0.38) * 1.6)
      rgb.setXYZ(i, rgb.getX(i) * (1 - 0.28 * slope), rgb.getY(i) * (1 - 0.19 * slope), rgb.getZ(i) * (1 - 0.045 * slope))
    }
  }
}

function tintWall(wall: BufferGeometry) {
  const pos = wall.getAttribute('position')
  const arr = new Float32Array(pos.count * 3)
  const c = new Color()
  for (let i = 0; i < pos.count; i++) {
    const h = pos.getY(i)
    const b = fbm(pos.getX(i) * 2, pos.getZ(i) * 2, 473, 2)
    c.set(h < -0.82 ? '#654137' : h < -0.055 ? '#937151' : '#c29059').multiplyScalar(0.76 + b * 0.42)
    c.toArray(arr, i * 3)
  }
  wall.setAttribute('color', new Float32BufferAttribute(arr, 3))
}

// Vertical water face where a river or lake flows out of an exposed edge.
function waterEdge(soil: BufferGeometry) {
  const pos = soil.getAttribute('position')
  const pts: number[] = [],
    colors: number[] = []
  const add = (i: number, h: number) => {
    pts.push(pos.getX(i), h, pos.getZ(i))
    colors.push(0.018, h < -0.055 ? 0.197 : 0.51, 0.43)
  }
  for (let i = 0; i < pos.count; i += 6) {
    const j = i + 4,
      a = Math.min(-0.05, pos.getY(i)),
      b = Math.min(-0.05, pos.getY(j))
    if (a >= -0.05 && b >= -0.05) continue
    add(i, -0.05)
    add(i, a)
    add(j, b)
    add(i, -0.05)
    add(j, b)
    add(j, -0.05)
  }
  if (!pts.length) return null
  const geom = new BufferGeometry()
  geom.setAttribute('position', new Float32BufferAttribute(pts, 3))
  geom.setAttribute('color', new Float32BufferAttribute(colors, 3))
  return geom
}

function centreGeometry(g: BufferGeometry, f: Field) {
  g.translate(-f.cx, 0, -f.cz)
  g.computeBoundingSphere()
  return g
}

// Variantes de la misma malla continua. La luz y las miniaturas también
// se generan con la variante activa.
export interface Art {
  key: string
  // Contexto que no está en el tablero de Terreno (p. ej. costas o lotes).
  keyAt?(p: Placed): string
  // Las demos con calzadas propias pueden omitir las calles automáticas de la 06.
  field?(p: Placed, board: Board): Field
  light: { sunDir: Vector3; sunColor: Color; sunIntensity: number; hemiSky: Color; hemiGround: Color; hemiIntensity: number }
  flora(p: Placed, own: Field, fields: Field[], ground: BufferGeometry, town: BufferGeometry | null): BufferGeometry | null
  town: typeof construcciones
  ground: typeof tintGround
  water: ShaderMaterial
}
function build(p: Placed, fields: Field[], level: number, art?: Art) {
  const own = fields[0]
  const { ground, soil, water } = buildTile(own, fields)
  const tint = art?.ground ?? tintGround
  tint(ground, own)
  tintWall(soil)
  const town = (art?.town ?? construcciones)(p, own, fields, level)
  const flora = art ? art.flora(p, own, fields, ground, town) : vegetacion(p, own, fields, ground)
  const group = new Group()
  if (town?.userData.chimneys) group.userData.chimneys = town.userData.chimneys
  const add = (g: BufferGeometry, m: Material, cast = false, receive = true) => {
    const mesh = new Mesh(centreGeometry(g, own), m)
    mesh.castShadow = cast
    mesh.receiveShadow = receive
    group.add(mesh)
  }
  add(ground, own.shapes.peaks.length ? blocks : land, own.shapes.peaks.length > 0)
  add(soil, blocks, false, false)
  if (water) {
    add(water, art?.water ?? lake, false, false)
    const wall = waterEdge(soil)
    if (wall) group.add(new Mesh(wall, bank))
  }
  if (town && flora) {
    const conjunto = mergeGeometries([town, flora])!
    // Las nuevas veredas de la Plaza se dibujan antes que los árboles.
    // Trasladar los índices conserva sus pivotes al animar el follaje.
    if (flora.userData.arboles) {
      const offset = town.getAttribute('position').count
      conjunto.userData.arboles = flora.userData.arboles.map((a: { inicio: number; fin: number }) => ({
        ...a,
        inicio: a.inicio + offset,
        fin: a.fin + offset,
      }))
    }
    add(conjunto, objects, true)
    town.dispose()
    flora.dispose()
  } else if (town || flora) add((town || flora)!, objects, true)
  group.position.set(own.cx, 0, own.cz)
  return group
}

export function release(group: Group) {
  group.traverse((o) => {
    if (o instanceof Mesh) o.geometry.dispose()
  })
  group.removeFromParent()
  group.clear()
}

const directions = [0, 1, 2, 3, 4, 5]
const coord = (c: Axial) => key(c.q, c.r)
function field(p: Placed, board: Board) {
  const f = fieldOf(p)
  if (p.def.center !== 'pueblo') return f
  return withStreets(
    f,
    directions.filter((k) => {
      const other = board.get(neighbor(p.cell, k))
      return other && joinsBarrio(p, other, k) && edgeOf(p.def, p.rot, k) !== 'camino'
    }),
  )
}

export function miniature(p: Placed, art?: Art) {
  return build(p, [fieldOf(p)], 1, art)
}

export class Landscape {
  art?: Art
  readonly group = new Group()
  private views = new Map<string, { sig: string; mesh: Group }>()

  // A move affects only the placed tile and its rim, plus villages that grew.
  sync(board: Board) {
    for (const [id, v] of this.views)
      if (!board.cells.has(id)) {
        release(v.mesh)
        this.views.delete(id)
      }
    const campo = this.art?.field ?? field
    const fields = new Map(Array.from(board.cells, ([id, p]) => [id, campo(p, board)]))
    for (const [id, p] of board.cells) {
      const adjacent = directions.map((k) => coord(neighbor(p.cell, k)))
      const level = board.villages.get(id)?.level ?? 1
      const sig = [
        this.art?.key,
        this.art?.keyAt?.(p),
        level,
        ...[id, ...adjacent].map((a) => {
          const t = board.cells.get(a)
          return t ? [t.def.id, t.def.kind, variante(t.def), t.rot, fields.get(a)!.shapes.roads.length].join(':') : ''
        }),
      ].join('/')
      const previous = this.views.get(id)
      if (previous?.sig === sig) continue
      if (previous) release(previous.mesh)
      const around = adjacent.flatMap((a) => (fields.has(a) ? [fields.get(a)!] : []))
      const mesh = build(p, [fields.get(id)!, ...around], level, this.art)
      this.group.add(mesh)
      this.views.set(id, { sig, mesh })
    }
  }

  at(c: Axial) {
    return this.views.get(coord(c))?.mesh
  }

  preview(p: Placed, board: Board) {
    const campo = this.art?.field ?? field
    const around = directions.flatMap((k) => {
      const n = board.get(neighbor(p.cell, k))
      return n ? [campo(n, board)] : []
    })
    return build(p, [campo(p, board), ...around], 1, this.art)
  }

  bounds() {
    const min = new Vector3(Infinity, 0, Infinity),
      max = new Vector3(-Infinity, 0, -Infinity)
    for (const v of this.views.values()) {
      min.min(v.mesh.position)
      max.max(v.mesh.position)
    }
    return { min, max }
  }
}
