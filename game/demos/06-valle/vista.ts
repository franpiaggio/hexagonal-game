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
import { Landscape, miniature, release, waterTime } from './paisaje.ts'

export const idOf = (c: Axial) => key(c.q, c.r)
const world = (c: Axial) => axialToWorld(c.q, c.r, R)
const TAU = Math.PI * 2
const angle = (54 * Math.PI) / 180
const sin = Math.sin(angle),
  cos = Math.cos(angle)
const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(v, max))
const mats = {
  usable: new MeshBasicMaterial({ color: 0xa6e2d4, side: DoubleSide, transparent: true, opacity: 0.115, depthWrite: false }),
  idle: new MeshBasicMaterial({ color: 0x9ac5c8, side: DoubleSide, transparent: true, opacity: 0.045, depthWrite: false }),
  outlines: new MeshBasicMaterial({ color: 0xc8f2e0, side: DoubleSide, transparent: true, opacity: 0.59, depthWrite: false }),
  unavailable: new MeshBasicMaterial({ color: 0xc2e0d6, side: DoubleSide, transparent: true, opacity: 0.21, depthWrite: false }),
  hover: new MeshBasicMaterial({ color: 0xffdb7d, side: DoubleSide, transparent: true, opacity: 0.44, depthWrite: false }),
  marks: new MeshBasicMaterial({ color: 0xf5ffe6, side: DoubleSide, transparent: true, opacity: 0.86, depthWrite: false }),
  gold: new MeshBasicMaterial({ color: 0xffda77, side: DoubleSide, depthTest: false }),
  bad: new MeshBasicMaterial({ color: 0xff7556, side: DoubleSide, depthTest: false }),
  good: new MeshBasicMaterial({ color: 0x99ff93, side: DoubleSide, depthTest: false }),
  miss: new MeshBasicMaterial({ color: 0xffb765, side: DoubleSide, depthTest: false }),
}
type Paint = keyof typeof mats
function illuminate(scene: Scene, shadows: boolean) {
  const sun = new DirectionalLight('#fff0d8', 2.56)
  const sky = new HemisphereLight('#e2f3ff', '#eddac8', 1.96)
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
        paint === 'marks' ? 5 : paint === 'outlines' ? 3 : paint === 'gold' ? 4 : paint === 'usable' || paint === 'idle' ? 1 : 6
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

type Open = { cell: Axial; rot: number; count: number }
type Point = { x: number; y: number }
export class Vista {
  private renderer: WebGLRenderer | Software
  private scene = new Scene()
  private album = new Scene()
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
  private drop: { g: Group; start: number } | null = null
  private changed = true
  private width = 1
  private height = 1
  private afterCamera: () => void
  private fullFrame = true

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
    this.small.position.set(0, 9, 8)
    this.small.lookAt(0, 0.025, 0)
    canvas.addEventListener('webglcontextrestored', () => {
      this.renderer.shadowMap.needsUpdate = true
      this.changed = true
    })
    requestAnimationFrame(this.animate)
  }

  setBoard(board: Board, added?: Axial) {
    if (this.drop) this.drop.g.position.y = 0
    this.drop = null
    this.hideRegion()
    this.board = board
    this.land.sync(board)
    release(this.shade)
    this.shade.add(backdrop(board))
    this.scene.add(this.shade)
    const { min, max } = this.land.bounds()
    const target = min.clone().lerp(max, 0.5)
    const size = Math.max(14, min.distanceTo(max) * 0.54 + 3)
    this.sun.target.position.copy(target)
    this.sun.position.copy(target).add(new Vector3(-0.68, 1, 0.45).multiplyScalar(size * 1.7))
    Object.assign(this.sun.shadow.camera, { top: size, bottom: -size, left: -size, right: size, far: size * 5 })
    this.sun.shadow.camera.updateProjectionMatrix()
    if (added && motion) this.drop = { g: this.land.at(added)!, start: performance.now() }
    this.renderer.shadowMap.needsUpdate = true
    this.changed = true
  }
  // The cards use the same meshes, lighting, and camera heading as the board.
  card(def: TileDef, rot: number, dest: HTMLCanvasElement) {
    const id = [def.id, def.kind, rot, this.yaw].join('/')
    let snap = this.cache.get(id)
    if (!snap) {
      const tile = miniature({ cell: { q: 0, r: 0 }, def, rot: 0 })
      tile.rotation.y = (rot * Math.PI) / 3 - this.yaw
      this.album.add(tile)
      const high = def.edges.includes('montana')
      this.small.zoom = high ? 0.77 : 1
      this.small.position.y = high ? 9.65 : 9
      this.small.lookAt(0, high ? 0.5 : 0.03, 0)
      this.small.updateProjectionMatrix()
      const px = 220
      const size = px / this.renderer.getPixelRatio()
      this.renderer.setViewport(0, 0, size, size)
      const dirty = this.renderer.shadowMap.needsUpdate
      this.renderer.shadowMap.needsUpdate = false
      this.renderer.render(this.album, this.small)
      this.renderer.shadowMap.needsUpdate = dirty
      const canvas = this.renderer.domElement
      snap = document.createElement('canvas')
      snap.width = snap.height = px
      snap.getContext('2d')!.drawImage(canvas, 0, canvas.height - px, px, px, 0, 0, px, px)
      release(tile)
      this.renderer.setViewport(0, 0, this.width, this.height)
      if (this.cache.size > 16) this.cache.delete(this.cache.keys().next().value!)
      this.cache.set(id, snap)
      this.changed = true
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
    this.options = []
    this.hover = null
    if (def)
      for (const cell of this.board.open()) {
        const o = { cell, rot: 0, count: -1 }
        for (let i = 0; i < 6; i++) {
          const fit = this.board.fit(def, i, cell)
          if (!fit.valid) continue
          const n = fit.edges.filter((e) => e === 'match').length
          if (n > o.count) {
            o.rot = i
            o.count = n
          }
        }
        this.options.push(o)
      }
    this.drawGrid()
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
    const ink = new Ink()
    const w = clamp(1.24 / this.scale, 0.014, 0.14)
    for (const opt of this.options) {
      const c = opt.cell,
        [x, z] = world(c)
      const active = this.cursor && idOf(c) === idOf(this.cursor)
      const pointed = this.hover && idOf(c) === idOf(this.hover)
      const valid = opt.count >= 0
      const outer = R - 0.05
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
          ink.strip(pointed ? 'hover' : valid ? 'usable' : 'idle', x, z, k, outer, 0, -0.095)
          ink.strip(valid ? 'outlines' : 'unavailable', x, z, k, outer, outer - w, -0.08)
        }
      }
      if (valid && !active) {
        const l = clamp((opt.count > 1 ? 7.8 : 6.25) / this.scale, 0.17, 0.375),
          t = l * 0.155
        ink.quad('marks', [x - l, z - t], [x + l, z - t], [x + l, z + t], [x - l, z + t], -0.05)
        ink.quad('marks', [x - t, z - l / sin], [x + t, z - l / sin], [x + t, z + l / sin], [x - t, z + l / sin], -0.05)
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
    const p = this.projected(x - this.centre.x, z - this.centre.z)
    return { x: this.screen.x + p.x * this.scale, y: this.screen.y + p.y * this.scale }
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
    return dist <= Math.max(22, this.scale * 2.03) ? nearest : undefined
  }
  highlight(at?: Point) {
    const c = at ? (this.pick(at)?.cell ?? null) : null
    if ((c && idOf(c)) !== (this.hover && idOf(this.hover))) {
      this.hover = c
      this.drawGrid()
    }
  }

  resize(top: number, bottom: number) {
    this.width = innerWidth
    this.height = innerHeight
    const ratio = Math.min(devicePixelRatio || 1, 2.5, Math.sqrt(3000000 / (innerWidth * innerHeight)))
    this.renderer.setPixelRatio(ratio)
    this.renderer.setSize(this.width, this.height, false)
    this.home(top, bottom)
  }
  home(top: number, bottom: number) {
    this.screen = { x: this.width / 2, y: (top + this.height - bottom) * 0.5 }
    const prev = this.az
    this.az = this.yaw
    let l = Infinity,
      r = -Infinity,
      t = Infinity,
      b = -Infinity
    for (const cell of this.board.open()) {
      const p = this.projected(...world(cell))
      l = Math.min(l, p.x)
      r = Math.max(r, p.x)
      t = Math.min(t, p.y)
      b = Math.max(b, p.y)
    }
    const tall = this.height > this.width
    const width = this.width - (tall ? 6 : Math.min(this.width * 0.28, 250))
    const height = this.height - top - bottom
    this.fitted = Math.max(1, Math.min(width / (r - l + 3.78), height / (b - t + 3.5)))
    this.scale = this.fitted
    this.centre.set(0, 0, 0)
    this.move(-(l + r) * 0.5 * this.scale, -(t + b) * 0.5 * this.scale)
    this.fullFrame = true
    this.az = prev
    this.drawGrid()
  }
  rotate(top: number, bottom: number) {
    this.yaw = (mod6(Math.round(this.yaw / (TAU / 6)) + 1) * TAU) / 6
    if (this.fullFrame) this.home(top, bottom)
    this.changed = true
  }
  move(dx: number, dy: number) {
    this.centre.x -= (Math.cos(this.az) * dx + (Math.sin(this.az) * dy) / sin) / this.scale
    this.centre.z -= ((Math.cos(this.az) * dy) / sin - Math.sin(this.az) * dx) / this.scale
    const { min, max } = this.land.bounds()
    this.centre.x = clamp(this.centre.x, min.x - 4, max.x + 4)
    this.centre.z = clamp(this.centre.z, min.z - 4, max.z + 4)
    this.fullFrame = false
    this.changed = true
  }
  zoom(factor: number, at: Point = this.screen) {
    const old = this.scale
    this.scale = clamp(old * factor, this.fitted * 0.75, Math.max(72, this.fitted * 3.6))
    this.move((at.x - this.screen.x) * (1 - this.scale / old), (at.y - this.screen.y) * (1 - this.scale / old))
    this.drawGrid()
  }
  reveal(c: Axial, top: number, bottom: number) {
    if (this.fullFrame) return
    const p = this.point(c)
    const radius = Math.min(this.scale * 2.3, this.width * 0.33, (this.height - top - bottom) * 0.4)
    const x = clamp(p.x, radius, this.width - radius)
    const y = clamp(p.y, top + radius, this.height - bottom - radius)
    if (x !== p.x || y !== p.y) this.move(x - p.x, y - p.y)
  }
  refit(top: number, bottom: number) {
    if (!this.fullFrame && this.options.length) {
      const visible = this.options.some((o) => {
        const p = this.point(o.cell)
        return o.count >= 0 && p.x > 23 && p.x < this.width - 23 && p.y > top + 20 && p.y < this.height - bottom - 20
      })
      if (!visible) this.fullFrame = true
    }
    if (this.fullFrame) this.home(top, bottom)
  }
  get radius() {
    return R * this.scale
  }
  private last = 0
  private animate = (now: number) => {
    requestAnimationFrame(this.animate)
    const da = Math.atan2(Math.sin(this.yaw - this.az), Math.cos(this.yaw - this.az))
    const active = this.drop || Math.abs(da) > 0.001
    if (!active && !this.changed && (this.renderer instanceof Software || !motion || now - this.last < 83)) return
    if (Math.abs(da) > 0.001) {
      this.az = motion && Math.abs(da) > 0.005 ? this.az + da * Math.min(1, 0.016 * (now - this.last)) : this.yaw
    }
    if (this.drop) {
      const t = Math.min(1, (now - this.drop.start) / 310)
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
