// The three maps: a starting board, the tile mix, the number of turns, three goals and the light.

import type { Kind, MapGoal } from './rules.ts'

export type MoodId = 'dia' | 'otono' | 'atardecer'

export type MapDef = {
  id: string
  name: string
  mood: MoodId
  /** Tiles you get to place; rewards add more. */
  turns: number
  start: { kind: Kind; q: number; r: number; rot?: number }[]
  goals: MapGoal[]
  kinds: Partial<Record<Kind, number>>
}

export const MAPS: MapDef[] = [
  {
    id: 'mapa-1',
    name: 'Mapa 1',
    mood: 'dia',
    turns: 22,
    start: [
      { kind: 'lago', q: 0, r: 0 },
      { kind: 'lago', q: 1, r: 0 },
      { kind: 'caleta', q: -1, r: 0 },
    ],
    goals: [
      { type: 'pueblo', level: 2, n: 1 },
      { type: 'bosque', n: 5 },
      { type: 'cuenca', n: 1 },
    ],
    kinds: {
      pradera: 6, bosque: 4, linde: 4, soto: 3, orilla: 4, costa: 3, ribera: 4, lago1: 2, rio: 4, recodo: 3,
      galeria: 2, desembocadura: 2, naciente: 2, pie: 2, cumbre: 1, camino: 2, curva: 2, pueblo: 2,
    },
  },
  {
    id: 'mapa-2',
    name: 'Mapa 2',
    mood: 'otono',
    turns: 20,
    start: [
      { kind: 'monte', q: -1, r: 2 },
      { kind: 'monte', q: 0, r: 2 },
      { kind: 'cumbre', q: 1, r: 2, rot: 1 },
      { kind: 'pueblo', q: -2, r: 0, rot: 3 },
      { kind: 'pueblo', q: 2, r: -1 },
      { kind: 'lago', q: 0, r: -3 },
    ],
    goals: [
      { type: 'bosque', n: 8 },
      { type: 'camino', n: 2 },
      { type: 'cuenca', n: 1 },
    ],
    kinds: {
      pradera: 5, bosque: 5, linde: 4, soto: 3, pie: 4, faldeo: 4, cumbre: 2, costa: 2, orilla: 2, lago1: 2,
      rio: 3, recodo: 3, galeria: 2, desembocadura: 2, naciente: 3, camino: 4, curva: 4, senda: 2, puente: 2, pueblo: 1,
    },
  },
  {
    id: 'mapa-3',
    name: 'Mapa 3',
    mood: 'atardecer',
    turns: 20,
    start: [
      { kind: 'monte', q: 0, r: 1 },
      { kind: 'monte', q: 1, r: 1 },
      { kind: 'mirador', q: -1, r: 2 },
      { kind: 'cruce', q: -1, r: -1, rot: 1 },
      { kind: 'lago', q: 2, r: -2 },
      { kind: 'orilla', q: 3, r: -2, rot: 3 },
    ],
    goals: [
      { type: 'bosque', n: 6 },
      { type: 'pueblo', level: 3, n: 1 },
      { type: 'camino', n: 1 },
    ],
    kinds: {
      pradera: 5, bosque: 5, linde: 3, soto: 3, pie: 4, faldeo: 4, cumbre: 3, monte: 1, costa: 2, orilla: 2, lago1: 1,
      rio: 2, recodo: 2, desembocadura: 1, naciente: 2, camino: 4, curva: 4, senda: 2, puente: 1, pueblo: 1,
    },
  },
]
