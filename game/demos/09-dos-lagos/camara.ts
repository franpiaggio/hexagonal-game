import { PerspectiveCamera, Vector2, Vector3, Raycaster } from 'three'
import type { Point } from '../06-valle/gestos.ts'
import { Gestos } from '../06-valle/gestos.ts'
import { axialToWorld, type Axial } from '../../src/shared/hex.ts'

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
  readonly cam = new PerspectiveCamera(52, 1, 0.095, 400)
  readonly ray = new Raycaster()
  private pose: Pose = { yaw: 0.31, pitch: 0.31, dist: 22, x: 0, y: 0.45, z: 0 }
  private flight: Flight | null = null
  private w = 1
  private h = 1
  private motion = typeof matchMedia === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches
  private max = 68
  private preset: 'port' | 'map' | 'home' | null = 'home'
  private extent: Axial[] = []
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
  private start(): Pose {
    const tall = this.h > this.w
    return {
      x: tall ? -0.39 : 0,
      y: 0.44,
      z: 0.05,
      dist: clamp((this.h / this.w) * 8.38, 13.7, 21.8),
      yaw: 0.19,
      pitch: (tall ? 15 : 13.5) * deg,
    }
  }
  resize(w: number, h: number) {
    this.reframing = true
    this.w = w
    this.h = h
    this.cam.aspect = w / h
    this.cam.fov = h > w ? 52 : 46
    this.cam.setViewOffset(w, h, w > h && h <= 550 ? Math.min(w * 0.075, 46) : 0, -(h > w ? 0.056 : 0.076) * h, w, h)
    this.cam.updateProjectionMatrix()
    if (this.preset === 'home') this.home()
    if (this.preset === 'map') this.map(this.extent)
    if (this.preset === 'port') this.port()
    this.reframing = false
    this.dirty = true
  }
  private go(to: Pose, preset: typeof this.preset = null) {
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
    this.go({ x: -0.22, z: 0.1, y: 0.84, yaw: -0.29, dist: this.w < this.h ? 9.7 : 7.1, pitch: 11 * deg }, 'port')
  }
  map(cells: Axial[]) {
    this.extent = cells
    const points = cells.map((c) => world(c))
    const xs = points.map((v) => v.x),
      zs = points.map((v) => v.z)
    const left = Math.min(...xs),
      right = Math.max(...xs),
      front = Math.max(...zs),
      back = Math.min(...zs)
    const sideways = this.w > this.h && this.h <= 550
    const width = this.w - (sideways ? 240 : 26)
    const height = this.h - (sideways ? 56 : Math.min(300, this.h * 0.39))
    const span = Math.max(
      ((right - left + (sideways ? 4 : 3.7)) * this.focal) / Math.max(width, 190),
      ((front - back + 3.8) * this.focal) / height,
    )
    const dist = Math.max(11, span + (front - back + 4) * (sideways ? 0.12 : 0.065))
    this.max = Math.max(this.max, dist * 1.1)
    this.go(
      { x: (left + right) / 2, z: (front + back) / 2 + dist * (sideways ? 0.032 : 0.09), y: 0.24, yaw: 0, pitch: 68 * deg, dist },
      'map',
    )
  }
  detail(x: number, z: number, floors: number, yaw: number, tilt: number) {
    this.go({ x, z, y: 0.28 + floors * 0.21, yaw, pitch: tilt * deg, dist: this.h > this.w ? 7.3 : 6.6 })
  }
  focus(c: Axial) {
    const v = world(c)
    this.go({ ...this.pose, x: v.x, z: v.z, y: 0.65, dist: this.h > this.w ? 9 : 7.5, pitch: 31 * deg })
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
      p.x = clamp(p.x + shift.x, -10, 10)
      p.z = clamp(p.z + shift.z, -12, 5)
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
