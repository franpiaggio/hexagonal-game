import type { PerspectiveCamera } from 'three'
import { createRng, valueNoise } from '../../src/shared/random.ts'

type Tema = 'tarde' | 'dia' | 'noche'
type Zona = 'bariloche' | 'lacar'
type Punto = [number, number]
type Contexto = CanvasRenderingContext2D
const vuelta = Math.PI * 2
const sol = -0.35
const delta = (a: number) => a - vuelta * Math.round(a / vuelta)
const sat = (x: number) => Math.max(0, Math.min(1, x))
const mix = (a: number, b: number, t: number) => a + (b - a) * t

const paletas = {
  tarde: {
    cielo: ['#ffc486', '#ffe2a9', '#ffdab3', '#c3d4c6', '#77bdc2', '#458dad', '#3d6796'],
    nubarron: '#cd8880',
    nube: '#ffceb0',
    borde: '#fff0c0',
    halo: ['#fff8b6eb', '#ffdb7f95', '#ffc67339', '#ffca8000'],
    lejos: '#c19796',
    roca: ['#58577a', '#766a87', '#927e91', '#ca8e80', '#efac76'],
    nieve: ['#aea2bd', '#d9b6b8', '#ffd0a8', '#ffe6bb', '#fff8df'],
    bruma: '#ffcf97',
    cerros: ['#958695', '#766e80', '#405a66', '#233f4e'],
    ramas: ['#ba9990', '#9f866f', '#798365', '#516951'],
    luz: '#ffda88',
  },
  dia: {
    cielo: ['#eaf5e3', '#dcf5ed', '#bde7ed', '#86c9e6', '#5db1d7', '#398bbe', '#2c659b'],
    nubarron: '#91b0cb',
    nube: '#e1eff4',
    borde: '#fffff6',
    halo: ['#fffffbfa', '#fffee8a6', '#efffff47', '#fbffff00'],
    lejos: '#9bbbcf',
    roca: ['#405e7c', '#567894', '#738da1', '#98a099', '#b3ad9c'],
    nieve: ['#98b9d6', '#bad3ed', '#d6ecf9', '#ebf8fe', '#fffdf4'],
    bruma: '#d6f1ee',
    cerros: ['#7ba2ae', '#578897', '#346e76', '#1c5154'],
    ramas: ['#a0b6b2', '#84a69c', '#709481', '#477f65'],
    luz: '#fff6ce',
  },
  noche: {
    cielo: ['#c891a8', '#a282a9', '#726e9f', '#4b568f', '#30447b', '#192e5b', '#0d193b'],
    nubarron: '#544978',
    nube: '#8a83b1',
    borde: '#d5bfdf',
    halo: ['#fffbe5cc', '#bfd7ff54', '#b4cfff22', '#c9e9ff00'],
    lejos: '#74759b',
    roca: ['#202b4c', '#2a3860', '#414a72', '#555787', '#756993'],
    nieve: ['#536494', '#7181aa', '#92a3c4', '#b1c6e9', '#dcecf8'],
    bruma: '#a3abd4',
    cerros: ['#525880', '#343f68', '#1f3156', '#142341'],
    ramas: ['#737ba1', '#596489', '#394f76', '#2c3b59'],
    luz: '#ffc679',
  },
}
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

  constructor(cam: PerspectiveCamera, w: number, h: number, caida: number) {
    cam.updateWorldMatrix(true, false)
    const m = cam.matrixWorld.elements,
      p = cam.projectionMatrix.elements
    this.az = Math.atan2(-m[8], m[10])
    this.sen = -m[9]
    this.cos = Math.max(0.0001, Math.hypot(m[8], m[10]))
    this.cx = (w * (1 - p[8])) / 2
    this.cy = (h * (1 + p[9])) / 2 + caida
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

// Las coordenadas son milirradianes de azimut y milésimas del radio.
// Perspectiva desde el Nahuel Huapi: filo dentado del Catedral y el
// paredón ancho y escalonado del López al oeste, detrás del Otto.
const nahuel: Punto[] = [
  [-760, 80],
  [-610, 126],
  [-565, 110],
  [-540, 135],
  [-512, 145],
  [-493, 117],
  [-461, 98],
  [-440, 102],
  [-412, 86],
  [-392, 94],
  [-361, 72],
  [-343, 78],
  [-328, 93],
  [-319, 91],
  [-293, 116],
  [-287, 113],
  [-278, 136],
  [-266, 128],
  [-251, 149],
  [-245, 138],
  [-237, 158],
  [-230, 162],
  [-225, 145],
  [-219, 157],
  [-215, 175],
  [-210, 160],
  [-204, 164],
  [-199, 149],
  [-195, 156],
  [-189, 137],
  [-180, 133],
  [-171, 118],
  [-164, 120],
  [-154, 104],
  [-136, 98],
  [-126, 104],
  [-115, 97],
  [-96, 114],
  [-78, 129],
  [-70, 148],
  [-62, 146],
  [-59, 154],
  [-46, 156],
  [-40, 150],
  [-34, 149],
  [-27, 138],
  [-15, 143],
  [-9, 130],
  [7, 122],
  [36, 94],
  [84, 106],
  [144, 128],
  [280, 79],
]
// Desde el Lácar se ve un valle enmarcado por bosques, con el cordón
// redondeado de Chapelco a la derecha del fondo del valle.
const chapelco: Punto[] = [
  [-745, 101],
  [-571, 122],
  [-460, 89],
  [-401, 103],
  [-356, 96],
  [-310, 82],
  [-289, 84],
  [-272, 73],
  [-254, 78],
  [-217, 70],
  [-192, 86],
  [-178, 90],
  [-164, 104],
  [-152, 111],
  [-130, 118],
  [-115, 133],
  [-103, 138],
  [-89, 139],
  [-74, 133],
  [-56, 130],
  [-43, 132],
  [-33, 143],
  [-19, 154],
  [1, 152],
  [31, 143],
  [58, 134],
  [88, 116],
  [121, 122],
  [221, 93],
]
function perfil(a: number, trazo: Punto[], fondo: number) {
  const x = delta(a) * 1000
  const ultimo = trazo[trazo.length - 1][0]
  if (x < trazo[0][0] || x > ultimo) return fondo
  let i = 1
  while (x > trazo[i][0]) i++
  const [u, h] = trazo[i - 1],
    [v, k] = trazo[i]
  const t = sat(Math.min(x - trazo[0][0], ultimo - x) / 85)
  return mix(fondo, mix(h, k, (x - u) / (v - u)) / 1000, t)
}

function cielo(c: Contexto, e: Encuadre, w: number, h: number, tema: Tema, zona: Zona) {
  const p = paletas[tema]
  const g = c.createLinearGradient(0, e.horizonte, 0, e.horizonte - e.fy * 0.39)
  const niveles = [0, 0.12, 0.23, 0.375, 0.51, 0.72, 1]
  p.cielo.forEach((v, i) => g.addColorStop(niveles[i], v))
  c.fillStyle = g
  c.fillRect(0, 0, w, h)
  const noche = tema === 'noche'
  if (noche) {
    const rng = createRng(8757)
    c.fillStyle = '#fdfff9'
    for (let i = 0; i < 3810; i++) {
      const a = vuelta * rng(),
        y = 0.08 + rng() * 0.55,
        f = rng()
      if (Math.abs(delta(a - e.az)) > e.radio) continue
      const [u, v] = e.punto(a, y)
      c.globalAlpha = 0.2 + 0.72 * f
      const lado = 0.42 + f * f * 1.08
      c.fillRect(u, v, lado, lado)
      if (f > 0.978) {
        c.globalAlpha = 0.35
        c.fillRect(u - 1.6, v + 0.45, 4.5, 0.57)
        c.fillRect(u + 0.45, v - 1.6, 0.57, 4.5)
      }
    }
    c.globalAlpha = 1
  }
  const alt = tema === 'tarde' ? (zona === 'lacar' ? 0.138 : 0.123) : 0.143
  const [x, y] = e.punto(sol, alt)
  const radio = e.fy * (noche ? 0.012 : 0.017)
  if (Math.abs(delta(sol - e.az)) < e.radio + 0.28) {
    const halo = c.createRadialGradient(x, y, radio * 0.7, x, y, e.fy * 0.218)
    p.halo.forEach((t, i) => halo.addColorStop([0, 0.16, 0.45, 1][i], t))
    c.fillStyle = halo
    c.fillRect(0, 0, w, h)
    c.fillStyle = noche ? '#fff4cb' : '#ffffea'
    c.beginPath()
    c.arc(x, y, radio, 0, vuelta)
    c.fill()
  }
  // Bancos de nubes lenticulares a distintas alturas. Cada franja
  // comparte el mismo contorno, desplazado por el viento en altura.
  const rng = createRng(zona === 'bariloche' ? 347687 : 79047)
  const nubes = [
    [-0.48, 0.178, 0.11, 0.008],
    [-0.394, 0.184, 0.084, 0.004],
    [-0.32, 0.102, 0.052, 0.004],
    [-0.19, 0.206, 0.115, 0.006],
    [-0.125, 0.21, 0.079, 0.005],
    [-0.061, 0.184, 0.09, 0.012],
    [0.013, 0.19, 0.078, 0.006],
    [-0.255, 0.118, 0.082, 0.003],
  ]
  for (let i = 0; i < 155; i++) {
    const [a, y, r, t] = nubes[i] ?? [rng() * vuelta, 0.093 + rng() * 0.29, 0.03 + rng() * 0.12, 0.003 + rng() ** 2 * 0.019]
    if (Math.abs(delta(a - e.az)) > e.radio + r) continue
    if (e.punto(a, y - t)[1] < -2 * t * e.fy) continue
    if (i >= nubes.length && Math.abs(delta(a - sol)) < r + 0.02 && Math.abs(y - alt) < 0.041) continue
    const capa = (az: number, alto: number, ancho: number, grosor: number, color: string, op: number) => {
      const borde: Punto[] = [],
        base: Punto[] = []
      for (let k = -16; k <= 16; k++) {
        const u = k / 16
        const j = (1 - u * u) * (0.72 + 0.21 * Math.sin(i + u * 5) + 0.18 * Math.sin(i * 2.39 + u * 13) + 0.11 * Math.sin(i + u * 28))
        borde.push(e.punto(az + ancho * u, alto + grosor * j))
        base.push(e.punto(az + ancho * u, alto - grosor * j * 0.32))
      }
      c.globalAlpha = op * (noche ? 0.47 : 1)
      poligono(c, color, borde.concat(base.reverse()))
    }
    capa(a, y, r, t, p.nubarron, 0.37)
    capa(a + r * 0.08, y + t * 0.35, r * 0.82, t * 0.76, p.nube, 0.79)
    capa(a - r * 0.08, y - t * 0.24, r * 0.84, t * 0.25, p.borde, 0.85)
  }
  c.globalAlpha = 1
}

// El dibujo se repite al completar una órbita. Cada punto de la cresta
// encadena una arista de roca, una veta de nieve y un contrafuerte.
function cordillera(c: Contexto, e: Encuadre, tema: Tema, zona: Zona) {
  const p = paletas[tema],
    lacar = zona === 'lacar'
  const n = 2400,
    paso = vuelta / n
  const aristas = []
  for (let i = Math.floor((e.az - e.radio - 0.09) / paso); i <= Math.ceil((e.az + e.radio + 0.09) / paso); i++) {
    const a = i * paso,
      b = delta(a)
    const ruido = (freq: number, s: number) => valueNoise(b * freq, s, 4567) - 0.5
    const fondo = 0.07 + 0.021 * Math.sin(9 * a) + 0.018 * Math.cos(23 * a) + 0.009 * Math.cos(41 * a) + 0.007 * Math.sin(87 * a)
    const filo = perfil(a, lacar ? chapelco : nahuel, fondo)
    const t = filo * 0.92 + (ruido(115, 1) * 0.009 + ruido(414, 5) * 0.006) * (lacar ? 0.51 : 1)
    const pliegue = 0.023 * Math.sin(27 * a) + 0.014 * Math.cos(67 * a) + 0.003 * ruido(177, 9)
    const ladera = t * (0.61 + 0.11 * Math.sin(53 * a) + ruido(90, 4) * 0.13)
    const blanco = sat((t - (lacar ? 0.097 : 0.087) + ruido(80, 9) * 0.021) * 28)
    const nieve = blanco * (0.12 + 0.47 * (ruido(103, 8) + 0.5) + 0.41 * (ruido(298, 6) + 0.5))
    const rodilla: Punto = [a + pliegue, ladera]
    const cima: Punto = [a, t]
    const pie: Punto = [a + pliegue * 1.73, -0.007]

    const lejos = e.punto(a, 0.082 + 0.017 * Math.sin(31 * a) + 0.006 * Math.cos(101 * a) + 0.006 * ruido(155, 2))
    aristas.push({
      a,
      t,
      nieve,
      lejos,
      cima: e.punto(...cima),
      linea: cima,
      medio: e.punto(...rodilla),
      pie: e.punto(...pie),
      ruido: ruido(330, 13),
    })
  }
  for (const [nombre, n] of [
    ['medio', 5],
    ['pie', 10],
  ] as const) {
    // Hacer converger las aristas, sin cambiar su posición al desplazar la cámara.
    for (let i = 0; i < aristas.length; i++) {
      const celda = Math.round(aristas[i].a / paso)
      const centro = Math.round(celda / n) * n - celda + i
      if (centro >= 0 && centro < aristas.length) aristas[i][nombre] = aristas[centro][nombre]
    }
  }
  for (const v of aristas) {
    v.linea = [mix(v.cima[0], v.medio[0], v.nieve), mix(v.cima[1], v.medio[1], v.nieve)]
  }
  const cerrar = (borde: Punto[], color: string) => {
    const fondo = e.horizonte + 3
    poligono(c, color, [...borde, [borde[borde.length - 1][0], fondo], [borde[0][0], fondo]])
  }
  cerrar(
    aristas.map((v) => v.lejos),
    p.lejos,
  )
  cerrar(
    aristas.map((v) => v.cima),
    p.roca[1],
  )
  const tono = (colores: string[], nivel: number) => colores[Math.round(4 * sat(nivel))]
  for (let i = 1; i < aristas.length; i++) {
    const a = aristas[i - 1],
      b = aristas[i]
    if (Math.abs(a.a - e.az) > e.radio + 0.038) continue
    const lado = Math.tanh(18 * Math.sin(a.a - sol))
    const pendiente = (b.t - a.t) / paso
    const plano = (aristas[Math.min(i + 5, aristas.length - 1)].t - aristas[Math.max(i - 6, 0)].t) / (paso * 11)
    const luz = 0.48 + lado * (0.19 * Math.tanh(pendiente) + 0.26 * Math.tanh(plano)) + a.ruido * 0.55
    const roca = tono(p.roca, luz - 0.08)
    poligono(c, roca, [a.cima, b.cima, b.medio, a.medio])
    poligono(c, tono(p.roca, luz * 0.66), [a.medio, b.medio, b.pie, a.pie])
    if (a.linea[1] !== a.cima[1] || b.linea[1] !== b.cima[1]) {
      poligono(c, tono(p.nieve, luz), [a.cima, b.cima, b.linea, a.linea])
      if (a.ruido > 0.09) {
        const q: Punto = [mix(a.cima[0], a.medio[0], 0.87), mix(a.cima[1], a.medio[1], 0.87)]
        poligono(c, tono(p.nieve, luz - 0.15), [a.linea, b.linea, q])
      }
    }
  }
  // Vetas de granito y canales de deshielo cortan los grandes planos.
  for (const v of aristas) {
    if (v.t < 0.074 || Math.abs(v.a - e.az) > e.radio + 0.024) continue
    const w = e.fy * paso
    const par = v.ruido > 0 ? 1 : -1
    for (let j = 0; j < 3; j++) {
      const a = sat(0.23 + 0.29 * j + v.ruido * 0.37)
      const u = mix(v.cima[0], v.medio[0], a),
        h = mix(v.cima[1], v.medio[1], a)
      const x = mix(v.cima[0], v.medio[0], a + 0.23),
        y = mix(v.cima[1], v.medio[1], a + 0.21)
      c.globalAlpha = 0.5
      poligono(c, v.nieve > a && v.ruido > -0.19 ? p.nieve[4] : p.roca[0], [
        [u, h],
        [u + w * 0.67 * par, h + w * 0.64],
        [x, y],
      ])
      if (v.ruido > 0.12) {
        c.globalAlpha = 0.38
        poligono(c, p.nieve[3], [
          [u, h + w * 0.5],
          [x + w * 0.43, y],
          [x + w * 1.2, y + w * 2.1],
        ])
      }
    }
  }
  c.globalAlpha = 1
  const niebla = c.createLinearGradient(0, e.horizonte, 0, e.horizonte - 0.162 * e.fy)
  niebla.addColorStop(0, p.bruma + 'eb')
  niebla.addColorStop(0.52, p.bruma + '4a')
  niebla.addColorStop(1, p.bruma + '00')
  c.fillStyle = niebla
  c.fillRect(0, 0, e.cx * 2 + e.fx, e.horizonte + 2)
}

// Perfiles de las dos orillas del Lácar, hacia el valle del Pocahullo.
// Bandurrias y el Curruhuinca cierran la izquierda. El Comandante Díaz
// entra en el cuadro desde el sur, escalonado delante del Chapelco.
const valle: Punto[][] = [
  [
    [-680, 133],
    [-499, 156],
    [-420, 131],
    [-383, 124],
    [-332, 101],
    [-282, 95],
    [-227, 63],
    [-177, 76],
    [-139, 72],
    [-89, 84],
    [25, 119],
    [99, 169],
    [322, 79],
  ],
  [
    [-591, 125],
    [-465, 149],
    [-415, 123],
    [-355, 90],
    [-320, 87],
    [-276, 56],
    [-232, 52],
    [-187, 35],
    [-114, 42],
    [-43, 73],
    [4, 111],
    [56, 123],
    [190, 66],
  ],
  [
    [-620, 196],
    [-461, 156],
    [-392, 103],
    [-339, 85],
    [-301, 52],
    [-263, 38],
    [-210, 21],
    [-137, 25],
    [-76, 43],
    [-41, 59],
    [22, 95],
    [116, 127],
    [256, 51],
  ],
  [
    [-691, 93],
    [-520, 171],
    [-435, 111],
    [-398, 87],
    [-385, 66],
    [-345, 45],
    [-324, 32],
    [-280, 12],
    [-208, 8],
    [-120, 11],
    [-59, 25],
    [-35, 46],
    [30, 78],
    [180, 83],
  ],
]
const otto: Punto[] = [
  [-627, 69],
  [-506, 94],
  [-436, 89],
  [-369, 55],
  [-322, 58],
  [-285, 71],
  [-259, 75],
  [-223, 72],
  [-169, 54],
  [-121, 38],
  [-62, 33],
  [10, 50],
  [121, 72],
]
// La confitería circular y las cabinas rojas apenas recortadas contra la nieve.
function teleferico(c: Contexto, e: Encuadre, tema: Tema) {
  if (Math.abs(delta(-0.282 - e.az)) > e.radio + 0.08) return
  const p = paletas[tema]
  const color = p.cerros[2]
  const at = (t: number) => e.punto(mix(-0.26, -0.378, t), 0.079 - 0.037 * t - 0.0017 * Math.sin(t * 3 * Math.PI))
  const r = e.fy * 0.0031
  c.save()
  c.globalAlpha = 0.79
  c.strokeStyle = color
  c.lineWidth = Math.max(0.54, 0.17 * r)
  c.beginPath()
  for (let i = 0; i <= 32; i++) c.lineTo(...at(i / 32))
  c.stroke()
  const [x, y] = at(0)
  c.fillStyle = color
  c.fillRect(x - r * 1.57, y - r * 0.57, r * 3.14, r * 1.97)
  c.fillStyle = p.luz
  c.fillRect(x - r * 1.44, y - r * 0.28, r * 2.88, r * 0.42)
  poligono(c, color, [
    [x - r * 2, y - r * 0.52],
    [x, y - r * 1.32],
    [x + r * 2, y - r * 0.52],
  ])
  for (const t of [0.12, 0.31, 0.49, 0.74, 0.91]) {
    const [u, v] = at(t)
    c.fillStyle = color
    c.fillRect(u - 0.08 * r, v, 0.16 * r, 0.81 * r)
    c.fillStyle = tema === 'noche' ? p.luz : '#a34139'
    c.fillRect(u - 0.65 * r, v + 0.64 * r, r * 1.3, r * 1.15)
    c.fillStyle = tema === 'noche' ? color : '#ffe7b8'
    c.fillRect(u - 0.47 * r, v + 0.77 * r, r * 0.94, r * 0.38)
  }
  c.restore()
}

function aves(c: Contexto, e: Encuadre, zona: Zona, tema: Tema) {
  if (tema === 'noche') return
  const lacar = zona === 'lacar'
  const a = lacar ? -0.231 : -0.14
  if (Math.abs(delta(a - e.az)) > e.radio + 0.06) return
  c.fillStyle = paletas[tema].cerros[3]
  c.globalAlpha = 0.81
  for (const [da, dy, escala] of [
    [0, 0, 1],
    [0.016, 0.008, 0.76],
    [0.025, 0.0015, 0.45],
    [-0.017, 0.003, 0.52],
  ].slice(0, lacar ? 4 : 2)) {
    const [x, y] = e.punto(a + da, (lacar ? 0.125 : 0.154) + dy)
    const r = e.fy * 0.0057 * escala
    c.beginPath()
    c.moveTo(x - r, y - 0.39 * r)
    c.quadraticCurveTo(x - 0.33 * r, y - 0.44 * r, x, y - 0.07 * r)
    c.quadraticCurveTo(x + 0.42 * r, y - 0.61 * r, x + r, y - 0.36 * r)
    c.quadraticCurveTo(x + 0.34 * r, y - 0.34 * r, x, y + 0.19 * r)
    c.quadraticCurveTo(x - 0.53 * r, y - 0.29 * r, x - r, y - 0.39 * r)
    c.fill()
  }
  c.globalAlpha = 1
}

function bosques(c: Contexto, e: Encuadre, tema: Tema, zona: Zona) {
  const p = paletas[tema],
    lacar = zona === 'lacar'
  for (let k = 0; k < 4; k++) {
    const paso = vuelta / (k < 2 ? 960 : 2700)
    const borde: Punto[] = []
    const sitios = []
    const seed = k * 37 + 193
    for (let i = Math.floor((e.az - e.radio) / paso); i <= Math.ceil((e.az + e.radio) / paso); i++) {
      const a = i * paso,
        b = delta(a)
      const ruido = (f: number, s: number) => valueNoise(b * f, s, seed)
      const base =
        (0.69 + 0.19 * Math.sin(15 * a + 4 * k) + 0.14 * Math.cos(42 * a + k * 2) + 0.067 * Math.cos(97 * a)) *
        [0.096, 0.068, 0.044, 0.024][k]
      const monte = lacar ? perfil(a, valle[k], base) : k === 1 ? perfil(a, otto, base) : base
      const h = monte + 0.009 * (ruido(81, 2) - 0.5) + 0.004 * (ruido(246, 8) - 0.5)
      const arbol = k < 2 ? 0 : (0.0003 + 0.005 * ruido(912, 1) ** 1.6) * (k === 2 ? 0.7 : 1.32)
      const punto = e.punto(a, h)
      borde.push(punto)
      if (arbol) borde.push(e.punto(a + 0.54 * paso, h + arbol))
      sitios.push({ a, h, punto, luz: ruido(40, 3), t: ruido(290, 7) })
    }
    const hasta = e.horizonte + 3
    const tonos =
      lacar && tema !== 'noche'
        ? tema === 'dia'
          ? ['#739baa', '#578784', '#306c62', '#124646']
          : ['#99848e', '#737275', '#36595c', '#233e42']
        : p.cerros
    poligono(c, tonos[k], [...borde, [borde[borde.length - 1][0], hasta], [borde[0][0], hasta]])
    const luces: Punto[] = []
    c.beginPath()
    // Manchas de sol entre los paños de bosque y en las quebradas.
    for (let i = 1; i < sitios.length; i++) {
      const v = sitios[i],
        u = sitios[i - 1]
      if (v.luz < 0.25) continue
      const dx = 0.011 * Math.cos(44 * v.a + seed)
      const final = e.punto(v.a + dx, v.h * (0.31 + v.t * 0.49))
      c.moveTo(...u.punto)
      c.lineTo(...v.punto)
      c.lineTo(...final)
      c.closePath()
      if (k > 0 && v.t > 0.25) {
        for (let j = 1; j < 5; j++) {
          const t = valueNoise(delta(v.a) * 815, j, seed)
          const [x, y] = e.punto(v.a + dx * t, v.h * (0.97 - 0.64 * t))
          const r = e.fy * (0.00057 + 0.0015 * t)
          c.moveTo(x - r, y + r)
          c.lineTo(x, y - r * 2.4)
          c.lineTo(x + r, y + r)
          c.closePath()
          if (k === 3 && j === 1 && v.t > 0.66 && v.luz > 0.61) luces.push([x, y])
        }
      }
    }
    c.globalAlpha = k > 1 ? 0.25 : 0.17
    c.fillStyle = p.ramas[k]
    c.fill()
    c.fillStyle = p.luz
    c.globalAlpha = tema === 'noche' ? 0.96 : 0.38
    const r = e.fy * 0.0019
    for (const [x, y] of luces) {
      c.fillRect(x, y, r * 0.75, r * 0.47)
      c.fillRect(x + r * 1.4, y + r * 0.15, r * 0.47, r * 0.32)
    }
    c.globalAlpha = 1
    if (k < 3) {
      const grad = c.createLinearGradient(0, e.horizonte, 0, e.horizonte - 0.12 * e.fy)
      grad.addColorStop(0, p.bruma + (lacar ? '93' : '60'))
      grad.addColorStop(1, p.bruma + '00')
      c.fillStyle = grad
      c.fillRect(0, 0, e.cx * 2 + e.fx, hasta)
    }
    if (k === 1 && !lacar) teleferico(c, e, tema)
    if (k === 1 && Math.abs(delta(sol - e.az)) < e.radio + 0.12) {
      const [x, y] = e.punto(sol, 0.09),
        r = e.fy * 0.16
      const g = c.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, p.bruma + (tema === 'tarde' ? 'ad' : '50'))
      g.addColorStop(1, p.bruma + '00')
      c.fillStyle = g
      c.fillRect(x - r, y - r, 2 * r, 2 * r)
    }
  }
}
export class Horizonte {
  private cache?: HTMLCanvasElement
  private key = ''

  draw(ctx: Contexto, cam: PerspectiveCamera, w: number, h: number, tema: Tema, zona: Zona = 'bariloche', caida = 0) {
    const e = new Encuadre(cam, w, h, caida)
    ctx.fillStyle = paletas[tema].cerros[3]
    ctx.fillRect(0, Math.max(0, e.horizonte), w + 1, h + 1)
    if (e.horizonte <= 0) return
    const dpr = Math.min(2.5, ctx.getTransform().a)
    const cover = Math.min(h, e.horizonte + 2)
    const key = [w, h, dpr, e.az, e.cx, e.fx, e.fy, e.horizonte, e.cy].map((v) => v.toFixed(6)).join('/') + tema + zona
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
      cielo(c, e, w + 1, cover + 1, tema, zona)
      cordillera(c, e, tema, zona)
      bosques(c, e, tema, zona)
      aves(c, e, zona, tema)
      c.restore()
      this.key = key
    }
    ctx.drawImage(cache, 0, 0, cache.width, cover * dpr, 0, 0, cache.width / dpr, cover)
  }
}
