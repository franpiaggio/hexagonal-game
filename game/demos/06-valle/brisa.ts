import type { Point } from './gestos.ts'
import type { Vista } from './vista.ts'

// A lightweight overlay shared by the GPU and software boards. Project the
// roof positions on camera changes, then let the smoke drift independently.
export class Brisa {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private motion = !matchMedia('(prefers-reduced-motion: reduce)').matches
  private vents: Point[] = []
  private size = 0
  private w = 0
  private h = 0
  private last = 0
  private burst?: { at: Point; now: number; big: boolean }
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')!
  }
  sync(view: Vista) {
    if (this.w !== innerWidth || this.h !== innerHeight) {
      this.w = innerWidth
      this.h = innerHeight
      const scale = Math.min(devicePixelRatio || 1, 1.65, Math.sqrt(1600000 / (this.w * this.h)))
      this.canvas.width = Math.round(this.w * scale)
      this.canvas.height = Math.round(this.h * scale)
      this.ctx.setTransform(scale, 0, 0, scale, 0, 0)
    }
    this.size = view.radius
    this.vents = view.chimneys
      .map((v) => view.project(...v))
      .filter((p) => p.x > -30 && p.x < this.w + 15 && p.y > 0 && p.y < this.h + 50)
    this.paint(performance.now(), true)
  }
  reward(at: Point, big: boolean) {
    if (this.motion) this.burst = { at, now: performance.now(), big }
  }
  paint(now: number, force = false) {
    if (!force && (!this.motion || now - this.last < (this.burst ? 30 : 64))) return
    this.last = now
    const ctx = this.ctx
    const t = this.motion ? now / 1000 : 4
    const s = this.size
    ctx.clearRect(0, 0, this.w, this.h)
    const dot = (x: number, y: number, r: number) => {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#fff9e6'
    if (s > 15)
      this.vents.forEach(({ x, y }, i) => {
        const phase = i * 1.79
        for (let p = 0; p < 12; p++) {
          const u = (p / 12 + (t * 0.282 + phase)) % 1
          const sway = Math.sin(u * 9 - t * 1.84 + phase)
          const drift = u * u * 0.27 + u * 0.055 + u * 0.078 * sway
          const width = (0.022 + 0.103 * u) * s
          const h = u * s * 0.72
          ctx.globalAlpha = 0.38 * (1 - u) ** 1.65 * Math.min(1, u * 16)
          dot(x + s * drift, y - h, width)
          ctx.globalAlpha *= 0.46
          dot(x + s * drift + width * 0.6, y - h - width * 0.7, width * 0.91)
        }
      })
    // Small drifting embers among the foreground branches.
    for (let i = 0; i < 16; i++) {
      const pace = t * (0.41 + (i % 5) * 0.093) + i * 32
      const x = (i % 2 ? this.w : 0) + (i % 2 ? -1 : 1) * (this.w * (0.07 + 0.022 * (i % 8)) + 11 * Math.cos(pace))
      const y = this.h * (0.704 + 0.26 * ((i * 0.739) % 1)) + 15 * Math.sin(pace)
      const f = (0.5 + 0.5 * Math.cos(2.39 * pace)) ** 3
      if (f < 0.05) continue
      ctx.fillStyle = '#ffd754'
      ctx.globalAlpha = f * 0.17
      dot(x, y, 4)
      ctx.fillStyle = '#fff8bd'
      ctx.globalAlpha = f * 0.94
      dot(x, y, 1.25)
    }
    if (this.burst) {
      const { at, now: start, big } = this.burst
      const u = Math.max(0, (now - start) / 690)
      if (u >= 1) this.burst = undefined
      else {
        ctx.globalAlpha = 1 - u ** 2
        for (let i = 0; i < (big ? 14 : 7); i++) {
          const a = i * 2.4
          const r = (0.6 + 0.63 * (1 - (1 - u) ** 3)) * Math.max(24, Math.min(62, s)) * (0.74 + 0.16 * (i % 3))
          const x = at.x + Math.cos(a) * r,
            y = at.y + Math.sin(a) * r * 0.73 - u * 19
          ctx.fillStyle = i % 2 ? '#ffffcf' : '#ffc44e'
          const h = ((i % 3) + 3) * (1 - u * 0.7)
          ctx.beginPath()
          for (let k = 0; k < 8; k++) {
            const f = k % 2 ? 0.32 : 1
            ctx.lineTo(x + Math.cos((k * Math.PI) / 4) * h * f, y + Math.sin((k * Math.PI) / 4) * h * f * 1.35)
          }
          ctx.fill()
        }
      }
    }
    ctx.globalAlpha = 1
  }
}
