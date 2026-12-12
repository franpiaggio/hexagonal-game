import { AXIAL_DIRS, hexDistance, key, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import { elegir, variante } from '../../src/shared/variante.ts'
import { Board, tileOf, type Kind, type Placed } from '../05-juego/rules.ts'

export type Pieza = 'pueblo' | 'bosque' | 'monte' | 'pradera'
export const FARO: Axial = { q: 1, r: -1 }
export const MAX_FICHAS = 60
const RADIO = 6
const ORIGEN = { q: 0, r: 0 }
const VERSION = 1
const piezas: Pieza[] = ['pueblo', 'bosque', 'monte', 'pradera']
const id = (c: Axial) => key(c.q, c.r)
const vecinas = (c: Axial) => AXIAL_DIRS.map((_, k) => neighbor(c, k))

// Las últimas tres filas dejan libre el canal del muelle. La aldea del
// extremo sur se conecta con las otras tres por la calle de la costa.
const inicial: [q: number, r: number, kind: Kind, rot?: number][] = [
  [-2, 2, 'cumbre', 5],
  [-1, 2, 'monte'],
  [0, 2, 'monte'],
  [-2, 1, 'faldeo'],
  [-1, 1, 'bosque'],
  [0, 1, 'bosque'],
  [1, 1, 'faldeo', 1],
  [-2, 0, 'bosque'],
  [-1, 0, 'linde', 1],
  [0, 0, 'pueblo'],
  [1, 0, 'pueblo'],
  [2, 0, 'bosque'],
  [-1, -1, 'pradera'],
  [0, -1, 'pueblo'],
  [1, -1, 'pradera'],
  [2, -1, 'soto'],
  [0, -2, 'pueblo'],
]

function permitida(c: Axial) {
  if (!Number.isInteger(c.q) || !Number.isInteger(c.r) || hexDistance(c, ORIGEN) > RADIO) return false
  // En coordenadas del mundo el muelle corre hacia +Z desde (√3, 3)
  // hasta (√3, 8). Su punta ya ocupa la Celda centrada en z = 9.
  if (c.r === -2 && (c.q === 1 || c.q === 2)) return false
  if (c.r === -3 && c.q === 2) return false
  return id(c) !== id(FARO)
}

function ficha(kind: Kind, serial: number) {
  const def = tileOf(kind, serial)
  // Las calles nacen entre plazas vecinas por joinsBarrio. En la costa
  // no hay caminos que se corten al llegar al agua.
  if (kind === 'pueblo') def.edges.fill('pradera')
  return def
}

type Lote = { p: Placed; nivel: number }
type Cambio = { cell: Axial; antes?: Lote; despues?: Lote }

export class Isla {
  readonly board: Board
  readonly seed: number
  private readonly base: number
  private history: Cambio[][] = []
  private cursor = 0

  constructor(seed: number) {
    this.seed = seed >>> 0
    const rng = createRng(this.seed)
    this.base = rng.int(1, 900000)
    this.board = new Board(rng)
    inicial.forEach(([q, r, kind, rot = 0], i) => this.board.put(ficha(kind, -this.base - i), rot, { q, r }))
    for (const [k, v] of this.board.villages) {
      v.level = this.nivelVecindad(this.board.cells.get(k)!.cell)
    }
    this.conectar()
  }

  get count() {
    return this.board.cells.size
  }
  get canUndo() {
    return this.cursor > 0
  }
  get canRedo() {
    return this.cursor < this.history.length
  }

  cells(): Axial[] {
    if (this.count >= MAX_FICHAS) return []
    return this.board
      .open()
      .filter(permitida)
      .sort((a, b) => a.r - b.r || a.q - b.q)
  }

  private nivelVecindad(cell: Axial, board = this.board) {
    return Math.min(3, 1 + vecinas(cell).filter((n) => board.villages.has(id(n))).length)
  }

  /** Nivel proyectado al confirmar. Volver a colocar un pueblo lo amplía. */
  level(cell: Axial, kind: Pieza) {
    if (kind !== 'pueblo') return 1
    const actual = this.board.villages.get(id(cell))
    return actual ? Math.min(3, actual.level + 1) : this.nivelVecindad(cell)
  }

  plan(cell: Axial, kind: Pieza, design?: number): Placed | null {
    if (!permitida(cell) || !piezas.includes(kind)) return null
    const old = this.board.get(cell)
    if (!old && (this.count >= MAX_FICHAS || !this.board.isOpen(cell))) return null
    const ampliar = kind === 'pueblo' && old?.def.center === 'pueblo'
    const def = ficha(kind, ampliar ? old.def.id : this.base + this.cursor)
    const n = design ?? (ampliar ? variante(old.def) : 0)
    if (!elegir(def, n)) return null
    return { def, rot: ampliar ? old.rot : 0, cell: { q: cell.q, r: cell.r } }
  }

  private lote(cell: Axial): Lote | undefined {
    const p = this.board.get(cell)
    return p && { p, nivel: this.board.villages.get(id(cell))?.level ?? 1 }
  }

  private proyectar(cell: Axial, kind: Pieza, design?: number): Cambio[] | null {
    const p = this.plan(cell, kind, design)
    if (!p) return null
    const antes = this.lote(cell)
    const nivel = this.level(cell, kind)
    if (antes && antes.p.def.id === p.def.id && antes.nivel === nivel && variante(antes.p.def) === variante(p.def)) return null
    const cambios: Cambio[] = [{ cell: p.cell, antes, despues: { p, nivel } }]
    // Una obra y el crecimiento que causa en sus vecinas se deshacen juntos.
    // Los edificios ya terminados permanecen si se retira un pueblo vecino.
    if (kind === 'pueblo' && antes?.p.def.center !== 'pueblo') {
      for (const n of vecinas(cell)) {
        const otro = this.lote(n)
        if (otro?.p.def.center !== 'pueblo') continue
        const nuevo = Math.min(3, otro.nivel + 1)
        if (nuevo > otro.nivel) cambios.push({ cell: n, antes: otro, despues: { p: otro.p, nivel: nuevo } })
      }
    }
    return cambios
  }

  preview(cell: Axial, kind: Pieza, design?: number): Board {
    const draft = this.board.clone()
    const changes = this.proyectar(cell, kind, design)
    if (changes) this.aplicar(changes, 'despues', draft)
    return draft
  }

  place(cell: Axial, kind: Pieza, design?: number): boolean {
    const cambios = this.proyectar(cell, kind, design)
    if (!cambios) return false
    this.registrar(cambios)
    return true
  }

  canRemove(cell: Axial): boolean {
    if (!permitida(cell) || !this.board.get(cell)) return false
    const seen = new Set([id(FARO)])
    const todo = [FARO]
    while (todo.length) {
      for (const n of vecinas(todo.pop()!)) {
        const k = id(n)
        if (k === id(cell) || seen.has(k) || !this.board.get(n)) continue
        seen.add(k)
        todo.push(n)
      }
    }
    return seen.size === this.count - 1
  }

  remove(cell: Axial): boolean {
    if (!this.canRemove(cell)) return false
    this.registrar([{ cell: { q: cell.q, r: cell.r }, antes: this.lote(cell) }])
    return true
  }

  private conectar(board = this.board) {
    board.linked.clear()
    for (const k of board.villages.keys()) {
      if (this.nivelVecindad(board.cells.get(k)!.cell, board) > 1) board.linked.add(k)
    }
  }

  private aplicar(cambios: Cambio[], lado: 'antes' | 'despues', board = this.board) {
    for (const cambio of cambios) {
      const k = id(cambio.cell)
      const lote = cambio[lado]
      board.villages.delete(k)
      if (!lote) board.cells.delete(k)
      else {
        const { def, rot, cell } = lote.p
        board.put(def, rot, cell)
        const pueblo = board.villages.get(k)
        if (pueblo) pueblo.level = lote.nivel
      }
    }
    this.conectar(board)
  }

  private registrar(cambios: Cambio[]) {
    this.history.length = this.cursor
    this.history.push(cambios)
    this.redo()
  }

  undo(): boolean {
    if (!this.canUndo) return false
    this.aplicar(this.history[--this.cursor], 'antes')
    return true
  }

  redo(): boolean {
    if (!this.canRedo) return false
    this.aplicar(this.history[this.cursor++], 'despues')
    return true
  }

  save(): string {
    // Solo se persisten acciones del jugador. La topografía y las casas
    // se reconstruyen a partir de la Semilla incluso al rehacer una obra.
    const moves = this.history.map(([{ cell, despues }]) => {
      const def = despues?.p.def
      return [cell.q, cell.r, def?.kind ?? null, def ? variante(def) : 0]
    })
    return JSON.stringify({ version: VERSION, seed: this.seed, cursor: this.cursor, moves })
  }

  static load(raw: string): Isla | null {
    try {
      const { version, seed, cursor, moves } = JSON.parse(raw)
      if (version !== VERSION || seed !== seed >>> 0 || !Array.isArray(moves)) return null
      if (!Number.isInteger(cursor) || cursor < 0 || cursor > moves.length) return null
      const island = new Isla(seed)
      for (const m of moves) {
        if (!Array.isArray(m) || m.length !== 4) return null
        const [q, r, kind, design] = m
        const ok =
          kind === null ? design === 0 && island.remove({ q, r }) : Number.isInteger(design) && island.place({ q, r }, kind, design)
        if (!ok) return null
      }
      while (island.cursor > cursor) island.undo()
      return island
    } catch {
      return null
    }
  }
}
