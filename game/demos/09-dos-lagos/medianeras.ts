import { key, neighbor, type Axial } from '../../src/shared/hex.ts'
import type { Board } from '../05-juego/rules.ts'
import { uneCamino } from './conexiones.ts'

const id = (c: Axial) => key(c.q, c.r)

// La cubierta de tres alas necesita tres calles. Si en la esquina sólo
// se llega a una o dos, mantenemos la primera medianera ya construida y
// dejamos libre el tercer solar. La fecha de llegada desempata sin que la
// posición del jugador, la altura de los techos o el dado alteren el par.
function grupo(board: Board, cell: Axial, sector: number) {
  const a = board.get(cell)!
  const b = board.get(neighbor(cell, sector))
  const c = board.get(neighbor(cell, sector + 1))
  const ab = b?.def.center === 'pueblo' && uneCamino(a, b, sector)
  const ac = c?.def.center === 'pueblo' && uneCamino(a, c, (sector + 1) % 6)
  if (!ab && !ac) return [a]
  if (!b || b.def.center !== 'pueblo') return [a, c!]
  if (!c || c.def.center !== 'pueblo') return [a, b]
  const bc = uneCamino(b, c, (sector + 2) % 6)
  if (ab && ac && bc) return [a, b, c]
  const pares = []
  if (ab) pares.push([a, b])
  if (ac) pares.push([a, c])
  if (bc) pares.push([b, c])
  // Si hay dos pares preferimos al extremo que se colocó primero.
  // El otro extremo comparte una calle, pero no la esquina.
  if (pares.length === 2) {
    for (const p of board.cells.values()) {
      const x = pares[0].includes(p),
        y = pares[1].includes(p)
      if (x === y) continue
      const par = pares[x ? 0 : 1]
      return par.includes(a) ? par : [a]
    }
  }
  return pares[0]
}

export function comparte(board: Board, cell: Axial, sector: number, otra: Axial): boolean {
  return grupo(board, cell, sector).some((p) => id(p.cell) === id(otra))
}

export function retiro(board: Board, cell: Axial, sector: number) {
  if (!board.villages.has(id(neighbor(cell, sector))) && !board.villages.has(id(neighbor(cell, sector + 1)))) return ''
  return grupo(board, cell, sector).length === 1 ? '@' + id(cell) : ''
}
