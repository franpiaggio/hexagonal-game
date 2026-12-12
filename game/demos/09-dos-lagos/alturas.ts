import { neighbor } from '../../src/shared/hex.ts'
import { createRng, valueNoise } from '../../src/shared/random.ts'
import { variante } from '../../src/shared/variante.ts'
import { SILUETAS } from './partida.ts'
import { rumbo } from './mixtas.ts'
import { Wave } from '../../src/shared/wfc.ts'
import type { Board, Placed } from '../05-juego/rules.ts'

type Nivel = 1 | 2 | 3
type Paso = { lado: number; semilla: number; cota: number; hombro: number }
const pedido = (p: Placed) => Math.floor(variante(p.def) / SILUETAS)

// El eje largo del macizo sigue la dirección dominante de los collados.
// En ángulos dobles los dos extremos de una cresta recta se refuerzan.
// Ante un cruce simétrico queda libre. En la ficha mixta la ladera baja
// manda y las agujas forman un filo perpendicular detrás del bosque.
function ejeCordillera(pasos: Paso[], faldeo: number) {
  if (faldeo >= 0) return -(faldeo * Math.PI) / 3 - Math.PI / 2
  let x = 0,
    z = 0
  for (const { lado } of pasos) {
    const a = (-2 * Math.PI * lado) / 3
    x += Math.cos(a)
    z += Math.sin(a)
  }
  return Math.hypot(x, z) < 0.1 ? undefined : Math.atan2(z, x) / 2
}

// El collado es una frontera compartida. Las dos caras ven exactamente las
// mismas cuatro Celdas (extremos y esquinas). Así, un Lago que se agrega
// junto al paso puede bajarlo sin recalcular el resto de la Cordillera.
function collado(p: Placed, vecino: Placed, lado: number, orilla: boolean) {
  const a = Math.min(p.def.id, vecino.def.id)
  const b = Math.max(p.def.id, vecino.def.id)
  const semilla = Math.imul(a, 0x9e3779b1) ^ Math.imul(b, 0x85ebca6b) ^ (lado % 3)
  const menor = Math.min(pedido(p) || 3, pedido(vecino) || 3)
  const forzado = pedido(p) && pedido(vecino)
  const pesos = orilla ? [12, 2, 0] : forzado ? [1, 5, 6] : [9, 3, 1.1]
  const cota = createRng(semilla).weighted([0, 1, 2].slice(0, menor), pesos.slice(0, menor))
  return { lado, semilla, cota, hombro: 0 }
}

// Cotas discretas de 0 a 2 en el grafo. Cada brazo sube desde un collado
// fijo hasta la cumbre, pasando por una loma intermedia. El dado sólo
// altera la silueta. Los niveles pedidos siempre tienen una solución.
export function relieve(p: Placed, board: Board) {
  const anillo = Array.from({ length: 6 }, (_, i) => board.get(neighbor(p.cell, i)))
  const esLago = (i: number) => anillo[(i + 6) % 6]?.def.kind === 'lago'
  const pasos: Paso[] = []
  anillo.forEach((vecino, lado) => {
    if (vecino?.def.kind === 'monte') pasos.push(collado(p, vecino, lado, esLago(lado - 1) || esLago(lado + 1)))
  })
  const lagos = anillo.filter((_, i) => esLago(i)).length
  const bosques = anillo.filter((v) => v?.def.kind === 'bosque').length
  const n = pasos.length
  const sesgo = valueNoise(p.cell.q * 0.43, p.cell.r * 0.43, p.def.id) * 6 - 3
  const pesos = [6 + lagos * 8 + bosques * 2 - sesgo, 5 + lagos, 5 + n + sesgo]
  const fijo = pedido(p)
  const ola = new Wave()
  const cima = ola.add(fijo ? [1, 2, 3].map((nivel) => Number(nivel === fijo)) : pesos)
  const nieve = ola.add([5 + bosques, 6, 4 + n])
  ola.link(cima, nieve, (c, s) => c >= s && c - s <= 1)
  const lomas = pasos.map(({ cota }) => {
    const paso = ola.add([0, 1, 2].map((k) => Number(k === cota)))
    const loma = ola.add([6, 4, 5])
    ola.link(cima, loma, (c, l) => c >= l && c - l <= 1)
    ola.link(loma, paso, (l, a) => l >= a && l - a <= 1)
    return loma
  })
  pasos.forEach(({ lado }, i) => {
    const j = (i + 1) % n
    // Una garganta descarga al valle entre dos lomas. Sólo se colmata
    // si ambos pasos son altos y ya no queda una salida baja.
    if ((lado + 1) % 6 === pasos[j].lado && Math.min(pasos[i].cota, pasos[j].cota) < 2) {
      ola.link(lomas[i], lomas[j], (a, b) => a < 2 || b < 2)
    }
  })
  const salida = ola.solve(Math.imul(p.def.id + 67, 0x45d9f3b))
  if (!salida) throw new Error('No hay una transición de altura válida entre la cima y el paso')
  pasos.forEach((paso, i) => (paso.hombro = salida[lomas[i]]))
  // Orientar después del colapso conserva el manto y la altitud cuando
  // se gira el faldeo, incluso si el Nivel de altura es automático.
  const faldeo = rumbo(p)
  return { nivel: (salida[cima] + 1) as Nivel, nieve: salida[nieve], pasos, faldeo, eje: ejeCordillera(pasos, faldeo) }
}

export const nivelCerro = (p: Placed, board: Board) => relieve(p, board).nivel
export const nombreCerro = (p: Placed, board: Board) => ['Faldeo', 'Sierra', 'Alta montaña'][nivelCerro(p, board) - 1]
