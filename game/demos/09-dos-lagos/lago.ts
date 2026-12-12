import { Vector3 } from 'three'
import { createRng } from '../../src/shared/random.ts'
import { Camara, clamp } from './camara.ts'
import { Horizonte } from './horizonte.ts'
import type { Zona } from './partida.ts'

export type Luz = 'tarde' | 'dia' | 'noche'
const colores = {
  tarde: ['#b8c6ad', '#67baba', '#258b98', '#124d68', '#ffedac', '#d5ffff'],
  dia: ['#a4dbdd', '#52b5c1', '#198e9a', '#0d536d', '#ecffff', '#c7fdff'],
  noche: ['#786486', '#345173', '#19344d', '#0e1e33', '#b6dff4', '#a2cbe7'],
}
const rng = createRng(7131)
const waves = Array.from({ length: 1120 }, () => ({ x: rng(), y: rng(), a: rng() * 6.28, s: rng() * 0.8 + 0.6, l: rng() ** 2 }))

const scratch = () => document.createElement('canvas')

// Azimut, semiancho angular, distancia aparente y perfil de cada punta.
const puntas = [
  [-0.483, 0.136, 0.016, 1],
  [0.052, 0.178, 0.029, 0],
  [0.276, 0.095, 0.01, 2],
  [0.84, 0.244, 0.035, 1],
  [1.72, 0.22, 0.016, 0],
  [2.65, 0.18, 0.024, 2],
  [-2.82, 0.19, 0.018, 0],
  [-1.9, 0.278, 0.024, 1],
  [-1.08, 0.22, 0.026, 2],
].sort((a, b) => a[2] - b[2])

// Tres siluetas en una sola textura, compartidas por la orilla y su reflejo.
// Solo se regeneran al cambiar la luz o la estación.
function arboleda(sheet: HTMLCanvasElement, mood: Luz, zona: Zona) {
  sheet.width = 640
  sheet.height = 3 * 160
  const g = sheet.getContext('2d')!
  const r = createRng(1748)
  const noche = mood === 'noche'
  const otono = zona === 'lacar'
  const tonos = noche
    ? ['#294261', '#19304c', '#14273d', '#3b5876', '#416779']
    : otono
      ? ['#866a4a', '#654239', '#383d3b', '#e28942', '#efb757']
      : mood === 'tarde'
        ? ['#446459', '#294f48', '#193b39', '#7e904c', '#d3af56']
        : ['#447d6c', '#236558', '#194b46', '#74a04e', '#a9c567']
  const forma = (color: string, ...xy: number[]) => {
    g.fillStyle = color
    g.beginPath()
    for (let i = 0; i < xy.length; i += 2) g.lineTo(xy[i], xy[i + 1])
    g.fill()
  }
  for (let n = 0; n < 3; n++) {
    g.save()
    g.translate(320, 160 * n + 156)
    const perfil = (x: number) => {
      const d = x / 298
      const alto = n === 0 ? 0.82 + 0.5 * d : n === 1 ? 0.6 - 0.3 * d : 0.42
      return Math.max(0, (1 - d * d) * (59 * alto + 8 * Math.sin(10 * d + n) + 4 * Math.cos(21 * d)))
    }
    for (let layer = 0; layer < 3; layer++) {
      const t = tonos[layer]
      const ladera = (x: number) => -perfil(x) * (1 - layer * 0.32)
      g.beginPath()
      g.moveTo(-298, 0)
      for (let x = -298; x <= 298; x += 3) g.lineTo(x, ladera(x))
      g.lineTo(298, 0)
      g.fillStyle = t
      g.fill()
      for (let x = -281; x < 282; x += 3 + r() * 6) {
        const y = ladera(x) + 2
        const h = (0.48 + r() ** 2) * (22 + 24 * Math.abs(Math.sin(x / 49 + n))) * (1 - 0.5 * (x / 300) ** 4)
        const a = h * (0.103 + r() * 0.087)
        const p = r()
        forma(
          t,
          x,
          y - h,
          x + a * 0.82,
          y - h * 0.36,
          x + a * 0.55,
          y - h * 0.39,
          x + a,
          y,
          x - a,
          y,
          x - a * 0.48,
          y - h * 0.45,
          x - a * 0.74,
          y - h * 0.39,
        )
        if (p < 0.52)
          forma(
            tonos[p < 0.07 ? 4 : 3],
            x,
            y - h,
            x - a * 0.72,
            y - h * 0.39,
            x - a * 0.45,
            y - h * 0.49,
            x - a,
            y,
            x - a * 0.35,
            y - h * 0.24,
          )
      }
    }
    for (let x = -308; x < 309; x += 4 + r() * 9) {
      const a = 2 + r() * 9,
        b = 2 + r() * 6
      forma(noche ? '#263e5b' : '#665c4e', x - a, 1, x - a * 0.2, -b, x + a / 2, -b * 0.8, x + a, 1)
      forma(noche ? '#809bb6' : '#dfb67b', x - a, 0, x - a * 0.2, -b, x + a / 2, -b * 0.8, x - a * 0.27, -b * 0.6)
    }
    g.restore()
  }
}
export class Lago {
  private ctx: CanvasRenderingContext2D
  private sky = new Horizonte()
  private paper = scratch()
  private hills = scratch()
  private mirror = scratch()
  private puntas = scratch()
  private estacion = ''
  private costa = 0
  zona: Zona = 'bariloche'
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
    const colors =
      mood === 'tarde' && this.zona === 'lacar' ? ['#fece8e', '#77a9a8', '#267f7a', '#134558', '#ffe594', '#dfffdc'] : colores[mood]
    // Por detrás de las primeras lomas la última línea de árboles
    // desciende en perspectiva, hasta encontrar el bosque de la orilla.
    const haciaTierra = clamp(1.8 * Math.cos(c.yaw), 0, 1)
    const caida = haciaTierra * clamp((c.cam.position.y - 1.4) / 42, 0, 0.13) * c.focal * clamp(c.horizon / (h * 0.1), 0, 1)
    const horizon = (this.horizon = c.horizon + caida)
    const sun = c.project(new Vector3(Math.sin(-0.35) * 190, 0, -Math.cos(-0.35) * 190).add(c.cam.position))
    this.sun = sun.visible ? sun.x : -w * 3
    if (horizon > 0) {
      this.sky.draw(this.hills.getContext('2d')!, c.cam, w, h, mood, this.zona, caida)
      ctx.drawImage(this.hills, 0, 0, w, h)
    }
    const depth = h - horizon
    const fill = ctx.createLinearGradient(0, horizon, 0, h)
    for (let i = 0; i < 4; i++) fill.addColorStop([0, 0.165, 0.55, 1][i], colors[i])
    ctx.fillStyle = fill
    ctx.fillRect(0, Math.max(0, horizon - 0.1), w, h)
    // Las montañas lejanas y el sol se reflejan en el plano del agua.
    if (horizon > 0) {
      const area = Math.min(horizon, depth * 0.61)
      const hills = this.hills.getContext('2d')!
      const fade = hills.createLinearGradient(0, horizon - area, 0, horizon)
      fade.addColorStop(0, '#00000000')
      fade.addColorStop(0.45, '#0000003c')
      fade.addColorStop(1, '#000000b8')
      hills.save()
      hills.globalCompositeOperation = 'destination-in'
      hills.fillStyle = fade
      hills.fillRect(0, 0, w, h)
      hills.restore()
      ctx.save()
      ctx.translate(0, 2 * horizon)
      ctx.scale(1, -1)
      ctx.drawImage(this.hills, 0, (horizon - area) * this.scale, w * this.scale, area * this.scale, 0, horizon - area, w, area)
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
    this.costa = horizon
    if (horizon > 0) {
      if (this.estacion !== mood + this.zona) {
        arboleda(this.puntas, mood, this.zona)
        this.estacion = mood + this.zona
      }
      const alpha = clamp(horizon / (h * 0.12), 0, 1)
      // Mantener el límite de refracción estable mientras una punta entra o sale de cuadro.
      this.costa += c.focal * puntas[puntas.length - 1][2] * alpha
      for (const [az, radio, distancia, perfil] of puntas) {
        const p = c.project(new Vector3(Math.sin(az) * 190, 0, -Math.cos(az) * 190).add(c.cam.position))
        const s = (c.focal * radio) / 320
        if (!p.visible || p.x + 320 * s < 0 || p.x - 320 * s > w) continue
        const y = horizon + distancia * c.focal
        ctx.save()
        ctx.translate(p.x, y)
        ctx.scale(s, s)
        ctx.globalAlpha = alpha
        ctx.drawImage(this.puntas, 0, 160 * perfil, 640, 160, -320, -156, 640, 160)
        ctx.scale(1, -0.89)
        ctx.globalAlpha = alpha * 0.49
        ctx.drawImage(this.puntas, 0, 160 * perfil, 640, 160, -320, -156, 640, 160)
        ctx.restore()
      }
    }
    if (mirror) {
      ctx.globalAlpha = mood === 'noche' ? 0.54 : 0.42
      ctx.drawImage(this.mirror, 0, 0, w, h)
      ctx.globalAlpha = 1
    }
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
      top = Math.max(0, this.costa)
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
    const count = moving ? 220 : clamp((w * h) / 580, 400, waves.length)
    for (let i = 0; i < count; i++) {
      const v = waves[i]
      const k = v.y ** 1.44
      const y = top + (h - top) * k
      const x = v.x * w + Math.sin(v.a + t * v.s) * 10 * k
      const spec = Math.max(0, 1 - Math.abs(x - this.sun) / (0.02 * w + k * 0.22 * w)) * glow
      const flicker = 0.5 + 0.5 * Math.sin(t * (1.84 + 1.4 * v.s) + v.a)
      c.globalAlpha = Math.min(1, (0.035 + flicker * 0.135) * v.s + spec ** 2 * flicker)
      c.fillStyle = spec > 0.21 ? colors[4] : v.l < 0.3 ? colors[5] : colors[3]
      const len = (0.24 + k) * (6 + 36 * v.l) * unit
      const thick = (0.5 + k * 0.94) * unit
      c.beginPath()
      c.moveTo(x - len * 0.5, y)
      c.lineTo(x + len * 0.15, y - thick * 0.5)
      c.lineTo(x + len * 0.5, y)
      c.lineTo(x - len * 0.18, y + thick * 0.5)
      c.fill()
    }
    if (glow && this.sun > -w * 0.3 && this.sun < w * 1.3) {
      c.fillStyle = this.mood === 'tarde' ? '#fff4c8' : colors[4]
      for (let i = 0; i < (moving ? 66 : 156); i++) {
        const v = waves[i]
        const k = v.y * v.y
        const y = horizon + (top - horizon) * 0.57 + (h - top) * k * 0.74
        const a = v.a + t * v.s * 1.7
        const x = this.sun + (v.x - 0.5) * (0.038 + 0.24 * k) * h + Math.sin(a) * 3 * unit
        const strength = (0.54 + 0.46 * Math.cos(a)) * glow * (1 - k ** 0.5)
        const size = unit * (0.65 + k + strength * 0.6)
        c.globalAlpha = strength
        c.fillRect(x, y, (1.7 + v.l * 12) * size, size)
        if (strength > 0.71 && v.l < 0.21) c.fillRect(x + size, y - size * 1.6, size, 4 * size)
      }
    }
    c.globalAlpha = 1
    return true
  }
}
