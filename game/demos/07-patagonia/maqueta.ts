import { createRng } from '../../src/shared/random.ts'
import { Board, tileOf, type Kind } from '../05-juego/rules.ts'

// Postales de portada, independientes de los mapas jugables. Cada fila va
// desde la cordillera al fondo hacia el primer plano de la cámara de portada.
type Piece = [q: number, r: number, kind: Kind, rot?: number]

// La caleta mira a las dos Celdas de agua abierta. El velero ocupa (1, 0).
const lago: Piece[] = [
  [-2, 2, 'faldeo'],
  [-1, 2, 'cumbre'],
  [0, 2, 'monte'],
  [1, 2, 'naciente'],
  [-2, 1, 'bosque'],
  [-1, 1, 'ribera', 4],
  [0, 1, 'ribera', 3],
  [1, 1, 'galeria', 1],
  [2, 1, 'pueblo', 1],
  [-1, 0, 'ribera', 5],
  [0, 0, 'lago'],
  [1, 0, 'lago'],
  [2, 0, 'caleta', 3],
  [3, 0, 'bosque'],
  [0, -1, 'ribera'],
  [1, -1, 'ribera', 1],
  [2, -1, 'costa', 1],
  [3, -1, 'bosque'],
  [2, -2, 'soto', 1],
  [3, -2, 'linde'],
]

// La calle que atraviesa el puente une los tres pueblos. El río baja en
// diagonal entre las lengas y se abre en una bahía cerca de la cámara.
const bosque: Piece[] = [
  [-2, 2, 'naciente', 1],
  [-1, 2, 'monte'],
  [0, 2, 'cumbre', 5],
  [-2, 1, 'bosque'],
  [-1, 1, 'galeria', 2],
  [0, 1, 'faldeo'],
  [1, 1, 'bosque'],
  [2, 1, 'faldeo'],
  [-2, 0, 'pueblo', 3],
  [-1, 0, 'cruce'],
  [0, 0, 'puente', 2],
  [1, 0, 'senda'],
  [2, 0, 'pueblo'],
  [-1, -1, 'bosque'],
  [0, -1, 'bosque'],
  [1, -1, 'desembocadura', 4],
  [2, -1, 'costa', 3],
  [0, -2, 'linde', 5],
  [1, -2, 'costa'],
  [2, -2, 'ribera', 1],
]

// Un camino despejado permite ver el mirador entre las dos laderas.
// El otro baja por el bosque hasta el barrio de la costa.
const mirador: Piece[] = [
  [-3, 2, 'naciente', 1],
  [-2, 2, 'cumbre'],
  [-1, 2, 'monte'],
  [0, 2, 'monte'],
  [-2, 1, 'galeria', 2],
  [-1, 1, 'faldeo'],
  [0, 1, 'mirador'],
  [1, 1, 'pueblo', 1],
  [-2, 0, 'bosque'],
  [-1, 0, 'recodo', 2],
  [0, 0, 'camino', 1],
  [1, 0, 'senda', 1],
  [2, 0, 'bosque'],
  [-1, -1, 'ribera', 5],
  [0, -1, 'caleta', 3],
  [1, -1, 'pueblo', 4],
  [2, -1, 'bosque'],
  [0, -2, 'costa', 1],
  [1, -2, 'linde'],
  [2, -2, 'soto', 5],
]

export function maqueta(index: number): Board {
  const pieces = [lago, bosque, mirador][index]
  const board = new Board(createRng(531 + index))
  pieces.forEach(([q, r, kind, rot = 0], i) => {
    // Los IDs negativos reservan las piezas de portada y activan el velero.
    board.put(tileOf(kind, -100 * (index + 1) - i), rot, { q, r })
  })
  board.settle()
  for (const village of board.villages.values()) {
    village.level = 3
    village.need = null
  }
  return board
}
