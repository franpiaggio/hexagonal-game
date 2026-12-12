import { key, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import { elegir, variante } from '../../src/shared/variante.ts'
import { Board, tileOf, type Placed, type TileDef } from '../05-juego/rules.ts'
import { alturas } from '../08-bahia/isla.ts'

export type Zona = 'bariloche' | 'lacar'
export type Pieza = 'pueblo' | 'bosque' | 'monte' | 'soto'
export const CENTRO = { q: 0, r: 0 }
export const id = (c: Axial) => key(c.q, c.r)
export const vecinas = (c: Axial) => [0, 1, 2, 3, 4, 5].map((d) => neighbor(c, d))
const piezas: Pieza[] = ['pueblo', 'bosque', 'monte', 'soto']
export const editable = (c: Axial) =>
  Number.isInteger(c.q) && Number.isInteger(c.r) && c.r >= 0 && c.r <= 3 && Math.abs(c.q + c.r / 2) <= 2 && id(c) !== id(CENTRO)
const B = 'bosque',
  P = 'pueblo',
  M = 'monte',
  V = 'pradera'
const inicios = {
  bariloche: [
    [B, P, V, P, B],
    [B, V, V, B],
    [V, B, V, P, V],
    [B, V, B, B],
  ],
  lacar: [
    [V, B, V, P, V],
    [B, V, P, V],
    [V, B, V, V, B],
    [M, V, B, V],
  ],
} as const
type Ficha = TileDef & { alturas?: readonly number[] }
type Accion =
  | [q: number, r: number, kind: Pieza | 'pradera', variante: number]
  | [q: number, r: number, kind: 'pisos', sector: number, pisos: number]
type Paso = { accion: Accion; board: Board }

function ficha(kind: Pieza | 'pradera', n: number) {
  const def = tileOf(kind, n)
  if (kind === 'pueblo' || kind === 'soto') def.edges.fill('pradera')
  return def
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
  readonly zona: Zona
  private inicial: Board
  private pasos: Paso[] = []
  private turno = 0
  constructor(zona: Zona) {
    this.zona = zona
    const sem = zona === 'lacar' ? 1046 : 1940
    const b = (this.inicial = new Board(createRng(sem)))
    inicios[zona].forEach((fila, r) =>
      fila.forEach((tipo, i) => {
        const q = i - 2 - Math.floor(r / 2)
        b.put(ficha(tipo, -sem - r * 8 - i), 0, { q, r })
      }),
    )
    crecer(b)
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
    const old = this.board.get(cell)!
    const b = this.board.clone()
    if (kind === 'pisos') {
      if (a.length !== 5 || !Number.isInteger(pisos) || pisos < 1 || pisos > 4 || n < 0 || n > 5 || old.def.kind !== 'pueblo')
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
    } else {
      if (a.length !== 4 || !(kind === 'pradera' || piezas.includes(kind))) return null
      if (old.def.kind === kind && variante(old.def) === n) return null
      // La identidad de una vivienda depende de su solar y no del orden de los turnos.
      const def = ficha(kind, (this.zona === 'lacar' ? 350 : 230) + q + 9 * r)
      if (!elegir(def, n)) return null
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
    const p = this.board.get(cell)!
    const n = kind === 'pueblo' && p.def.kind === kind ? (variante(p.def) + 1) % 256 : 0
    return this.construir([cell.q, cell.r, kind, n])?.get(cell) ?? null
  }
  preview(cell: Axial, kind: Pieza, design = 0) {
    return this.construir([cell.q, cell.r, kind, design]) ?? this.board
  }
  place(cell: Axial, kind: Pieza, design = 0) {
    return this.commit([cell.q, cell.r, kind, design])
  }
  canRemove(cell: Axial) {
    return editable(cell) && this.board.get(cell)?.def.kind !== 'pradera'
  }
  remove(cell: Axial) {
    return this.commit([cell.q, cell.r, 'pradera', 0])
  }
  previewFloor(cell: Axial, sector: number, pisos: number) {
    return this.construir([cell.q, cell.r, 'pisos', sector, pisos]) ?? this.board
  }
  setFloor(cell: Axial, sector: number, pisos: number) {
    return this.commit([cell.q, cell.r, 'pisos', sector, pisos])
  }
  save() {
    return JSON.stringify({ version: 1, zona: this.zona, turno: this.turno, acciones: this.pasos.map((p) => p.accion) })
  }
  static load(zona: Zona, raw: string) {
    try {
      const obj = JSON.parse(raw)
      if (
        !obj ||
        obj.version !== 1 ||
        obj.zona !== zona ||
        !Number.isInteger(obj.turno) ||
        !Array.isArray(obj.acciones) ||
        obj.turno < 0 ||
        obj.turno > obj.acciones.length
      )
        return null
      const p = new Partida(zona)
      for (const a of obj.acciones) if (!Array.isArray(a) || !p.commit(a as Accion)) return null
      p.turno = obj.turno
      return p
    } catch {
      return null
    }
  }
}
