import type { PerspectiveCamera } from 'three'
import { createRng } from '../../src/shared/random.ts'

type Tema = 'tarde' | 'dia' | 'noche'
type Punto = [number, number] // azimut y altura sobre un cilindro de radio 1
type Contexto = CanvasRenderingContext2D
const vuelta = Math.PI * 2
const sol = -0.44
const delta = (a: number) => a - vuelta * Math.round(a / vuelta)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const sat = (x: number) => Math.max(0, Math.min(1, x))
const paletas = {
  tarde: {
    cielo: ['#ffd5ad', '#ffbd91', '#ee9c98', '#b48eaf', '#646e9e', '#475b88'],
    halo: ['#fff5b4', '#ffcc71c4', '#ffba7d57', '#ffce8800'],
    nubes: ['#ffebb7', '#ffceb1', '#bb7b91'],
    roca: ['#655d80', '#817292', '#a27f95', '#ca8b86', '#eea57d'],
    nieve: ['#ad95af', '#d6adbc', '#ffc09d', '#ffdda1', '#ffedd2'],
    fondo: '#c78f99',
    bruma: '#ffd2ad',
    cerros: ['#806a86', '#635e7a', '#475471', '#344962'],
  },
  dia: {
    cielo: ['#fff3d7', '#bfe5e9', '#94d5e9', '#75b9e1', '#5da1d0', '#3e81b6'],
    halo: ['#fffdd2', '#fffce791', '#fff8bd48', '#fffed800'],
    nubes: ['#fffdf0', '#f1fbfa', '#a9c9e2'],
    roca: ['#536d91', '#6484a2', '#869cb2', '#a9b2b9', '#d0c6bc'],
    nieve: ['#a6c6e2', '#bfdbed', '#dbecf6', '#f4faff', '#fffcec'],
    fondo: '#92b4ce',
    bruma: '#ffeec8',
    cerros: ['#7393ab', '#547a91', '#396675', '#275563'],
  },
  noche: {
    cielo: ['#b490a8', '#6471a0', '#414e7e', '#2b3764', '#1b2950', '#131e39'],
    halo: ['#fff8da', '#b1ddfa4a', '#b5cefa27', '#b0bef200'],
    nubes: ['#b8b5d1', '#8589b8', '#504d83'],
    roca: ['#232744', '#303b61', '#3a4771', '#4b547a', '#68719a'],
    nieve: ['#505983', '#65719b', '#8493b5', '#abbad1', '#c8d6e3'],
    fondo: '#565880',
    bruma: '#a7a4d1',
    cerros: ['#383d64', '#2e3355', '#212b46', '#15243e'],
  },
}

// Perfil del macizo principal en milirradianes. Las agujas del granito
// nacen de un mismo hombro. A la izquierda queda abierto el paso del sol.
const macizo: Punto[] = [
  [-680, 88],
  [-615, 113],
  [-599, 101],
  [-566, 117],
  [-549, 116],
  [-536, 98],
  [-525, 105],
  [-514, 91],
  [-489, 74],
  [-478, 72],
  [-457, 47],
  [-445, 40],
  [-427, 44],
  [-404, 56],
  [-391, 53],
  [-365, 71],
  [-350, 72],
  [-335, 85],
  [-324, 82],
  [-308, 101],
  [-301, 104],
  [-293, 122],
  [-286, 110],
  [-281, 115],
  [-273, 141],
  [-269, 125],
  [-263, 136],
  [-258, 112],
  [-248, 117],
  [-242, 141],
  [-235, 147],
  [-231, 162],
  [-222, 172],
  [-218, 166],
  [-214, 162],
  [-207, 137],
  [-199, 118],
  [-193, 126],
  [-186, 120],
  [-171, 142],
  [-166, 136],
  [-158, 138],
  [-151, 122],
  [-131, 107],
  [-124, 98],
  [-111, 104],
  [-95, 93],
  [-82, 112],
  [-76, 103],
  [-61, 106],
  [-35, 83],
  [2, 70],
  [60, 88],
]

// El anillo es periódico, incluso al girar pasando por ±π.
function perfil(a: number) {
  const base = 0.094 + 0.031 * Math.sin(7 * a) + 0.017 * Math.cos(19 * a) + 0.009 * Math.sin(43 * a)
  const x = a * 1000
  if (x < macizo[0][0] || x > macizo.at(-1)![0]) return base
  const i = Math.max(
    1,
    macizo.findIndex(([u]) => u >= x),
  )
  const [u, h] = macizo[i - 1],
    [v, k] = macizo[i]
  return mix(base, mix(h, k, (x - u) / (v - u)) / 1000, sat(Math.min((x + 680) / 70, (60 - x) / 70)))
}

// Cuatro cotas por arista. Desplazar las dos inferiores dibuja contrafuertes
// oblicuos. La nieve desciende por las canaletas y se corta en las paredes.
function cordillera() {
  const rng = createRng(122731)
  const vertices = [...macizo.map(([x]) => x / 1000)]
  for (let x = -Math.PI; x < Math.PI; x += 0.006 + 0.015 * rng()) {
    if (x < -0.61 || x > -0.06) vertices.push(x)
  }
  vertices.sort((a, b) => a - b)
  const riscos = vertices.flatMap((a, i) => {
    const z = vertices[i + 1] ?? Math.PI
    const n = Math.max(1, Math.round((z - a) / 0.006))
    return Array.from({ length: n }, (_, k) => {
      const x = mix(a, z, k ? (k + rng() * 0.55 - 0.275) / n : 0)
      const h = perfil(x) + (rng() - 0.5) * (k ? 0.011 : 0.006)
      const pliegue = Math.sin(x * 23 + 1.3) * 0.022 + Math.cos(x * 48) * 0.006 - 0.015 * Math.cos(x * 12)
      const dx = pliegue + (rng() - 0.5) * 0.004
      const rodilla = h * (0.47 + 0.22 * rng())
      const cubierta = sat((h - 0.083 + 0.012 * Math.cos(47 * x)) * 45)
      const t = cubierta * (0.145 + 0.75 * rng() ** 1.43)
      const cima: Punto = [x, h]
      const puntos: Punto[] = [cima, t === 0 ? cima : [x + dx * t, mix(h, rodilla, t)], [x + dx, rodilla], [x + pliegue * 2, -0.002]]
      return { x, h, puntos, luz: rng() }
    })
  })
  // Las aristas se juntan de a grupos a medida que bajan. De allí salen
  // las grandes caras triangulares de la base, más anchas que la cima.
  for (const [nivel, grupo] of [
    [2, 3],
    [3, 8],
  ]) {
    for (let i = 0; i < riscos.length; i += grupo) {
      const pin = riscos[Math.min(i + Math.floor(grupo / 2), riscos.length - 1)].puntos[nivel]
      for (let j = i; j < Math.min(i + grupo, riscos.length); j++) riscos[j].puntos[nivel] = pin
    }
  }
  return [...riscos, { ...riscos[0], x: Math.PI }]
}

const roca = cordillera()

// Cámara sin alabeo. Al proyectar cada dirección con la matriz de perspectiva
// se conservan el encuadre descentrado y la altura exacta del horizonte.
class Encuadre {
  readonly az: number
  readonly cx: number
  readonly horizonte: number
  readonly fx: number
  readonly fy: number
  readonly radio: number
  readonly cy: number
  private readonly sen: number
  private readonly cos: number

  constructor(cam: PerspectiveCamera, w: number, h: number) {
    cam.updateWorldMatrix(true, false)
    const m = cam.matrixWorld.elements,
      p = cam.projectionMatrix.elements
    this.az = Math.atan2(-m[8], m[10])
    this.sen = -m[9]
    this.cos = Math.max(0.0001, Math.hypot(m[8], m[10]))
    this.cx = (w * (1 - p[8])) / 2
    this.cy = (h * (1 + p[9])) / 2
    this.fx = (w * p[0]) / 2
    this.fy = (h * p[5]) / 2
    this.horizonte = this.cy + (this.fy * this.sen) / this.cos
    this.radio = Math.atan(Math.max(this.cx, w - this.cx) / this.fx) + 0.055
  }

  punto(a: number, y: number): Punto {
    const d = a - this.az,
      z = Math.cos(d)
    const k = 1 / Math.max(0.012, z * this.cos + y * this.sen)
    return [this.cx + this.fx * Math.sin(d) * k, this.cy - this.fy * (y * this.cos - z * this.sen) * k]
  }
}

function poligono(ctx: Contexto, color: string, puntos: Punto[]) {
  ctx.beginPath()
  for (const [x, y] of puntos) ctx.lineTo(x, y)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
}

function nubes(ctx: Contexto, cam: Encuadre, tintes: string[]) {
  const rng = createRng(173414)
  const lenticulares = [
    [-0.54, 0.116, 0.105, 0.01],
    [-0.419, 0.14, 0.113, 0.012],
    [-0.36, 0.146, 0.071, 0.007],
    [-0.39, 0.083, 0.037, 0.003],
    [-0.286, 0.104, 0.112, 0.012],
    [-0.106, 0.161, 0.111, 0.013],
  ]
  for (let i = 0; i < 164 + lenticulares.length; i++) {
    const ancho = 0.024 + 0.143 * rng() ** 1.5
    const [a, y, r, t] = lenticulares[i] ?? [vuelta * rng(), 0.092 + rng() * 0.31, ancho, ancho * (0.025 + 0.116 * rng())]
    if (Math.abs(delta(a - cam.az)) > cam.radio + r || (i >= lenticulares.length && y < 0.13 && Math.abs(delta(a - sol)) < r + 0.03))
      continue
    const at = (u: number, v: number) => cam.punto(a + u * r, y + t * v)
    ctx.globalAlpha = 0.22
    poligono(ctx, tintes[2], [
      at(-1, 0),
      at(-0.51, 0.29),
      at(-0.23, 0.95),
      at(0.12, 0.68),
      at(0.26, 0.79),
      at(0.65, 0.18),
      at(1, 0),
      at(-0.44, -0.25),
    ])
    ctx.globalAlpha = 0.47
    poligono(ctx, tintes[1], [at(-1, 0), at(-0.29, 0.39), at(0.32, 0.03), at(1, 0), at(-0.44, -0.25)])
    poligono(ctx, tintes[0], [at(-0.43, -0.47), at(0.03, -0.38), at(0.78, -0.45), at(-0.03, -0.55)])
  }
  ctx.globalAlpha = 1
}

function cielo(ctx: Contexto, cam: Encuadre, w: number, h: number, tema: Tema) {
  const p = paletas[tema]
  const cielo = ctx.createLinearGradient(0, cam.horizonte, 0, cam.horizonte - cam.fy * 0.61)
  const stops = [0, 0.135, 0.27, 0.415, 0.73, 1]
  p.cielo.forEach((color, i) => cielo.addColorStop(stops[i], color))
  ctx.fillStyle = cielo
  ctx.fillRect(0, 0, w, h)
  if (tema === 'noche') {
    const rng = createRng(12575)
    ctx.fillStyle = '#fef1d5'
    for (let i = 0; i < 3600; i++) {
      const a = rng() * vuelta,
        y = 0.11 + rng() * 0.62,
        r = rng()
      if (Math.abs(delta(a - cam.az)) > cam.radio) continue
      const [x, v] = cam.punto(a, y)
      ctx.globalAlpha = 0.34 + 0.62 * r
      ctx.fillRect(x, v, 0.47 + r, 0.47 + r)
    }
    ctx.globalAlpha = 1
  }
  nubes(ctx, cam, p.nubes)
  if (Math.abs(delta(sol - cam.az)) > cam.radio + 0.4) return
  const [x, y] = cam.punto(sol, Math.tan(0.09))
  const r = cam.fy * (tema === 'noche' ? 0.012 : 0.017)
  const corona = ctx.createRadialGradient(x, y, r, x, y, 13 * r)
  const stopsLuz = [0, 0.16, 0.49, 1]
  p.halo.forEach((color, i) => corona.addColorStop(stopsLuz[i], color))
  ctx.fillStyle = corona
  ctx.fillRect(x - 13 * r, y - 13 * r, 26 * r, 26 * r)
}

function disco(ctx: Contexto, cam: Encuadre, tema: Tema) {
  if (Math.abs(delta(sol - cam.az)) > cam.radio) return
  const [x, y] = cam.punto(sol, Math.tan(0.09))
  const r = cam.fy * (tema === 'noche' ? 0.012 : 0.017)
  ctx.fillStyle = tema === 'dia' ? '#ffffff' : '#fffde4'
  ctx.beginPath()
  ctx.arc(x, y, r, 0, vuelta)
  ctx.fill()
}

function montanas(ctx: Contexto, cam: Encuadre, tema: Tema) {
  const p = paletas[tema]
  // Una base opaca evita que el antialiasing deje líneas de cielo entre caras.
  const base: Punto[] = []
  for (const { x, h } of roca) {
    if (Math.abs(delta(x - cam.az)) < cam.radio + 0.04) base.push(cam.punto(x, h))
  }
  if (base.length) {
    base.sort((a, b) => a[0] - b[0])
    base.push([base.at(-1)![0], cam.horizonte], [base[0][0], cam.horizonte])
    poligono(ctx, p.roca[1], base)
  }
  let prev: Punto[] | undefined
  for (let i = 1; i < roca.length; i++) {
    const a = roca[i - 1],
      b = roca[i]
    if (Math.abs(delta(a.x - cam.az)) > cam.radio + 0.1) {
      prev = undefined
      continue
    }
    const next = b.puntos.map(([x, y]) => cam.punto(x, y))
    const last = prev ?? a.puntos.map(([x, y]) => cam.punto(x, y))
    prev = next
    // El granito a la izquierda del sol recibe la luz del lado opuesto.
    const pendiente = (b.h - a.h) / (b.x - a.x)
    const cara = Math.tanh(pendiente) * Math.tanh(10 * Math.sin(a.x - sol))
    for (let k = 2; k >= 0; k--) {
      if (a.puntos[k] === a.puntos[k + 1] && b.puntos[k] === b.puntos[k + 1]) continue
      if (Math.max(last[k][1], last[k + 1][1], next[k][1], next[k + 1][1]) < 0) continue
      const gama = k === 0 ? p.nieve : p.roca
      const luz = 0.47 + cara * 0.34 + (a.luz - 0.5) * 0.35 - k * 0.09
      const a1 = gama[Math.round(sat(luz) * 4)],
        a2 = gama[Math.round(sat(luz + (b.luz - 0.5) * 0.52) * 4)]
      if (a1 === a2) poligono(ctx, a1, [last[k], last[k + 1], next[k + 1], next[k]])
      else {
        if (a.puntos[k] !== b.puntos[k]) poligono(ctx, a1, [last[k], last[k + 1], next[k]])
        if (a.puntos[k + 1] !== b.puntos[k + 1]) poligono(ctx, a2, [last[k + 1], next[k + 1], next[k]])
      }
    }
  }
}

// Perfiles de lomas y lengas recortadas contra las sucesivas capas de bruma.
function loma(ctx: Contexto, cam: Encuadre, plano: number, color: string) {
  const bosque = plano > 1
  const n = bosque ? 3960 : plano === -1 ? 1180 : 326
  const step = vuelta / n,
    az = cam.az
  const start = Math.floor((az - cam.radio) / step),
    end = Math.ceil((az + cam.radio) / step)
  const puntos: Punto[] = []
  const semilla = plano * 3.7
  for (let i = start; i <= end; i++) {
    const a = i * step
    const valle = 1 - Math.exp(-((delta(a - sol) / 0.115) ** 2))
    const ondas =
      0.49 +
      0.29 * Math.sin(11 * a + semilla) +
      0.17 * Math.cos(20 * a - semilla) +
      0.11 * Math.sin(37 * a) +
      0.061 * Math.cos(83 * a + semilla) +
      0.03 * Math.sin(218 * a + semilla) +
      0.03 * Math.cos(41 * a - semilla)
    const h =
      plano === -1
        ? 0.045 + 0.03 * valle + ondas * 0.037 + 0.004 * Math.sin(198 * a) + 0.004 * Math.cos(301 * a)
        : [0.067, 0.048, 0.028, 0.013][plano] * (0.32 + 0.97 * ondas) * (0.34 + 0.66 * valle)
    if (bosque) {
      const punta = 0.001 + 0.0037 * (0.5 + 0.5 * Math.cos(a * 1493 + Math.sin(a * 589) * 17))
      puntos.push(cam.punto(a, h), cam.punto(a + step * 0.51, h + punta * (plano === 2 ? 0.58 : 1)))
    } else puntos.push(cam.punto(a, h))
  }
  const y = cam.horizonte + 3
  puntos.push([puntos.at(-1)![0], y], [puntos[0][0], y])
  poligono(ctx, color, puntos)
}

export class Horizonte {
  private cache?: HTMLCanvasElement
  private key = ''

  draw(ctx: Contexto, cam: PerspectiveCamera, w: number, h: number, tema: Tema) {
    const e = new Encuadre(cam, w, h)
    ctx.fillStyle = paletas[tema].cerros[3]
    ctx.fillRect(0, Math.max(0, e.horizonte), w + 1, h + 1)
    if (e.horizonte <= 0) return
    const dpr = Math.min(2.5, ctx.getTransform().a)
    const cover = Math.min(h, e.horizonte + 2)
    const key = [w, h, dpr, e.az, e.cx, e.fx, e.fy, e.horizonte, e.cy].map((v) => v.toFixed(6)).join('/') + tema
    const cache = (this.cache ??= document.createElement('canvas'))
    if (this.key !== key) {
      // Reservar el alto máximo del cielo evita realocar el Canvas en cada inclinación.
      const pw = Math.ceil(w * dpr),
        ph = Math.max(1, Math.ceil(Math.min(h, Math.max(h * 0.46, e.horizonte + 2)) * dpr))
      if (cache.width !== pw) cache.width = pw
      if (cache.height !== ph) cache.height = ph
      const c = cache.getContext('2d', { alpha: false })!
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      c.save()
      c.beginPath()
      c.rect(0, 0, w + 1, cover + 1)
      c.clip()
      cielo(c, e, w + 1, cover + 1, tema)
      loma(c, e, -1, paletas[tema].fondo)
      montanas(c, e, tema)
      // La neblina al pie de las paredes y en el paso del sol separa
      // la cordillera de las lomas de bosque que llegan al agua.
      const p = paletas[tema]
      const luz = c.createLinearGradient(0, e.horizonte, 0, e.horizonte - 0.17 * e.fy)
      luz.addColorStop(0, p.bruma + (tema === 'tarde' ? '92' : '62'))
      luz.addColorStop(1, p.bruma + '00')
      c.fillStyle = luz
      c.fillRect(0, Math.max(0, e.horizonte - 0.17 * e.fy), w, cover)
      loma(c, e, 0, p.cerros[0])
      if (Math.abs(delta(sol - e.az)) < e.radio + 0.3) {
        const [x, y] = e.punto(sol, 0.04)
        const resplandor = c.createRadialGradient(x, y, 0, x, y, e.fy * 0.16)
        resplandor.addColorStop(0, p.bruma + (tema === 'tarde' ? '73' : '42'))
        resplandor.addColorStop(1, p.bruma + '00')
        c.fillStyle = resplandor
        c.fillRect(x - 0.16 * e.fy, y - 0.16 * e.fy, e.fy * 0.32, e.fy * 0.32)
      }
      disco(c, e, tema)
      for (let i = 1; i < 4; i++) loma(c, e, i, p.cerros[i])
      c.restore()
      this.key = key
    }
    ctx.drawImage(cache, 0, 0, cache.width, cover * dpr, 0, 0, cache.width / dpr, cover)
  }
}
