import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { axialToWorld, neighbor } from '../../src/shared/hex.ts'
import { createRng, valueNoise } from '../../src/shared/random.ts'
import type { Board } from '../05-juego/rules.ts'
import { APOTHEM, R } from '../05-juego/terrain.ts'
import { MAR } from './camara.ts'
import { amarres, id } from './partida.ts'

type Punto = [x: number, y: number, z: number]
const tau = Math.PI * 2
const granito = [0x877f82, 0x707885, 0x565662, 0x9b8b80, 0xb6a293, 0x636c73]
const toba = [0x826864, 0xb98f74, 0xb17958, 0x8b7e71, 0x706465]
const mezclar = (a: number, b: number, t: number) => a + (b - a) * t
const interpolar = (a: Punto, b: Punto, t: number): Punto => [mezclar(a[0], b[0], t), mezclar(a[1], b[1], t), mezclar(a[2], b[2], t)]

/** Ribera entre la pared de cada ficha y el plano del agua. Al ocupar un
 * hueco desaparece también la orilla de sus vecinos que miraba hacia él. */
export function costa(board: Board, zona: 'bariloche' | 'lacar'): BufferGeometry | null {
  if (!board.cells.size) return null
  const xyz: number[] = [],
    rgb: number[] = []
  const c = new Color()
  function punto(p: Punto, luz: number) {
    xyz.push(...p)
    rgb.push(c.r * luz, c.g * luz, c.b * luz)
  }
  function cara(a: Punto, b: Punto, d: Punto, l = 1, m = l, n = l) {
    punto(a, l)
    punto(b, m)
    punto(d, n)
  }
  const puertos = amarres(board)
  const tramos = [...board.cells.values()].flatMap(({ cell, def }) =>
    [0, 1, 2, 3, 4, 5].filter((k) => !board.get(neighbor(cell, k))).map((k) => ({ cell, k, monte: def.kind === 'monte' })),
  )
  if (!tramos.length) return null

  // Un presupuesto por borde limita el costo incluso en archipiélagos.
  const limite = Math.floor(15000 / tramos.length)
  const cortes = Math.min(12, Math.max(2, Math.floor(limite / 12)))
  const sur = zona === 'lacar'
  for (const { cell, k, monte } of tramos) {
    const hasta = xyz.length + limite * 9
    const entra = (caras: number) => xyz.length + caras * 9 <= hasta
    const [x, z] = axialToWorld(cell.q, cell.r, R)
    const ang = (k * tau) / 6,
      nx = Math.cos(ang),
      nz = -Math.sin(ang)
    const seed = Math.imul(cell.q, 73856093) ^ Math.imul(cell.r, 19349663) ^ Math.imul(k + 7, 83492791)
    const rng = createRng(seed)
    const embarcadero = puertos.get(id(cell)) === k
    const roca = monte || rng.chance(sur ? 0.24 : 0.48)
    const paleta = roca ? granito : toba

    // En una punta las dos normales se separan. En una ensenada se
    // cruzan. Cada extremo de la franja sigue la bisectriz compartida.
    const inicio = (board.get(neighbor(cell, k + 1)) ? 1 : -1) / Math.sqrt(3)
    const fin = (board.get(neighbor(cell, k - 1)) ? -1 : 1) / Math.sqrt(3)
    const seccion = (u: number) => {
      const dx = x + nx * APOTHEM - nz * u
      const dz = z + nz * APOTHEM + nx * u
      const giro = mezclar(inicio, fin, (1 + u) / 2)
      const pie = (ancho: number, y: number): Punto => [dx + (nx - nz * giro) * ancho, y, dz + (nz + nx * giro) * ancho]
      const onda = valueNoise(dx * 2.4, dz * 2.4, 720)
      const pendiente = valueNoise(dx * 0.85, dz * 0.85, 218)
      const ancho = 0.155 + 0.177 * onda + 0.083 * pendiente + (1 - u * u) * (roca ? -0.025 : 0.175)
      return [
        pie(0, -0.049 - 0.06 * pendiente),
        pie(ancho * (0.19 + 0.17 * pendiente), -0.165 - 0.056 * onda),
        pie(ancho * 0.82, MAR + 0.035 + 0.018 * onda),
        pie(ancho, MAR),
      ]
    }
    // La cantidad de divisiones no afecta a los grupos de rocas ya colocados.
    const sombra = createRng(seed ^ 3173)
    const borde = Array.from({ length: cortes + 1 }, (_, j) => seccion(-1 + (2 * j) / cortes))
    const tintes = roca ? [0x94897d, 0xc4af90, 0x8d7e72] : sur ? [0xb68a56, 0xefc684, 0xae8058] : [0xae885d, 0xdcb885, 0xa07f69]
    for (let j = 0; j < cortes; j++) {
      const a = borde[j],
        b = borde[j + 1]
      for (let i = 0; i < 3; i++) {
        c.setHex(tintes[i])
        const luz = 0.88 + sombra() * 0.21
        const baja = luz * (i === 2 ? 0.62 : 0.91)
        cara(a[i], b[i], a[i + 1], luz, luz, baja)
        cara(b[i], b[i + 1], a[i + 1], luz, baja, baja)
      }
    }
    const orilla = (u: number, i = 3) => {
      const t = Math.max(0, Math.min(1, (u + 1) * 0.5)) * cortes
      const j = Math.min(cortes - 1, Math.floor(t))
      return interpolar(borde[j][i], borde[j + 1][i], t - j)
    }
    // Media luna de espuma, interrumpida por pequeños remansos.
    for (let j = 0; j < 4 && entra(2); j++) {
      const u = -0.785 + j * 0.48 + 0.12 * rng()
      const largo = 0.055 + 0.131 * rng()
      const d = 0.038 + 0.17 * rng()
      const ola = (t: number, h: number): Punto => {
        const [px, , pz] = orilla(u + largo * t)
        return [px + nx * (d + h), MAR + 0.009, pz + nz * (d + h)]
      }
      c.setHex(j % 2 ? 0xd8f3ed : 0xbbe6d6)
      const a = ola(-1, 0.048),
        b = ola(0, 0),
        e = ola(1, 0.062),
        f = ola(0, 0.023 + 0.022 * rng())
      cara(a, b, f, 0.62, 1.22, 1)
      cara(b, e, f, 1.22, 0.59, 1)
    }

    // Los cantos grandes nacen en el agua. Los chicos se apoyan en el
    // ripio moldeado arriba, con el anillo inferior hundido en la pendiente.
    function piedra(p: Punto, r: number, grande: boolean) {
      const [px, y, pz] = p
      const n = grande ? 6 : 4
      const a = rng() * tau,
        h = r * (0.72 + rng() * 0.47)
      const base: Punto[] = [],
        hombro: Punto[] = []
      const cima: Punto = [px + 0.23 * r * (rng() - 0.5), y + h, pz + 0.31 * r * (rng() - 0.5)]
      c.setHex(rng.pick(paleta))
      for (let j = 0; j < n; j++) {
        const t = a + (j * tau) / n,
          w = r * (0.8 + 0.27 * rng())
        const dx = w * Math.cos(t),
          dz = w * Math.sin(t)
        base.push([px + dx, Math.max(MAR, y - 0.62 * r), pz + dz])
        hombro.push([px + 0.72 * dx + 0.12 * dz, y + h * (0.47 + rng() * 0.25), pz + 0.7 * dz - 0.13 * dx])
      }
      for (let j = 0; j < n; j++) {
        const i = (j + 1) % n
        if (grande) {
          cara(base[j], hombro[j], base[i], 0.34, 0.94, 0.34)
          cara(base[i], hombro[j], hombro[i], 0.34, 0.94, 0.94)
        }
        const anillo = grande ? hombro : base
        cara(anillo[j], cima, anillo[i], grande ? 0.94 : 0.55, 1.29, grande ? 0.94 : 0.55)
      }
    }
    const centro = (rng() - 0.5) * 0.71
    const mano = rng.chance(0.5) ? -1 : 1
    for (let j = 0; j < (roca ? 4 : 2); j++) {
      const u = centro + mano * [0, 0.31, -0.27, 0.5][j]
      if (embarcadero && Math.abs(u) < 0.57) continue
      const p = orilla(u)
      const r = (roca ? 0.29 : 0.173) * [1, 0.72, 0.56, 0.45][j] * (0.83 + 0.33 * rng())
      const d = r * (rng() - 0.66)
      p[0] += nx * d
      p[2] += nz * d
      const grande = r > 0.14 && entra(25)
      if (entra(4)) piedra(p, r, grande)
    }
    const matas = roca ? 1 : rng.int(2, 4)
    for (let j = 0; j < matas && entra(5); j++) {
      const u = -mano * (0.42 + j * 0.119 + 0.09 * rng())
      if (embarcadero && Math.abs(u) < 0.63) continue
      const [px, y, pz] = orilla(u, 1)
      const h = 0.13 + rng() * 0.2
      c.setHex(rng.pick(sur ? [0x9ea039, 0xd6a73c, 0x7f923d] : [0x81a93e, 0x5e9138, 0xa4bb3f]))
      for (let i = 0; i < 5; i++) {
        const t = (tau * i) / 5,
          dx = Math.cos(t),
          dz = Math.sin(t)
        cara(
          [px + dz * 0.029, y - 0.055, pz - dx * 0.029],
          [px - dz * 0.029, y - 0.055, pz + dx * 0.029],
          [px + dx * 0.101, y + h * (0.5 + rng() * 0.58), pz + dz * 0.101],
          0.46,
          0.46,
          1.46,
        )
      }
      if (!roca && j === 0 && entra(9)) {
        c.setHex(0x688130)
        cara([px - 0.013, y - 0.03, pz], [px + 0.013, y - 0.03, pz], [px, y + h, pz])
        c.setHex(rng.pick([0xa462dd, 0xd586e9, 0xed708c]))
        for (let i = 0; i < 4; i++) {
          const t = (i * tau) / 4,
            dx = 0.045 * Math.cos(t),
            dz = 0.045 * Math.sin(t)
          const a: Punto = [px + dx, y + h, pz + dz],
            b: Punto = [px - dz, y + h, pz + dx]
          cara(a, [px, y + h + 0.128, pz], b, 1, 1.8, 1)
          cara(a, b, [px, y + h - 0.081, pz], 1, 1, 0.65)
        }
      }
    }
    for (let j = 0; j < 14 && entra(4); j++) {
      const u = rng() * 1.73 - 0.865
      const p = interpolar(orilla(u, 1), orilla(u, 2), 0.23 + 0.73 * rng())
      piedra(p, 0.019 + rng() ** 2 * 0.052, false)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  g.computeVertexNormals()
  return g
}
