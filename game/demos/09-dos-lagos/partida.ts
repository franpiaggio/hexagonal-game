import { hexDistance, key, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import { elegir, variante } from '../../src/shared/variante.ts'
import { Board, tileOf, type Placed, type TileDef } from '../05-juego/rules.ts'
import { alturas } from '../08-bahia/isla.ts'

export type Zona = 'bariloche' | 'lacar'
export type Pieza = 'pueblo' | 'bosque' | 'monte' | 'soto' | 'linde'
export const ORIGEN = { q: 0, r: 0 }
export const MAX_FICHAS = 60
export const id = (c: Axial) => key(c.q, c.r)
export const vecinas = (c: Axial) => [0, 1, 2, 3, 4, 5].map((d) => neighbor(c, d))
export const piezas: Pieza[] = ['pueblo', 'bosque', 'monte', 'soto', 'linde']
export function editable(c: Axial) {
  return Number.isInteger(c.q) && Number.isInteger(c.r) && hexDistance(c, ORIGEN) <= 8
}
// El lago entero es jugable. Ajustar el toque al centro hexagonal más cercano
// con redondeo en coordenadas cúbicas evita saltos en las diagonales.
export function celda(x: number, z: number): Axial {
  const r = -z / 3,
    q = x / (2 * Math.sqrt(3)) - r / 2,
    u = -r - q
  let a = Math.round(q),
    b = Math.round(r)
  const d = Math.round(u)
  const dq = Math.abs(q - a),
    dr = Math.abs(r - b),
    du = Math.abs(u - d)
  if (dq > dr && dq > du) a = -d - b
  else if (dr > du) b = -a - d
  return { q: a || 0, r: b || 0 }
}

type Ficha = TileDef & { alturas?: readonly number[]; variante?: number }
type Accion =
  [q: number, r: number, kind: Pieza | 'agua', variante: number] | [q: number, r: number, kind: 'pisos', sector: number, pisos: number]
type Paso = { accion: Accion; board: Board }

function ficha(kind: Pieza, n: number, design: number) {
  const def: Ficha = tileOf(kind, n)
  if (kind === 'pueblo' || kind === 'soto' || kind === 'linde') def.edges.fill('pradera')
  if (kind === 'soto') {
    if (design < 0 || design > 2) return null
    def.variante = design
  } else if (!elegir(def, design)) return null
  return def
}

// Elegir celdas de agua distintas para los barcos. Los muelles más
// encajonados tienen prioridad. Un puerto rodeado conserva su galpón.
export function amarres(board: Board) {
  const puertos = [...board.cells.values()]
    .filter((p) => p.def.kind === 'linde')
    .map(({ cell }) => {
      const libres = [5, 4, 0, 3, 1, 2].filter((i) => !board.get(neighbor(cell, i)))
      return { cell, libres }
    })
  puertos.sort((a, b) => a.libres.length - b.libres.length || a.cell.r - b.cell.r || a.cell.q - b.cell.q)
  const dueños = new Map<string, number>(),
    lados = new Map<string, number>()
  function asignar(index: number, vistos: Set<string>): boolean {
    const { cell, libres } = puertos[index]
    for (const lado of libres) {
      const agua = id(neighbor(cell, lado))
      if (vistos.has(agua)) continue
      vistos.add(agua)
      const previo = dueños.get(agua)
      if (previo === undefined || asignar(previo, vistos)) {
        dueños.set(agua, index)
        lados.set(id(cell), lado)
        return true
      }
    }
    return false
  }
  puertos.forEach(({ cell }, index) => {
    if (!asignar(index, new Set())) lados.set(id(cell), -1)
  })
  return lados
}
function crecer(b: Board) {
  b.linked.clear()
  for (const [k, v] of b.villages) {
    const lista = vecinas(b.cells.get(k)!.cell)
    const n = lista.filter((c) => b.villages.has(id(c))).length
    if (n) b.linked.add(k)
    v.level = Math.min(3, 1 + n)
  }
}

export class Partida {
  readonly seed: number
  private inicial: Board
  private pasos: Paso[] = []
  private turno = 0
  constructor(seed = 161) {
    this.seed = seed >>> 0
    this.inicial = new Board(createRng(this.seed))
  }
  get cells() {
    return [...this.board.cells.values()].map((p) => p.cell)
  }
  get abiertos() {
    if (this.board.cells.size >= MAX_FICHAS) return []
    if (!this.board.cells.size) return [ORIGEN, ...vecinas(ORIGEN)]
    return this.board.open().filter(editable)
  }
  get board() {
    return this.turno ? this.pasos[this.turno - 1].board : this.inicial
  }
  get canUndo() {
    return this.turno > 0
  }
  get canRedo() {
    return this.turno < this.pasos.length
  }
  get moves() {
    return this.turno
  }
  undo() {
    if (!this.canUndo) return false
    this.turno--
    return true
  }
  redo() {
    if (!this.canRedo) return false
    this.turno++
    return true
  }
  private construir(a: Accion) {
    const [q, r, kind, n, pisos] = a,
      cell = { q, r }
    if (!editable(cell) || !Number.isInteger(n)) return null
    const old = this.board.get(cell)
    const b = this.board.clone()
    if (kind === 'pisos') {
      if (a.length !== 5 || !Number.isInteger(pisos) || pisos < 1 || pisos > 4 || n < 0 || n > 5 || old?.def.kind !== 'pueblo')
        return null
      if (alturas(b, cell)[n] === pisos) return null
      // El piso elegido pertenece a la esquina entera, aun cuando la
      // última modificación se haya hecho desde el otro lado de la calle.
      const fijar = (c: Axial, s: number, h: number) => {
        const p = b.get(c)
        if (p?.def.center !== 'pueblo' || alturas(b, c)[s] === h) return
        const hs = alturas(b, c).slice()
        hs[s] = h
        const def: Ficha = { ...p.def, alturas: Object.freeze(hs) }
        b.cells.set(id(c), { ...p, def })
      }
      fijar(cell, n, pisos)
      fijar(neighbor(cell, n), (n + 2) % 6, 0)
      fijar(neighbor(cell, n + 1), (n + 4) % 6, 0)
    } else if (kind === 'agua') {
      if (a.length !== 4 || n !== 0 || !old) return null
      b.villages.delete(id(cell))
      b.cells.delete(id(cell))
      crecer(b)
    } else {
      if (a.length !== 4 || !piezas.includes(kind) || (!old && b.cells.size >= MAX_FICHAS)) return null
      if (old?.def.kind === kind && variante(old.def) === n) return null
      const def = ficha(kind, (this.seed % 900000) * 300 + 150 + q + 17 * r, n)
      if (!def) return null
      b.villages.delete(id(cell))
      b.put(def, 0, cell)
      crecer(b)
    }
    return b
  }
  private commit(a: Accion) {
    const board = this.construir(a)
    if (!board) return false
    this.pasos.length = this.turno
    this.turno++
    this.pasos.push({ accion: a, board })
    return true
  }
  plan(cell: Axial, kind: Pieza): Placed | null {
    if (!editable(cell)) return null
    const p = this.board.get(cell)
    const n = p?.def.kind === kind ? (variante(p.def) + 1) % (kind === 'pueblo' ? 256 : kind === 'soto' ? 3 : 1) : 0
    return this.construir([cell.q, cell.r, kind, n])?.get(cell) ?? null
  }
  preview(cell: Axial, kind: Pieza, design = 0) {
    return this.construir([cell.q, cell.r, kind, design]) ?? this.board
  }
  place(cell: Axial, kind: Pieza, design = 0) {
    return this.commit([cell.q, cell.r, kind, design])
  }
  canRemove(cell: Axial) {
    return !!this.board.get(cell)
  }
  remove(cell: Axial) {
    return this.commit([cell.q, cell.r, 'agua', 0])
  }
  previewFloor(cell: Axial, sector: number, pisos: number) {
    return this.construir([cell.q, cell.r, 'pisos', sector, pisos]) ?? this.board
  }
  setFloor(cell: Axial, sector: number, pisos: number) {
    return this.commit([cell.q, cell.r, 'pisos', sector, pisos])
  }
  save() {
    return JSON.stringify({ version: 2, seed: this.seed, turno: this.turno, acciones: this.pasos.map((p) => p.accion) })
  }
  static load(raw: string) {
    try {
      const obj = JSON.parse(raw)
      if (
        !obj ||
        obj.version !== 2 ||
        obj.seed !== obj.seed >>> 0 ||
        !Number.isInteger(obj.turno) ||
        !Array.isArray(obj.acciones) ||
        obj.turno < 0 ||
        obj.turno > obj.acciones.length
      )
        return null
      const p = new Partida(obj.seed)
      for (const a of obj.acciones) if (!Array.isArray(a) || !p.commit(a as Accion)) return null
      p.turno = obj.turno
      return p
    } catch {
      return null
    }
  }
}
