import { PerspectiveCamera, Vector2, Vector3, Raycaster } from 'three'
import type { Point } from '../06-valle/gestos.ts'
import { Gestos } from '../06-valle/gestos.ts'
import { AXIAL_DIRS, axialToWorld, hexDistance, type Axial } from '../../src/shared/hex.ts'

export const MAR = -0.38
export const world = (c: Axial, y = 0) => {
  const [x, z] = axialToWorld(c.q, c.r, 2)
  return new Vector3(x, y, z)
}
export const clamp = (a: number, l: number, r: number) => Math.min(r, Math.max(l, a))
const deg = Math.PI / 180
const cenital = 63 * deg
const borde = AXIAL_DIRS.map((c) => world(c))
const margen = 21
type Pose = { yaw: number; pitch: number; dist: number; x: number; z: number; y: number }
type General = 'map' | 'home'
type Flight = { start: number; from: Pose; to: Pose; plano: number }

export class Camara {
  readonly cam = new PerspectiveCamera(52, 1, 0.095, 700)
  readonly ray = new Raycaster()
  private pose: Pose = { yaw: 0, pitch: cenital, dist: 22, x: 0, y: 0.45, z: 0 }
  private flight: Flight | null = null
  private w = 1
  private h = 1
  private zona = { left: 0, top: 0, right: 1, bottom: 1 }
  private intro = 0
  private plano = 1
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
  get area() {
    return this.zona
  }
  // El primer resize ocurre con el menú oculto. Leemos los márgenes de
  // estilo, que incluyen los insets de iOS, y reservamos también la altura
  // de los objetivos y el botón de confirmar antes de que aparezcan.
  private medirArea() {
    const w = this.w,
      h = this.h
    const compacto = w <= 355 || h <= 680
    const gap = compacto ? 9 : clamp(0.026 * Math.min(w, h), 12, 24)
    const espacio = clamp(0.0155 * h, 9, 16)
    const medir = (selector: string, lado: 'left' | 'top' | 'right' | 'bottom' | 'height', base: number) => {
      const el = typeof document === 'undefined' ? null : document.querySelector(selector)
      return (el && parseFloat(getComputedStyle(el)[lado])) || base
    }
    if (this.sideways) {
      this.intro = 0
      const carta = clamp(0.24 * h, 61, 95)
      const left = medir('header', 'left', gap) + 72
      const right = w - medir('#dock', 'right', gap) - (carta + 12 + espacio + 80)
      const top = medir('#objetivos', 'top', gap) + medir('#objetivos', 'height', clamp(0.08 * h, 24, 32) + 29) + 4
      return { left, top, right, bottom: h }
    }
    const carta = clamp(Math.min(0.263 * w, 0.12 * h), 79, 116)
    const fila = medir('#objetivos', 'height', (compacto ? clamp(0.09 * w, 27, 37) : clamp(0.094 * w, 29, 50)) + 36)
    const controles = clamp(0.06 * Math.min(w, h), 44, 57) + 10
    const inset = medir('header', 'top', gap)
    const top = medir('#objetivos', 'top', inset + (compacto ? 54 : 65)) + fila + 5
    // En pantallas anchas una Celda puede girar debajo del título.
    // Reservar su altura solo en el encuadre inicial, sin mover el pivote.
    this.intro = compacto
      ? inset + 120
      : Math.max(inset + 64, 0.143 * h) +
        (clamp(0.16 * h, 100, 175) * 32) / 148 +
        clamp(0.067 * h, 40, 68) +
        16 +
        1.34 * clamp(0.0175 * h, 13, 17)
    const bottom = h - medir('#dock', 'bottom', gap + 5) - (carta + 12 + espacio + controles)
    return { left: 0, top, right: w, bottom }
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
    return { x: u * c + v * s, z: v * c - u * s }
  }
  private centro(plano: number) {
    const { left, top, right, bottom } = this.zona
    const x = this.w / 2 - (this.sideways ? 56 : 0)
    const horizonte = this.h * (this.h > this.w ? 0.556 : 0.576)
    const y = Math.min(horizonte, bottom - Math.min(80, (bottom - top) / 3))
    return { x: x * (1 - plano) + ((left + right) / 2) * plano, y: y * (1 - plano) + ((top + bottom) / 2) * plano }
  }
  // En el Mapa, centrar la proyección entre los controles. En las vistas
  // panorámicas conservar el horizonte alto de la cordillera y las postales.
  private centrar(plano: number, forzar = false) {
    if (this.plano === plano && !forzar) return
    this.plano = plano
    const { x, y } = this.centro(plano)
    this.cam.setViewOffset(this.w, this.h, this.w / 2 - x, this.h / 2 - y, this.w, this.h)
  }
  resize(w: number, h: number) {
    this.reframing = true
    this.w = w = Math.max(1, w)
    this.h = h = Math.max(1, h)
    this.cam.aspect = w / h
    this.cam.fov = h > w ? 52 : 46
    this.zona = this.medirArea()
    this.centrar(this.plano, true)
    this.max = Math.max(58, this.pose.dist, Math.min(425, (76 * this.focal) / Math.min(w, h)))
    if (this.preset === 'home' || this.preset === 'map') {
      const { yaw, pitch } = this.flight?.to ?? this.pose
      this.encuadrar(this.preset, yaw, pitch)
    }
    if (this.preset === 'port') this.port()
    this.reframing = false
    this.dirty = true
  }
  private go(to: Pose, preset: typeof this.preset = null) {
    this.max = Math.max(this.max, to.dist * 1.1)
    this.preset = preset
    const from = this.pose
    to.yaw = from.yaw + Math.atan2(Math.sin(to.yaw - from.yaw), Math.cos(to.yaw - from.yaw))
    if (this.motion && !this.reframing) this.flight = { from, to, start: performance.now(), plano: this.plano }
    else {
      this.flight = null
      this.pose = to
      this.centrar(this.preset === 'map' ? 1 : 0)
    }
    this.dirty = true
  }
  home() {
    this.encuadrar('home', 0.19, (this.h > this.w ? 15 : 13.3) * deg)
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
  // Distancia mínima en perspectiva para los seis vecinos de cada Celda.
  // También cubre el interior por convexidad, aunque aún no haya fichas.
  private minima(p: Pose, vista: General) {
    const { left, top, right, bottom } = this.zona
    const mapa = vista === 'map'
    const techo = !this.extent.length && mapa ? Math.max(top, this.intro) : top
    // El horizonte de Cordillera desplaza el punto de fuga. Cada extremo
    // dispone de una cantidad distinta de píxeles hasta los controles.
    const centro = this.centro(mapa ? 1 : 0)
    const escala = (px: number) => this.focal / Math.max(20, px - margen)
    const izq = escala(centro.x - left),
      der = escala(right - centro.x)
    const arriba = escala(centro.y - techo),
      abajo = escala(bottom - centro.y)
    const sin = Math.sin(p.pitch),
      cos = Math.cos(p.pitch)
    const sx = Math.sin(p.yaw),
      cx = Math.cos(p.yaw)
    const altura = p.y - MAR
    let dist = mapa ? Math.max(12, (12.85 * this.focal) / this.w) : 13.6
    if (!mapa && this.extent.length <= 1) dist = Math.max(dist, 4.95 * Math.max(izq, der))
    for (const cell of this.extent.length ? this.extent : [{ q: 0, r: 0 }]) {
      const [x, z] = axialToWorld(cell.q, cell.r, 2)
      for (const offset of borde) {
        const dx = x + offset.x - p.x,
          dz = z + offset.z - p.z
        const u = dx * cx - dz * sx
        const v = dx * sx + dz * cx
        const depth = v * cos - altura * sin
        const vertical = v * sin + altura * cos
        dist = Math.max(dist, depth + Math.max(der * u, -izq * u, abajo * vertical, -arriba * vertical))
      }
    }
    return dist
  }
  private encuadrar(vista: General, yaw: number, pitch: number, anterior = 0) {
    const { x, z } = this.bounds(yaw)
    const p = { x, z, y: vista === 'map' ? 0.25 : 0.32, yaw, pitch, dist: anterior }
    p.dist = Math.max(anterior, this.minima(p, vista))
    this.go(p, vista)
  }
  ajustar() {
    if (this.preset !== 'map' && this.preset !== 'home') return
    const p = this.flight?.to ?? this.pose
    if (this.minima(p, this.preset) > p.dist + 1e-5) this.encuadrar(this.preset, p.yaw, p.pitch, p.dist)
  }
  map(cells: Axial[] = this.extent) {
    this.extent = cells
    this.encuadrar('map', 0, cenital)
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
    if (this.preset !== 'map' && this.preset !== 'home') this.preset = null
    this.pose.yaw -= (dx * 3.25) / Math.min(this.w, this.h)
    this.pose.pitch = clamp(this.pose.pitch + (dy * 1.95) / Math.min(this.w, this.h), 7 * deg, 78 * deg)
    // La rotación conserva el pivote y la escala. Sólo alejamos lo que
    // haga falta, sin acercar al pasar de una esquina a la siguiente.
    if (this.preset === 'map' || this.preset === 'home') {
      this.pose.dist = Math.max(this.pose.dist, this.minima(this.pose, this.preset))
      this.max = Math.max(this.max, this.pose.dist)
    }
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
      const { from, to, start, plano } = this.flight
      const t = clamp((now - start) / 580, 0, 1),
        f = t * t * (3 - 2 * t)
      this.centrar(plano * (1 - f) + (this.preset === 'map' ? f : 0))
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
        // Un toque rápido durante el reajuste detiene el viaje justo donde
        // está el dedo, pero las siguientes rotaciones todavía deben encuadrar.
        const ajustando = (this.preset === 'map' && this.plano === 1) || (this.preset === 'home' && this.plano === 0)
        this.flight = null
        if (!ajustando) this.preset = null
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
