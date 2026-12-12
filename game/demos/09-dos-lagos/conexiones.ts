import type { Placed, TileDef } from '../05-juego/rules.ts'
import type { Pieza } from './partida.ts'
import { createRng } from '../../src/shared/random.ts'

export type Patron = 'libre' | 'recta' | 'curva' | 'cruce' | 'caleta'
export type Red = 'camino' | 'agua'
type Def = TileDef & { tipo?: Pieza; patron?: Patron; rumbo?: number }
export const patronDe = (p: Placed) => (p.def as Def).patron
export const orientable = (patron?: Patron) => !!patron && patron !== 'libre'
const tipo = (p: Placed) => (p.def as Def).tipo ?? (p.def.kind as Pieza)
export const terminal = (t: Pieza) => t === 'refugio' || t === 'hosteria' || t === 'mercado' || t === 'linde' || t === 'soto'
export function redDe(t: Pieza): Red | undefined {
  if (t === 'bosque' || t === 'turbal' || t === 'lago') return 'agua'
  if (t === 'pueblo' || t === 'monte' || t === 'pradera') return 'camino'
}
export function salidas(patron: Patron | undefined, g: number): number[] {
  if (g < 0) return []
  switch (patron) {
    case 'recta':
      return [g, (g + 3) % 6]
    case 'curva':
      return [g, (g + 2) % 6]
    case 'cruce':
      return [g, (g + 2) % 6, (g + 4) % 6]
    case 'caleta':
      return [g]
    default:
      return []
  }
}
export const salidasDe = (p: Placed) => salidas(patronDe(p), (p.def as Def).rumbo ?? 0)
export const giros = (patron: Patron | undefined) => (patron === 'recta' ? 3 : patron === 'cruce' ? 2 : orientable(patron) ? 6 : 1)
export const traza = (t: Pieza, patron: Patron | undefined) =>
  !orientable(patron) ? '' : t === 'lago' ? 'Caleta' : redDe(t) === 'agua' ? 'Arroyo' : t === 'monte' ? 'Paso' : 'Camino'
export function salida(t: Pieza, patron: Patron | undefined, g: number, k: number): Red | undefined {
  if (patron === undefined) return terminal(t) || t === 'pueblo' ? 'camino' : undefined
  return salidas(patron, g).includes(k) ? redDe(t) : undefined
}
export function salidaDe(p: Placed, k: number) {
  return salida(tipo(p), patronDe(p), (p.def as Def).rumbo ?? 0, k)
}
export function uneCamino(p: Placed, v: Placed, k: number) {
  return salidaDe(p, k) === 'camino' && salidaDe(v, (k + 3) % 6) === 'camino'
}
export function uneAgua(p: Placed, v: Placed, k: number) {
  return salidaDe(p, k) === 'agua' && salidaDe(v, (k + 3) % 6) === 'agua'
}

// El dibujo se reparte con la mano. Depende de la Semilla y del turno
// consumido, nunca del diseño, el lugar elegido o los intentos de girar.
export function repartirTrazas(seed: number, turno: number, mano: Pieza[]) {
  const rng = createRng(seed ^ Math.imul(turno + 1, 0x299f31d1))
  const tipos = mano.filter((k) => redDe(k))
  const trazas = new Map<Pieza, Patron>()
  const elegir = (t: Pieza): Patron => {
    if (t === 'lago') return 'caleta'
    if (t !== 'monte' && rng.chance(t === 'pueblo' ? 0.24 : 0.12)) return 'cruce'
    return rng.chance(0.51) ? 'curva' : 'recta'
  }
  for (const t of tipos) {
    const prob = t === 'pueblo' ? 0.75 : t === 'monte' ? 0.39 : t === 'pradera' ? 0.5 : t === 'lago' ? 0.46 : 0.64
    trazas.set(t, rng.chance(prob) ? elegir(t) : 'libre')
  }
  // El inicio presenta una casa con calle, un agua tranquila y un arroyo.
  if (!turno) {
    trazas.set('pueblo', 'recta')
    trazas.set('lago', 'libre')
    trazas.set('bosque', 'curva')
  } else if (tipos.length >= 2) {
    const cual = tipos[rng.int(0, tipos.length - 1)]
    if (tipos.every((t) => trazas.get(t) === 'libre')) trazas.set(cual, elegir(cual))
    else if (tipos.length === 3 && tipos.every((t) => trazas.get(t) !== 'libre')) trazas.set(cual, 'libre')
  }
  return trazas
}

export const VALOR_ENLACE = 15,
  VALOR_PUENTE = 20,
  CORTE = 5
export function conexiones(t: Pieza, patron: Patron | undefined, giro: number, vecinos: (Placed | undefined)[]) {
  let cortes = 0,
    encajes = 0,
    enlaces = 0,
    bloqueos = 0,
    caminos = 0
  const tipos = new Set<Pieza>()
  for (let k = 0; k < 6; k++) {
    const v = vecinos[k]
    if (!v) continue
    const u = tipo(v)
    tipos.add(u)
    const a = salida(t, patron, giro, k),
      b = salidaDe(v, (k + 3) % 6)
    if (a && a === b) {
      if (a === 'camino') caminos |= 1 << k
      if (!orientable(patron) && !orientable(patronDe(v))) continue
      enlaces |= 1 << k
      encajes++
    } else if ((a && orientable(patron)) || (b && orientable(patronDe(v)))) {
      cortes++
      bloqueos |= 1 << k
    }
  }
  // La pradera premia el espacio entre hábitats. El musgo del turbal
  // prospera en el margen entre un bosque y el agua.
  const paisaje =
    t === 'pradera' && patron === 'libre'
      ? tipos.size >= 3
        ? 30
        : tipos.size === 2
          ? 10
          : 0
      : t === 'turbal'
        ? (Number(tipos.has('lago')) + Number(tipos.has('bosque'))) * 10 +
          (patron === 'libre' && tipos.has('lago') && tipos.has('bosque') ? 10 : 0)
        : 0
  return { patron, giro, cortes, encajes, enlaces, bloqueos, caminos, paisaje }
}

export const giroInicial = (p?: Patron) => (p === 'curva' || p === 'caleta' ? 4 : orientable(p) ? 0 : -1)
export function nombreTraza(t: Pieza, patron?: Patron) {
  const nombre = traza(t, patron)
  if (!nombre || patron === 'caleta') return nombre
  return nombre + (patron === 'recta' ? ' recto' : patron === 'curva' ? ' en curva' : ' con bifurcación')
}
