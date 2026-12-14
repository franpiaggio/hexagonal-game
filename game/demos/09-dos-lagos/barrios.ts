// Sobre los pisos, pasos y medianeras de la 08 se resuelven los tipos de
// vivienda, la cubierta de cada esquina y los frentes de cada plaza.
// Extender un barrio deja intacto el diseño de los barrios lejanos.
import { key, neighbor } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { Wave } from '../../src/shared/wfc.ts'
import type { Board, TileDef } from '../05-juego/rules.ts'
import { alturas } from '../08-bahia/isla.ts'
import { resolver as manzanas, type Edificio as Base } from '../08-bahia/manzana.ts'
import { sectorLocal, lotesActivos, proyectarViviendas, type Vivienda } from './viviendas.ts'
import { rumbo } from './mixtas.ts'
import { retiro } from './medianeras.ts'
import { patronDe, salidasDe } from './conexiones.ts'
export { nombreVivienda, nombreBarrio } from './viviendas.ts'

export type Barrio = 'refugio' | 'mercado' | 'hosteria'
type Proyecto = {
  tipo: Barrio | 'pueblo'
  cubierta: number
  modelo: number
  frente: number
  pintura: number
}
export type Edificio = Base & { sectorLocal?: number; barrio?: Proyecto; vivienda?: Vivienda; retiroVial?: boolean }
type Ficha = TileDef & { tipo?: string }
const familias: Barrio[] = ['refugio', 'mercado', 'hosteria']
const afinidad = {
  refugio: ['monte', 'bosque', 'termas'],
  mercado: ['soto', 'chacra'],
  hosteria: ['lago', 'linde', 'faro'],
}
const semilla = (def: TileDef) => Math.imul(def.id + 311, 0x9e3779b1) ^ Math.imul(variante(def), 0x85ebca6b)
function especialidad(def: Ficha) {
  return familias.find((t) => t === def.tipo)
}
function agrupar<T>(lista: T[], clave: (item: T) => string) {
  const grupos = new Map<string, T[]>()
  for (const item of lista) {
    const k = clave(item)
    const grupo = grupos.get(k)
    if (grupo) grupo.push(item)
    else grupos.set(k, [item])
  }
  return grupos.values()
}

// Cada familia admite tres chapas propias y dos terminaciones de transición.
// En una esquina mixta la propagación descarta los tonos que no continúan
// del otro lado. Los aleros y las galerías conservan la pendiente de la 08.
function cubiertas(board: Board, solares: Edificio[]) {
  solares.sort((a, b) => a.cell.q - b.cell.q || a.cell.r - b.cell.r)
  const ola = new Wave()
  let seed = 617
  const tipos = solares.map((e) => especialidad(board.get(e.cell)!.def))
  if (!tipos.some(Boolean)) return
  const mezclado = new Set(tipos.filter(Boolean)).size > 1
  const nodos = solares.map((e, i) => {
    seed = Math.imul(seed ^ semilla(board.get(e.cell)!.def) ^ sectorLocal(e), 0x45d9f3b)
    const tipo = tipos[i]
    const pesos = familias.flatMap((t) => (!tipo ? [1, 1, 1] : tipo === t ? [7, 5, 4] : [0, 0, 0]))
    return ola.add([...pesos, mezclado ? 3 : 0, mezclado ? 2 : 0])
  })
  for (const n of nodos.slice(1)) ola.link(nodos[0], n, (a, b) => a === b)
  const solucion = ola.solve(seed)
  if (!solucion) throw new Error('La cubierta no puede continuar en la esquina')
  solares.forEach((e, i) => {
    e.barrio = { tipo: tipos[i] ?? 'pueblo', cubierta: solucion[nodos[i]], modelo: 0, frente: 0, pintura: 0 }
  })
}

function frentes(board: Board, solares: Edificio[]) {
  const cell = solares[0].cell
  const def = board.get(cell)!.def
  const tipo = especialidad(def)
  if (!tipo) return
  const ola = new Wave()
  const pedidos = alturas(board, cell)
  // Los sectores miran hacia los dos bordes que confluyen en su vértice.
  // Una ladera pide un refugio alto, una plaza un puesto con mostrador
  // y la orilla la galería panorámica de la hostería.
  const conVista = new Set<Edificio>()
  for (let s = 0; s < 6; s++) {
    const vecina: Ficha | undefined = board.get(neighbor(cell, s))?.def
    if (!vecina || !afinidad[tipo].includes(vecina.tipo ?? vecina.kind)) continue
    // La plaza puede estar todavía a medio poblar. Si los dos solares del
    // borde están vacíos, se abre la vista desde el más cercano.
    const desvio = solares.map((e) => Math.abs(((e.sector - s + 9) % 6) - 2.5))
    const minimo = Math.min(...desvio)
    solares.forEach((e, i) => {
      if (desvio[i] === minimo) conVista.add(e)
    })
  }
  const nodos = solares
    .sort((a, b) => sectorLocal(a) - sectorLocal(b))
    .map((e, i) => {
      const modelo = ola.add(conVista.has(e) ? [0, 1, 0] : e.ala || i === 0 ? [1, 0, 0] : [4, 0, 3])
      const frente = ola.add([5, 4, 2])
      const pintura = ola.add([4, 4, 3, 2])
      // El modelo panorámico necesita un frente abierto. Las marquesinas
      // grandes no caben al lado de otra que ocupa el mismo retiro.
      ola.link(modelo, frente, (m, f) => (m === 1 ? f !== 0 : m === 2 ? f !== 1 : f !== 2))
      ola.link(frente, pintura, (f, p) => f !== 2 || p !== 3)
      return { e, modelo, frente, pintura }
    })
  nodos.forEach(({ frente, pintura }, i) => {
    const vecino = nodos[(i + 1) % nodos.length]
    if (nodos.length > 1) {
      ola.link(frente, vecino.frente, (a, b) => a !== 2 || b !== 2)
      ola.link(pintura, vecino.pintura, (a, b) => a !== b)
    }
  })
  const solucion = ola.solve(semilla(def))
  if (!solucion) throw new Error('La plaza no admite esos frentes')
  for (const { e, modelo, frente, pintura } of nodos) {
    const b = e.barrio!
    b.modelo = solucion[modelo]
    b.frente = solucion[frente]
    b.pintura = solucion[pintura]
    // Solo se propone la altura de los edificios exentos sin pedido.
    // Las alas de una misma esquina ya resolvieron juntas su altura.
    if (!e.ala && !pedidos[e.sector]) e.pisos = (tipo === 'hosteria' ? 2 : 1) + (b.modelo === 2 ? 1 : 0)
  }
}

export function resolver(board: Board): Edificio[] {
  const solares: Edificio[] = []
  // Para girar el caserío necesitamos los seis solares posibles de la 08,
  // incluso al colocar la primera casa. Esto no hace crecer la aldea real.
  let plano = board
  let callesFijas = false
  for (const [k, v] of board.villages) {
    const p = board.cells.get(k)!
    const fija = patronDe(p) !== undefined
    if (fija) callesFijas = true
    if (v.level >= 3 || especialidad(p.def) || (!fija && rumbo(p) < 0)) continue
    if (plano === board) plano = board.clone()
    plano.villages.get(k)!.level = 3
  }
  for (const plaza of agrupar<Edificio>(manzanas(plano, callesFijas ? retiro : undefined), (e) => key(e.cell.q, e.cell.r))) {
    const p = board.get(plaza[0].cell)!
    const def = p.def
    const bocas = salidasDe(p)
    for (const e of plaza) {
      // El solar local conserva su casa, cubierta y pintura al girar la
      // ficha. Los accesos, los pisos y las medianeras siguen en el Mapa.
      if (p.rot) {
        e.sectorLocal = (e.sector + 6 - p.rot) % 6
        e.clave += '/giro/' + p.rot
      }
      // La proyección máxima de los aleros en planta baja conserva
      // al menos 0,22 unidades al eje incluso en las casas alpinas.
      if (!e.ala && (bocas.includes(e.sector) || bocas.includes((e.sector + 1) % 6))) {
        e.retiroVial = true
        e.clave += '/retiro'
      }
    }
    if (especialidad(def)) solares.push(...plaza)
    else {
      const activos = lotesActivos(board, plaza)
      proyectarViviendas(board, activos, semilla(def))
      solares.push(...activos)
    }
  }
  for (const vertice of agrupar(solares, (e) => e.esquina)) cubiertas(board, vertice)
  for (const plaza of agrupar(solares, (e) => key(e.cell.q, e.cell.r))) frentes(board, plaza)
  for (const e of solares)
    if (e.barrio) {
      const { tipo, cubierta, modelo, frente, pintura } = e.barrio
      e.clave += '/' + [tipo, cubierta, modelo, frente, pintura, e.pisos].join('/')
    }
  return solares
}
