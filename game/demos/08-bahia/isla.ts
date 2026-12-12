import { AXIAL_DIRS, hexDistance, key, mod6, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import { elegir, variante } from '../../src/shared/variante.ts'
import { Board, tileOf, type Kind, type Placed, type TileDef, type Village } from '../05-juego/rules.ts'

export type Pieza = 'pueblo' | 'bosque' | 'monte' | 'pradera'
export const FARO: Axial = { q: 1, r: -1 }
export const MAX_FICHAS = 60
const RADIO = 6
const ORIGEN = { q: 0, r: 0 }
const VERSION = 2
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

type Ficha = TileDef & { alturas?: readonly number[] }
type Pueblo = Village & { ampliaciones?: number }
type Lote = { p: Placed; nivel: number; ampliaciones: number }
type Cambio = { cell: Axial; antes?: Lote; despues?: Lote; altura?: [sector: number, pisos: number] }
const automaticas = Object.freeze([0, 0, 0, 0, 0, 0])

/** Cada sector de la Celda queda en automático (0) o tiene una altura pedida de 1 a 4 pisos. */
export function alturas(board: Board, cell: Axial): readonly number[] {
  const def: Ficha | undefined = board.get(cell)?.def
  return def?.alturas ?? automaticas
}

export class Isla {
  readonly board: Board
  readonly seed: number
  private readonly base: number
  private history: Cambio[][] = []
  private cursor = 0
  // Cantidad inicial de obras que se reproducen con la regla de vecindad de v1.
  private heredadas = 0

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

  private vecinos(cell: Axial, board = this.board) {
    return vecinas(cell).filter((n) => board.villages.has(id(n))).length
  }

  private nivelVecindad(cell: Axial) {
    return Math.min(3, 1 + this.vecinos(cell))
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
    const def: Ficha = ficha(kind, ampliar ? old.def.id : this.base + this.cursor)
    const n = design ?? (ampliar ? variante(old.def) : 0)
    if (!elegir(def, n)) return null
    if (ampliar && n === variante(old.def)) {
      const pisos = alturas(this.board, cell)
      if (pisos !== automaticas) def.alturas = pisos
    }
    return { def, rot: ampliar ? old.rot : 0, cell: { q: cell.q, r: cell.r } }
  }

  private lote(cell: Axial): Lote | undefined {
    const p = this.board.get(cell)
    const pueblo: Pueblo | undefined = this.board.villages.get(id(cell))
    return p && { p, nivel: pueblo?.level ?? 1, ampliaciones: pueblo?.ampliaciones ?? 0 }
  }

  private proyectar(cell: Axial, kind: Pieza | null, design?: number, heredada = false): Cambio[] | null {
    const antes = this.lote(cell)
    if (kind === null) {
      if (!this.canRemove(cell)) return null
      return this.conVecinos({ cell: { q: cell.q, r: cell.r }, antes }, heredada)
    }
    const p = this.plan(cell, kind, design)
    if (!p) return null
    const nivel = this.level(cell, kind)
    if (antes && antes.p.def.id === p.def.id && antes.nivel === nivel && variante(antes.p.def) === variante(p.def)) return null
    const ampliar = kind === 'pueblo' && antes?.p.def.center === 'pueblo'
    const ampliaciones = ampliar ? antes.ampliaciones + nivel - antes.nivel : 0
    return this.conVecinos({ cell: p.cell, antes, despues: { p, nivel, ampliaciones } }, heredada)
  }

  private conVecinos(obra: Cambio, heredada: boolean): Cambio[] {
    const cambios = [obra]
    const delta = Number(obra.despues?.p.def.center === 'pueblo') - Number(obra.antes?.p.def.center === 'pueblo')
    if (!delta) return cambios
    for (const cell of vecinas(obra.cell)) {
      const antes = this.lote(cell)
      if (antes?.p.def.center !== 'pueblo') continue
      const base = 1 + this.vecinos(cell) + delta
      // En v1 los vecinos dejaban una mejora permanente al irse.
      const ampliaciones = heredada ? Math.max(antes.ampliaciones, antes.nivel - base) : antes.ampliaciones
      const nivel = Math.min(3, base + ampliaciones)
      if (nivel !== antes.nivel || ampliaciones !== antes.ampliaciones) {
        cambios.push({ cell, antes, despues: { p: antes.p, nivel, ampliaciones } })
      }
    }
    return cambios
  }

  private proyectarPisos(cell: Axial, sector: number, pisos: number): Cambio[] | null {
    if (!permitida(cell) || !Number.isInteger(sector) || sector < 0 || sector > 5) return null
    if (!Number.isInteger(pisos) || pisos < 0 || pisos > 4) return null
    const cambios: Cambio[] = []
    const fijar = (c: Axial, s: number, valor: number) => {
      const antes = this.lote(c)
      if (antes?.p.def.center !== 'pueblo') return
      const actuales = alturas(this.board, c)
      if (actuales[s] === valor) return
      // Board.clone() comparte las fichas. Se reemplaza solo la definición modificada.
      const def: Ficha = { ...antes.p.def }
      const nuevas = [...actuales]
      nuevas[s] = valor
      if (nuevas.some(Boolean)) def.alturas = Object.freeze(nuevas)
      else delete def.alturas
      const p = { ...antes.p, def }
      cambios.push({ cell: p.cell, antes, despues: { ...antes, p }, altura: [s, valor] })
    }
    fijar(cell, sector, pisos)
    if (!cambios.length) return null
    // Una sola de las tres alas que dan a una esquina puede fijar la altura.
    if (pisos) {
      fijar(neighbor(cell, sector), mod6(sector + 2), 0)
      fijar(neighbor(cell, sector + 1), mod6(sector + 4), 0)
    }
    return cambios
  }

  private simular(changes: Cambio[] | null): Board {
    const draft = this.board.clone()
    if (changes) this.aplicar(changes, 'despues', draft)
    return draft
  }

  previewFloor(cell: Axial, sector: number, pisos: number): Board {
    return this.simular(this.proyectarPisos(cell, sector, pisos))
  }

  setFloor(cell: Axial, sector: number, pisos: number): boolean {
    return this.registrar(this.proyectarPisos(cell, sector, pisos))
  }

  preview(cell: Axial, kind: Pieza, design?: number): Board {
    return this.simular(this.proyectar(cell, kind, design))
  }

  place(cell: Axial, kind: Pieza, design?: number): boolean {
    return this.registrar(this.proyectar(cell, kind, design))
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
    return this.registrar(this.proyectar(cell, null))
  }

  private conectar(board = this.board) {
    board.linked.clear()
    for (const k of board.villages.keys()) {
      if (this.vecinos(board.cells.get(k)!.cell, board)) board.linked.add(k)
    }
  }

  private aplicar(cambios: Cambio[], lado: 'antes' | 'despues', board = this.board) {
    if (cambios[0].altura) {
      for (const cambio of cambios) board.cells.set(id(cambio.cell), cambio[lado]!.p)
      return
    }
    for (const cambio of cambios) {
      const k = id(cambio.cell)
      const lote = cambio[lado]
      board.villages.delete(k)
      if (!lote) board.cells.delete(k)
      else {
        const { def, rot, cell } = lote.p
        board.put(def, rot, cell)
        const pueblo: Pueblo | undefined = board.villages.get(k)
        if (pueblo) {
          pueblo.level = lote.nivel
          if (lote.ampliaciones) pueblo.ampliaciones = lote.ampliaciones
        }
      }
    }
    this.conectar(board)
  }

  private registrar(cambios: Cambio[] | null): boolean {
    if (!cambios) return false
    this.heredadas = Math.min(this.heredadas, this.cursor)
    this.history.length = this.cursor
    this.history.push(cambios)
    return this.redo()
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
    const moves = this.history.map(([{ cell, despues, altura }]) => {
      if (altura) return [cell.q, cell.r, 'pisos', ...altura]
      const def = despues?.p.def
      return [cell.q, cell.r, def?.kind ?? null, def ? variante(def) : 0]
    })
    return JSON.stringify({ version: VERSION, seed: this.seed, cursor: this.cursor, moves, heredadas: this.heredadas })
  }

  static load(raw: string): Isla | null {
    try {
      const { version, seed, cursor, moves, heredadas = 0 } = JSON.parse(raw)
      if ((version !== VERSION && version !== 1) || seed !== seed >>> 0 || !Array.isArray(moves)) return null
      if (!Number.isInteger(cursor) || cursor < 0 || cursor > moves.length) return null
      const previas = version === 1 ? moves.length : heredadas
      if (!Number.isInteger(previas) || previas < 0 || previas > moves.length) return null
      const island = new Isla(seed)
      for (const m of moves) {
        if (!Array.isArray(m)) return null
        const [q, r, kind, n, pisos] = m
        const heredada = island.cursor < previas
        if (kind === 'pisos') {
          if (heredada || m.length !== 5 || !island.setFloor({ q, r }, n, pisos)) return null
        } else {
          if (m.length !== 4 || !Number.isInteger(n) || (kind === null && n !== 0)) return null
          if (!island.registrar(island.proyectar({ q, r }, kind, n, heredada))) return null
        }
      }
      island.heredadas = previas
      while (island.cursor > cursor) island.undo()
      return island
    } catch {
      return null
    }
  }
}
