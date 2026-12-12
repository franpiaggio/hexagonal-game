import type { Board } from '../05-juego/rules.ts'
import { id, vecinas, amarres, type Pieza } from './partida.ts'

type Encargo = { titulo: string; ayuda: string; actual: number; meta: number; pieza: Pieza }
function bosqueMayor(b: Board) {
  const vistos = new Set<string>()
  let max = 0
  for (const p of b.cells.values()) {
    if (p.def.kind !== 'bosque' || vistos.has(id(p.cell))) continue
    const cola = [p.cell]
    vistos.add(id(p.cell))
    for (const c of cola)
      for (const n of vecinas(c)) {
        if (b.get(n)?.def.kind !== 'bosque' || vistos.has(id(n))) continue
        vistos.add(id(n))
        cola.push(n)
      }
    max = Math.max(cola.length, max)
  }
  return max
}
// Los encargos solo sugieren combinaciones. Se puede seguir creando
// y guardar una postal en cualquier momento.
export function encargos(b: Board): Encargo[] {
  let torres = 0,
    muelles = 0
  const salidas = amarres(b)
  for (const { cell, def } of b.cells.values()) {
    const lados = vecinas(cell).map((c) => b.get(c)?.def.kind)
    if (def.kind === 'linde' && (salidas.get(id(cell)) ?? -1) >= 0 && lados.includes('pueblo')) muelles++
    // Cada trío de barrios tiene una sola arista horizontal.
    if (def.kind === 'pueblo' && lados[0] === 'pueblo') for (const i of [1, 5]) if (lados[i] === 'pueblo') torres++
  }
  return [
    { titulo: 'Mirador', ayuda: 'Uní tres barrios en una misma esquina.', actual: torres, meta: 1, pieza: 'pueblo' },
    { titulo: 'Bosque andino', ayuda: 'Conectá cuatro fichas de bosque.', actual: bosqueMayor(b), meta: 4, pieza: 'bosque' },
    {
      titulo: 'Puerto del pueblo',
      ayuda: 'Poné un muelle junto a las casas y dejale salida al lago.',
      actual: muelles,
      meta: 1,
      pieza: 'linde',
    },
  ]
}
export const completo = (b: Board) => encargos(b).every((e) => e.actual >= e.meta)
