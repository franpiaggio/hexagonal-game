import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { axialToWorld, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng, valueNoise } from '../../src/shared/random.ts'
import type { Board } from '../05-juego/rules.ts'
import { APOTHEM, dirOf, R } from '../05-juego/terrain.ts'

type Punto = [x: number, y: number, z: number]
type Vertice = { p: Punto; c: Color }

export const NIVEL_LAGO = -0.26
const nivel = NIVEL_LAGO
const fondo = -0.85
const profundo = new Color(0x0b599f)
const cristal = new Color(0x167fd1)
const celeste = new Color(0x1bc8de)
const playa = new Color(0x7debd3)
const espuma = 0xd8fff6
const tau = Math.PI * 2
const unidad = (t: number) => Math.max(0, Math.min(1, t))

/** El lago forma parte de la maqueta. Cada Celda tiene su propia superficie
 * cuya profundidad se calcula desde los bordes que no continúan en agua. */
export function agua(board: Board, cell: Axial): BufferGeometry {
  const xyz: number[] = [],
    rgb: number[] = []
  const [cx, cz] = axialToWorld(cell.q, cell.r, R)
  const semilla = board.get(cell)?.def.id ?? 91
  const rng = createRng(semilla ^ 0x123abc)
  const lados = Array.from({ length: 6 }, (_, k) => {
    const [nx, nz] = dirOf(k)
    const tipo = board.get(neighbor(cell, k))?.def.kind
    const sitio = (u: number, d: number, y: number = nivel): Punto => [nx * (APOTHEM - d) + nz * u, y, nz * (APOTHEM - d) - nx * u]
    return { nx, nz, tipo, sitio }
  })
  const orillas = lados.filter((l) => l.tipo !== 'lago')
  const puerto = lados.some((l) => l.tipo === 'linde')
  const velero = !puerto && (lados.every((l) => !l.tipo) || semilla % 3 === 0)
  const pigmento = new Color()
  function punto(p: Punto, c: Color, brillo = 1) {
    xyz.push(...p)
    rgb.push(c.r * brillo, c.g * brillo, c.b * brillo)
  }
  function cara(tinte: number, a: Punto, b: Punto, c: Punto, d?: Punto) {
    pigmento.setHex(tinte)
    for (const p of d ? [a, b, c, a, c, d] : [a, b, c]) punto(p, pigmento)
  }
  // Proyectar sobre los segmentos finitos y no sobre sus rectas evita
  // costuras en la esquina interior donde se juntan dos o tres lagos.
  function superficie(p: Punto): Vertice {
    const [x, , z] = p
    let distancia = 1.5
    for (const { nx, nz } of orillas) {
      const normal = APOTHEM - x * nx - z * nz
      const fuera = Math.max(0, Math.abs(x * nz - z * nx) - 1)
      distancia = Math.min(distancia, Math.hypot(normal, fuera))
    }
    const a = valueNoise((cx + x) * 1.35, (cz + z) * 1.62, 711)
    const b = valueNoise((cx + x) * 1.7, (cz + z) * 5, 1254)
    const d = distancia * (0.85 + 0.45 * a)
    const c = profundo
      .clone()
      .lerp(cristal, 0.12 + 0.75 * a)
      .lerp(celeste, unidad(1 - d / 1.08) ** 1.45)
      .lerp(playa, unidad(1 - d / 0.36) * 0.84)
      .multiplyScalar(0.89 + b * 0.23)
    return { p, c }
  }
  function triangulo(a: Vertice, b: Vertice, c: Vertice) {
    for (const v of [a, b, c]) punto(v.p, v.c)
  }
  const centro = superficie([0, nivel, 0])
  const n = 7
  for (const { tipo, sitio } of lados) {
    let fila = [centro]
    for (let j = 1; j <= n; j++) {
      const f = j / n
      const sig = Array.from({ length: j + 1 }, (_, i) => superficie(sitio((2 * i - j) / n, (1 - f) * APOTHEM)))
      for (let i = 0; i < j; i++) {
        triangulo(fila[i], sig[i], sig[i + 1])
        if (i) triangulo(fila[i - 1], sig[i], fila[i])
      }
      fila = sig
    }
    if (tipo === 'lago') continue
    // Corte del lago. Debajo de la lámina azul se ve el lecho de ripio.
    if (!tipo) {
      const capas = [0x46cede, 0x136292, 0xc79262, 0x86573e, 0x603530]
      const perfil = (u: number) => {
        const [x, , z] = sitio(u, 0)
        const r = valueNoise((cx + x) * 2, (cz + z) * 2, 523)
        const limo = -0.544 + 0.065 * r
        return [nivel, nivel - 0.047, limo, limo - 0.044 - 0.034 * r, -0.777 + 0.06 * r, fondo].map((y) => sitio(u, 0, y))
      }
      let a = perfil(-1)
      for (let i = 1; i <= n; i++) {
        const b = perfil((2 * i) / n - 1)
        for (let j = 0; j < capas.length; j++) cara(capas[j], a[j], b[j], b[j + 1], a[j + 1])
        a = b
      }
      continue
    }
    // Una lengua de arena baja hacia el agua y se afina en las esquinas.
    const perfil = (u: number) => {
      const [x, , z] = sitio(u, 0)
      const d = (1 - u * u) * (tipo === 'linde' ? 0.095 : 0.17 + 0.16 * valueNoise(3 * (cx + x), 3 * (cz + z), 12))
      return [sitio(u, 0, -0.049), sitio(u, d * 0.38, -0.152), sitio(u, d * 0.88, nivel + 0.029), sitio(u, d, nivel)]
    }
    let a = perfil(-1)
    for (let i = 1; i <= 10; i++) {
      const b = perfil(i / 5 - 1)
      cara(0xa9794d, a[0], b[0], b[1], a[1])
      cara(i % 3 ? 0xe9c17b : 0xe4b674, a[1], b[1], b[2], a[2])
      cara(0xe7e2b2, a[2], b[2], b[3], a[3])
      a = b
    }
    if (puerto) continue
    const signo = rng.chance(0.5) ? 1 : -1
    for (let i = 0; i < 3; i++) {
      const u = signo * (i * 0.21 - 0.13 + 0.08 * rng())
      const r = (0.165 - i * 0.047) * (0.89 + rng() * 0.34)
      const d = 0.215 + 0.1 * rng()
      const cima = sitio(u + r * 0.11, d, nivel + 1.32 * r)
      const piedra = (j: number, alto: boolean) => {
        const t = (tau * j) / 5
        const f = r * (alto ? 0.69 : 1)
        return sitio(u + f * Math.cos(t), d + f * Math.sin(t), nivel + (alto ? 0.84 * r : -0.01))
      }
      for (let j = 0; j < 5; j++) {
        cara(0x787678, piedra(j, false), piedra(j + 1, false), piedra(j + 1, true), piedra(j, true))
        cara(0xb3a38d, piedra(j, true), piedra(j + 1, true), cima)
      }
    }
    for (let i = 0; i < 10; i++) {
      const u = -signo * (0.39 + rng() * 0.24)
      const d = 0.121 + 0.106 * rng()
      const h = 0.21 + 0.23 * rng()
      cara(
        rng.pick([0x9cab34, 0x6e9835, 0xd3ab43]),
        sitio(u - 0.023, d, nivel - 0.018),
        sitio(u + 0.023, d, nivel - 0.018),
        sitio(u + (rng() - 0.5) * 0.18, d + 0.081 * rng(), nivel + h),
      )
    }
    for (let i = 0; i < 3; i++) {
      const u = (i - 1) * 0.53 + 0.12 * rng()
      const d = 0.44 - 0.2 * u * u + 0.108 * rng()
      const p = (s: number, t: number) => sitio(u + s, d + t, nivel + 0.009)
      cara(espuma, p(-0.22, -0.04), p(0.17, -0.028), p(0.05, 0.016), p(-0.11, 0.012))
    }
  }
  // El viento dibuja brillos alargados entre las piedras y el velero.
  for (let i = 0; i < 23; i++) {
    const t = rng() * tau
    const r = Math.sqrt(rng()) * 1.345
    const x = Math.cos(t) * r,
      z = Math.sin(t) * r
    if (velero && r < 0.75) continue
    const w = 0.068 + 0.163 * rng()
    const h = 0.011 + 0.024 * rng()
    const y = nivel + 0.006 + rng() * 0.004
    cara(i % 3 ? 0x72dceb : espuma, [x - w, y, z], [x, y, z + h], [x + w, y, z - 0.023], [x + w * 0.12, y, z - h - 0.016])
  }
  if (velero) {
    const ang = (rng() - 0.5) * 1.1 + 0.1
    const s = Math.sin(ang),
      c = Math.cos(ang)
    // Proa hacia +X. La sombra de contacto y la estela también se ven
    // en las miniaturas, que no usan mapas de sombras.
    const pt = (x: number, y: number, z: number): Punto => [x * c - z * s, nivel + y, x * s + z * c]
    for (const mano of [-1, 1]) {
      cara(0x09577c, pt(0.68, 0.012, 0), pt(-0.31, 0.012, 0.272 * mano), pt(-0.57, 0.012, 0.218 * mano), pt(-0.53, 0.012, 0))
      cara(
        espuma,
        pt(0.37, 0.014, 0.13 * mano),
        pt(-0.66, 0.014, 0.33 * mano),
        pt(-1.17, 0.014, 0.52 * mano),
        pt(-0.44, 0.014, 0.324 * mano),
      )
      cara(0x91e8e6, pt(-0.38, 0.015, 0.38 * mano), pt(-1.16, 0.015, 0.604 * mano), pt(-0.68, 0.015, 0.511 * mano))
    }
    const casco = [
      [-0.53, -0.142],
      [-0.15, -0.211],
      [0.25, -0.165],
      [0.685, 0],
      [0.25, 0.165],
      [-0.15, 0.211],
      [-0.53, 0.142],
    ]
    const cubierta = pt(0, 0.216, 0)
    const tabla = (i: number, h: number, f: number) => {
      const [x, z] = casco[i % casco.length]
      return pt(x * f, h, z * f)
    }
    for (let i = 0; i < casco.length; i++) {
      cara(0x9f3521, tabla(i, -0.012, 0.78), tabla(i + 1, -0.012, 0.78), tabla(i + 1, 0.101, 0.96), tabla(i, 0.101, 0.96))
      cara(0xf0e2ca, tabla(i, 0.101, 0.96), tabla(i + 1, 0.101, 0.96), tabla(i + 1, 0.172, 1), tabla(i, 0.172, 1))
      cara(0x593929, tabla(i, 0.172, 1), tabla(i + 1, 0.172, 1), tabla(i + 1, 0.207, 1), tabla(i, 0.207, 1))
      cara(0xda9651, cubierta, tabla(i + 1, 0.207, 1), tabla(i, 0.207, 1))
    }
    cara(0x244352, pt(-0.42, 0.217, -0.103), pt(-0.42, 0.217, 0.103), pt(-0.12, 0.217, 0.103), pt(-0.12, 0.217, -0.103))
    const mastil = (i: number, h: number) => pt(0.064 + 0.018 * Math.cos((tau * i) / 5), h, 0.018 * Math.sin((tau * i) / 5))
    for (let i = 0; i < 5; i++) cara(0x653722, mastil(i, 0.19), mastil(i, 1.47), mastil(i + 1, 1.47), mastil(i + 1, 0.19))
    cara(0xe74324, pt(0.06, 1.47, 0), pt(-0.26, 1.399, 0.085), pt(0.06, 1.338, 0))
    // La curvatura de la lona deja ver ambas velas también desde arriba.
    for (const mano of [-1, 1]) {
      const vela = (u: number, t: number) => {
        const panza = Math.sin(u * Math.PI) * 0.153
        const pie = mano === -1 ? 0.343 : 0.263
        return pt(
          0.064 + mano * (0.037 + u * (1 - 0.953 * t) * (mano === -1 ? 0.634 : 0.516)),
          pie + t * (mano === -1 ? 0.975 : 0.902) - u * 0.042 * (1 - t),
          (panza + 0.229 * u) * (1 - t) + 0.026 * u,
        )
      }
      const bandas = [0, 0.1, 0.59, 0.725, 1]
      for (let j = 1; j < bandas.length; j++) {
        const a = bandas[j - 1],
          b = bandas[j]
        const color = mano === 1 ? (j === 2 ? 0xff9228 : 0xef4c20) : j === 3 ? 0xffb73b : 0xfff5db
        for (let i = 0; i < 4; i++) {
          const u = mano === 1 ? i / 4 : 1 - i / 4,
            v = u + mano / 4
          cara(color, vela(u, a), vela(v, a), vela(v, b), vela(u, b))
        }
      }
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  g.computeVertexNormals()
  return g
}
