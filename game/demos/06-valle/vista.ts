import { variante } from '../../src/shared/variante.ts'
import { opciones, type Open } from './encaje.ts'
import { Software } from './software.ts'
import {
  BufferGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  PCFShadowMap,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three'
import { axialToWorld, key, mod6, neighbor, type Axial } from '../../src/shared/hex.ts'
import { type Board, type Fit, type TileDef } from '../05-juego/rules.ts'
import { R, cornerOf } from '../05-juego/terrain.ts'
import { type Art, Landscape, miniature, release, waterTime } from './paisaje.ts'

export const idOf = (c: Axial) => key(c.q, c.r)
const world = (c: Axial) => axialToWorld(c.q, c.r, R)
const TAU = Math.PI * 2
const angle = (51 * Math.PI) / 180
const sin = Math.sin(angle),
  cos = Math.cos(angle)
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(v, max))
const mats = {
  usable: new MeshBasicMaterial({ color: 0x143a49, side: DoubleSide, transparent: true, opacity: 0.42, depthWrite: false }),
  idle: new MeshBasicMaterial({ color: 0xcfe6d1, side: DoubleSide, transparent: true, opacity: 0.028, depthWrite: false }),
  outlines: new MeshBasicMaterial({ color: 0xfff4cf, side: DoubleSide, transparent: true, opacity: 0.45, depthWrite: false }),
  unavailable: new MeshBasicMaterial({ color: 0xfff5cb, side: DoubleSide, transparent: true, opacity: 0.09, depthWrite: false }),
  hover: new MeshBasicMaterial({ color: 0xffdb7d, side: DoubleSide, transparent: true, opacity: 0.44, depthWrite: false }),
  highlight: new MeshBasicMaterial({ color: 0xffcb6d, side: DoubleSide, transparent: true, opacity: 0.28, depthWrite: false }),
  halo: new MeshBasicMaterial({ color: 0xffec98, side: DoubleSide, transparent: true, opacity: 0.94, depthWrite: false }),
  signs: new MeshBasicMaterial({ color: 0x534227, side: DoubleSide, transparent: true, opacity: 1, depthWrite: false }),
  marks: new MeshBasicMaterial({ color: 0xfff9e0, side: DoubleSide, transparent: true, opacity: 0.95, depthWrite: false }),
  gold: new MeshBasicMaterial({ color: 0xffda77, side: DoubleSide, depthTest: false }),
  bad: new MeshBasicMaterial({ color: 0xff7556, side: DoubleSide, depthTest: false }),
  good: new MeshBasicMaterial({ color: 0x99ff93, side: DoubleSide, depthTest: false }),
  miss: new MeshBasicMaterial({ color: 0xffb765, side: DoubleSide, depthTest: false }),
}
type Paint = keyof typeof mats
function illuminate(scene: Scene, shadows: boolean) {
  const sun = new DirectionalLight('#ffe1b8', 2.96)
  const sky = new HemisphereLight('#e8f0ff', '#ffd4b0', 1.87)
  sun.position.set(-17, 23, 9)
  sun.castShadow = shadows
  if (shadows) {
    sun.shadow.mapSize.setScalar(innerWidth < 700 ? 1536 : 2048)
    sun.shadow.camera.near = 0.1
    sun.shadow.camera.far = 120
    sun.shadow.normalBias = 0.026
    sun.shadow.bias = -0.00024
    sun.shadow.radius = 2
  }
  scene.add(sky, sun, sun.target)
  return sun
}

// One buffer for each colour, even for a large perimeter.
class Ink {
  buckets = new Map<Paint, number[]>()
  strip(color: Paint, x: number, z: number, index: number, outer: number, inner: number, y: number) {
    const [a, b] = cornerOf(index - 1, outer),
      [c, d] = cornerOf(index, outer)
    const ratio = inner / outer
    this.quad(color, [x + a, z + b], [x + c, z + d], [x + c * ratio, z + d * ratio], [x + a * ratio, z + b * ratio], y)
  }
  quad(color: Paint, a: number[], b: number[], c: number[], d: number[], y: number) {
    if (!this.buckets.has(color)) this.buckets.set(color, [])
    const pts = this.buckets.get(color)!
    for (const v of [a, b, c, a, c, d]) pts.push(v[0], y, v[1])
  }
  draw(group: Group) {
    release(group)
    for (const [paint, pts] of this.buckets) {
      const geom = new BufferGeometry()
      geom.setAttribute('position', new Float32BufferAttribute(pts, 3))
      const mesh = new Mesh(geom, mats[paint])
      mesh.renderOrder =
        paint === 'marks' || paint === 'signs'
          ? 5
          : paint === 'outlines'
            ? 3
            : paint === 'gold' || paint === 'halo'
              ? 4
              : paint === 'usable' || paint === 'idle' || paint === 'highlight'
                ? 1
                : 6
      group.add(mesh)
    }
  }
}

const shadowMat = new ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: DoubleSide,
  vertexShader: `attribute vec2 delta; varying vec2 uv0; void main(){
    uv0=delta;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader: `varying vec2 uv0;
  void main(){
    vec2 d=abs(uv0);
    float dist=max(d.x,.50*d.x+.866025*d.y);
    gl_FragColor=vec4(.009,.083,.095,.58*(1.-smoothstep(1.6,2.79,dist)));
    #include <colorspace_fragment>
  }`,
})
function backdrop(board: Board) {
  const xyz: number[] = [],
    delta: number[] = []
  for (const { cell } of board.cells.values()) {
    const [x, z] = world(cell)
    for (const [a, b] of [
      [-3, -3],
      [-3, 3],
      [3, 3],
      [-3, -3],
      [3, 3],
      [3, -3],
    ]) {
      xyz.push(x + a + 0.28, -1.03, z + b + 0.27)
      delta.push(a, b)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  g.setAttribute('delta', new Float32BufferAttribute(delta, 2))
  return new Mesh(g, shadowMat)
}

type Point = { x: number; y: number }
export class Vista {
  private renderer: WebGLRenderer | Software
  private scene = new Scene()
  private album = new Scene()
  // Never clear the visible framebuffer while compositing hand thumbnails.
  private cards = new Software(document.createElement('canvas'))
  private cam = new OrthographicCamera(-1, 1, 1, -1, 0.1, 300)
  private small = new OrthographicCamera(-2.34, 2.34, 2.15, -2.15, 0.1, 70)
  private sun = illuminate(this.scene, true)
  private land = new Landscape()
  private grid = new Group()
  private shade = new Group()
  private region = new Group()
  private regionTimer = 0
  private ghost: Group | null = null
  private options: Open[] = []
  private cursor: Axial | null = null
  private fit: Fit | null = null
  private hover: Axial | null = null
  private yaw = 0
  private az = 0
  private scale = 1
  private fitted = 1
  private centre = new Vector3()
  private screen = { x: 0, y: 0 }
  private cache = new Map<string, HTMLCanvasElement>()
  private board!: Board
  chimneys: [number, number, number][] = []
  private drop: { g: Group; start: number } | null = null
  private changed = true
  private width = 1
  private height = 1
  beforeFrame?: (now: number) => void
  onIdle?: (now: number) => void
  private ratio = 0
  private needsResize = false
  private afterCamera: () => void
  private fullFrame = true
  private minZoom = 1
  private maxZoom = 1
  private gridDirty = false
  private turnStart = 0
  private turnFrom = 0
  private turnBy = 0
  private min = new Vector3()
  private max = new Vector3()
  private layoutTall: boolean | undefined

  constructor(canvas: HTMLCanvasElement, afterCamera: () => void) {
    this.afterCamera = afterCamera
    const context = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' })
    if (context) {
      const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = PCFShadowMap
      renderer.shadowMap.autoUpdate = false
      renderer.setClearColor(0, 0)
      this.renderer = renderer
    } else {
      this.renderer = new Software(canvas)
    }
    this.scene.add(this.land.group, this.shade)
    illuminate(this.album, false)
    this.cards.setSize(220, 220)
    this.small.position.set(0, 9, 8)
    this.small.lookAt(0, 0.025, 0)
    canvas.addEventListener('webglcontextrestored', () => {
      this.renderer.shadowMap.needsUpdate = true
      this.changed = true
    })
    requestAnimationFrame(this.animate)
  }

  setArt(art: Art) {
    if (this.land.art === art) return
    this.land.art = art
    this.cache.clear()
    const light = art.light
    for (const scene of [this.scene, this.album]) {
      for (const o of scene.children) {
        if (o instanceof DirectionalLight) {
          o.color.copy(light.sunColor)
          o.intensity = light.sunIntensity
        } else if (o instanceof HemisphereLight) {
          o.color.copy(light.hemiSky)
          o.groundColor.copy(light.hemiGround)
          o.intensity = light.hemiIntensity
        }
      }
    }
    this.changed = true
  }
  setBoard(board: Board, added?: Axial) {
    if (this.drop) this.drop.g.position.y = 0
    this.drop = null
    this.hideRegion()
    this.board = board
    this.land.sync(board)
    this.chimneys = this.land.group.children.flatMap((g) => g.userData.chimneys ?? [])
    release(this.shade)
    this.shade.add(backdrop(board))
    this.scene.add(this.shade)
    const { min, max } = this.land.bounds()
    this.min.copy(min)
    this.max.copy(max)
    const target = min.clone().lerp(max, 0.5)
    const size = Math.max(14, min.distanceTo(max) * 0.54 + 3)
    this.sun.target.position.copy(target)
    this.sun.position.copy(target).add((this.land.art?.light.sunDir.clone() ?? new Vector3(-0.91, 1, 0.27)).multiplyScalar(size * 1.7))
    Object.assign(this.sun.shadow.camera, { top: size, bottom: -size, left: -size, right: size, far: size * 5 })
    this.sun.shadow.camera.updateProjectionMatrix()
    if (added && motion) this.drop = { g: this.land.at(added)!, start: performance.now() }
    this.renderer.shadowMap.needsUpdate = true
    this.changed = true
  }
  // The cards use the same meshes, lighting, and camera heading as the board.
  card(def: TileDef, rot: number, dest: HTMLCanvasElement) {
    const id = [def.id, def.kind, variante(def), rot, this.yaw].join('/')
    let snap = this.cache.get(id)
    if (!snap) {
      const tile = miniature({ cell: { q: 0, r: 0 }, def, rot: 0 }, this.land.art)
      tile.rotation.y = (rot * Math.PI) / 3 - this.yaw
      this.album.add(tile)
      const high = def.edges.includes('montana')
      this.small.zoom = high ? 0.77 : 1
      this.small.position.y = high ? 9.65 : 9
      this.small.lookAt(0, high ? 0.5 : 0.03, 0)
      this.small.updateProjectionMatrix()
      this.cards.render(this.album, this.small)
      snap = document.createElement('canvas')
      snap.width = snap.height = this.cards.domElement.width
      snap.getContext('2d')!.drawImage(this.cards.domElement, 0, 0)
      release(tile)
      if (this.cache.size > 16) this.cache.delete(this.cache.keys().next().value!)
      this.cache.set(id, snap)
    }
    dest.width = dest.height = snap.width
    dest.getContext('2d')!.drawImage(snap, 0, 0)
  }

  hideRegion() {
    clearTimeout(this.regionTimer)
    release(this.region)
    this.changed = true
  }
  markRegion(cells: Axial[]) {
    this.hideRegion()
    const ink = new Ink()
    const ids = new Set(cells.map(idOf))
    for (const cell of cells) {
      const [x, z] = world(cell)
      for (let k = 0; k < 6; k++)
        if (!ids.has(idOf(neighbor(cell, k)))) {
          ink.strip('gold', x, z, k, 2, 2 - clamp(2.6 / this.scale, 0.055, 0.18), 0.19)
        }
    }
    ink.draw(this.region)
    this.scene.add(this.region)
    this.regionTimer = window.setTimeout(() => this.hideRegion(), 4300)
  }
  occupied(at: Point) {
    let dist = 1.85 * this.scale
    let hit: Axial | undefined
    for (const { cell } of this.board.cells.values()) {
      const p = this.point(cell)
      const d = Math.hypot(at.x - p.x, (at.y - p.y) / sin)
      if (d < dist) {
        dist = d
        hit = cell
      }
    }
    return hit
  }
  optionsFor(def: TileDef | undefined) {
    this.hover = null
    this.options = def ? opciones(this.board, def) : []
    this.drawGrid()
  }
  option(c: Axial) {
    return this.options.find((o) => idOf(c) === idOf(o.cell))
  }
  // A small magnetic zone keeps the held tile on its target despite thumb
  // jitter. No attempt to move the camera while crossing the perimeter.
  snap(at: Point, previous: Open | undefined, top: number, bottom: number) {
    const limit = clamp(this.radius * 0.94, 27, 52)
    let nearest: Open | undefined,
      best = limit
    for (const o of this.options) {
      if (o.count < 0 || !this.onScreen(top, bottom, o.cell)) continue
      const p = this.point(o.cell)
      const d = Math.hypot(at.x - p.x, at.y - p.y) - (previous === o ? 6 : 0)
      if (d < best) {
        best = d
        nearest = o
      }
    }
    return nearest
  }

  aim(c: Axial | null, def?: TileDef, rot = 0, fit?: Fit) {
    this.hideRegion()
    if (this.ghost) release(this.ghost)
    this.ghost = null
    this.cursor = c
    this.fit = fit ?? null
    this.hover = null
    if (c && def) {
      this.ghost = this.land.preview({ def, cell: c, rot }, this.board)
      this.ghost.position.y = 0.18
      this.ghost.traverse((m) => {
        m.castShadow = false
      })
      this.scene.add(this.ghost)
    }
    this.drawGrid()
  }
  private drawGrid() {
    this.gridDirty = true
    this.changed = true
  }
  private rebuildGrid() {
    this.gridDirty = false
    const ink = new Ink()
    const w = clamp(1.16 / this.scale, 0.014, 0.14)
    for (const opt of this.options) {
      const c = opt.cell,
        [x, z] = world(c)
      const active = this.cursor && idOf(c) === idOf(this.cursor)
      const pointed = this.hover && idOf(c) === idOf(this.hover)
      const valid = opt.count >= 0
      const outer = R - 0.1
      const suggested = !this.land.art && opt.suggested && !this.cursor && !this.hover
      for (let k = 0; k < 6; k++) {
        if (active) {
          const e = this.fit?.edges[k]
          ink.strip(
            e === 'blocked' ? 'bad' : e === 'match' ? 'good' : e === 'miss' ? 'miss' : 'gold',
            x,
            z,
            k,
            2.046,
            2.046 - w * (e ? 3 : 1.45),
            0.25,
          )
        } else {
          ink.strip(pointed ? 'hover' : suggested ? 'highlight' : valid ? 'usable' : 'idle', x, z, k, outer, 0, -0.095)
          ink.strip(
            suggested || pointed ? 'halo' : valid ? 'outlines' : 'unavailable',
            x,
            z,
            k,
            outer,
            outer - w * (pointed ? 2.4 : suggested ? 1.58 : 1),
            -0.08,
          )
        }
      }
      if (valid && !active) {
        const l = clamp((suggested ? 6.2 : 4.75) / this.scale, 0.11, 0.38),
          t = l * 0.18
        // Keep placement crosses upright for all six camera headings.
        const ca = Math.cos(this.yaw),
          sa = Math.sin(this.yaw)
        const p = (a: number, b: number) => [x + ca * a + (sa * b) / sin, z + (ca * b) / sin - sa * a]
        if (suggested) {
          const r = l * 1.85
          for (let i = 0; i < 20; i++) {
            const arc = (k: number) => p(r * Math.cos((k * TAU) / 20), r * Math.sin((k * TAU) / 20))
            ink.quad('halo', p(0, 0), arc(i), arc(i + 1), p(0, 0), -0.07)
          }
        }
        const mark = suggested ? 'signs' : 'marks'
        ink.quad(mark, p(-l, -t), p(l, -t), p(l, t), p(-l, t), -0.05)
        ink.quad(mark, p(-t, -l), p(t, -l), p(t, l), p(-t, l), -0.05)
      }
    }
    ink.draw(this.grid)
    this.scene.add(this.grid)
    this.changed = true
  }

  private projected(x: number, z: number) {
    return { x: x * Math.cos(this.az) - z * Math.sin(this.az), y: sin * (z * Math.cos(this.az) + x * Math.sin(this.az)) }
  }
  point(c: Axial) {
    const [x, z] = world(c)
    return this.project(x, 0, z)
  }
  project(x: number, y: number, z: number) {
    const p = this.projected(x - this.centre.x, z - this.centre.z)
    return { x: this.screen.x + p.x * this.scale, y: this.screen.y + (p.y - y * cos) * this.scale }
  }
  pick(at: Point) {
    let nearest: Open | undefined
    let dist = Infinity
    for (const o of this.options) {
      const p = this.point(o.cell)
      const d = Math.hypot(at.x - p.x, (at.y - p.y) / sin)
      if (d < dist) {
        dist = d
        nearest = o
      }
    }
    if (dist > Math.max(28, this.scale * 2.08)) return
    // At a distant zoom several cells share one touch target. Prefer an
    // occupied cell over a more distant empty one when inspecting the map.
    if (dist > this.scale * 1.7) {
      for (const { cell } of this.board.cells.values()) {
        const p = this.point(cell)
        if (Math.hypot(at.x - p.x, (at.y - p.y) / sin) < dist) return
      }
    }
    return nearest
  }
  highlight(at?: Point) {
    const c = at ? (this.pick(at)?.cell ?? null) : null
    if ((c && idOf(c)) !== (this.hover && idOf(this.hover))) {
      this.hover = c
      this.drawGrid()
    }
  }

  resize(top: number, bottom: number) {
    const initial = this.layoutTall === undefined
    const tall = innerHeight >= innerWidth
    const flipped = !initial && this.layoutTall !== tall
    const oldRelative = this.scale / this.fitted
    this.layoutTall = tall
    const ratio = Math.min(devicePixelRatio || 1, 2.25, Math.sqrt(2500000 / (innerWidth * innerHeight)))
    // Changing a canvas size immediately clears its contents. Defer it until
    // the next draw, including when Safari collapses the toolbar.
    if (this.width !== innerWidth || this.height !== innerHeight || ratio !== this.ratio) {
      this.needsResize = true
      this.width = innerWidth
      this.height = innerHeight
      this.ratio = ratio
    }
    this.screen = { x: this.width / 2, y: (top + this.height - bottom) * 0.5 }
    // Preserve the user's view through Safari toolbar changes. Rotate the
    // phone with the same relative framing on both sides of the transition.
    if (initial || (this.fullFrame && flipped)) this.home(top, bottom)
    else {
      this.measure(top, bottom)
      if (flipped) this.scale = clamp(oldRelative * this.fitted, this.minZoom, this.maxZoom)
      this.drawGrid()
    }
  }
  private measure(top: number, bottom: number) {
    let l = Infinity,
      r = -Infinity,
      t = Infinity,
      b = -Infinity
    const ca = Math.cos(this.yaw),
      sa = Math.sin(this.yaw)
    for (const cell of this.board.open()) {
      const [x, z] = world(cell)
      const u = x * ca - z * sa,
        v = sin * (z * ca + x * sa)
      l = Math.min(l, u)
      r = Math.max(r, u)
      t = Math.min(t, v)
      b = Math.max(b, v)
    }
    const tall = this.height >= this.width
    const width = this.width - (tall ? 8 : this.height <= 600 ? Math.min(242, this.width * 0.36) : Math.min(190, this.width * 0.22))
    this.fitted = Math.max(1, Math.min(width / (r - l + 3.66), (this.height - top - bottom) / (b - t + 3.48)))
    this.minZoom = this.fitted * 0.92
    this.maxZoom = this.land.art
      ? Math.max(this.fitted * 2.3, Math.min(125, Math.min(this.width, this.height) * 0.24))
      : Math.max(this.fitted * 1.8, Math.min(62, Math.min(this.width, this.height) * 0.119))
    return new Vector3(((l + r) * ca + ((t + b) * sa) / sin) / 2, 0, (((t + b) * ca) / sin - (l + r) * sa) / 2)
  }
  // Rotación libre para recorrer la maqueta sin modificar la orientación de las fichas.
  orbit(delta: number) {
    if (this.rotating) return
    this.az = this.yaw = (this.az + delta) % TAU
    this.changed = true
  }
  resetHeading() {
    this.turnBy = 0
    this.az = this.yaw = 0
    this.drawGrid()
  }
  home(top: number, bottom: number) {
    this.screen = { x: this.width * 0.5, y: (top + this.height - bottom) * 0.5 }
    this.centre.copy(this.measure(top, bottom))
    this.scale = this.fitted
    this.fullFrame = true
    this.drawGrid()
  }
  // Committing and undoing change camera limits only. Zoom and focus stay put.
  refreshLimits(top: number, bottom: number) {
    this.measure(top, bottom)
  }
  get rotating() {
    return this.turnBy !== 0
  }
  rotate(top: number, bottom: number) {
    if (this.rotating) return
    this.turnFrom = this.az
    this.yaw = (mod6(Math.round(this.yaw / (TAU / 6)) + 1) * TAU) / 6
    this.turnBy = (this.yaw - this.az + 2 * TAU) % TAU
    this.turnStart = performance.now()
    this.measure(top, bottom)
    this.fullFrame = false
    this.changed = true
  }
  // Transform one fixed point on the board from the old pinch centre to
  // the new one. Clamp once after both zoom and translation have been applied.
  transform(from: Point, to: Point, factor: number) {
    if (!Number.isFinite(factor) || factor <= 0 || this.rotating) return
    const old = this.scale
    this.scale = clamp(old * factor, Math.min(old, this.minZoom), Math.max(old, this.maxZoom))
    const dx = (from.x - this.screen.x) / old - (to.x - this.screen.x) / this.scale
    const dz = ((from.y - this.screen.y) / old - (to.y - this.screen.y) / this.scale) / sin
    const ca = Math.cos(this.az),
      sa = Math.sin(this.az)
    this.centre.x = clamp(this.centre.x + ca * dx + sa * dz, this.min.x - 2.8, this.max.x + 2.8)
    this.centre.z = clamp(this.centre.z + ca * dz - sa * dx, this.min.z - 2.8, this.max.z + 2.8)
    this.fullFrame = false
    if (this.scale !== old) this.drawGrid()
    this.changed = true
  }
  zoom(factor: number, at: Point = this.screen) {
    this.transform(at, at, factor)
  }
  onScreen(top: number, bottom: number, selected?: Axial | null) {
    const visible = (c: Axial) => {
      const p = this.point(c)
      const margin = this.height <= 600 && this.height < this.width ? Math.min(98, this.width * 0.18) : Math.min(13, this.scale * 1.4)
      const vertical = Math.min(8, this.scale * 1.2)
      return p.x >= margin && p.x <= this.width - margin && p.y >= top + vertical && p.y <= this.height - bottom - vertical
    }
    return selected ? visible(selected) : !this.options.length || this.options.some((o) => o.count >= 0 && visible(o.cell))
  }
  get radius() {
    return R * this.scale
  }
  private last = 0
  private animate = (now: number) => {
    requestAnimationFrame(this.animate)
    this.beforeFrame?.(now)
    const active = this.drop || this.rotating
    if (!active && !this.changed && (this.renderer instanceof Software || !motion || now - this.last < 110)) {
      this.onIdle?.(now)
      return
    }
    if (this.needsResize) {
      this.needsResize = false
      this.renderer.setPixelRatio(this.ratio)
      this.renderer.setSize(this.width, this.height, false)
    }
    if (this.rotating) {
      const t = motion ? clamp((now - this.turnStart) / 295, 0, 1) : 1
      this.az = this.turnFrom + this.turnBy * t * t * (3 - 2 * t)
      if (t >= 1) {
        this.az = this.yaw
        this.turnBy = 0
        this.drawGrid()
      }
    }
    if (this.gridDirty) this.rebuildGrid()
    if (this.drop) {
      const t = clamp((now - this.drop.start) / 310, 0, 1)
      this.drop.g.position.y = 0.86 * (1 - t) ** 3 - 0.07 * Math.sin(Math.PI * t)
      if (t === 1) {
        this.drop = null
        this.renderer.shadowMap.needsUpdate = true
      }
    }
    this.last = now
    this.changed = false
    waterTime(motion ? now / 1000 : 0)
    const cam = this.cam
    cam.position.set(this.centre.x + 110 * Math.sin(this.az) * cos, 110 * sin, this.centre.z + 110 * Math.cos(this.az) * cos)
    cam.lookAt(this.centre)
    cam.left = -this.screen.x / this.scale
    cam.right = (this.width - this.screen.x) / this.scale
    cam.top = this.screen.y / this.scale
    cam.bottom = (this.screen.y - this.height) / this.scale
    cam.updateProjectionMatrix()
    this.renderer.render(this.scene, cam)
    this.afterCamera()
  }
}
