// Game rules without three.js.
//
// A tile has six edges. Edge k points at 60°·k (src/shared/hex.ts) and is one of:
// pradera, bosque, montana (soft land: may face any land, matching only counts for bonuses),
// lago (may face land as a shore), rio (must continue into rio or lago) and
// camino (must continue into camino). A tile may also hold something at its centre:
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

/** May these two edges face each other? */
export function compatible(a: Edge, b: Edge) {
  if (a === 'rio') return b === 'rio' || b === 'lago'
  if (b === 'rio') return a === 'lago'
  if (a === 'camino' || b === 'camino') return a === b
  if (a === 'lago' || b === 'lago') return true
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
export const FOREST_STEP = 3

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
    const valid = ok && neighbors > 0
    return { edges, valid, neighbors, perfect: valid && all && neighbors >= 3 }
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
      out.tiles += 2 + Math.floor(basin.cells.length / 3)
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

  /** Road networks, as the destination cells (pueblos, miradores) each one joins. */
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
    const out: { cell: Axial; k: number }[] = []
    for (const p of this.cells.values()) {
      for (let k = 0; k < 6; k++) {
        if (edgeOf(p.def, p.rot, k) === 'rio' && !this.get(neighbor(p.cell, k))) out.push({ cell: p.cell, k })
      }
    }
    return out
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

/** Draws tiles for a map, weighted by kind. */
export function makeDraw(rng: Rng, kinds: Partial<Record<Kind, number>>) {
  const kindList = Object.keys(kinds) as Kind[]
  const kindWeights = kindList.map((k) => kinds[k]!)
  let id = 0
  return () => tileOf(rng.weighted(kindList, kindWeights), id++)
}
