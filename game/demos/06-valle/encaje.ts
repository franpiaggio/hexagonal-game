import type { Axial } from '../../src/shared/hex.ts'
import { edgeOf, type Board, type TileDef } from '../05-juego/rules.ts'

export type Open = { cell: Axial; rot: number; count: number; rotations: number[]; suggested: boolean }

export function opciones(board: Board, def: TileDef): Open[] {
  // El primer giro que reproduce todos los bordes inicia un ciclo idéntico.
  let period = 1
  while (period < 6 && def.edges.some((edge, k) => edgeOf(def, period, k) !== edge)) period++

  const best: Open[] = []
  let bestRank = -1
  const options = board.open().map((cell) => {
    const option: Open = { cell, rot: 0, count: -1, rotations: [], suggested: false }
    let neighbors = 0
    for (let rot = 0; rot < period; rot++) {
      const fit = board.fit(def, rot, cell)
      if (!fit.valid) continue
      option.rotations.push(rot)
      const count = fit.edges.filter((e) => e === 'match').length
      if (count > option.count) {
        option.rot = rot
        option.count = count
        neighbors = fit.neighbors
      }
    }
    if (option.count < 0) return option

    // A igual cantidad de coincidencias, preferir una Celda sin bordes naranjas.
    const rank = 2 * option.count + Number(option.count === neighbors)
    if (rank > bestRank) {
      bestRank = rank
      best.length = 0
    }
    if (rank === bestRank && best.length < 2) best.push(option)
    return option
  })
  for (const option of best) option.suggested = true
  return options
}
