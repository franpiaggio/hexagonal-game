// Game rules without three.js.
//
// A tile has six edges. Edge k points at 60°·k (src/shared/hex.ts) and is one of:
// pradera, bosque, montana (soft land: may face any land, matching only counts for bonuses),
// lago and rio (water: must continue into water, a river runs into a lake) and
// camino (must continue into camino). Water and roads never stop at a tile's edge, so the
// board never shows a lake cut off by a meadow or a road ending in a field.
//
// Water and roads also grow only from what is already there: a tile with water has to touch
// water (only a naciente starts a new river), and a tile with road has to touch a road (only a
// pueblo or a mirador starts one). No stray lagoons, no roads from nowhere. A tile may also hold something at its centre:
// a pueblo, the naciente (spring) of a river, a mirador, or a puente where a road crosses a river.

import { key, mod6, neighbor, AXIAL_DIRS, type Axial } from '../../src/shared/hex.ts'
import type { Rng } from '../../src/shared/random.ts'

export const EDGES = ['pradera', 'bosque', 'montana', 'lago', 'rio', 'camino'] as const
export type Edge = (typeof EDGES)[number]
export type Center = 'none' | 'pueblo' | 'naciente' | 'mirador' | 'puente'
export type Need = 'agua' | 'lena' | 'pasto' | 'camino'

const LETTER: Record<string, Edge> = { P: 'pradera', B: 'bosque', M: 'montana', L: 'lago', R: 'rio', C: 'camino' }

/** Tile catalogue: six edge letters (edge 0 first) and the centre. */
export const CATALOG = {
  pradera: { edges: 'PPPPPP', center: 'none' },
  bosque: { edges: 'BBBBBB', center: 'none' },
  linde: { edges: 'BBBPPP', center: 'none' },
  soto: { edges: 'BBPPPP', center: 'none' },
  monte: { edges: 'MMMMMM', center: 'none' },
  cumbre: { edges: 'MMMMPP', center: 'none' },
  pie: { edges: 'MMMPPP', center: 'none' },
  faldeo: { edges: 'MMMBBB', center: 'none' },
  lago: { edges: 'LLLLLL', center: 'none' },
  lago5: { edges: 'LLLLLP', center: 'none' },
  lago4: { edges: 'LLLLPP', center: 'none' },
  lago1: { edges: 'LPPPPP', center: 'none' },
  orilla: { edges: 'LLLPPP', center: 'none' },
  costa: { edges: 'LLPPPP', center: 'none' },
  ribera: { edges: 'LLLBBB', center: 'none' },
  rio: { edges: 'RPPRPP', center: 'none' },
  recodo: { edges: 'RPRPPP', center: 'none' },
  galeria: { edges: 'RBBRBB', center: 'none' },
  confluencia: { edges: 'RPRPRP', center: 'none' },
  desembocadura: { edges: 'LLLPRP', center: 'none' },
  naciente: { edges: 'MMMPRP', center: 'naciente' },
  puente: { edges: 'RCPRCP', center: 'puente' },
  camino: { edges: 'CPPCPP', center: 'none' },
  curva: { edges: 'CPCPPP', center: 'none' },
  senda: { edges: 'CBBCBB', center: 'none' },
  pueblo: { edges: 'PPPCPP', center: 'pueblo' },
  cruce: { edges: 'CPPCPP', center: 'pueblo' },
  caleta: { edges: 'LLPPCP', center: 'pueblo' },
  mirador: { edges: 'MMMPCP', center: 'mirador' },
} as const satisfies Record<string, { edges: string; center: Center }>
export type Kind = keyof typeof CATALOG

export type TileDef = { id: number; kind: Kind; edges: Edge[]; center: Center }
export type Placed = { def: TileDef; rot: number; cell: Axial }

export function tileOf(kind: Kind, id: number): TileDef {
  const c = CATALOG[kind]
  return { id, kind, edges: [...c.edges].map((l) => LETTER[l]), center: c.center }
}

/** Edge type on world edge k of a tile rotated `rot` steps counter-clockwise. */
export const edgeOf = (def: TileDef, rot: number, k: number): Edge => def.edges[mod6(k - rot)]
export const hasEdge = (def: TileDef, e: Edge) => def.edges.includes(e)

const LAND = new Set<Edge>(['pradera', 'bosque', 'montana'])

/**
 * Two pueblos side by side make one barrio: across a shared edge of land or road a street joins
 * their plazas, so they count as joined by road. Water between them keeps them apart.
 */
export function joinsBarrio(a: Placed, b: Placed, k: number) {
  if (a.def.center !== 'pueblo' || b.def.center !== 'pueblo') return false
  const mine = edgeOf(a.def, a.rot, k)
  const theirs = edgeOf(b.def, b.rot, k + 3)
  return !WATER.has(mine) && !WATER.has(theirs)
}

/** May these two edges face each other? */
const WATER = new Set<Edge>(['lago', 'rio'])

export function compatible(a: Edge, b: Edge) {
  if (WATER.has(a) || WATER.has(b)) return WATER.has(a) && WATER.has(b)
  if (a === 'camino' || b === 'camino') return a === b
  return LAND.has(a) && LAND.has(b)
}

/** Do they continue each other (the landscape reads as one)? */
export const matches = (a: Edge, b: Edge) => a === b || (a === 'rio' && b === 'lago') || (a === 'lago' && b === 'rio')

export type EdgeState = 'match' | 'miss' | 'blocked' | null
export type Fit = { edges: EdgeState[]; valid: boolean; neighbors: number; perfect: boolean }

export type MapGoal =
  | { type: 'cuenca'; n: number }
  | { type: 'pueblo'; level: number; n: number }
  | { type: 'bosque'; n: number }
  | { type: 'camino'; n: number }

export type Village = { level: number; need: Need | null; asked: Need[] }

/** What changed with a placement, for feedback and animation. */
export type Outcome = {
  tiles: number
  perfect: boolean
  basins: Axial[][]
  grown: Axial[]
  /** Tiles of a forest that just reached another FOREST_STEP tiles. */
  forests: Axial[]
  linked: Axial[]
}

const NEEDS: Need[] = ['agua', 'lena', 'pasto', 'camino']
/** A forest pays one tile every time it grows by this many tiles. */
export const FOREST_STEP = 4

export class Board {
  readonly cells = new Map<string, Placed>()
  readonly villages = new Map<string, Village>()
  /** Nacientes whose basin already closed. */
  readonly closedSprings = new Set<string>()
  /** Destinations (pueblos, miradores) joined to another by road. */
  readonly linked = new Set<string>()
  closedBasins = 0
  /** Forest steps already paid, summed over every forest. */
  private forestSteps = 0

  private readonly rng: Rng

  constructor(rng: Rng) {
    this.rng = rng
  }

  /** An independent copy, to try a move without making it. */
  clone(): Board {
    const b = new Board(this.rng)
    for (const [id, p] of this.cells) b.cells.set(id, p)
    for (const [id, v] of this.villages) b.villages.set(id, { ...v, asked: [...v.asked] })
    for (const s of this.closedSprings) b.closedSprings.add(s)
    for (const s of this.linked) b.linked.add(s)
    b.closedBasins = this.closedBasins
    b.forestSteps = this.forestSteps
    return b
  }

  get(c: Axial) {
    return this.cells.get(key(c.q, c.r))
  }

  /** Empty cells next to at least one tile. */
  open(): Axial[] {
    const out = new Map<string, Axial>()
    for (const p of this.cells.values()) {
      for (let k = 0; k < 6; k++) {
        const n = neighbor(p.cell, k)
        const id = key(n.q, n.r)
        if (!this.cells.has(id)) out.set(id, n)
      }
    }
    return [...out.values()]
  }

  isOpen(c: Axial) {
    return !this.get(c) && AXIAL_DIRS.some((_, k) => this.get(neighbor(c, k)))
  }

  fit(def: TileDef, rot: number, cell: Axial): Fit {
    const edges: EdgeState[] = []
    let ok = true
    let all = true
    let neighbors = 0
    for (let k = 0; k < 6; k++) {
      const other = this.get(neighbor(cell, k))
      if (!other) {
        edges.push(null)
        continue
      }
      neighbors++
      const mine = edgeOf(def, rot, k)
      const theirs = edgeOf(other.def, other.rot, k + 3)
      if (!compatible(mine, theirs)) {
        edges.push('blocked')
        ok = false
        all = false
      } else if (matches(mine, theirs)) edges.push('match')
      else {
        edges.push('miss')
        all = false
      }
    }
    // Growing from what is there: water touches water, roads touch roads.
    const joins = (mine: Edge[], theirs: Edge[]) =>
      [0, 1, 2, 3, 4, 5].some((k) => {
        const other = this.get(neighbor(cell, k))
        return !!other && mine.includes(edgeOf(def, rot, k)) && theirs.includes(edgeOf(other.def, other.rot, k + 3))
      })
    const wet = def.edges.some((e) => WATER.has(e)) && def.center !== 'naciente'
    const paved = def.edges.includes('camino') && def.center !== 'pueblo' && def.center !== 'mirador'
    // A bridge carries both: either one is enough.
    const rooted =
      def.center === 'puente'
        ? joins(['rio'], ['rio', 'lago']) || joins(['camino'], ['camino'])
        : (!wet || joins(['rio', 'lago'], ['rio', 'lago'])) && (!paved || joins(['camino'], ['camino']))
    if (!rooted) {
      ok = false
      all = false
      // Show where the water or the road would hang loose.
      for (let k = 0; k < 6; k++) {
        const e = edgeOf(def, rot, k)
        if (edges[k] === null && ((wet && WATER.has(e)) || (paved && e === 'camino'))) edges[k] = 'blocked'
      }
    }
    const valid = ok && neighbors > 0
    // Perfect: closed in on at least four sides, and every side continues the landscape.
    return { edges, valid, neighbors, perfect: valid && all && neighbors >= 4 }
  }

  fitsAnywhere(def: TileDef) {
    return this.open().some((c) => [0, 1, 2, 3, 4, 5].some((r) => this.fit(def, r, c).valid))
  }

  /** Place without rules or rewards (map setup). */
  put(def: TileDef, rot: number, cell: Axial) {
    const placed = { def, rot: mod6(rot), cell }
    this.cells.set(key(cell.q, cell.r), placed)
    if (def.center === 'pueblo') this.villages.set(key(cell.q, cell.r), { level: 1, need: null, asked: [] })
    return placed
  }

  /** Settle the starting board: villages get their first need; nothing pays out. */
  settle() {
    this.update()
  }

  place(def: TileDef, rot: number, cell: Axial): Outcome {
    const fit = this.fit(def, rot, cell)
    this.put(def, rot, cell)
    const out = this.update()
    out.perfect = fit.perfect
    if (fit.perfect) out.tiles += 1
    return out
  }

  private update(): Outcome {
    const out: Outcome = { tiles: 0, perfect: false, basins: [], grown: [], forests: [], linked: [] }

    for (const basin of this.basins()) {
      if (!basin.closed) continue
      const fresh = basin.springs.filter((s) => !this.closedSprings.has(s))
      if (!fresh.length) continue
      fresh.forEach((s) => this.closedSprings.add(s))
      this.closedBasins++
      out.basins.push(basin.cells)
      out.tiles += 2
    }

    for (const net of this.roads()) {
      if (net.length < 2) continue
      for (const id of net) {
        if (this.linked.has(id)) continue
        this.linked.add(id)
        out.linked.push(this.cells.get(id)!.cell)
        out.tiles += 1
      }
    }

    const forests = this.forests()
    const steps = forests.reduce((n, f) => n + Math.floor(f.length / FOREST_STEP), 0)
    if (steps > this.forestSteps) {
      out.tiles += steps - this.forestSteps
      // Light up the forests that grew into a new step: the ones holding the tiles just changed.
      for (const f of forests) if (f.length >= FOREST_STEP) out.forests.push(...f.map((id) => this.cells.get(id)!.cell))
    }
    // Two forests can join into one with fewer steps than both had: never take tiles back.
    this.forestSteps = Math.max(this.forestSteps, steps)

    for (const [id, v] of this.villages) {
      const p = this.cells.get(id)!
      // A need can already be met when it is asked: keep growing while it is.
      for (;;) {
        if (v.need === null) {
          if (v.level >= 3) break
          // Ask for something new that is not already there.
          // A road only makes sense with somewhere else to go.
          const destinations = [...this.cells.values()].filter((c) => c.def.center === 'pueblo' || c.def.center === 'mirador')
          const fresh = NEEDS.filter((n) => !v.asked.includes(n) && (n !== 'camino' || destinations.length > 1))
          const pool = fresh.length ? fresh : NEEDS.filter((n) => n !== 'camino' || destinations.length > 1)
          const unmet = pool.filter((n) => !this.needMet(p, n))
          v.need = this.rng.pick(unmet.length ? unmet : pool)
          v.asked.push(v.need)
        }
        if (!this.needMet(p, v.need)) break
        v.level++
        v.need = null
        out.grown.push(p.cell)
        out.tiles += 2
      }
    }
    return out
  }

  private around(p: Placed) {
    return [0, 1, 2, 3, 4, 5].map((k) => this.get(neighbor(p.cell, k)))
  }

  /** Edge of the neighbour across edge k of `p`, facing back. */
  private facing(p: Placed, k: number): Edge | undefined {
    const n = this.get(neighbor(p.cell, k))
    return n && edgeOf(n.def, n.rot, k + 3)
  }

  needMet(p: Placed, need: Need) {
    const tiles = this.around(p)
    switch (need) {
      case 'agua':
        return tiles.some((t) => t && (hasEdge(t.def, 'lago') || hasEdge(t.def, 'rio'))) || hasEdge(p.def, 'lago')
      case 'lena':
        return tiles.filter((t) => t && hasEdge(t.def, 'bosque')).length >= 2
      case 'pasto':
        return [0, 1, 2, 3, 4, 5].filter((k) => this.facing(p, k) === 'pradera').length >= 3
      case 'camino':
        return this.linked.has(key(p.cell.q, p.cell.r))
    }
  }

  /** Forests: tiles with forest, joined where two forest edges face each other. */
  forests(): string[][] {
    const parent = new Map<string, string>()
    const find = (a: string): string => {
      let r = a
      while (parent.get(r) !== r) r = parent.get(r)!
      parent.set(a, r)
      return r
    }
    for (const [id, p] of this.cells) if (hasEdge(p.def, 'bosque')) parent.set(id, id)
    for (const [id, p] of this.cells) {
      for (let k = 0; k < 6; k++) {
        if (edgeOf(p.def, p.rot, k) !== 'bosque' || this.facing(p, k) !== 'bosque') continue
        const n = neighbor(p.cell, k)
        parent.set(find(id), find(key(n.q, n.r)))
      }
    }
    const groups = new Map<string, string[]>()
    for (const id of parent.keys()) groups.set(find(id), [...(groups.get(find(id)) ?? []), id])
    return [...groups.values()]
  }

  /** Water networks. A basin is closed when it has a naciente, reaches a lake and no river runs off the board. */
  basins() {
    const nodes = new Map<string, string>() // union-find over "cell|edge" water ports and "cell|c" cores
    const find = (a: string): string => {
      let r = a
      while (nodes.get(r) !== r) r = nodes.get(r)!
      nodes.set(a, r)
      return r
    }
    const add = (a: string) => {
      if (!nodes.has(a)) nodes.set(a, a)
    }
    const union = (a: string, b: string) => {
      add(a)
      add(b)
      nodes.set(find(a), find(b))
    }
    for (const [id, p] of this.cells) {
      const water = [0, 1, 2, 3, 4, 5].filter((k) => {
        const e = edgeOf(p.def, p.rot, k)
        return e === 'rio' || e === 'lago'
      })
      if (!water.length && p.def.center !== 'naciente') continue
      // Everything wet inside one tile is one body of water; a puente only joins its river edges.
      add(`${id}|c`)
      for (const k of water) {
        union(`${id}|${k}`, `${id}|c`)
        const n = neighbor(p.cell, k)
        const other = this.get(n)
        if (other) {
          const e = edgeOf(other.def, other.rot, k + 3)
          if (e === 'rio' || e === 'lago') union(`${id}|${k}`, `${key(n.q, n.r)}|${mod6(k + 3)}`)
        }
      }
    }
    const groups = new Map<string, { cells: Set<string>; springs: string[]; lake: boolean; river: boolean; open: boolean }>()
    for (const n of nodes.keys()) {
      const [id, port] = n.split('|')
      const root = find(n)
      let g = groups.get(root)
      if (!g) groups.set(root, (g = { cells: new Set(), springs: [], lake: false, river: false, open: false }))
      g.cells.add(id)
      const p = this.cells.get(id)!
      if (port === 'c') {
        if (p.def.center === 'naciente') g.springs.push(id)
        continue
      }
      const k = Number(port)
      const e = edgeOf(p.def, p.rot, k)
      if (e === 'lago') g.lake = true
      if (e === 'rio') {
        g.river = true
        if (!this.get(neighbor(p.cell, k))) g.open = true
      }
    }
    return [...groups.values()]
      .filter((g) => g.river)
      .map((g) => ({
        cells: [...g.cells].map((id) => this.cells.get(id)!.cell),
        springs: g.springs,
        closed: g.springs.length > 0 && g.lake && !g.open,
        open: g.open,
      }))
  }

  /** Road networks, as the destination cells (pueblos, miradores) each one joins. Pueblos side by side are joined by their streets. */
  roads(): string[][] {
    const parent = new Map<string, string>()
    const find = (a: string): string => {
      let r = a
      while (parent.get(r) !== r) r = parent.get(r)!
      parent.set(a, r)
      return r
    }
    const union = (a: string, b: string) => {
      for (const x of [a, b]) if (!parent.has(x)) parent.set(x, x)
      parent.set(find(a), find(b))
    }
    for (const [id, p] of this.cells) {
      for (let k = 0; k < 6; k++) {
        const n = neighbor(p.cell, k)
        const other = this.get(n)
        if (other && joinsBarrio(p, other, k)) union(`${id}|c`, `${key(n.q, n.r)}|c`)
      }
    }
    for (const [id, p] of this.cells) {
      for (let k = 0; k < 6; k++) {
        if (edgeOf(p.def, p.rot, k) !== 'camino') continue
        union(`${id}|${k}`, `${id}|c`)
        const n = neighbor(p.cell, k)
        const other = this.get(n)
        if (other && edgeOf(other.def, other.rot, k + 3) === 'camino') union(`${id}|${k}`, `${key(n.q, n.r)}|${mod6(k + 3)}`)
      }
    }
    const nets = new Map<string, string[]>()
    for (const [id, p] of this.cells) {
      if (p.def.center !== 'pueblo' && p.def.center !== 'mirador') continue
      const node = `${id}|c`
      if (!parent.has(node)) continue
      const root = find(node)
      nets.set(root, [...(nets.get(root) ?? []), id])
    }
    return [...nets.values()]
  }

  /** Open river ends: where the water still has to go. */
  openRiverEnds(): { cell: Axial; k: number }[] {
    return this.looseEnds(['rio'])
  }

  /** Edges of these kinds that run off the board, with the tile they belong to. */
  looseEnds(kinds: Edge[]): { cell: Axial; k: number }[] {
    const out: { cell: Axial; k: number }[] = []
    for (const p of this.cells.values()) {
      for (let k = 0; k < 6; k++) {
        if (kinds.includes(edgeOf(p.def, p.rot, k)) && !this.get(neighbor(p.cell, k))) out.push({ cell: p.cell, k })
      }
    }
    return out
  }

  /** Cells where water or a road runs off the board and has to be continued. */
  frontier(): Axial[] {
    const out = new Map<string, Axial>()
    for (const { cell, k } of this.looseEnds(['rio', 'lago', 'camino'])) {
      const n = neighbor(cell, k)
      out.set(key(n.q, n.r), n)
    }
    return [...out.values()]
  }

  /** Can `def` go somewhere among `cells`, in any rotation? */
  fitsAt(def: TileDef, cells: Axial[]) {
    return cells.some((c) => [0, 1, 2, 3, 4, 5].some((r) => this.fit(def, r, c).valid))
  }

  /** Can `def` go somewhere among `cells`, take in the lake there and open no more lake? A river may leave. */
  closesAt(def: TileDef, cells: Axial[]) {
    return cells.some((c) =>
      [0, 1, 2, 3, 4, 5].some(
        (r) =>
          this.fit(def, r, c).valid &&
          [0, 1, 2, 3, 4, 5].some((k) => edgeOf(def, r, k) === 'lago' && this.get(neighbor(c, k))) &&
          [0, 1, 2, 3, 4, 5].every((k) => edgeOf(def, r, k) !== 'lago' || this.get(neighbor(c, k))),
      ),
    )
  }

  progress(goal: MapGoal): number {
    switch (goal.type) {
      case 'cuenca':
        return this.closedBasins
      case 'pueblo':
        return [...this.villages.values()].filter((v) => v.level >= goal.level).length
      case 'bosque':
        return Math.max(0, ...this.forests().map((f) => f.length))
      case 'camino':
        return [...this.villages.keys()].filter((id) => this.linked.has(id)).length
    }
  }

  done(goal: MapGoal) {
    return this.progress(goal) >= goal.n
  }
}

/** Lake and meadow only, most lake first: what finishes a lake whatever its shape. */
const LAKE_PIECES: Kind[] = ['lago', 'lago5', 'lago4', 'orilla', 'costa', 'lago1']

/** Draws tiles for a map, weighted by kind. */
export function makeDraw(rng: Rng, kinds: Partial<Record<Kind, number>>) {
  const kindList = Object.keys(kinds) as Kind[]
  const kindWeights = kindList.map((k) => kinds[k]!)
  let id = 0
  return () => tileOf(rng.weighted(kindList, kindWeights), id++)
}

/**
 * The tiles offered for one turn. Every one of them fits somewhere, and while water or a road
 * runs off the board, the first one can continue it: loose ends get closed instead of piling up.
 * While a lake runs off, the second one tries to close it: it takes the lake in without opening
 * more, so a lake can always be finished. A gap boxed in by tiles comes first, and when the map's
 * mix has nothing that fits it, a lake piece from outside the mix is offered. Empty only if nothing in the map's mix fits anywhere.
 */
export function offer(board: Board, draw: () => TileDef, n = 3): TileDef[] {
  const open = board.open()
  const frontier = board.frontier()
  // Cells a lake runs into: where the lake can be finished.
  const shores = board.looseEnds(['lago']).map(({ cell, k }) => neighbor(cell, k))
  const hand: TileDef[] = []
  for (let i = 0; i < n; i++) {
    const cells = i === 0 && frontier.length ? frontier : open
    let tile: TileDef | undefined
    if (i === 1 && shores.length) {
      // A gap boxed in by tiles goes first: left alone it can never be filled.
      const holes = shores.filter((c) => [0, 1, 2, 3, 4, 5].every((k) => board.get(neighbor(c, k))))
      for (const cells of holes.length ? [holes, shores] : [shores]) {
        for (let tries = 0; tries < 60 && !tile; tries++) {
          const t = draw()
          if (board.closesAt(t, cells) && !hand.some((h) => h.kind === t.kind)) tile = t
        }
        // The map's mix has nothing for it: bring the lake piece that does.
        const kind = tile || cells !== holes ? undefined : LAKE_PIECES.find((k) => board.closesAt(tileOf(k, -1), cells))
        if (kind) tile = tileOf(kind, draw().id)
        if (tile) break
      }
    }
    for (let tries = 0; tries < 60 && !tile; tries++) {
      const t = draw()
      if (board.fitsAt(t, cells) && !hand.some((h) => h.kind === t.kind)) tile = t
    }
    // Nothing continues the loose ends: settle for anything that fits.
    for (let tries = 0; tries < 60 && !tile; tries++) {
      const t = draw()
      if (board.fitsAt(t, open)) tile = t
    }
    if (tile) hand.push(tile)
  }
  return hand
}

/**
 * A player that plays on its own, for showing how a map comes together: it continues what is
 * there (matching edges, closing in cells), and among the best of those takes what moves the
 * goals forward or earns tiles. Returns null when nothing in the hand fits.
 */
export function bestMove(board: Board, hand: TileDef[], goals: MapGoal[], rng: Rng): { slot: number; rot: number; cell: Axial } | null {
  type Cand = { slot: number; rot: number; cell: Axial; score: number }
  const cands: Cand[] = []
  hand.forEach((t, slot) => {
    for (const cell of board.open()) {
      for (let rot = 0; rot < 6; rot++) {
        const f = board.fit(t, rot, cell)
        if (!f.valid) continue
        const m = f.edges.filter((e) => e === 'match').length
        cands.push({ slot, rot, cell, score: m * 2 + (f.perfect ? 2 : 0) + rng() })
      }
    }
  })
  if (!cands.length) return null
  cands.sort((a, b) => b.score - a.score)
  const before = goals.map((g) => Math.min(board.progress(g), g.n) / g.n)
  let best = cands[0]
  let bestTotal = -Infinity
  for (const c of cands.slice(0, 16)) {
    const b = board.clone()
    const out = b.place(hand[c.slot], c.rot, c.cell)
    const gain = goals.reduce((n, g, i) => n + Math.min(b.progress(g), g.n) / g.n - before[i], 0)
    const total = c.score + gain * 20 + out.tiles * 2
    if (total > bestTotal) {
      bestTotal = total
      best = c
    }
  }
  return { slot: best.slot, rot: best.rot, cell: best.cell }
}
