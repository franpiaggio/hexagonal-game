import { Partida } from './partida.ts'

// Reconstruimos las jugadas reales para que también se puedan deshacer.
// El enlace no contiene datos de partidas del jugador.
const pasos = [
  [-1, -1, 'pueblo', 5, 0],
  [-2, -1, 'soto', 1, -1],
  [-2, 0, 'pueblo', 1, -1],
  [-3, 0, 'mercado', 7, -1],
  [-3, 1, 'chacra', 0, -1],
  [-1, -2, 'pueblo', 3, -1],
  [0, -1, 'lago', 0, 3],
  [0, -2, 'linde', 0, -1],
  [1, -2, 'hosteria', 4, -1],
  [1, -1, 'faro', 0, -1],
  [-3, 2, 'bosque', 1, 3],
  [2, -3, 'pueblo', 6, -1],
  [2, -1, 'lago', 1, 5],
  [-4, 2, 'bosque', 3, 0],
  [1, -3, 'pueblo', 2, -1],
  [1, 0, 'lago', 3, 1],
  [-3, 3, 'bosque', 5, -1],
  [2, -2, 'pueblo', 4, 1],
  [0, 1, 'lago', 1, 2],
  [-1, 0, 'bosque', 2, -1],
  [0, -3, 'pueblo', 10, -1],
  [0, 2, 'monte', 19, 5],
  [-2, 1, 'bosque', 4, 0],
  [3, -2, 'pueblo', 9, 2],
  [1, 1, 'lago', 1, 4],
  [-1, 1, 'bosque', 1, 3],
  [3, -1, 'pueblo', 17, 3],
  [-1, 2, 'monte', 20, 4],
  [-2, 2, 'refugio', 4, -1],
  [-2, 3, 'termas', 0, -1],
] as const

export function dosOrillas() {
  const p = new Partida(1, false, true)
  for (const [q, r, tipo, d, g] of pasos) {
    if (!p.place({ q, r }, tipo, d, g)) throw new Error('Jugada inválida en Dos orillas')
  }
  return p
}

// Un hueco entre dos barrios. El trazado inicial de Casas cruza los
// caminos existentes. La misma ficha girada une el pueblo con la Plaza.
export function caminos() {
  const recorrido = [
    [0, -1, 'pueblo', 4, 1],
    [1, -1, 'lago', 1, -1],
    [1, 0, 'lago', 1, 5],
    [0, 1, 'pueblo', 5, 1],
    [0, -2, 'soto', 0, -1],
    [0, 2, 'monte', 21, 1],
    [2, 0, 'turbal', 0, 2],
    [-1, -1, 'pueblo', 9, 1],
    [3, -1, 'bosque', 3, 2],
    [0, 3, 'monte', 13, 1],
    [-1, -2, 'pueblo', 2, 0],
    [-2, -1, 'mercado', 0, -1],
    [-1, 2, 'monte', 13, 1],
    [-2, 0, 'pueblo', 2, -1],
    [-2, 1, 'bosque', 4, 1],
    [-1, 0, 'pradera', 0, -1],
    [1, -2, 'linde', 0, -1],
    [-3, 1, 'bosque', 1, 0],
    [-3, 2, 'monte', 13, -1],
  ] as const
  const p = new Partida(573, false, false, false)
  for (const [q, r, tipo, d, g] of recorrido) {
    if (!p.place({ q, r }, tipo, d, g)) throw new Error('Jugada inválida en Camino al pueblo')
  }
  return p
}

// La curva de Casas entra en la esquina, pero necesita girar para
// que ambas calles lleguen a la Plaza. El resto de la mano queda libre.
export function dosCalles() {
  const p = new Partida(9)
  if (!p.place({ q: 0, r: 0 }, 'pueblo', 0, 0) || !p.place({ q: 1, r: 0 }, 'soto'))
    throw new Error('Inicio inválido en Dos calles')
  return p
}
