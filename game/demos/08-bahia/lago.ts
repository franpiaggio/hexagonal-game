import { Vector3 } from 'three'
import { createRng } from '../../src/shared/random.ts'
import { Camara, clamp, MAR, world } from './camara.ts'
import { Horizonte } from './horizonte.ts'
import type { Axial } from '../../src/shared/hex.ts'
import { neighbor } from '../../src/shared/hex.ts'
import type { Board } from '../05-juego/rules.ts'
import { cornerOf } from '../05-juego/terrain.ts'

export type Luz = 'tarde' | 'dia' | 'noche'
const colores = {
  tarde: ['#fbb68b', '#74a3ae', '#267d89', '#114757', '#ffedac', '#ffe0ac'],
  dia: ['#a4dbdd', '#52b5c1', '#198e9a', '#0d536d', '#ecffff', '#c7fdff'],
  noche: ['#786486', '#345173', '#19344d', '#0e1e33', '#b6dff4', '#a2cbe7'],
}
const rng = createRng(7131)
const waves = Array.from({ length: 1120 }, () => ({ x: rng(), y: rng(), a: rng() * 6.28, s: rng() * 0.8 + 0.6, l: rng() ** 2 }))
type Line = [Vector3, Vector3]
const scratch = () => document.createElement('canvas')
export class Lago {
  private ctx: CanvasRenderingContext2D
  private sky = new Horizonte()
  private paper = scratch()
  private hills = scratch()
  private mirror = scratch()
  private shore: Line[] = []
  private width = 1
  private height = 1
  private scale = 1
  private horizon = 0
  private sun = 0
  private mood: Luz = 'tarde'
  private last = -Infinity
  private staticView = matchMedia('(prefers-reduced-motion: reduce)').matches
  constructor(canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!
  }
  resize(w: number, h: number) {
    this.width = w
    this.height = h
    const s = (this.scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1900000 / (w * h))))
    for (const c of [this.ctx.canvas, this.paper, this.hills]) {
      c.width = Math.round(w * s)
      c.height = Math.round(h * s)
      c.getContext('2d')!.setTransform(s, 0, 0, s, 0, 0)
    }
    this.mirror.width = Math.round(w * 0.74)
    this.mirror.height = Math.round(h * 0.74)
  }
  coast(board: Board) {
    this.shore = []
    for (const { cell } of board.cells.values()) {
      const center = world(cell, MAR)
      const point = (i: number) => {
        const [x, z] = cornerOf(i, 2.03)
        return center.clone().add(new Vector3(x, 0, z))
      }
      for (let k = 0; k < 6; k++) if (!board.get(neighbor(cell, k))) this.shore.push([point(k - 1), point(k)])
    }
  }
  capture(canvas: HTMLCanvasElement) {
    const c = this.mirror.getContext('2d')!
    c.clearRect(0, 0, this.mirror.width, this.mirror.height)
    c.drawImage(canvas, 0, 0, this.mirror.width, this.mirror.height)
  }
  compose(c: Camara, mood: Luz, mirror: boolean) {
    const w = this.width,
      h = this.height,
      ctx = this.paper.getContext('2d')!
    this.mood = mood
    const colors = colores[mood]
    const horizon = (this.horizon = c.horizon)
    const sun = c.project(new Vector3(Math.sin(-0.44) * 190, 0, -Math.cos(-0.44) * 190).add(c.cam.position))
    this.sun = sun.visible ? sun.x : -w * 3
    if (horizon > 0) {
      this.sky.draw(this.hills.getContext('2d')!, c.cam, w, h, mood)
      ctx.drawImage(this.hills, 0, 0, w, h)
    }
    const depth = h - horizon
    const fill = ctx.createLinearGradient(0, horizon, 0, h)
    for (let i = 0; i < 4; i++) fill.addColorStop([0, 0.165, 0.55, 1][i], colors[i])
    ctx.fillStyle = fill
    ctx.fillRect(0, Math.max(0, horizon - 1), w, h)
    // Las montañas lejanas y el sol se reflejan en el plano del agua.
    if (horizon > 0) {
      ctx.save()
      ctx.translate(0, 2 * horizon)
      ctx.scale(1, -1)
      const area = Math.min(horizon, depth * 0.61)
      const rows = 40
      for (let j = 0; j < rows; j++) {
        const y = horizon - ((j + 1) * area) / rows
        ctx.globalAlpha = 0.38 * Math.pow(1 - j / rows, 1.12)
        ctx.drawImage(this.hills, 0, y * this.scale, w * this.scale, (area / rows + 0.2) * this.scale, 0, y, w, area / rows + 0.2)
      }
      ctx.restore()
    }
    const beam = ctx.createLinearGradient(this.sun - w * 0.21, 0, this.sun + w * 0.21, 0)
    const tint = colors[4]
    beam.addColorStop(0, tint + '00')
    beam.addColorStop(0.46, tint + '65')
    beam.addColorStop(0.54, tint + '65')
    beam.addColorStop(1, tint + '00')
    ctx.fillStyle = beam
    for (let i = 0; i < 72; i++) {
      ctx.globalAlpha = clamp((horizon / h) * 4, 0, 1) * (1 - i / 72) ** 1.3
      const start = Math.round(horizon + (i * depth) / 72)
      ctx.fillRect(0, start, w, Math.round(horizon + ((i + 1) * depth) / 72) - start)
    }
    ctx.globalAlpha = 1
    if (mirror) {
      ctx.globalAlpha = mood === 'noche' ? 0.54 : 0.42
      ctx.drawImage(this.mirror, 0, 0, w, h)
      ctx.globalAlpha = 1
    }
    ctx.lineCap = 'round'
    ctx.beginPath()
    for (const [v1, v2] of this.shore) {
      const a = c.project(v1),
        b = c.project(v2)
      if (a.visible && b.visible) {
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
      }
    }
    for (const [thick, alpha] of [
      [0.55, 0.11],
      [0.24, 0.18],
      [0.052, 0.57],
    ]) {
      ctx.lineWidth = clamp((c.focal / c.distance) * thick, 1, 33)
      ctx.globalAlpha = alpha
      ctx.strokeStyle = colors[5]
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    this.last = -Infinity
  }
  draw(time: number, moving: boolean) {
    if (Number.isFinite(this.last) && (this.staticView || time - this.last < 72)) return false
    this.last = time
    const w = this.width,
      h = this.height,
      d = this.scale,
      c = this.ctx,
      t = this.staticView ? 0 : time * 0.001
    const horizon = this.horizon,
      top = Math.max(0, horizon)
    const colors = colores[this.mood]
    c.globalAlpha = 1
    c.drawImage(this.paper, 0, 0, w, h)
    // Refractar franjas contiguas del reflejo, sin volver a dibujar la isla.
    if (!moving) {
      for (let y = top; y < h;) {
        const k = (y - top) / (h - top)
        const size = 1.2 + 3.4 * k
        const wave = Math.sin(y * 0.37 + t * 1.6) + Math.cos(y * 0.553 - t * 0.86) + 0.5 * Math.cos(y * 1.41 + t)
        const dx = wave * (0.82 + 1.4 * k)
        c.drawImage(this.paper, 0, y * d, w * d, size * d, dx, y, w, size + 0.55)
        y += size
      }
    }
    const unit = clamp(h / 780, 0.66, 1.7)
    const glow = clamp((horizon / h) * 5, 0, 1)
    const count = moving ? 240 : clamp((w * h) / 550, 400, waves.length)
    for (let i = 0; i < count; i++) {
      const v = waves[i]
      const k = v.y ** 1.44
      const y = top + (h - top) * k
      const x = v.x * w + Math.sin(v.a + t * v.s) * 10 * k
      const spec = Math.max(0, 1 - Math.abs(x - this.sun) / (0.02 * w + k * 0.22 * w)) * glow
      const flicker = 0.5 + 0.5 * Math.sin(t * (1.84 + 1.4 * v.s) + v.a)
      c.globalAlpha = Math.min(1, (0.035 + flicker * 0.135) * v.s + spec ** 2 * flicker)
      c.fillStyle = spec > 0.21 ? colors[4] : v.l < 0.3 ? colors[5] : colors[3]
      c.fillRect(x, y, (0.24 + k) * (6 + 36 * v.l) * unit, (0.5 + k * 0.94) * unit)
    }
    c.globalAlpha = 1
    return true
  }
  marker(camera: Camara, cell: Axial, hover: boolean) {
    const p = camera.project(world(cell, MAR))
    if (!p.visible || p.y < this.horizon || p.y > this.height + 18 || p.x < -20 || p.x > this.width + 20) return
    const ctx = this.ctx
    const r = clamp((camera.focal / camera.distance) * 0.43, 8, 15)
    ctx.beginPath()
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
    ctx.fillStyle = hover ? '#ffcd76' : '#113e46a8'
    ctx.fill()
    ctx.strokeStyle = hover ? '#fff8c4' : '#edffec9c'
    ctx.lineWidth = 1.3
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(p.x - r * 0.43, p.y)
    ctx.lineTo(p.x + r * 0.43, p.y)
    ctx.moveTo(p.x, p.y - r * 0.43)
    ctx.lineTo(p.x, p.y + r * 0.43)
    ctx.strokeStyle = hover ? '#324739' : '#fffbdc'
    ctx.lineWidth = 1.8
    ctx.lineCap = 'round'
    ctx.stroke()
  }
}
