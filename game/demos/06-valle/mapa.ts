import { tileOf, type Placed, type Kind, type Edge } from '../05-juego/rules.ts'

// Desde la divisoria al sur del valle. Las variantes de costa se usan solo
// en el arranque. En la pila salen las fichas del catálogo de la demo 05.
export function inicio(): Placed[] {
  const map: Placed[] = []
  function put(q: number, r: number, kind: Kind, rot = 0, edges?: Edge[]) {
    const def = tileOf(kind, -100 - map.length)
    if (edges) def.edges = edges
    map.push({ cell: { q, r }, def, rot })
  }

  put(-3, 3, 'cumbre', 0)
  put(-2, 3, 'monte')
  put(-1, 3, 'cumbre', 1)
  put(-3, 2, 'faldeo', 0)
  put(-2, 2, 'faldeo', 0)
  put(-1, 2, 'monte')
  put(0, 2, 'faldeo', 1)
  put(1, 2, 'bosque')
  put(-2, 1, 'lago1', 0, ['lago', 'bosque', 'bosque', 'bosque', 'bosque', 'pradera'])
  put(-1, 1, 'ribera', 3)
  put(0, 1, 'naciente')
  put(1, 1, 'bosque')
  put(-2, 0, 'linde', 1)
  put(-1, 0, 'caleta')
  put(0, 0, 'lago')
  put(1, 0, 'lago1', 0, ['bosque', 'bosque', 'pradera', 'lago', 'pradera', 'pradera'])
  put(2, 0, 'linde', 2)
  put(-1, -1, 'curva', 5)
  put(0, -1, 'caleta', 0, ['camino', 'lago', 'pradera', 'pradera', 'pradera', 'pradera'])
  put(1, -1, 'puente', 2)
  put(2, -1, 'cruce')
  put(0, -2, 'curva', 2)
  put(1, -2, 'pradera')
  put(2, -2, 'rio', 2)
  put(3, -2, 'soto', 4)
  put(1, -3, 'soto', 3)
  put(2, -3, 'linde', 3)
  return map
}
