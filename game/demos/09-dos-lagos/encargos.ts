import type { Patron } from './conexiones.ts'
import type { Avance } from './regiones.ts'
import type { Pieza } from './partida.ts'

// Cada vértice pertenece a tres Celdas. Sólo se puntúa cuando se ocupa
// la última, sin importar el orden de llegada ni la orientación.

export const rutas = ['Cordillera', 'Pueblo', 'Costa']
export const paisajes = [
  { titulo: 'Parque', trio: ['bosque', 'monte', 'lago'], abre: 'refugio' },
  { titulo: 'Centro', trio: ['pueblo', 'pueblo', 'soto'], abre: 'mercado' },
  { titulo: 'Puerto', trio: ['pueblo', 'linde', 'lago'], abre: 'hosteria' },
  { titulo: 'Sendero', trio: ['bosque', 'monte', 'refugio'], abre: 'termas' },
  { titulo: 'Feria', trio: ['pueblo', 'soto', 'mercado'], abre: 'chacra' },
  { titulo: 'Costanera', trio: ['hosteria', 'linde', 'lago'], abre: 'faro' },
  { titulo: 'Manantial', trio: ['refugio', 'monte', 'termas'], abre: null },
  { titulo: 'Cosecha', trio: ['pueblo', 'mercado', 'chacra'], abre: null },
  { titulo: 'Bahía', trio: ['hosteria', 'faro', 'lago'], abre: null },
] as const satisfies readonly { titulo: string; trio: readonly [Pieza, Pieza, Pieza]; abre: Pieza | null }[]
export const camino = (r: number) => [r, r + 3, r + 6]
export const siguiente = (logros: number[], r: number) => camino(r).find((i) => !logros[i]) ?? r + 6
export const BASE = 10,
  UNION = 5,
  ESQUINA = 20,
  PREMIO = 2,
  ESTRENO = 30
export const clasicas = [450, 750, 1000]
export const metas = [450, 1000, 1750]
export const estrellas = (puntos: number, clasico = false) => (clasico ? clasicas : metas).filter((meta) => puntos >= meta).length
export const labels: Record<Pieza, string> = {
  pueblo: 'Casas',
  pradera: 'Pradera',
  turbal: 'Turbal',
  lago: 'Lago',
  bosque: 'Bosque',
  monte: 'Cerro',
  linde: 'Muelle',
  refugio: 'Refugio',
  mercado: 'Mercado',
  hosteria: 'Hostería',
  termas: 'Termas',
  chacra: 'Chacra',
  faro: 'Faro',
  soto: 'Plaza',
}

const indices = new Map<string, number>()
for (const [i, { trio: t }] of paisajes.entries()) {
  for (let j = 0; j < 3; j++) {
    indices.set(t[j] + t[(j + 1) % 3] + t[(j + 2) % 3], i)
    indices.set(t[j] + t[(j + 2) % 3] + t[(j + 1) % 3], i)
  }
}
export function puntuar(kind: Pieza, lados: (string | undefined)[], hechos: number[]) {
  let iguales = 0
  const esquinas: number[] = []
  for (let i = 0; i < 6; i++) {
    const a = lados[i],
      b = lados[(i + 1) % 6]
    if (a === kind) iguales++
    if (!a || !b) continue
    const idx = indices.get(kind + a + b)
    if (idx !== undefined) esquinas.push(idx)
  }
  const estrenos = [...new Set(esquinas.filter((i) => !hechos[i]))]
  const nuevos = estrenos.length
  const extra = nuevos * PREMIO
  const puntos = BASE + nuevos * ESTRENO + iguales * UNION + esquinas.length * ESQUINA
  return {
    puntos,
    extra,
    iguales,
    esquinas,
    nuevos,
    estrenos,
    giro: -1,
    encajes: 0,
    cortes: 0,
    enlaces: 0,
    bloqueos: 0,
    caminos: 0,
    paisaje: 0,
    patron: undefined as Patron | undefined,
    trazado: false,
    crece: false,
    fusion: false,
    tamano: 0,
    regiones: [] as Avance[],
    cumplidos: [] as number[],
    progreso: [] as number[],
  }
}
export type Premio = ReturnType<typeof puntuar>
