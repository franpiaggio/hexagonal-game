import { patronDe, salidasDe } from './conexiones.ts'
import { neighbor, type Axial } from '../../src/shared/hex.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import type { Pieza } from './partida.ts'

// La orientación del segundo terreno queda fija al colocar la ficha.
// El dado y los pisos siguen siendo decisiones visuales independientes.
export const rasgo: Partial<Record<Pieza, string>> = {
  bosque: 'Arroyo',
  monte: 'Ladera',
  pueblo: 'Cabañas',
  lago: 'Caleta',
}
export function rumbo(p: Placed) {
  return (p.def as typeof p.def & { rumbo?: number }).rumbo ?? -1
}
export function girable(t: Pieza) {
  return t === 'bosque' || t === 'monte' || t === 'lago' || t === 'pueblo'
}
// Recorrer seis orientaciones y la ficha entera, en cualquiera de los sentidos.
export function siguienteRumbo(g: number, paso = 1) {
  return ((g + 1 + paso + 7) % 7) - 1
}
const tipo = (p?: Placed) => (p?.def as { tipo?: Pieza } | undefined)?.tipo ?? (p?.def.kind as Pieza | undefined)
const sale = (g: number, k: number) => g >= 0 && (g === k || (g + 2) % 6 === k)

// Los bosques comparten la boca hasta si sólo uno de los dos aporta el
// curso principal. En los extremos secos el agua nace en una vertiente.
export function cauces(p: Placed, board: Board): number[] {
  if (p.def.kind !== 'bosque') return []
  if (patronDe(p) !== undefined) return salidasDe(p)
  const g = rumbo(p)
  const lados: number[] = []
  for (let k = 0; k < 6; k++) {
    const v = board.get(neighbor(p.cell, k))
    if (sale(g, k) || (v?.def.kind === 'bosque' && sale(rumbo(v), (k + 3) % 6))) lados.push(k)
  }
  return lados
}

// Un borde doblemente alineado forma un encaje: dos brazos de un
// arroyo, un arroyo que entra a una caleta o cabañas frente a ella.
function afinidad(t: Pieza, g: number, k: number, v: Placed) {
  if (g < 0) return 0
  const otro = tipo(v)
  const rev = (k + 3) % 6
  const op = rumbo(v)
  if (t === 'bosque') {
    if (!sale(g, k)) return 0
    if (otro === 'lago') return op === rev ? 5 : 2
    if (otro === 'bosque' && sale(op, rev)) return 5
    return 0
  }
  if (k !== g) return 0
  if (t === 'monte') return otro === 'bosque' ? 2 : 0
  if (t === 'pueblo') return otro === 'lago' ? (op === rev ? 5 : 3) : otro === 'bosque' ? 1 : 0
  if (t === 'lago') {
    if ((otro === 'pueblo' && op === rev) || (otro === 'bosque' && sale(op, rev))) return 5
    return otro === 'bosque' || otro === 'pueblo' ? 2 : otro === 'monte' ? 1 : 0
  }
  return 0
}
export function orientar(board: Board, cell: Axial, t: Pieza, manual?: number) {
  if (!girable(t) || manual === -1) return { giro: -1, encajes: 0 }
  const vecinos: [number, Placed][] = []
  for (let k = 0; k < 6; k++) {
    const v = board.get(neighbor(cell, k))
    if (v) vecinos.push([k, v])
  }
  let giro = manual ?? -1,
    encajes = 0,
    mejor = 0
  for (let g = manual ?? 0; g <= (manual ?? 5); g++) {
    let aptitud = 0,
      pares = 0
    for (const [k, v] of vecinos) {
      const peso = afinidad(t, g, k, v)
      aptitud += peso
      if (peso === 5) pares++
    }
    if (aptitud > mejor) {
      mejor = aptitud
      giro = g
      encajes = pares
    }
  }
  return { giro, encajes }
}
