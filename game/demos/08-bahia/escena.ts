import {
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  OrthographicCamera,
  PCFShadowMap,
  Raycaster,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { type Axial } from '../../src/shared/hex.ts'
import { type Board, tileOf } from '../05-juego/rules.ts'
import { cornerOf } from '../05-juego/terrain.ts'
import { Landscape, miniature, release } from '../06-valle/paisaje.ts'
import { Software as Tarjetas } from '../06-valle/software.ts'
import { type Point } from '../06-valle/gestos.ts'
import { Software } from './software.ts'
import { Camara, clamp, MAR, world } from './camara.ts'
import { Lago, type Luz } from './lago.ts'
import { FARO, type Pieza } from './isla.ts'
import { terreno } from './terreno.ts'
import { rocas } from './rocas.ts'
import { resolver, type Edificio } from './manzana.ts'
import { Obras } from './obras.ts'
import { puerto } from './puerto.ts'

const amber = new Color(0xffbe53)
const luces = {
  tarde: [0xffdcaa, 3.35, 0xffefeb, 0xffc8a0, 1.74],
  dia: [0xfff3d9, 3.1, 0xe0f3ff, 0xffdac3, 1.88],
  noche: [0x95c6ff, 1.5, 0x9e9fe3, 0x967ec2, 1.06],
}

export function tarjeta(canvas: HTMLCanvasElement, kind: Pieza) {
  const render = new Tarjetas(canvas)
  render.setSize(192, 192)
  const obj = miniature({ def: tileOf(kind, 91), cell: { q: 0, r: 0 }, rot: 0 }, terreno())
  const scene = new Scene(),
    sun = new DirectionalLight()
  scene.add(obj, sun)
  const cam = new OrthographicCamera(-2.22, 2.22, 2.22, -2.22, 0.1, 70)
  const top = kind === 'monte'
  if (top) cam.zoom = 0.71
  if (kind === 'bosque') cam.zoom = 0.91
  cam.updateProjectionMatrix()
  cam.position.set(4.6, top ? 7 : 8, 10)
  cam.lookAt(0, top ? 1.27 : kind === 'bosque' ? 0.29 : 0.08, 0)
  render.render(scene, cam)
  release(obj)
}

function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!gl) return new Software(canvas)
  const r = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  r.shadowMap.enabled = true
  r.shadowMap.type = PCFShadowMap
  r.shadowMap.autoUpdate = false
  r.setClearColor(0, 0)
  return r
}

// Recortar el zócalo a la superficie del lago y enfriar la roca mojada.
function costa(group: Group) {
  const geo = (group.children[1] as Mesh).geometry
  if (geo.userData.costa) return
  geo.userData.costa = true
  const pos = geo.getAttribute('position'),
    color = geo.getAttribute('color')
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i)
    if (y < MAR) pos.setY(i, MAR)
    const k = clamp(-y * 4, 0, 1)
    color.setXYZ(i, color.getX(i) * (1 - 0.35 * k), color.getY(i) + 0.023 * k, color.getZ(i) + 0.045 * k)
  }
  geo.computeBoundingSphere()
}

export class Escena {
  camera = new Camara()
  private scene = new Scene()
  private root = new Group()
  private land = new Landscape()
  private obras = new Obras()
  private selected: Edificio[] = []
  private working = false
  private port = puerto()
  private stones?: Mesh
  private sun = new DirectionalLight()
  private ambient = new HemisphereLight()
  private draw: ReturnType<typeof renderer>
  private agua: Lago
  private fx: CanvasRenderingContext2D
  private lamp: Vector3
  private fires: Vector3[] = []
  private nightWindows = new WeakMap<Mesh, number[]>()
  private ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0))
  private still = matchMedia('(prefers-reduced-motion: reduce)').matches
  private lastFx = -Infinity
  private lastBusy = false
  private w = 1
  private h = 1
  private light: Luz = 'tarde'
  private open: Axial[] = []
  private chosen?: Axial
  private lit = false
  constructor(canvas: HTMLCanvasElement, water: HTMLCanvasElement, overlay: HTMLCanvasElement) {
    this.draw = renderer(canvas)
    this.fx = overlay.getContext('2d')!
    this.agua = new Lago(water)
    this.port.position.x = Math.sqrt(3)
    this.port.userData.cell = FARO
    this.lamp = new Vector3().fromArray(this.port.userData.lamp).add(this.port.position)
    this.land.art = terreno()
    this.root.add(this.land.group, this.port, this.obras.group)
    this.scene.add(this.root, this.sun, this.sun.target, this.ambient)
    const sun = this.sun
    sun.castShadow = true
    sun.shadow.mapSize.setScalar(1536)
    sun.shadow.normalBias = 0.019
    sun.shadow.bias = -0.00026
    sun.shadow.intensity = 0.84
    this.setLight('tarde')
    this.camera.surface = (x, z) => {
      this.ray.ray.origin.set(x, 12, z)
      const close = this.land.group.children.filter((g) => Math.abs(g.position.x - x) < 2 && Math.abs(g.position.z - z) < 2)
      return (
        this.ray.intersectObjects(
          close.map((g) => g.children[0]),
          false,
        )[0]?.point.y ?? MAR
      )
    }
    canvas.addEventListener('webglcontextrestored', () => {
      this.camera.dirty = this.draw.shadowMap.needsUpdate = true
    })
  }
  private windows() {
    // Los cristales ámbar son parte de las mallas de madera ya combinadas.
    this.root.traverse((obj) => {
      if (!(obj instanceof Mesh)) return
      const a = obj.geometry.getAttribute('color')
      if (!a) return
      let glass = this.nightWindows.get(obj)
      if (!glass) {
        glass = []
        for (let i = 0; i < a.count; i++)
          if (Math.abs(a.getX(i) - amber.r) + Math.abs(a.getY(i) - amber.g) + Math.abs(a.getZ(i) - amber.b) < 0.0001)
            glass.push(i, a.getX(i), a.getY(i), a.getZ(i))
        this.nightWindows.set(obj, glass)
      }
      for (let i = 0; i < glass.length; i += 4) {
        if (this.light === 'noche') a.setXYZ(glass[i], 15, 4.7, 0.34)
        else a.setXYZ(glass[i], glass[i + 1], glass[i + 2], glass[i + 3])
      }
      if (glass.length) a.needsUpdate = true
    })
  }
  setLight(m: Luz) {
    this.light = m
    const [col, str, sky, earth, fill] = luces[m]
    this.ambient.color.set(sky)
    this.ambient.groundColor.set(earth)
    this.ambient.intensity = fill
    this.sun.color.set(col)
    this.sun.intensity = str
    this.sun.position.set(-19, m === 'dia' ? 36 : 20, m === 'noche' ? -12 : 11)
    this.windows()
    this.draw.shadowMap.needsUpdate = this.camera.dirty = true
  }
  sync(board: Board, open: Axial[] = [], chosen?: Axial, sector?: number) {
    const casas = resolver(board)
    const edited = casas.find((h) => h.cell.q === chosen?.q && h.cell.r === chosen?.r && sector === h.sector)
    this.selected = edited ? [edited, ...casas.filter((h) => h !== edited && h.esquina === edited.esquina)] : []
    this.land.art = terreno(board, casas)
    this.land.sync(board)
    this.obras.sync(casas, chosen)
    if (this.stones) {
      this.stones.removeFromParent()
      this.stones.geometry.dispose()
      const m = this.stones.material
      if (!Array.isArray(m)) m.dispose()
    }
    this.stones = rocas(board)
    this.root.add(this.stones)
    this.open = open
    this.chosen = edited ? undefined : chosen
    this.fires = this.obras.chimneys
    let size = 12
    for (const { cell } of board.cells.values()) {
      const g = this.land.at(cell)!
      g.userData.cell = cell
      costa(g)
      size = Math.max(size, Math.hypot(g.position.x, g.position.z) + 3)
      for (const v of g.userData.chimneys ?? []) this.fires.push(new Vector3().fromArray(v))
    }
    if (this.light === 'noche') this.windows()
    this.root.updateMatrixWorld(true)
    this.agua.coast(board)
    const sc = this.sun.shadow.camera
    Object.assign(sc, { left: -size, right: size, top: size, bottom: -size, near: 0.15, far: 100 })
    sc.updateProjectionMatrix()
    this.draw.shadowMap.needsUpdate = this.camera.dirty = true
  }
  resize(w: number, h: number) {
    this.w = w
    this.h = h
    this.camera.resize(w, h)
    this.agua.resize(w, h)
    const d = Math.min(2, devicePixelRatio, Math.sqrt(1800000 / (w * h)))
    this.fx.canvas.width = Math.round(w * d)
    this.fx.canvas.height = Math.round(h * d)
    this.fx.setTransform(d, 0, 0, d, 0, 0)
    if (!(this.draw instanceof Software)) {
      this.draw.setPixelRatio(Math.min(2.25, devicePixelRatio, Math.sqrt(2500000 / (w * h))))
      this.draw.setSize(w, h, false)
    }
  }
  zoomCasa() {
    const h = this.selected[0]
    if (!h) return
    const x = this.selected.reduce((acc, e) => acc + e.x, 0) / this.selected.length
    const z = this.selected.reduce((acc, e) => acc + e.z, 0) / this.selected.length
    const cam = this.camera
    // Buscar una vista lateral sin que un techo, un cerro o el faro
    // queden delante de la obra. El giro más corto desempata.
    const base = h.ala ? h.ala.angle + Math.PI / 2 : cam.yaw
    const ray = new Raycaster()
    let best = Infinity,
      yaw = cam.yaw,
      tilt = 29
    for (const pitch of [28, 43, 57])
      for (const offset of [-0.27, 0.27, Math.PI - 0.27, Math.PI + 0.27, -0.84, 0.84, Math.PI - 0.84, Math.PI + 0.84]) {
        const a = base + offset
        const r = (pitch * Math.PI) / 180
        const normal = new Vector3(Math.cos(r) * Math.sin(a), Math.sin(r), Math.cos(r) * Math.cos(a))
        const eye = new Vector3(x, 0.28 + h.pisos * 0.21, z).addScaledVector(normal, 7)
        let cost =
          0.027 * (pitch - 28) +
          0.22 * Math.abs(Math.atan2(Math.sin(a - cam.yaw), Math.cos(a - cam.yaw))) +
          0.24 * Math.abs(Math.sin(offset))
        if (cost >= best) continue
        for (const wing of this.selected) {
          const aim = new Vector3(wing.x, 0.23 + 0.31 * wing.pisos, wing.z)
          ray.set(eye, aim.clone().sub(eye).normalize())
          ray.far = eye.distanceTo(aim)
          const hit = ray.intersectObject(this.root, true)[0]
          if (hit && hit.object.userData.casa?.esquina !== wing.esquina) cost += 2
        }
        if (cost < best) {
          best = cost
          yaw = a
          tilt = pitch
        }
      }
    cam.detail(x, z, h.pisos, yaw, tilt)
  }
  pick(point: Point): { cell: Axial; casa?: Edificio } | undefined {
    const cam = this.camera
    const hit = cam.cast(point).intersectObject(this.root, true)[0]
    if (hit) {
      const cell = hit.object.userData.cell ?? hit.object.parent?.userData.cell
      return cell ? { cell, casa: hit.object.userData.casa } : undefined
    }
    let best: Axial | undefined,
      dist = clamp((cam.focal / cam.distance) * 1.25, 25, 84)
    for (const c of this.open) {
      const p = cam.project(world(c, MAR))
      const d = Math.hypot(p.x - point.x, p.y - point.y)
      if (p.visible && d < dist) {
        dist = d
        best = c
      }
    }
    return best ? { cell: best } : undefined
  }
  frame(time: number) {
    const c = this.camera
    if (c.busy || c.dirty || this.lastBusy) c.update(time)
    const anim = this.obras.tick(time)
    if (anim || this.working) {
      c.dirty = true
      if (!(this.draw instanceof Software) || !anim) this.draw.shadowMap.needsUpdate = true
    }
    this.working = anim
    const busy = c.busy || anim
    const redraw = c.dirty || busy !== this.lastBusy
    if (redraw) {
      this.lastBusy = busy
      const r = this.draw
      const cpu = r instanceof Software
      if (cpu) {
        r.setPixelRatio(Math.min(busy ? 1 : 2, Math.sqrt((busy ? 230000 : 1600000) / (this.w * this.h))))
        r.setSize(this.w, this.h)
      }
      const mirror = !(cpu && busy) && c.tilt < 0.96
      if (mirror) {
        // Reflejar en el plano del lago. Se reutiliza la misma superficie
        // de dibujo, antes de la pasada principal con sombras.
        this.root.scale.y = -1
        this.root.position.y = 2 * MAR
        this.sun.castShadow = false
        r.render(this.scene, c.cam)
        this.agua.capture(r.domElement)
        this.sun.castShadow = true
        this.root.scale.y = 1
        this.root.position.y = 0
      }
      r.render(this.scene, c.cam)
      this.agua.compose(c, this.light, mirror)
      const to = this.lamp.clone().sub(c.cam.position)
      this.ray.set(c.cam.position, to.normalize())
      const block = this.ray.intersectObjects([this.land.group, this.obras.group], true)[0]
      this.lit = !block || block.distance > c.cam.position.distanceTo(this.lamp)
      this.ray.ray.direction.set(0, -1, 0)
      c.dirty = false
    }
    if (this.agua.draw(time, busy)) for (const cell of this.open) this.agua.marker(c, cell, false)
    if (redraw || (!this.still && time - this.lastFx > 48)) {
      this.overlay(this.still ? 0 : time * 0.001)
      this.lastFx = time
    }
  }
  private overlay(t: number) {
    const g = this.fx,
      c = this.camera
    g.clearRect(0, 0, this.w, this.h)
    const night = this.light === 'noche'
    const p = c.project(this.lamp)
    if (p.visible && this.lit) {
      const radius = clamp((c.focal / c.distance) * (night ? 0.88 : 0.44), 6, 90) * (1 + 0.14 * Math.cos(t * 2))
      const glow = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius)
      glow.addColorStop(0, '#fffbe8')
      glow.addColorStop(0.14, '#ffdd7aee')
      glow.addColorStop(0.38, night ? '#ff9d467d' : '#ffb2354d')
      glow.addColorStop(1, '#ff9d4600')
      g.fillStyle = glow
      g.fillRect(p.x - radius, p.y - radius, 2 * radius, 2 * radius)
    }
    g.fillStyle = night ? '#bbc8e6' : '#fff7df'
    for (let i = 0; i < this.fires.length; i++) {
      const v = this.fires[i]
      for (let j = 0; j < 6; j++) {
        const s = (t * 0.26 + i * 0.36 + j / 6) % 1
        const pt = c.project(new Vector3(v.x + s * s * 0.52 + 0.04 * Math.sin(t + i + s * 6), v.y + s * 0.94, v.z + s * 0.15))
        if (!pt.visible) continue
        g.globalAlpha = 0.31 * (1 - s)
        g.beginPath()
        g.arc(pt.x, pt.y, ((0.038 + s * 0.13) * c.focal) / c.distance, 0, Math.PI * 2)
        g.fill()
      }
    }
    g.globalAlpha = 1
    if (this.selected.length) {
      // Un pequeño indicador sobre cada ala muestra hasta dónde llega la obra.
      for (const [i, e] of this.selected.entries()) {
        const y = 0.47 * e.pisos + 0.57 + (e.ala?.torre ? 0.82 : 0) + (e.casa.techo === 'torre' && !e.ala ? 0.66 : 0)
        const p = c.project(new Vector3(e.x, y, e.z))
        if (!p.visible) continue
        const r = i === 0 ? 6 : 3
        const h = p.y - 6 + Math.sin(t * 3) * 1.4
        g.beginPath()
        if (i === 0) {
          g.moveTo(p.x - r, h - r * 0.9)
          g.lineTo(p.x, h + r * 0.28)
          g.lineTo(p.x + r, h - r * 0.9)
          g.closePath()
        } else g.arc(p.x, h, r, 0, 2 * Math.PI)
        g.strokeStyle = '#462412'
        g.lineWidth = 2
        g.lineJoin = 'round'
        g.stroke()
        g.fillStyle = i === 0 ? '#fff6b8' : '#ffcd67'
        g.fill()
      }
    }
    if (this.chosen) {
      const center = world(this.chosen, 0.1)
      g.beginPath()
      for (let i = 0; i < 6; i++) {
        const [x, z] = cornerOf(i, 1.985)
        const pt = c.project(new Vector3(x, 0, z).add(center))
        if (!pt.visible) return
        g.lineTo(pt.x, pt.y)
      }
      g.closePath()
      g.lineJoin = 'round'
      g.lineWidth = 5
      g.strokeStyle = '#402c2850'
      g.stroke()
      g.lineWidth = 2.5
      g.strokeStyle = '#fff1a8'
      g.stroke()
    }
  }
}
