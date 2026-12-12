import type { Pieza } from './partida.ts'

// Cada vértice pertenece a tres Celdas. Sólo se puntúa cuando se ocupa
// la última, sin importar el orden de llegada ni la orientación.
export const paisajes = [
  { titulo: 'Parque', trio: ['bosque', 'monte', 'lago'] },
  { titulo: 'Centro', trio: ['pueblo', 'pueblo', 'soto'] },
  { titulo: 'Puerto', trio: ['pueblo', 'linde', 'lago'] },
] as const
export const BASE = 10,
  UNION = 5,
  ESQUINA = 20,
  PREMIO = 2,
  ESTRENO = 30
export const metas = [450, 750, 1000]
export const estrellas = (puntos: number) => metas.filter((meta) => puntos >= meta).length
export const labels: Record<Pieza, string> = {
  pueblo: 'Casas',
  lago: 'Lago',
  bosque: 'Bosque',
  monte: 'Cerro',
  linde: 'Muelle',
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
  const nuevos = new Set(esquinas.filter((i) => !hechos[i])).size
  const extra = nuevos * PREMIO
  const puntos = BASE + nuevos * ESTRENO + iguales * UNION + esquinas.length * ESQUINA
  return { puntos, extra, iguales, esquinas, nuevos }
}
export type Premio = ReturnType<typeof puntuar>
