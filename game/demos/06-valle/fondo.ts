import { encuadre } from './cordillera.ts'
import { createRng } from '../../src/shared/random.ts'

// The picture itself is static. Only a few ripples, sun flecks and leaves
// are drawn on this transparent layer, below the game and its hit targets.
export class Fondo {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private art: HTMLImageElement
  private frame = encuadre(innerWidth, innerHeight)
  private last = -Infinity
  private motion = matchMedia('(prefers-reduced-motion: reduce)')
  private lights: { x: number; y: number; size: number; phase: number; speed: number }[] = []
  private lastRects: number[][] = []
  constructor(art: HTMLImageElement, canvas: HTMLCanvasElement) {
    this.art = art
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')!
    this.resize()
  }
  resize() {
    const { scene, x, y, w, h } = (this.frame = encuadre(innerWidth, innerHeight))
    Object.assign(this.art.style, { width: w + 'px', height: h + 'px', left: x + 'px', top: y + 'px' })
    const d = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1250000 / (innerWidth * innerHeight)))
    this.canvas.width = Math.round(innerWidth * d)
    this.canvas.height = Math.round(innerHeight * d)
    this.ctx.setTransform(d, 0, 0, d, 0, 0)
    this.lastRects = []
    this.last = -Infinity
    const rng = createRng(2845)
    this.lights = scene.glints.flatMap(([u, v, spread, length]) =>
      Array.from({ length: 19 }, () => {
        const p = rng() ** 1.65
        return {
          x: x + w * (u + (rng() + rng() - 1) * spread * (0.55 + 0.6 * p)),
          y: y + h * (v + p * length),
          size: Math.max(1.2, w * spread * (0.026 + 0.078 * rng())),
          phase: rng() * 6.28,
          speed: 0.95 + 1.86 * rng(),
        }
      }),
    )
  }
  tick(now: number) {
    if (this.motion.matches || now - this.last < 72 || document.hidden) return
    this.last = now
    const t = now / 1000
    const c = this.ctx
    const { scene, x, y, w, h } = this.frame
    for (const [left, top, width, height] of this.lastRects) c.clearRect(left, top, width, height)
    this.lastRects.length = 0
    const u = Math.min(innerWidth / 440, innerHeight / 620, 1.48)
    const [sx, sy] = scene.sun
    const sunX = x + sx * w,
      sunY = y + sy * h,
      r = 63 * u
    const glow = c.createRadialGradient(sunX, sunY, 0, sunX, sunY, r)
    glow.addColorStop(0, '#fff8bf')
    glow.addColorStop(0.32, '#ffd17985')
    glow.addColorStop(1, '#ffaa4200')
    c.globalAlpha = 0.17 + 0.09 * Math.cos(t * 0.64)
    c.fillStyle = glow
    c.fillRect(sunX - r, sunY - r, 2 * r, 2 * r)
    this.lastRects.push([sunX - r - 1, sunY - r - 1, 2 * r + 2, 2 * r + 2])
    for (const [a, b, s, l] of scene.glints) {
      this.lastRects.push([x + (a - 1.4 * s) * w - 12, y + b * h - 5, s * w * 2.8 + 24, l * h + 10])
    }
    c.fillStyle = '#ffefa5'
    for (const light of this.lights) {
      const a = light.speed * t + light.phase
      const f = (0.5 + 0.5 * Math.cos(a)) ** 5
      if (f < 0.04) continue
      const px = light.x + Math.sin(a * 0.51) * light.size
      const py = light.y + Math.sin(a) * u
      c.globalAlpha = 0.62 * f
      c.beginPath()
      c.ellipse(px, py, light.size * (0.66 + 0.45 * f), 0.74 * u, 0, 0, Math.PI * 2)
      c.fill()
    }
    // Each leaf follows a winding path towards the surface. The ring from
    // its landing expands in perspective, then dissolves into the lake.
    const [left, right, base] = scene.pool
    for (let i = 0; i < 5; i++) {
      const span = 13.4 + 1.8 * i
      const cycle = (t / span + i * 0.384) % 1
      if (cycle > 0.69) continue
      const sign = i % 2 ? -1 : 1
      const q = Math.min(1, cycle / 0.53)
      const endX = x + w * ((sign > 0 ? left : right) + sign * (0.029 * i + 0.025))
      const endY = y + h * (base - 0.035 * i)
      const a = q * 11.2 + i * 7.4
      const px = endX + sign * u * (Math.sin(a) * 19 - 74) * (1 - q)
      const py = endY - (1 - q) * u * (131 + 11 * i) + u * 5 * Math.sin(a * 1.24) * (1 - q)
      c.save()
      c.translate(px, py)
      if (q === 1) {
        const k = (cycle - 0.53) / 0.16
        c.strokeStyle = '#ffdfa0'
        c.lineWidth = 0.8 * u
        c.globalAlpha = (1 - k) * 0.54
        c.beginPath()
        c.ellipse(0, 0, (3 + 16 * k) * u, (0.8 + 3.4 * k) * u, 0, 0, 2 * Math.PI)
        c.stroke()
      }
      c.globalAlpha = Math.min(1, q * 4, (0.69 - cycle) * 7) * 0.87
      c.rotate(0.48 + Math.sin(a) * 1.04)
      c.scale(u, u * (0.24 + 0.76 * Math.abs(Math.cos(a * 0.77))))
      c.fillStyle = i % 3 ? '#ffbd43' : '#ff7f32'
      c.beginPath()
      c.moveTo(-5, 0)
      c.quadraticCurveTo(-0.7, -4.8, 5.4, 0)
      c.quadraticCurveTo(0.2, 4.5, -5, 0)
      c.fill()
      c.restore()
      this.lastRects.push([px - 34, py - 15, 68, 30])
    }
    c.globalAlpha = 1
  }
}
