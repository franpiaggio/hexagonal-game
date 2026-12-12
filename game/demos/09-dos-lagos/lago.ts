import type { Axial } from '../../src/shared/hex.ts'
import { createRng, fbm } from '../../src/shared/random.ts'
import { Camara, clamp, world } from './camara.ts'
import { Horizonte } from './horizonte.ts'
import type { Zona } from './partida.ts'

export type Luz = 'tarde' | 'dia' | 'noche'
type Lienzo = CanvasRenderingContext2D
const vuelta = 2 * Math.PI
const scratch = () => document.createElement('canvas')

// Una pequeña hoja de fibras repetible. Se compone una vez en el papel
// cuando cambia el tamaño de pantalla o la paleta, jamás durante el giro.
function fibras(g: Lienzo, w: number, h: number) {
  const m = scratch(),
    r = createRng(553)
  m.width = m.height = 174
  const ctx = m.getContext('2d')!
  const im = ctx.createImageData(174, 174)
  for (let i = 0; i < im.data.length; i += 4) {
    const v = r() + r() - 1
    im.data[i] = im.data[i + 1] = im.data[i + 2] = v < 0 ? 44 : 255
    im.data[i + 3] = Math.abs(v) * 24
  }
  ctx.putImageData(im, 0, 0)
  for (let i = 0; i < 148; i++) {
    ctx.fillStyle = i % 2 ? '#4329120f' : '#fffcea24'
    ctx.fillRect(r() * 174, r() * 174, r() ** 2 * 4 + 0.35, r() + 0.3)
  }
  g.fillStyle = g.createPattern(m, 'repeat')!
  g.fillRect(0, 0, w, h)
}

// Interpolar los cruces de un campo de relieve, nivel por nivel. Las
// curvas se pierden hacia el claro del centro donde se colocan las fichas.
function curvas(g: Lienzo, w: number, h: number, color: string) {
  const paso = Math.max(5, Math.min(w, h) / 96)
  const nx = Math.ceil(w / paso) + 1,
    ny = Math.ceil(h / paso) + 1
  const campo = new Float32Array(nx * ny)
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const x = i / 36,
        y = j / 36
      campo[j * nx + i] = 19 * fbm(x + 0.45 * fbm(x * 1.9, y * 1.9, 11), y + 0.48 * fbm(x * 1.9, y * 1.9, 17), 132, 4)
    }
  g.save()
  const m = Math.min(w, h)
  const tinta = g.createRadialGradient(w * 0.5, h * 0.46, m * 0.12, w * 0.5, h * 0.46, m * 0.66)
  tinta.addColorStop(0, color + '00')
  tinta.addColorStop(0.58, color + '1a')
  tinta.addColorStop(1, color + '4d')
  g.lineCap = 'round'
  g.strokeStyle = tinta
  for (let k = 1; k < 19; k++) {
    g.beginPath()
    g.lineWidth = k % 4 === 0 ? 1.15 : 0.65
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const a = j * nx + i
        const s = campo[a],
          t = campo[a + 1],
          u = campo[a + nx + 1],
          v = campo[a + nx]
        if (Math.min(s, t, u, v) >= k || Math.max(s, t, u, v) < k) continue
        let par = false
        const unir = (dx: number, dy: number) => {
          const x = (i + dx) * paso,
            y = (j + dy) * paso
          if (par) g.lineTo(x, y)
          else g.moveTo(x, y)
          par = !par
        }
        if (s < k !== t < k) unir((k - s) / (t - s), 0)
        if (t < k !== u < k) unir(1, (k - t) / (u - t))
        if (u < k !== v < k) unir((k - v) / (u - v), 1)
        if (v < k !== s < k) unir(0, (k - s) / (v - s))
      }
    g.stroke()
  }
  g.restore()
}

// Ramitas de ciprés en grupos de escamas. Las piñas pequeñas llevan
// pinceladas de ocre como en los márgenes de una lámina botánica.
function cipres(g: Lienzo, x: number, y: number, angle: number, size: number, seed: number, tones: string[]) {
  const r = createRng(seed)
  const brote = (len: number, depth: number) => {
    const curva = (r() - 0.5) * 0.34
    const ancho = [0.98, 1.15, 1.85, 3.1][depth]
    g.lineWidth = ancho
    g.strokeStyle = tones[depth > 1 ? 0 : 1]
    g.beginPath()
    g.moveTo(0, 0)
    g.quadraticCurveTo(len * 0.47, 0, len, len * curva)
    g.stroke()
    const n = depth === 3 ? 9 : depth === 2 ? 6 : depth === 1 ? 5 : 4
    for (let i = 0; i < n; i++) {
      const t = 0.12 + (0.83 * i) / n
      const lado = i % 2 ? 1 : -1
      g.save()
      g.translate(len * t, len * t * t * curva)
      g.rotate(2 * curva * t + lado * (0.5 + 0.33 * r() - 0.22 * t))
      if (depth === 0) {
        g.fillStyle = tones[r() > 0.66 ? 2 : 1]
        const l = 4 + r() * 4
        g.beginPath()
        g.moveTo(-1, 0)
        g.quadraticCurveTo(0.28 * l, -2.2, l, -0.6)
        g.quadraticCurveTo(0.28 * l, 2.1, -1, 0)
        g.fill()
      } else {
        brote(Math.max(4, len * (0.38 + 0.21 * r()) * (1 - 0.39 * t)), depth - 1)
        if (depth === 2 && r() < 0.22) {
          g.fillStyle = tones[3]
          g.beginPath()
          g.ellipse(7, 0, 4, 2.75, 0, 0, vuelta)
          g.fill()
          g.fillStyle = tones[4]
          g.fillRect(6.4, -1.65, 2.7, 1.25)
        }
      }
      g.restore()
    }
  }
  g.save()
  g.translate(x, y)
  g.rotate(angle)
  g.scale(size, size)
  g.lineCap = 'round'
  brote(148, 3)
  g.restore()
}

function papel(g: Lienzo, w: number, h: number, mood: Luz, zona: Zona) {
  const noche = mood === 'noche',
    otono = zona === 'lacar'
  const tonos = noche
    ? ['#47485a', '#353a46', '#282f36', '#191f22']
    : otono
      ? ['#fff0ca', '#edd7ad', '#dabc91', '#c09c74']
      : mood === 'dia'
        ? ['#f5f2d8', '#dce2c6', '#b6c7a9', '#92ab8e']
        : ['#fff1ca', '#e7dfb6', '#c1c5a0', '#98a27e']
  const tinta = noche ? '#aea782' : otono ? '#93632e' : '#65784f'
  const base = g.createLinearGradient(0, 0, w * 0.34, h)
  base.addColorStop(0, tonos[2])
  base.addColorStop(1, tonos[3])
  g.fillStyle = base
  g.fillRect(0, 0, w, h)
  g.save()
  g.scale(w, h)
  const claro = g.createRadialGradient(0.36, 0.35, 0.03, 0.47, 0.45, 0.63)
  claro.addColorStop(0, tonos[0])
  claro.addColorStop(0.45, tonos[1] + 'e6')
  claro.addColorStop(1, tonos[1] + '00')
  g.fillStyle = claro
  g.fillRect(0, 0, 1, 1)
  g.restore()
  curvas(g, w, h, tinta)
  const tam = clamp(Math.min(w, h) / 480, 0.56, 1.8)
  const ramas = noche
    ? ['#0d1817', '#14211b', '#23332f', '#776249', '#daae74']
    : otono
      ? ['#67513b', '#755533', '#aa7336', '#ae4f24', '#ffcc69']
      : ['#635638', '#365240', '#698450', '#9b5724', '#ffc560']
  g.globalAlpha = 0.58
  cipres(g, -16 * tam, -8 * tam, 0.38, tam * 1.08, 134, ramas)
  cipres(g, w + 16 * tam, h + 7 * tam, -2.17, tam * 1.36, 48, ramas)
  g.globalAlpha = 0.42
  cipres(g, w + 19 * tam, -9 * tam, 2.04, tam * 0.84, 785, ramas)
  cipres(g, -13 * tam, h + 9 * tam, -1.14, tam * 1.32, 156, ramas)
  g.globalAlpha = 1
  fibras(g, w, h)
}

// Bosque y prado de la vista baja. La textura recorre una vuelta completa
// por azimut y se funde con el papel debajo del primer plano.
function valle(sheet: HTMLCanvasElement, mood: Luz, zona: Zona) {
  const w = (sheet.width = 2048)
  const h = (sheet.height = 384)
  const g = sheet.getContext('2d')!
  const r = createRng(1224)
  const noche = mood === 'noche',
    otono = zona === 'lacar'
  const tonos = noche
    ? ['#253047', '#293a46', '#414754', '#434754', '#c0b78f']
    : otono
      ? ['#413934', '#814b30', '#c28743', '#f9c27d', '#ffe48d']
      : mood === 'dia'
        ? ['#244533', '#548049', '#a4b952', '#d8d889', '#ffefb3']
        : ['#294439', '#566b38', '#b2ad54', '#e7ce7c', '#ffe497']
  for (let i = 0; i < 3; i++) {
    const perfil = (x: number) => {
      const a = (x / w) * vuelta
      return 60 + i * 35 + 10 * Math.sin(a * 3 + i * 3) + 8 * Math.cos(a * 6 + i * 2) + Math.sin(a * 14 + 11 * i) * 5
    }
    g.beginPath()
    g.moveTo(0, h)
    for (let x = 0; x <= w; x += 4) g.lineTo(x, perfil(x))
    g.lineTo(w, h)
    const p = g.createLinearGradient(0, 58 + 35 * i, 0, 104 + 54 * i)
    p.addColorStop(0, tonos[i])
    p.addColorStop(1, tonos[i + 1])
    g.fillStyle = p
    g.fill()
    if (i === 2) continue
    for (let x = -2; x < w + 3; x += 2 + r() * 5) {
      const y = perfil(x) + 7 + 9 * r()
      const alto = (12 + r() ** 2 * 27) * (1 + i * 0.4)
      const a = alto * (0.12 + r() * 0.13)
      const acento = r() > 0.83
      g.fillStyle = acento ? tonos[1] : tonos[0]
      g.beginPath()
      g.moveTo(x, y - alto)
      g.lineTo(x - a * 0.66, y - alto * 0.41)
      g.lineTo(x - a * 0.44, y - alto * 0.46)
      g.lineTo(x - a, y)
      g.lineTo(x + a, y)
      g.lineTo(x + a * 0.42, y - alto * 0.43)
      g.lineTo(x + a * 0.71, y - alto * 0.35)
      g.fill()
      g.fillStyle = acento ? tonos[2] : tonos[1]
      g.beginPath()
      g.moveTo(x - a, y)
      g.lineTo(x - a * 0.45, y - alto * 0.46)
      g.lineTo(x - a * 0.64, y - alto * 0.41)
      g.lineTo(x, y - alto)
      g.lineTo(x - a * 0.22, y - alto * 0.34)
      g.lineTo(x - a * 0.02, y - alto * 0.42)
      g.fill()
    }
  }
  for (let i = 0; i < 5900; i++) {
    const x = r() * w,
      y = 120 + r() ** 1.5 * 211
    g.fillStyle = r() > 0.44 ? tonos[4] + '80' : tonos[2] + '83'
    g.fillRect(x, y, 1 + r() * 6, 0.5 + r() * 1.5)
  }
  const fade = g.createLinearGradient(0, 88, 0, h)
  fade.addColorStop(0, '#000')
  fade.addColorStop(0.51, '#0006')
  fade.addColorStop(1, '#0000')
  g.globalCompositeOperation = 'destination-in'
  g.fillStyle = fade
  g.fillRect(0, 0, w, h)
  g.globalCompositeOperation = 'source-over'
}

// Sombras de contacto en el plano de apoyo. Se proyectan los seis
// vértices de cada Celda para que sigan la inclinación y el giro.
function sombra(g: Lienzo, c: Camara, cells: readonly Axial[], noche: boolean) {
  if (!cells.length) return
  g.save()
  g.beginPath()
  for (const cell of cells) {
    const base = world(cell, -0.41)
    const puntos = []
    for (let i = 0; i < 6; i++) {
      const a = ((i + 0.5) * vuelta) / 6
      const p = base.clone()
      p.x += Math.cos(a) * 2
      p.z += Math.sin(a) * 2
      puntos.push(c.project(p))
    }
    if (puntos.some((p) => !p.visible)) continue
    g.moveTo(puntos[0].x, puntos[0].y)
    for (const p of puntos) g.lineTo(p.x, p.y)
    g.closePath()
  }
  g.lineJoin = 'round'
  g.fillStyle = noche ? '#0b0c169f' : '#44311e48'
  g.fill()
  const escala = clamp(c.focal / c.distance, 8, 60)
  for (const [i, t] of [0.14, 0.34, 0.62, 1.02].entries()) {
    g.strokeStyle = (noche ? '#06070c' : '#39270d') + ['20', '17', '0e', '08'][i]
    g.lineWidth = t * escala
    g.stroke()
  }
  g.restore()
}

export class Lago {
  private ctx: Lienzo
  private sky = new Horizonte()
  private paper = scratch()
  private hills = scratch()
  private palette = ''
  zona: Zona = 'bariloche'
  private width = 1
  private height = 1
  private dirty = false
  constructor(canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!
  }
  resize(w: number, h: number) {
    this.width = w
    this.height = h
    const s = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1900000 / (w * h)))
    for (const c of [this.ctx.canvas, this.paper]) {
      c.width = Math.ceil(w * s)
      c.height = Math.ceil(h * s)
      c.getContext('2d')!.setTransform(s, 0, 0, s, 0, 0)
    }
    this.palette = ''
  }
  compose(c: Camara, mood: Luz, cells: readonly Axial[] = [], invierno = false) {
    const w = this.width,
      h = this.height,
      g = this.ctx
    if (this.palette !== mood + this.zona) {
      papel(this.paper.getContext('2d')!, w, h, mood, this.zona)
      this.hills.width = 1
      this.palette = mood + this.zona
    }
    g.drawImage(this.paper, 0, 0, w, h)
    const y = c.horizon
    if (y > 0) {
      if (this.hills.width === 1) valle(this.hills, mood, this.zona)
      g.save()
      g.beginPath()
      g.rect(0, 0, w, y + 2)
      g.clip()
      this.sky.draw(g, c.cam, w, h, mood, this.zona)
      g.restore()
      const s = (c.focal * vuelta) / (this.hills.width * 5)
      const cx = w * (1 - c.cam.projectionMatrix.elements[8]) * 0.5
      const paso = this.hills.width * s
      const offset = cx + c.yaw * c.focal
      const inicio = offset - Math.ceil(offset / paso) * paso
      const yBase = y - 85 * s
      g.globalAlpha = clamp(y / (h * 0.1), 0, 1)
      for (let x = inicio; x < w; x += paso) g.drawImage(this.hills, x, yBase, paso + 0.3, this.hills.height * s)
      g.globalAlpha = 1
    }
    if (invierno) {
      g.save()
      g.fillStyle = mood === 'noche' ? '#90bee91c' : '#dff4ff7a'
      g.fillRect(0, 0, w, h)
      g.restore()
    }
    sombra(g, c, cells, mood === 'noche')
    this.dirty = true
  }
  draw(_time: number, _moving: boolean) {
    const changed = this.dirty
    this.dirty = false
    return changed
  }
}
