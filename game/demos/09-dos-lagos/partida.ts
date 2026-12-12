import { hexDistance, key, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import { elegir } from '../../src/shared/variante.ts'
import { Board, tileOf, type TileDef } from '../05-juego/rules.ts'
import { paisajes, puntuar, type Premio } from './encargos.ts'
import { alturas } from '../08-bahia/isla.ts'

export type Zona = 'bariloche' | 'lacar'
export type Pieza = 'pueblo' | 'bosque' | 'monte' | 'soto' | 'linde' | 'lago'
export const ORIGEN = { q: 0, r: 0 }
export const TURNOS = 24
export const id = (c: Axial) => key(c.q, c.r)
export const vecinas = (c: Axial) => [0, 1, 2, 3, 4, 5].map((d) => neighbor(c, d))
const base: Pieza[] = ['pueblo', 'lago', 'bosque', 'monte']
export function editable(c: Axial) {
  return Number.isInteger(c.q) && Number.isInteger(c.r) && hexDistance(c, ORIGEN) <= 8
}
// El tablero arranca vacío. Ajustar el toque al centro hexagonal más cercano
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
  [q: number, r: number, kind: Pieza, variante: number] | [q: number, r: number, kind: 'pisos', sector: number, pisos: number]
type Estado = {
  board: Board
  mano: Pieza[]
  puntos: number
  restantes: number
  logros: number[]
  abiertos: Axial[]
  puertos: Set<string>
  plazas: Set<string>
}
type Paso = { accion: Accion; estado: Estado }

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
export function amarres(board: Board, nuevo?: Axial) {
  const puertos = [...board.cells.values()]
    .filter((p) => p.def.kind === 'linde')
    .map(({ cell }) => cell)
    .concat(nuevo ? [nuevo] : [])
    .map((cell) => {
      const libres = [5, 4, 0, 3, 1, 2].filter((i) => board.get(neighbor(cell, i))?.def.kind === 'lago')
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

// Dos terrenos básicos por mano. En cada pareja de manos aparecen los
// cuatro básicos. El tercer lugar ofrece una especial que realmente entra
// o un tercer terreno. La Semilla y el turno definen todo el reparto.
function repartir(seed: number, n: number, estado: Estado, anterior: Pieza[]) {
  if (!estado.restantes) return []
  if (!n) return ['pueblo', 'lago', 'bosque'] as Pieza[]
  const rng = createRng(seed ^ Math.imul(1 + Math.floor(n / 2), 0x85ebca6b))
  const par = n === 1 ? (['lago', 'monte'] as Pieza[]) : rng.shuffle([...base]).slice((n % 2) * 2, (n % 2) * 2 + 2)
  const otras = base.filter((x) => !par.includes(x))
  const especiales: Pieza[] = []
  if (estado.puertos.size) especiales.push('linde')
  if (estado.plazas.size) especiales.push('soto')
  const orden = createRng(seed ^ Math.imul(n + 1, 0x9e3779b1))
  orden.shuffle(especiales)
  if (especiales.length > 1 && anterior.includes(especiales[0])) especiales.reverse()
  orden.shuffle(otras)
  const opciones = orden.chance(0.78) ? [...especiales, ...otras] : [...otras, ...especiales]
  const tercera = opciones.find((t) => !par.every((x) => anterior.includes(x)) || !anterior.includes(t))!
  return orden.shuffle([...par, tercera])
}
function avanzar(board: Board, seed: number, pasado?: Estado, premio?: Premio): Estado {
  const logros = pasado?.logros.slice() ?? paisajes.map(() => 0)
  for (const i of premio?.esquinas ?? []) logros[i]++
  const puntos = (pasado?.puntos ?? 0) + (premio?.puntos ?? 0)
  const restantes = pasado ? pasado.restantes - 1 + (premio?.extra ?? 0) : TURNOS
  const abiertos = !restantes ? [] : board.cells.size ? board.open().filter(editable) : [ORIGEN, ...vecinas(ORIGEN)]
  const puertos = new Set<string>(),
    plazas = new Set<string>()
  for (const c of abiertos) {
    const lados = vecinas(c).map((x) => board.get(x)?.def.kind)
    if (lados.includes('pueblo')) plazas.add(id(c))
    if (lados.includes('lago') && ![...amarres(board, c).values()].includes(-1)) puertos.add(id(c))
  }
  const estado: Estado = { board, mano: [], puntos, restantes, logros, abiertos, puertos, plazas }
  estado.mano = repartir(seed, board.cells.size, estado, pasado?.mano ?? [])
  return estado
}
export class Partida {
  readonly seed: number
  private inicial: Estado
  private pasos: Paso[] = []
  private turno = 0
  constructor(seed = 161) {
    this.seed = seed >>> 0
    this.inicial = avanzar(new Board(createRng(this.seed)), this.seed)
  }
  private get actual() {
    return this.turno ? this.pasos[this.turno - 1].estado : this.inicial
  }
  get cells() {
    return [...this.board.cells.values()].map((p) => p.cell)
  }
  get abiertos() {
    return this.actual.abiertos
  }
  get board() {
    return this.actual.board
  }
  get puntos() {
    return this.actual.puntos
  }
  get restantes() {
    return this.actual.restantes
  }
  get fin() {
    return !this.restantes
  }
  get mano() {
    return this.actual.mano
  }
  get logros() {
    return this.actual.logros
  }
  calcular(cell: Axial, kind: Pieza): Premio | null {
    if (!editable(cell) || !this.mano.includes(kind) || this.board.get(cell)) return null
    if (kind === 'linde' && !this.actual.puertos.has(id(cell))) return null
    if (kind === 'soto' && !this.actual.plazas.has(id(cell))) return null
    const lados = vecinas(cell).map((c) => this.board.get(c)?.def.kind)
    if (this.board.cells.size && !lados.some(Boolean)) return null
    return puntuar(kind, lados, this.logros)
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
    if (this.fin || !editable(cell) || !Number.isInteger(n)) return null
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
      // La altura es estética. No altera las fichas, la mano ni el puntaje.
      return { ...this.actual, board: b }
    }
    const premio = this.calcular(cell, kind)
    if (!premio || a.length !== 4) return null
    const def = ficha(kind, (this.seed % 900000) * 300 + 150 + q + 17 * r, n)
    if (!def) return null
    b.put(def, 0, cell)
    crecer(b)
    return avanzar(b, this.seed, this.actual, premio)
  }
  private commit(a: Accion) {
    const estado = this.construir(a)
    if (!estado) return false
    this.pasos.length = this.turno
    this.turno++
    this.pasos.push({ accion: a, estado })
    return true
  }
  preview(cell: Axial, kind: Pieza, design = 0) {
    return this.construir([cell.q, cell.r, kind, design])?.board ?? this.board
  }
  place(cell: Axial, kind: Pieza, design = 0) {
    return this.commit([cell.q, cell.r, kind, design])
  }
  previewFloor(cell: Axial, sector: number, pisos: number) {
    return this.construir([cell.q, cell.r, 'pisos', sector, pisos])?.board ?? this.board
  }
  setFloor(cell: Axial, sector: number, pisos: number) {
    return this.commit([cell.q, cell.r, 'pisos', sector, pisos])
  }
  save() {
    return JSON.stringify({ version: 3, seed: this.seed, turno: this.turno, acciones: this.pasos.map((p) => p.accion) })
  }
  static load(raw: string) {
    try {
      const obj = JSON.parse(raw)
      if (
        !obj ||
        obj.version !== 3 ||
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
