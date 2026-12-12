import { elegir, variante } from '../../src/shared/variante.ts'
// Reglas de la demo móvil. El tablero conserva las conexiones y los premios de la 05.
import { mod6, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng, type Rng } from '../../src/shared/random.ts'
import { Board, CATALOG, tileOf, type Fit, type Kind, type Outcome, type TileDef } from '../05-juego/rules.ts'
import { inicio } from './mapa.ts'

export const START_TILES = 30
export const MAX_TURNS = 60
const SAVE_VERSION = 1

export type Goal = {
  id: 'bosque' | 'agua' | 'pueblo'
  label: string
  detail: string
  value: number
  target: number
  stage: number
  done: boolean
}

export type Reward = Outcome & {
  matches: number
  points: number
  rings: Axial[]
  /** Etapas que se completaron en esta jugada. */
  goals: Goal[]
}
export type Preview = Fit & Reward

// La ficha elegida pasa al frente. El orden de las otras dos se conserva en forma circular.
type Move = [shift: number, q: number, r: number, rot: number, design?: number]
type State = {
  board: Board
  goals: Goal[]
  score: number
  remaining: number
  queue: TileDef[]
  shift: number
}

function progress(board: Board) {
  const wet = [...board.cells.values()].filter(({ def }) => def.edges.includes('rio') || def.edges.includes('lago'))
  return {
    forest: board.progress({ type: 'bosque', n: 1 }),
    wet: wet.length,
    basins: board.closedBasins,
    towns: board.progress({ type: 'camino', n: 1 }),
  }
}

function quests(board: Board, start: ReturnType<typeof progress>) {
  const now = progress(board)
  function goal(id: Goal['id'], label: string, stage: number, value: number, target: number, detail: string): Goal {
    return { id, label, stage, value: Math.min(value, target), target, detail, done: value >= target }
  }
  return [
    [2, 5, 9].map((n, i) => {
      const target = start.forest + n
      return goal('bosque', 'Bosque', i + 1, now.forest, target, `Uní ${target} fichas por sus bordes de bosque en una sola región.`)
    }),
    [
      goal('agua', 'Agua', 1, now.wet - start.wet, 1, 'Sumá una ficha de río o lago al valle.'),
      goal('agua', 'Agua', 2, now.basins - start.basins, 1, 'Uní una naciente con un lago sin dejar ningún brazo del río abierto.'),
      goal(
        'agua',
        'Agua',
        3,
        now.basins - start.basins,
        2,
        'Cerrá dos cuencas. Empezá otro río con una naciente y llevalo hasta un lago.',
      ),
    ],
    [1, 3, 5].map((n, i) => {
      const target = start.towns + n
      return goal(
        'pueblo',
        'Pueblos',
        i + 1,
        now.towns,
        target,
        `Conectá ${target} pueblos a otro pueblo o mirador. Podés unirlos por camino o juntar dos pueblos en un barrio.`,
      )
    }),
  ]
}

const active = (line: Goal[]) => line.find((g) => !g.done) ?? line[line.length - 1]

// Cada ronda de ocho extracciones mezcla las familias para que todos los encargos
// tengan oportunidades. Las nacientes pueden iniciar un río si se cerró el anterior.
const RIVERS: readonly Kind[] = ['rio', 'galeria', 'puente', 'recodo']
const LAKES: readonly Kind[] = ['lago1', 'ribera', 'costa', 'orilla', 'desembocadura']
const MIX: readonly (readonly Kind[])[] = [
  ['bosque', 'linde', 'soto'],
  ['faldeo', 'bosque', 'linde', 'senda'],
  RIVERS,
  LAKES,
  ['pueblo', 'cruce', 'caleta'],
  ['senda', 'camino', 'curva', 'mirador'],
  ['pie', 'cumbre', 'faldeo', 'monte'],
  ['pradera', 'pueblo', 'soto', 'cruce', 'naciente'],
]
const KINDS = Object.keys(CATALOG) as readonly Kind[]

function drawOrder(turn: number, seed: number, rng: Rng): Kind[] {
  if (turn === 0) return ['linde', 'recodo', 'pueblo']
  if (turn === 1) return ['lago1', 'naciente']
  const round = Math.floor((turn - 2) / MIX.length)
  const bag = createRng(seed + round).shuffle([...MIX])
  const group = bag[(turn - 2) % MIX.length]
  const preferred = rng.shuffle([...group])
  if (group === RIVERS || group === LAKES) preferred.push('naciente')
  return preferred
}

function deal(board: Board, held: TileDef[], turn: number, seed: number, remaining: number) {
  if (!remaining) return []
  const open = board.open()
  const fits = (def: TileDef) => board.fitsAt(def, open)
  // Una jugada puede haber tapado la única salida de una ficha en espera.
  const queue = held.filter(fits)
  const rng = createRng(seed ^ Math.imul(turn + 1, 0x9e3779b1))
  const candidates = [...new Set([...drawOrder(turn, seed, rng), ...rng.shuffle([...KINDS])])]
  for (const kind of candidates) {
    if (queue.length >= Math.min(3, remaining)) break
    if (queue.some((d) => d.kind === kind)) continue
    const def = tileOf(kind, turn * 3 + queue.length)
    if (fits(def)) queue.push(def)
  }
  return queue
}

/** Una ficha previa solo puede completar su sexto borde al ocupar una Celda vecina. */
function closedRings(board: Board, cell: Axial): Axial[] {
  const rings: Axial[] = []
  for (let k = 0; k < 6; k++) {
    const p = board.get(neighbor(cell, k))
    if (!p) continue
    const fit = board.fit(p.def, p.rot, p.cell)
    if (fit.perfect && fit.neighbors === 6) rings.push(p.cell)
  }
  return rings
}

export class Partida {
  readonly seed: number
  private readonly initial: ReturnType<typeof progress>
  private readonly needs: Rng
  private readonly history: { move: Move; state: State }[] = []
  private state: State

  constructor(seed: number) {
    this.seed = seed >>> 0
    this.needs = createRng(this.seed)
    const board = new Board(this.needs)
    for (const p of inicio()) board.put(p.def, p.rot, p.cell)
    board.settle()
    this.initial = progress(board)
    this.state = {
      board,
      score: 0,
      remaining: START_TILES,
      shift: 0,
      queue: deal(board, [], 0, this.seed, START_TILES),
      goals: quests(board, this.initial).map(active),
    }
  }

  get board() {
    return this.state.board
  }
  get queue() {
    return this.state.queue
  }
  get goals() {
    return this.state.goals
  }
  get score() {
    return this.state.score
  }
  get remaining() {
    return this.state.remaining
  }
  get turn() {
    return this.history.length
  }
  get ended() {
    return this.queue.length === 0
  }
  get canUndo() {
    return this.turn > 0
  }

  cycle(steps = 1) {
    if (this.ended || !Number.isInteger(steps)) return
    const n = this.queue.length
    const shift = ((steps % n) + n) % n
    this.state.shift = (this.state.shift + shift) % n
    this.state.queue = [...this.queue.slice(shift), ...this.queue.slice(0, shift)]
  }

  private simulate(cell: Axial, rot: number): { reward: Preview; board: Board; goals: Goal[] } {
    const def = this.queue[0]
    const validInput = def && [cell.q, cell.r, rot].every(Number.isSafeInteger) && !this.board.get(cell)
    const fit: Fit = validInput
      ? this.board.fit(def, rot, cell)
      : { valid: false, perfect: false, edges: Array(6).fill(null), neighbors: 0 }
    const matches = fit.edges.filter((e) => e === 'match').length
    if (!fit.valid) {
      const reward = { ...fit, matches, points: 0, tiles: 0, rings: [], goals: [], grown: [], linked: [], forests: [], basins: [] }
      return { reward, board: this.board, goals: this.goals }
    }

    const board = this.board.clone()
    // Board.clone comparte el generador que usa para elegir pedidos. Reiniciamos
    // su elección por turno para que mirar o girar la ficha no cambie el futuro.
    this.needs.pick = createRng(this.seed + this.turn + 1).pick
    const out = board.place(def, rot, { q: cell.q, r: cell.r })
    const rings = closedRings(board, cell)
    const lines = quests(board, this.initial)
    const goals = lines.flatMap((line, i) => line.filter((g) => g.done && !this.goals[i].done && g.stage >= this.goals[i].stage))
    const earned = out.tiles + rings.length + goals.length * 2
    const tiles = Math.min(earned, MAX_TURNS - this.turn - this.remaining)
    const points = matches * 10 + (fit.perfect ? 30 : 0) + rings.length * 60 + goals.length * 100 + (out.tiles - Number(fit.perfect)) * 20
    const reward = { ...fit, ...out, matches, rings, points, tiles, goals }
    return { reward, board, goals: lines.map(active) }
  }

  preview(cell: Axial, rot: number): Preview {
    return this.simulate(cell, rot).reward
  }

  place(cell: Axial, rot: number): Reward | null {
    const { board, goals, reward } = this.simulate(cell, rot)
    if (!reward.valid) return null
    const move: Move = [this.state.shift, cell.q, cell.r, mod6(rot)]
    if (variante(this.queue[0])) move.push(variante(this.queue[0]))
    this.history.push({ move, state: this.state })
    const remaining = this.remaining - 1 + reward.tiles
    const queue = deal(board, this.queue.slice(1), this.turn, this.seed, remaining)
    this.state = { board, goals, score: this.score + reward.points, remaining, queue, shift: 0 }
    return reward
  }

  undo(): boolean {
    const last = this.history.pop()
    if (!last) return false
    this.state = last.state
    return true
  }

  save(): string {
    const moves = this.history.map(({ move }) => move)
    return JSON.stringify({ version: SAVE_VERSION, seed: this.seed, moves, shift: this.state.shift })
  }

  /** Reproducir solo jugadas válidas evita confiar en tableros o puntajes del almacenamiento. */
  static load(raw: string): Partida | null {
    try {
      const { version, seed, moves, shift } = JSON.parse(raw)
      if (version !== SAVE_VERSION || seed !== seed >>> 0 || !Array.isArray(moves) || moves.length > MAX_TURNS) return null
      const game = new Partida(seed)
      for (const m of moves) {
        if (!Array.isArray(m) || (m.length !== 4 && m.length !== 5) || !m.every(Number.isSafeInteger)) return null
        const [slot, q, r, rot, design = 0] = m
        if (slot < 0 || slot >= game.queue.length || rot < 0 || rot > 5) return null
        game.cycle(slot)
        if (!elegir(game.queue[0], design)) return null
        if (!game.place({ q, r }, rot)) return null
      }
      if (!Number.isInteger(shift) || shift < 0 || shift >= Math.max(1, game.queue.length)) return null
      game.cycle(shift)
      return game
    } catch {
      return null
    }
  }
}
