import { elegir, variante } from '../../src/shared/variante.ts'
import { mod6, type Axial } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import { MAPS, type MapDef } from '../05-juego/maps.ts'
import { Board, bestMove, makeDraw, offer, tileOf, type Fit, type Outcome } from '../05-juego/rules.ts'

export type Preview = Fit & Outcome & { stars: number }
type Move = [slot: number, q: number, r: number, rot: number, design?: number]
const SAVE_VERSION = 1

function start(map: MapDef, seed: number) {
  // Board.clone comparte el generador con el original. Registramos las tiradas
  // de los pedidos para poder volver al mismo punto tras simular una jugada.
  const needs = createRng(seed)
  const rolls: number[] = []
  let position = 0
  needs.pick = (choices) => {
    const roll = (rolls[position++] ??= needs())
    return choices[Math.floor(roll * choices.length)]
  }
  function inspect<T>(simulate: () => T) {
    const old = position
    try {
      return simulate()
    } finally {
      position = old
    }
  }

  const board = new Board(needs)
  map.start.forEach((s, i) => board.put(tileOf(s.kind, -1 - i), s.rot ?? 0, { q: s.q, r: s.r }))
  board.settle()
  const draw = makeDraw(createRng(seed + 1), map.kinds)
  return { board, draw, inspect, hand: offer(board, draw), remaining: map.turns, stars: 0 }
}

/** Las tres campañas comparten el reparto, las conexiones y los premios de la demo 05. */
export class Partida {
  readonly mapIndex: number
  readonly map: MapDef
  readonly seed: number
  private state: ReturnType<typeof start>
  private moves: Move[] = []

  constructor(mapIndex: number, seed: number) {
    if (!Number.isInteger(mapIndex) || !MAPS[mapIndex]) throw new RangeError('Mapa desconocido')
    this.mapIndex = mapIndex
    this.map = MAPS[mapIndex]
    this.seed = seed >>> 0
    this.state = start(this.map, this.seed)
  }

  get board() {
    return this.state.board
  }
  get hand() {
    return this.state.hand
  }
  get remaining() {
    return this.state.remaining
  }
  get stars() {
    return this.state.stars
  }
  get turn() {
    return this.moves.length
  }
  get canUndo() {
    return this.turn > 0
  }
  get ended() {
    return this.hand.length === 0
  }

  private evaluate(board: Board, slot: number, cell: Axial, rot: number): Preview {
    const def = this.hand[slot]
    const allowed = def && [cell.q, cell.r, rot].every(Number.isSafeInteger) && board.isOpen(cell)
    const fit: Fit = allowed
      ? board.fit(def, mod6(rot), cell)
      : { valid: false, edges: Array(6).fill(null), neighbors: 0, perfect: false }
    if (!fit.valid) {
      return { ...fit, tiles: 0, basins: [], grown: [], forests: [], linked: [], stars: this.stars }
    }
    const out = board.place(def, mod6(rot), { q: cell.q, r: cell.r })
    const stars = this.map.goals.filter((g) => board.done(g)).length
    return { ...fit, ...out, stars }
  }

  preview(slot: number, cell: Axial, rot: number): Preview {
    return this.state.inspect(() => this.evaluate(this.board.clone(), slot, cell, rot))
  }

  place(slot: number, cell: Axial, rot: number): Preview | null {
    const out = this.evaluate(this.board, slot, cell, rot)
    if (!out.valid) return null
    const move: Move = [slot, cell.q, cell.r, mod6(rot)]
    if (variante(this.hand[slot])) move.push(variante(this.hand[slot]))
    this.moves.push(move)
    this.state.remaining += out.tiles - 1
    this.state.stars = out.stars
    this.state.hand = this.remaining > 0 && this.stars < this.map.goals.length ? offer(this.board, this.state.draw) : []
    return out
  }

  hint() {
    if (this.ended) return null
    const rng = createRng(this.seed ^ Math.imul(this.turn + 1, 0x9e3779b1))
    return this.state.inspect(() => bestMove(this.board, this.hand, this.map.goals, rng))
  }

  undo(): boolean {
    if (!this.canUndo) return false
    // Al volver a repartir desde la Semilla se recuperan también los descartes
    // invisibles que hizo offer para garantizar manos jugables.
    const last = this.moves.at(-1)
    const prior = this.moves.slice(0, -1)
    this.state = start(this.map, this.seed)
    this.moves = []
    for (const [slot, q, r, rot, design = 0] of prior) {
      elegir(this.hand[slot], design)
      this.place(slot, { q, r }, rot)
    }
    if (last?.[4]) elegir(this.hand[last[0]], last[4])
    return true
  }

  save(): string {
    return JSON.stringify({ version: SAVE_VERSION, mapIndex: this.mapIndex, seed: this.seed, moves: this.moves })
  }

  static load(raw: string): Partida | null {
    try {
      const { version, mapIndex, seed, moves } = JSON.parse(raw)
      if (version !== SAVE_VERSION || seed !== seed >>> 0 || !Array.isArray(moves)) return null
      const game = new Partida(mapIndex, seed)
      for (const m of moves) {
        if (!Array.isArray(m) || (m.length !== 4 && m.length !== 5) || !m.every(Number.isSafeInteger)) return null
        const [slot, q, r, rot, design = 0] = m
        if (rot < 0 || rot > 5 || !elegir(game.hand[slot], design) || !game.place(slot, { q, r }, rot)) return null
      }
      return game
    } catch {
      return null
    }
  }
}
