import { giroLibre } from './giros.ts'
import { comparte } from './medianeras.ts'
import { conexiones, giroInicial, orientable, repartirTrazas, type Patron } from './conexiones.ts'
import { girable, orientar } from './mixtas.ts'
import { casasConServicio, evaluarRegiones, inicioRegiones, type Avance } from './regiones.ts'
import { hexDistance, key, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import { variante } from '../../src/shared/variante.ts'
import { Board, tileOf, type TileDef } from '../05-juego/rules.ts'
import { clasicas, metas, metasTravesia, LIMITE_PUENTES, SERVICIO, paisajes, puntuar, type Premio } from './encargos.ts'
import { cerrarPedidos, renovarPedidos, PUNTOS_PEDIDO, type Pedido } from './pedidos.ts'
import { alturas } from '../08-bahia/isla.ts'

export type Zona = 'bariloche' | 'lacar'
export type Pieza =
  | 'pueblo'
  | 'bosque'
  | 'monte'
  | 'soto'
  | 'linde'
  | 'lago'
  | 'refugio'
  | 'mercado'
  | 'hosteria'
  | 'termas'
  | 'chacra'
  | 'faro'
  | 'pradera'
  | 'turbal'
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

type Ficha = TileDef & { tipo?: Pieza; alturas?: readonly number[]; variante?: number; rumbo?: number; patron?: Patron }
type Accion =
  | [q: number, r: number, kind: Pieza | 'diseno', variante: number]
  | [q: number, r: number, kind: Pieza, variante: number, giro: number]
  | [q: number, r: number, kind: Pieza, variante: number, giro: number, rot: number]
  | [q: number, r: number, kind: 'pisos', sector: number, pisos: number]
type Estado = {
  board: Board
  trazas: Map<Pieza, Patron>
  mano: Pieza[]
  puntos: number
  restantes: number
  logros: number[]
  regiones: Avance[]
  pedidos: Pedido[]
  entregas: number
  servicios: number
  puentes: number
  abiertos: Axial[]
  puertos: Set<string>
  costas: Set<string>
  pendientes: Pieza[]
  ultimas: Map<Pieza, number>
  nuevas: Pieza[]
  plazas: Set<string>
}
type Paso = { accion: Accion; estado: Estado }

// Los módulos compartidos usan el Terreno base. La especialidad distingue
// fichas visuales y objetivos sin tocar el catálogo de las demos anteriores.
export const esBarrio = (t: Pieza) => t === 'pueblo' || t === 'mercado' || t === 'refugio' || t === 'hosteria'
export const esSitio = (t?: Pieza): t is 'termas' | 'chacra' | 'faro' => t === 'termas' || t === 'chacra' || t === 'faro'
export const tipoDe = (def?: Ficha): Pieza | undefined => def?.tipo ?? (def?.kind as Pieza | undefined)
export const SILUETAS = 6
export const ALTURAS = 4
const catalogo: Partial<Record<Pieza, number>> = { monte: SILUETAS * ALTURAS, bosque: 6, lago: 4, soto: 3, turbal: 3 }
export function cantidadDisenos(kind: Pieza) {
  return catalogo[kind] ?? (esBarrio(kind) ? 256 : 1)
}

// Los primeros seis índices se conservan para los mapas guardados con
// altura automática. Cambiar el perfil nunca deshace la altura elegida.
export function otroDiseno(kind: Pieza, design: number, paso = 1) {
  const total = kind === 'monte' ? SILUETAS : cantidadDisenos(kind)
  return design - (design % total) + ((design + total + paso) % total)
}
export function otraAltura(design: number) {
  return (design + SILUETAS) % (SILUETAS * ALTURAS)
}
export function ficha(kind: Pieza, n: number, design = 0) {
  const terreno = esBarrio(kind) ? 'pueblo' : esSitio(kind) || kind === 'turbal' ? 'pradera' : (kind as TileDef['kind'])
  const def: Ficha = tileOf(terreno, n)
  if (terreno !== kind) def.tipo = kind
  if (esBarrio(kind) || kind === 'soto' || kind === 'linde') def.edges.fill('pradera')
  if (!Number.isInteger(design) || design < 0 || design >= cantidadDisenos(kind)) return null
  if (design || kind === 'soto') def.variante = design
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
// Las fichas recién ganadas tienen prioridad. Las demás se ordenan por
// tiempo sin salir. Reservamos un lugar para Terreno básico en cada mano.
// Una especial sin lugar nunca consume un cupo y conserva su prioridad.
function progresion(e: Estado, seed: number, n: number, anterior: Pieza[]) {
  const rng = createRng(seed ^ Math.imul(n + 7, 0x6c8e9cf5))
  const raras: Pieza[] = []
  if (e.plazas.size) raras.push('soto')
  if (e.puertos.size) raras.push('linde')
  for (const [i, p] of paisajes.entries()) {
    if (!p.abre || !e.logros[i] || (p.abre === 'faro' && !e.costas.size)) continue
    raras.push(p.abre)
  }
  const edad = (k: Pieza) => n - (e.ultimas.get(k) ?? 0)
  const ordenar = (lista: Pieza[]) => rng.shuffle(lista).sort((a, b) => edad(b) - edad(a))
  const terrenos = ordenar([...base])
  const mano = e.pendientes.filter((k) => raras.includes(k)).slice(0, 2)
  e.nuevas = [...mano]
  e.pendientes = e.pendientes.filter((t) => !mano.includes(t))
  const cupo = raras.length >= 3 && n % 3 !== 0 ? 2 : 1
  for (const k of ordenar(raras)) {
    if (mano.length >= cupo) break
    if (!mano.includes(k) && (!anterior.includes(k) || raras.length > 2)) mano.push(k)
  }
  for (const k of terrenos) {
    if (mano.length === 3) break
    if (mano.length === 2 && anterior.includes(k) && mano.every((t) => anterior.includes(t))) continue
    mano.push(k)
  }
  if (!e.nuevas.length) rng.shuffle(mano)
  return mano
}
// Una oferta de campo cada tres turnos. No desplazamos fichas recién
// ganadas ni la última opción de terreno que permita hacer un trío.
function ofrecerCampo(estado: Estado, n: number) {
  if (n < 3 || n % 3 !== 0) return
  const { mano, nuevas, ultimas } = estado
  const disponibles = mano.filter((t) => !nuevas.includes(t))
  const extras = disponibles.filter((t) => !base.includes(t))
  const candidatos = extras.length ? extras : disponibles
  if (mano.filter((t) => base.includes(t)).length === 1 && !extras.length) return
  const indice = mano.indexOf(candidatos.sort((a, b) => (ultimas.get(b) ?? 0) - (ultimas.get(a) ?? 0))[0])
  if (indice >= 0) mano[indice] = (ultimas.get('pradera') ?? 0) <= (ultimas.get('turbal') ?? 0) ? 'pradera' : 'turbal'
}
function avanzar(
  board: Board,
  seed: number,
  clasico: boolean,
  trazado: boolean,
  actualizada: boolean,
  pasado?: Estado,
  premio?: Premio,
): Estado {
  const logros = pasado?.logros.slice() ?? paisajes.map(() => 0)
  for (const i of premio?.esquinas ?? []) logros[i]++
  const puntos = (pasado?.puntos ?? 0) + (premio?.puntos ?? 0)
  const restantes = pasado ? pasado.restantes - 1 + (premio?.extra ?? 0) : TURNOS
  const abiertos = !restantes ? [] : board.cells.size ? board.open().filter(editable) : [ORIGEN, ...vecinas(ORIGEN)]
  const costas = new Set<string>(),
    puertos = new Set<string>(),
    plazas = new Set<string>()
  for (const c of abiertos) {
    const lados = vecinas(c).map((x) => board.get(x)?.def.kind)
    if (lados.includes('pueblo')) plazas.add(id(c))
    if (lados.includes('lago')) {
      costas.add(id(c))
      if (![...amarres(board, c).values()].includes(-1)) puertos.add(id(c))
    }
  }
  const pendientes = pasado?.pendientes.slice() ?? []
  const ultimas = new Map(pasado?.ultimas)
  if (!clasico)
    for (const i of premio?.estrenos ?? []) {
      const t = paisajes[i].abre
      if (t) pendientes.push(t)
    }
  const estado: Estado = {
    pedidos: [],
    entregas: (pasado?.entregas ?? 0) + (premio?.pedidos.length ?? 0),
    servicios: (pasado?.servicios ?? 0) + (premio?.servicios ?? 0),
    puentes: (pasado?.puentes ?? 0) + Number(!!premio?.puente),
    regiones: premio?.regiones.length ? premio.regiones : inicioRegiones(),
    board,
    mano: [],
    trazas: new Map(),
    puntos,
    restantes,
    logros,
    abiertos,
    puertos,
    plazas,
    costas,
    pendientes,
    ultimas,
    nuevas: [],
  }
  const n = board.cells.size
  const clasica = clasico || !logros.some(Boolean)
  if (restantes) {
    estado.mano = clasica ? repartir(seed, n, estado, pasado?.mano ?? []) : progresion(estado, seed, n, pasado?.mano ?? [])
    if (trazado) {
      ofrecerCampo(estado, n)
      estado.trazas = repartirTrazas(seed, n, estado.mano)
      if (actualizada) estado.pedidos = renovarPedidos(estado, pasado?.pedidos ?? [], premio?.pedidos ?? [], seed)
    }
    for (const t of estado.mano) ultimas.set(t, n)
  }
  return estado
}
export class Partida {
  readonly seed: number
  readonly clasico: boolean
  readonly trazado: boolean
  readonly actualizada: boolean
  private inicial: Estado
  private pasos: Paso[] = []
  private turno = 0
  constructor(seed = 161, clasico = false, anterior = false, actualizada = true) {
    this.trazado = !clasico && !anterior
    this.actualizada = this.trazado && actualizada
    this.clasico = clasico
    this.seed = seed >>> 0
    this.inicial = avanzar(new Board(createRng(this.seed)), this.seed, clasico, this.trazado, this.actualizada)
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
  get pedidos() {
    return this.actual.pedidos
  }
  get entregas() {
    return this.actual.entregas
  }
  get servicios() {
    return this.actual.servicios
  }
  get puentes() {
    return this.actual.puentes
  }
  get metas() {
    return this.clasico ? clasicas : this.actualizada ? metasTravesia : metas
  }
  get sellos() {
    return this.logros.slice(6).filter(Boolean).length
  }
  get estrellas() {
    const n = this.metas.filter((m) => this.puntos >= m).length
    return this.actualizada && n === 3 && (this.sellos < 3 || !this.puentes) ? 2 : n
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
  patron(t: Pieza) {
    return this.actual.trazas.get(t)
  }
  get nuevas() {
    return this.actual.nuevas
  }
  get logros() {
    return this.actual.logros
  }
  get regiones() {
    return this.actual.regiones
  }
  calcular(cell: Axial, kind: Pieza, giro?: number): Premio | null {
    const patron = this.patron(kind)
    if (
      giro !== undefined &&
      (!Number.isInteger(giro) ||
        giro < -1 ||
        giro > 5 ||
        (this.trazado ? giro >= 0 !== orientable(patron) : giro >= 0 && (!girable(kind) || this.clasico)))
    )
      return null
    if (!editable(cell) || !this.mano.includes(kind) || this.board.get(cell)) return null
    if (kind === 'linde' && !this.actual.puertos.has(id(cell))) return null
    if (kind === 'soto' && !this.actual.plazas.has(id(cell))) return null
    if (kind === 'faro' && !this.actual.costas.has(id(cell))) return null
    const vecinos = vecinas(cell).map((c) => this.board.get(c))
    if (this.board.cells.size && !vecinos.some(Boolean)) return null
    const lados = vecinos.map((p) => tipoDe(p?.def))
    const union = this.trazado ? conexiones(kind, patron, giro ?? giroInicial(patron), vecinos) : undefined
    const premio = puntuar(
      kind,
      lados,
      this.logros,
      this.actualizada && union ? { vecinos, caminos: union.caminos, cortes: union.cortes } : undefined,
    )
    if (this.clasico) return premio
    if (union) {
      Object.assign(premio, union)
      premio.trazado = true
    } else Object.assign(premio, orientar(this.board, cell, kind, giro))
    evaluarRegiones(this.board, this.regiones, cell, kind, vecinos, premio)
    if (this.actualizada) {
      premio.servicios = casasConServicio(this.board, kind, vecinos, premio.caminos)
      premio.puente = !premio.cortes && premio.encajes >= 2
      if (premio.puente && this.puentes < LIMITE_PUENTES) premio.extra++
      premio.pedidos = cerrarPedidos(this.pedidos, kind, lados, premio.cortes)
      premio.puntos += premio.servicios * SERVICIO + premio.pedidos.length * PUNTOS_PEDIDO
    }
    return premio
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
    if (kind === 'diseno') {
      if (!old || a.length !== 4 || variante(old.def) === n) return null
      const tipo = tipoDe(old.def)!
      if (n < 0 || n >= cantidadDisenos(tipo)) return null
      // Cambia la apariencia de una Celda, nunca su tipo, sus pisos
      // editados, los objetivos, el puntaje ni la mano siguiente.
      const def: Ficha = { ...old.def, variante: n }
      b.cells.set(id(cell), { ...old, def })
      return { ...this.actual, board: b }
    }
    if (kind === 'pisos') {
      if (a.length !== 5 || !Number.isInteger(pisos) || pisos < 1 || pisos > 4 || n < 0 || n > 5 || old?.def.center !== 'pueblo')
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
      if (comparte(this.board, cell, n, neighbor(cell, n))) fijar(neighbor(cell, n), (n + 2) % 6, 0)
      if (comparte(this.board, cell, n, neighbor(cell, n + 1))) fijar(neighbor(cell, n + 1), (n + 4) % 6, 0)
      // La altura es estética. No altera las fichas, la mano ni el puntaje.
      return { ...this.actual, board: b }
    }
    // Los guardados históricos omiten el giro visual. El sexto dato
    // sólo aparece al girar una maqueta sin conexiones direccionales.
    const rot = a[5] ?? 0
    if (a.length === 6) {
      if (pisos !== -1 || !giroLibre(this, kind) || !Number.isInteger(rot) || rot < 1 || rot > 5) return null
    } else if (a.length === 5) {
      if (!Number.isInteger(pisos) || this.clasico) return null
    } else if (a.length !== 4 || this.trazado) return null
    const premio = this.calcular(cell, kind, pisos)
    if (!premio) return null
    // Las acciones originales de 4 datos se reproducen con el puntaje
    // histórico. Los objetivos se reconstruyen sin cobrar retroactivos.
    if (a.length === 4 && !this.clasico) {
      premio.giro = -1
      premio.puntos = puntuar(
        kind,
        vecinas(cell).map((c) => tipoDe(this.board.get(c)?.def)),
        this.logros,
      ).puntos
    }
    const def = ficha(kind, (this.seed % 900000) * 300 + 150 + q + 17 * r, n)
    if (!def) return null
    if (premio.patron) def.patron = premio.patron
    if (premio.giro >= 0) def.rumbo = premio.giro
    b.put(def, rot, cell)
    crecer(b)
    return avanzar(b, this.seed, this.clasico, this.trazado, this.actualizada, this.actual, premio)
  }
  private commit(a: Accion) {
    const estado = this.construir(a)
    if (!estado) return false
    this.pasos.length = this.turno
    this.turno++
    this.pasos.push({ accion: a, estado })
    return true
  }
  private jugada(cell: Axial, kind: Pieza, design: number, giro?: number, rot = 0): Accion {
    if (rot !== 0) return [cell.q, cell.r, kind, design, giro ?? -1, rot]
    if (this.clasico && (giro === undefined || giro === -1)) return [cell.q, cell.r, kind, design]
    const inicial = this.trazado ? giroInicial(this.patron(kind)) : orientar(this.board, cell, kind).giro
    return [cell.q, cell.r, kind, design, giro ?? inicial]
  }
  preview(cell: Axial, kind: Pieza, design = 0, giro?: number, rot = 0) {
    return this.construir(this.jugada(cell, kind, design, giro, rot))?.board ?? this.board
  }
  place(cell: Axial, kind: Pieza, design = 0, giro?: number, rot = 0) {
    return this.commit(this.jugada(cell, kind, design, giro, rot))
  }
  previewDesign(cell: Axial, design: number) {
    return this.construir([cell.q, cell.r, 'diseno', design])?.board ?? this.board
  }
  setDesign(cell: Axial, design: number) {
    return this.commit([cell.q, cell.r, 'diseno', design])
  }
  previewFloor(cell: Axial, sector: number, pisos: number) {
    return this.construir([cell.q, cell.r, 'pisos', sector, pisos])?.board ?? this.board
  }
  setFloor(cell: Axial, sector: number, pisos: number) {
    return this.commit([cell.q, cell.r, 'pisos', sector, pisos])
  }
  save() {
    return JSON.stringify({
      version: this.clasico ? 3 : this.actualizada ? 7 : this.trazado ? 6 : 5,
      seed: this.seed,
      turno: this.turno,
      acciones: this.pasos.map((p) => p.accion),
    })
  }
  static load(raw: string) {
    try {
      const obj = JSON.parse(raw)
      if (
        !obj ||
        ![3, 4, 5, 6, 7].includes(obj.version) ||
        obj.seed !== obj.seed >>> 0 ||
        !Number.isInteger(obj.turno) ||
        !Array.isArray(obj.acciones) ||
        obj.turno < 0 ||
        obj.turno > obj.acciones.length
      )
        return null
      const p = new Partida(obj.seed, obj.version === 3, obj.version < 6, obj.version === 7)
      for (const a of obj.acciones) {
        if (
          !Array.isArray(a) ||
          (obj.version === 4 && a.length === 6) ||
          (obj.version < 5 && a.length === 5 && a[2] !== 'pisos') ||
          !p.commit(a as Accion)
        )
          return null
      }
      p.turno = obj.turno
      return p
    } catch {
      return null
    }
  }
}
