import { PerspectiveCamera, Vector2, Vector3, Raycaster } from 'three'
import type { Point } from '../06-valle/gestos.ts'
import { Gestos } from '../06-valle/gestos.ts'
import { axialToWorld, hexDistance, type Axial } from '../../src/shared/hex.ts'

export const MAR = -0.38
export const world = (c: Axial, y = 0) => {
  const [x, z] = axialToWorld(c.q, c.r, 2)
  return new Vector3(x, y, z)
}
export const clamp = (a: number, l: number, r: number) => Math.min(r, Math.max(l, a))
const deg = Math.PI / 180
type Pose = { yaw: number; pitch: number; dist: number; x: number; z: number; y: number }
type Flight = { start: number; from: Pose; to: Pose }

export class Camara {
  readonly cam = new PerspectiveCamera(52, 1, 0.095, 700)
  readonly ray = new Raycaster()
  private pose: Pose = { yaw: 0.31, pitch: 0.31, dist: 22, x: 0, y: 0.45, z: 0 }
  private flight: Flight | null = null
  private w = 1
  private h = 1
  private motion = typeof matchMedia === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches
  private max = 68
  private preset: 'port' | 'map' | 'home' | null = 'map'
  private extent: Axial[] = []
  private towns: Axial[] = []
  private reframing = false
  private dragging = false
  private moved = false
  dirty = true
  surface?: (x: number, z: number) => number
  get currentView() {
    return this.preset
  }
  get busy() {
    return !!this.flight || this.dragging
  }
  get distance() {
    return this.pose.dist
  }
  get yaw() {
    return this.pose.yaw
  }
  get tilt() {
    return this.pose.pitch
  }
  get focal() {
    return (this.h * this.cam.projectionMatrix.elements[5]) / 2
  }
  get horizon() {
    return (
      (1 + this.cam.projectionMatrix.elements[9]) * 0.5 * this.h -
      this.focal * Math.tan(Math.asin(-this.cam.getWorldDirection(new Vector3()).y))
    )
  }
  // Una modificación de la grilla solo cambia el próximo encuadre pedido.
  // No interrumpe el desplazamiento ni dispara un viaje durante una obra.
  setCells(cells: Axial[], towns: Axial[] = []) {
    this.extent = cells
    this.towns = towns
  }
  private get sideways() {
    return this.w > this.h && this.h <= 550
  }
  // Centrar la silueta en los ejes de la vista. Con la cámara girada el
  // punto medio de las coordenadas del mundo puede caer lejos del pueblo.
  private bounds(yaw: number) {
    const points = this.extent.length ? this.extent.map((c) => world(c)) : [new Vector3()]
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    const us = points.map((p) => p.x * c - p.z * s),
      vs = points.map((p) => p.x * s + p.z * c)
    const u = (Math.max(...us) + Math.min(...us)) / 2,
      v = (Math.max(...vs) + Math.min(...vs)) / 2
    return { x: u * c + v * s, z: v * c - u * s, points: us.map((a, i) => ({ u: a - u, v: vs[i] - v })) }
  }
  private start(): Pose {
    const tall = this.h > this.w
    const yaw = 0.19,
      pitch = (tall ? 15 : 13.3) * deg
    const { x, z, points } = this.bounds(yaw)
    const y = 0.32,
      margin = this.extent.length <= 1 ? 4.95 : 2.26
    const half = Math.max(90, this.w * 0.5 - (this.sideways ? 99 : 21))
    const low = this.h * (this.sideways ? 0.34 : tall ? 0.19 : 0.16)
    const sin = Math.sin(pitch),
      cos = Math.cos(pitch)
    let dist = 13.6
    for (const { u, v } of points) {
      // El borde más cercano parece mayor. Comprobarlo en perspectiva.
      const depth = v * cos
      const side = Math.abs(u) + margin
      const ground = (v + margin) * sin + (y - MAR) * cos
      dist = Math.max(dist, depth + 0.35 + (this.focal * side) / half, depth + margin * cos + (this.focal * ground) / low)
    }
    return { x, z, y, dist, yaw, pitch }
  }
  resize(w: number, h: number) {
    this.reframing = true
    this.w = w = Math.max(1, w)
    this.h = h = Math.max(1, h)
    this.cam.aspect = w / h
    this.cam.fov = h > w ? 52 : 46
    this.cam.setViewOffset(w, h, this.sideways ? 56 : 0, -(h > w ? 0.056 : 0.076) * h, w, h)
    this.cam.updateProjectionMatrix()
    this.max = Math.max(58, this.pose.dist, Math.min(425, (76 * this.focal) / Math.min(w, h)))
    if (this.preset === 'home') this.home()
    if (this.preset === 'map') this.map(this.extent)
    if (this.preset === 'port') this.port()
    this.reframing = false
    this.dirty = true
  }
  private go(to: Pose, preset: typeof this.preset = null) {
    this.max = Math.max(this.max, to.dist * 1.1)
    this.preset = preset
    const from = this.pose
    to.yaw = from.yaw + Math.atan2(Math.sin(to.yaw - from.yaw), Math.cos(to.yaw - from.yaw))
    if (this.motion && !this.reframing) this.flight = { from, to, start: performance.now() }
    else {
      this.flight = null
      this.pose = to
    }
    this.dirty = true
  }
  home() {
    this.go(this.start(), 'home')
  }
  port() {
    if (!this.extent.length) return this.home()
    const candidates = this.towns.length ? this.towns : this.extent
    const center = this.bounds(0)
    let best = -Infinity,
      target = world(candidates[0])
    for (const c of candidates) {
      const p = world(c)
      const near = candidates.reduce((sum, b) => sum + Math.max(0, 3 - hexDistance(c, b)), 0)
      const score = near - 0.01 * Math.hypot(p.x - center.x, p.z - center.z)
      if (score > best) {
        target = p
        best = score
      }
    }
    // Acercarse desde la orilla más despejada. Si hay otras Celdas
    // delante, subir la mirada para no quedar detrás de un techo.
    const vecinos = this.extent.map((c) => world(c).sub(target)).filter((v) => v.lengthSq() > 0.1 && v.lengthSq() < 63)
    let yaw = -0.29,
      costo = Infinity
    for (let i = 0; i < 12; i++) {
      const a = -0.29 + (i * Math.PI) / 6,
        si = Math.sin(a),
        co = Math.cos(a)
      let obstruccion = 0.04 * (1 - Math.cos(a + 0.29))
      for (const v of vecinos) {
        const delante = v.x * si + v.z * co
        if (delante > 0) obstruccion += Math.max(0, 2.3 - Math.abs(v.x * co - v.z * si)) / delante
      }
      if (obstruccion < costo) {
        costo = obstruccion
        yaw = a
      }
    }
    const pitch = (20 + Math.min(18, costo * 15)) * deg
    this.go(
      { x: target.x, z: target.z, y: this.lookHeight(target), yaw, dist: Math.max(7.4, (4.8 * this.focal) / this.w), pitch },
      'port',
    )
  }
  private lookHeight(v: Vector3) {
    return Math.max(0.65, 0.5 * (this.surface?.(v.x, v.z) ?? 0))
  }
  // En vista de Mapa sólo alejamos si ya no entran los bordes jugables.
  // Cuando el jugador mueve la cámara, el encuadre queda bajo su control.
  ajustar() {
    if (this.preset !== 'map') return
    const d = this.sideways ? 150 : 15
    const fuera = this.extent.some((cell) => {
      const p = this.project(world(cell))
      const margen = Math.min(100, (3.8 * this.focal) / this.distance)
      return (
        !p.visible ||
        p.x < margen + 8 ||
        p.x > this.w - margen - d ||
        p.y < margen + (this.sideways ? 5 : 83) ||
        p.y > this.h - margen - (this.sideways ? 8 : Math.min(184, this.h * 0.24))
      )
    })
    if (fuera) this.map()
  }
  map(cells: Axial[] = this.extent) {
    this.extent = cells
    const { x, z, points } = this.bounds(0)
    const pitch = 63 * deg,
      si = Math.sin(pitch),
      co = Math.cos(pitch)
    // Reservar el espacio de los controles y las seis Celdas donde puede
    // continuar la construcción. La grilla vacía usa el origen sin NaN.
    const half = Math.max(95, this.w / 2 - (this.sideways ? 156 : 20))
    const top = this.sideways ? 26 : Math.min(138, this.h * 0.19)
    const bottom = this.h - (this.sideways ? 23 : Math.min(224, this.h * 0.28))
    const mid = (bottom + top) / 2
    const base = ((1 + this.cam.projectionMatrix.elements[9]) * this.h) / 2
    const margin = Math.max(64, (bottom - top) / 2 - 17)
    const slope = (base - mid) / this.focal
    // Corrimiento del objetivo sobre el plano horizontal para situar el
    // Mapa en el centro útil sin modificar la proyección durante el vuelo.
    const shift = slope / (si - slope * co)
    const scale = 1 + shift * co
    const y = 0.25
    let dist = Math.max(12, (12.85 * this.focal) / this.w)
    for (const { u, v } of points) {
      const front = (v + 3.49) * co
      const side = ((Math.abs(u) + 3.49) * this.focal) / half
      const vertical = (((Math.abs(v) + 3.49) * Math.abs(si - slope * co) + 0.68 * Math.abs(co + slope * si)) * this.focal) / margin
      dist = Math.max(dist, (front + 0.17 + Math.max(side, vertical)) / scale)
    }
    this.go({ x, z: z + dist * shift, y, yaw: 0, pitch, dist }, 'map')
  }
  detail(x: number, z: number, floors: number, yaw: number, tilt: number) {
    this.go({ x, z, y: 0.28 + floors * 0.21, yaw, pitch: tilt * deg, dist: this.h > this.w ? 7.3 : 6.6 })
  }
  focus(c: Axial) {
    const v = world(c)
    this.go({
      ...this.pose,
      x: v.x,
      z: v.z,
      y: this.lookHeight(v),
      dist: Math.max(7.5, (4.65 * this.focal) / this.w),
      pitch: 31 * deg,
    })
  }
  orbit(dx: number, dy: number) {
    this.flight = null
    this.preset = null
    this.pose.yaw -= (dx * 3.25) / Math.min(this.w, this.h)
    this.pose.pitch = clamp(this.pose.pitch + (dy * 1.95) / Math.min(this.w, this.h), 7 * deg, 78 * deg)
    this.dirty = true
  }
  cast(p: Point) {
    this.ray.setFromCamera(new Vector2((p.x / this.w) * 2 - 1, 1 - (p.y / this.h) * 2), this.cam)
    return this.ray
  }
  plane(p: Point, y = 0) {
    const { direction, origin } = this.cast(p).ray
    if (direction.y > -0.05) return null
    const t = (y - origin.y) / direction.y
    if (t > this.pose.dist * 2.3) return null
    return origin.clone().addScaledVector(direction, t)
  }
  project(v: Vector3) {
    const clip = v.clone().project(this.cam)
    return { x: ((clip.x + 1) * this.w) / 2, y: ((1 - clip.y) * this.h) / 2, visible: clip.z > -1 && clip.z < 1 }
  }
  // Use two intersections with the same horizontal plane to keep the point
  // under the pinch midpoint fixed. Never extrapolate a ray across the horizon.
  pan(from: Point, to: Point, zoom: number) {
    this.flight = null
    this.preset = null
    this.update()
    const p = this.pose
    const start = this.plane(from, p.y)
    const d = p.dist
    p.dist = clamp(p.dist / zoom, 4.4, this.max)
    this.update()
    const end = this.plane(to, p.y)
    if (start && end) {
      const maxMove = ((Math.hypot(from.x - to.x, from.y - to.y) * d) / this.focal) * 3.5 + Math.abs(d - p.dist) * 2.3
      const shift = start.sub(end).clampLength(0, maxMove)
      p.x = clamp(p.x + shift.x, -34, 34)
      p.z = clamp(p.z + shift.z, -34, 34)
    }
    this.dirty = true
  }
  update(now = performance.now()) {
    if (this.flight) {
      const { from, to, start } = this.flight
      const t = clamp((now - start) / 580, 0, 1),
        f = t * t * (3 - 2 * t)
      this.pose = { ...from }
      for (const k of Object.keys(to) as (keyof Pose)[]) this.pose[k] = from[k] + (to[k] - from[k]) * f
      if (t === 1) this.flight = null
      this.dirty = true
    }
    const { x, y, z, dist, pitch, yaw } = this.pose
    const reach = dist * Math.cos(pitch)
    const pos = this.cam.position
    pos.set(x + reach * Math.sin(yaw), y + dist * Math.sin(pitch), z + reach * Math.cos(yaw))
    if (pos.y < 5 && this.surface) pos.y = Math.max(pos.y, this.surface(pos.x, pos.z) + 0.65)
    this.cam.lookAt(x, y, z)
    this.cam.updateMatrixWorld(true)
  }

  bind(el: HTMLCanvasElement, tap: (p: Point) => void) {
    const fingers = new Gestos()
    const point = (e: PointerEvent) => ({ x: e.clientX, y: e.clientY })
    let pan = false,
      queued = false
    const flush = () => {
      queued = false
      const step = fingers.sample()
      if (!step) return
      this.dragging = true
      this.moved = true
      if (pan || fingers.count === 2) this.pan(step.from, step.to, step.factor)
      else this.orbit(step.to.x - step.from.x, step.to.y - step.from.y)
    }
    const down = (e: PointerEvent) => {
      if (queued) flush()
      if (!fingers.active) {
        pan = e.button === 2 || e.shiftKey
        this.moved = false
      }
      if (this.flight) {
        this.flight = null
        this.preset = null
      }
      el.setPointerCapture(e.pointerId)
      fingers.down(e.pointerId, point(e), e.pointerType !== 'mouse')
    }
    el.onpointerdown = down
    document.addEventListener(
      'pointerdown',
      (e) => {
        if (fingers.active && e.target !== el && e.pointerType === 'touch') {
          e.preventDefault()
          e.stopPropagation()
          down(e)
        }
      },
      true,
    )
    el.onpointermove = (e) => {
      if (!fingers.move(e.pointerId, point(e)) || queued) return
      queued = true
      requestAnimationFrame(() => {
        if (queued) flush()
      })
    }
    el.onpointerup =
      el.onpointercancel =
      el.onlostpointercapture =
        (e) => {
          if (queued) flush()
          const click = fingers.up(e.pointerId, point(e), e.type !== 'pointerup')
          if (!fingers.active) {
            this.dragging = false
            this.dirty = true
          }
          if (click && !this.moved && !pan) tap(point(e))
        }
    el.oncontextmenu = (e) => e.preventDefault()
    el.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false })
    el.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault()
        if (fingers.active) return
        const factor = Math.exp(clamp(-e.deltaY * (e.deltaMode === 1 ? 0.029 : 0.0018), -0.26, 0.26))
        this.pan({ x: e.clientX, y: e.clientY }, { x: e.clientX, y: e.clientY }, factor)
      },
      { passive: false },
    )
    const cancel = () => {
      fingers.cancel()
      queued = false
      this.dragging = false
      this.dirty = true
    }
    addEventListener('blur', cancel)
    addEventListener('resize', cancel)
    document.addEventListener(
      'click',
      (e) => {
        if (fingers.active) {
          e.preventDefault()
          e.stopImmediatePropagation()
        }
      },
      true,
    )
  }
}
