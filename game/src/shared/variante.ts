import type { TileDef } from '../../demos/05-juego/rules.ts'

// Dato puramente visual. Las reglas, la topografía y el reparto siguen
// usando el id y los bordes originales. El historial solo guarda variantes
// distintas de cero para poder abrir partidas anteriores.
type Ficha = TileDef & { variante?: number }
export const variante = (def: Ficha) => def.variante ?? 0
export function elegir(def: Ficha | undefined, n: number) {
  if (!def || !Number.isInteger(n) || n < 0 || n > 255 || (n !== 0 && def.center !== 'pueblo')) return false
  if (n === 0) delete def.variante
  else def.variante = n
  return true
}
export function otra(def: Ficha) {
  return elegir(def, (variante(def) + 1) % 256)
}
