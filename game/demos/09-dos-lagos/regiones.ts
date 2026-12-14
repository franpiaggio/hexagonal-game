import { uneAgua, uneCamino, patronDe, orientable, redDe, terminal, VALOR_ENLACE, VALOR_PUENTE, CORTE } from './conexiones.ts'
import { hexDistance, key, neighbor, type Axial } from '../../src/shared/hex.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { paisajes, type Premio } from './encargos.ts'
import type { Pieza } from './partida.ts'

export const CRECER = 20,
  FUSION = 25,
  ENCAJE = 5,
  META = 50
// El primer trío de cada clase planta una meta en una región concreta.
// Los números de Casas cuentan fichas, nunca edificios que cambien al editar.
export const viajesAnteriores = [
  { trio: 0, tipo: 'bosque', titulo: 'Bosque', meta: 5, texto: 'Extendé el bosque del Parque hasta 5 fichas.' },
  { trio: 3, tipo: 'monte', titulo: 'Cordillera', meta: 4, texto: 'Extendé la cadena del Sendero hasta 4 Cerros.' },
  { trio: 1, tipo: 'pueblo', titulo: 'Pueblo', meta: 8, texto: 'Conectá 8 fichas de Casas por las calles del Centro.' },
  { trio: 2, tipo: 'lago', titulo: 'Gran lago', meta: 6, texto: 'Extendé el Lago del Puerto hasta 6 fichas.' },
  {
    trio: 5,
    tipo: 'lago',
    titulo: 'Dos orillas',
    meta: 2,
    texto: 'Poné Casas en dos orillas del lago de Costanera, a 3 pasos o más entre sí.',
  },
] as const
export const viajes = viajesAnteriores.map((v, i) =>
  i === 2 ? { ...v, meta: 4, texto: 'Conectá 4 fichas de Casas con la Plaza del Centro por camino.' } : v,
)
export const porRuta = (r: number) => viajes.flatMap((v, i) => (v.trio % 3 === r ? [i] : []))
export type Avance = { inicio: string; cantidad: number }
export const inicioRegiones = (): Avance[] => viajes.map(() => ({ inicio: '', cantidad: 0 }))
type Region = { orden: number; tipo: Pieza; celdas: Axial[]; tam: number; costas: Axial[]; orillas: number }
type Red = { grupos: Map<string, Region>; top: Partial<Record<Pieza, number>>; n: number }
const redes = new WeakMap<Board, Red>()
const id = (a: Axial) => key(a.q, a.r)
const clase = (p: Placed) => (p.def as { tipo?: Pieza }).tipo ?? (p.def.kind as Pieza)
const familia = (t: Pieza) => (terminal(t) ? 'pueblo' : t)
const natural = (t: Pieza) => t === 'bosque' || t === 'monte' || t === 'lago'
function extremos(costas: Axial[]) {
  for (let i = 1; i < costas.length; i++) for (let j = 0; j < i; j++) if (hexDistance(costas[i], costas[j]) >= 3) return 2
  return costas.length ? 1 : 0
}
// El Mapa de una jugada es inmutable. Se indexan sus componentes una
// sola vez, tanto para los marcadores como para las tres vistas previas.
function red(board: Board) {
  let mapa = redes.get(board)
  if (mapa && mapa.n === board.cells.size) return mapa
  mapa = { grupos: new Map(), top: {}, n: board.cells.size }
  const { grupos, top } = mapa
  for (const [k, p] of board.cells) {
    if (grupos.has(k)) continue
    const tipo = familia(clase(p))
    const grupo: Region = { orden: grupos.size, tipo, celdas: [p.cell], tam: 0, costas: [], orillas: 0 }
    grupos.set(k, grupo)
    for (const c of grupo.celdas) {
      const t = clase(board.get(c)!)
      if (t === tipo) grupo.tam++
      for (let i = 0; i < 6; i++) {
        const v = board.get(neighbor(c, i))
        if (!v) continue
        const u = clase(v)
        if (tipo === 'lago' && u === 'pueblo') grupo.costas.push(v.cell)
        if (familia(u) !== tipo) continue
        const vk = id(v.cell)
        if (grupos.has(vk)) continue
        grupos.set(vk, grupo)
        grupo.celdas.push(v.cell)
      }
    }
    grupo.orillas = extremos(grupo.costas)
    top[tipo] = Math.max(top[tipo] ?? 0, grupo.tam)
  }
  redes.set(board, mapa)
  return mapa
}

// Una ficha de Cerro puede continuar una cordillera Y una calle.
// Mantener dos índices impide que un lado sin camino conecte los barrios.
type Barrio = Region & { destino: boolean }
const redesViales = new WeakMap<Board, { n: number; zonas: Map<string, Barrio> }>()
function viaria(b: Board) {
  const cache = redesViales.get(b)
  if (cache && cache.n === b.cells.size) return cache.zonas
  const zonas = new Map<string, Barrio>()
  for (const [k, p] of b.cells) {
    const t = clase(p)
    if (zonas.has(k) || (familia(t) !== 'pueblo' && !(redDe(t) === 'camino' && orientable(patronDe(p))))) continue
    const g: Barrio = { tipo: 'pueblo', orden: zonas.size, celdas: [p.cell], tam: 0, costas: [], orillas: 0, destino: false }
    zonas.set(k, g)
    for (const c of g.celdas) {
      const u = b.get(c)!
      const tipo = clase(u)
      if (tipo === 'pueblo') g.tam++
      else if (terminal(tipo)) g.destino = true
      for (let k = 0; k < 6; k++) {
        const v = b.get(neighbor(c, k))
        if (!v || zonas.has(id(v.cell)) || !uneCamino(u, v, k)) continue
        zonas.set(id(v.cell), g)
        g.celdas.push(v.cell)
      }
    }
  }
  redesViales.set(b, { n: b.cells.size, zonas })
  return zonas
}

function barriosConectados(calles: Map<string, Barrio>, vecinos: (Placed | undefined)[], caminos: number) {
  const grupos: Barrio[] = []
  for (let k = 0; k < 6; k++) {
    if (!(caminos & (1 << k))) continue
    const r = calles.get(id(vecinos[k]!.cell))
    if (r && !grupos.includes(r)) grupos.push(r)
  }
  return grupos
}

// Una conexión sirve a cada ficha de Casas una sola vez. La máscara
// contiene sólo salidas alineadas, aun en una esquina con varios barrios.
export function casasConServicio(board: Board, t: Pieza, vecinos: (Placed | undefined)[], caminos: number): number {
  if (!caminos) return 0
  const grupos = barriosConectados(viaria(board), vecinos, caminos)
  let destino = terminal(t)
  let nuevas = Number(t === 'pueblo')
  for (const g of grupos) {
    if (g.destino) destino = true
    else nuevas += g.tam
  }
  return destino ? nuevas : 0
}

export function contornoRegion(board: Board, cell: Axial) {
  const p = board.get(cell)
  if (p && (familia(clase(p)) === 'pueblo' || (clase(p) === 'pradera' && orientable(patronDe(p)))))
    return viaria(board).get(id(cell))?.celdas ?? []
  return red(board).grupos.get(id(cell))?.celdas ?? []
}
// La misma ficha puede alargar una cordillera y unir una calle.
// Iluminamos ambas conexiones sin sumar el camino al tamaño de la montaña.
export function contornoJugada(board: Board, cell: Axial, premio: Premio) {
  const grupo = new Map<string, Axial>()
  const sumar = (cs: Axial[]) => {
    for (const c of cs) grupo.set(id(c), c)
  }
  if (premio.crece || premio.fusion || premio.iguales) sumar(contornoRegion(board, cell))
  if (premio.trazado && premio.encajes) {
    if (premio.caminos) sumar(viaria(board).get(id(cell))?.celdas ?? [])
    else {
      const redAgua = new Map([[id(cell), cell]])
      for (const c of redAgua.values()) {
        const a = board.get(c)!
        for (let k = 0; k < 6; k++) {
          const b = board.get(neighbor(c, k))
          if (b && !redAgua.has(id(b.cell)) && uneAgua(a, b, k)) redAgua.set(id(b.cell), b.cell)
        }
      }
      sumar([...redAgua.values()])
    }
  }
  return [...grupo.values()]
}
export function destacado(board: Board, inicio: string) {
  const p = board.cells.get(inicio)
  if (p && familia(clase(p)) === 'pueblo') return viaria(board).get(inicio)?.celdas ?? []
  return red(board).grupos.get(inicio)?.celdas ?? []
}

export function evaluarRegiones(
  board: Board,
  antes: Avance[],
  cell: Axial,
  t: Pieza,
  vecinos: (Placed | undefined)[],
  premio: Premio,
) {
  const { grupos, top } = red(board)
  const metas = premio.trazado ? viajes : viajesAnteriores
  const calles = premio.trazado ? viaria(board) : undefined
  const callesVecinas = calles && premio.caminos ? barriosConectados(calles, vecinos, premio.caminos) : []
  const casas = callesVecinas.reduce((s, r) => s + r.tam, Number(t === 'pueblo'))

  const cerca: Region[] = []
  const orilla: Axial[] = []
  const tipo = familia(t)
  for (const v of vecinos) {
    if (!v) continue
    const r = grupos.get(id(v.cell))!
    if (tipo === 'lago' && clase(v) === 'pueblo') orilla.push(v.cell)
    if (r.tipo !== tipo || cerca.includes(r)) continue
    cerca.push(r)
  }
  let tam = t === tipo ? 1 : 0,
    conectadas = 0
  for (const g of cerca) {
    tam += g.tam
    if (g.tam) conectadas++
  }
  const tope = tipo === 'bosque' ? 5 : tipo === 'monte' ? 4 : tipo === 'lago' ? 6 : 8
  const crece = natural(tipo) && conectadas > 0 && (top[tipo] ?? 0) < tope && tam > (top[tipo] ?? 0)
  premio.fusion = (natural(tipo) || tipo === 'pueblo') && conectadas >= 2
  if (calles) premio.fusion = (tipo !== 'pueblo' && premio.fusion) || callesVecinas.filter((r) => r.tam > 0).length >= 2
  premio.tamano = calles && tipo === 'pueblo' ? casas : tam
  premio.crece = crece
  const avance = antes.slice()
  for (let i = 0; i < viajes.length; i++) {
    const v = metas[i]
    let { inicio, cantidad } = antes[i]
    if (cantidad >= v.meta) continue
    // Si el mismo trío se estrena en dos vértices, seguir el grupo más
    // adelantado. A igualdad de progreso y tamaño, gana el más antiguo.
    // El orden en que se recorren los seis lados no cambia el premio.
    const medir = (clave: string) => {
      if (calles && v.tipo === 'pueblo') {
        const tramo = calles.get(clave)
        return !tramo || callesVecinas.includes(tramo) ? casas : tramo.tam
      }
      const g = grupos.get(clave)
      const afecta = v.tipo === tipo && (!g || cerca.includes(g))
      const total = afecta ? tam : (g?.tam ?? 0)
      if (i !== 4) return total
      if (afecta) return extremos(orilla.concat(...cerca.map((r) => r.costas)))
      if (!g) return 0
      return t === 'pueblo' && vecinos.some((n) => n && grupos.get(id(n.cell)) === g) ? extremos([...g.costas, cell]) : g.orillas
    }
    if (!inicio) {
      if (!premio.estrenos.includes(v.trio)) continue
      const objetivo = [...paisajes[v.trio].trio].sort().join('/')
      let mejor = -1,
        mayor = -1,
        orden = Infinity
      for (let d = 0; d < 6; d++) {
        // Sólo puede anclar la región una esquina que efectivamente dio el trío.
        if (!(premio.vertices & (1 << d))) continue
        const a = vecinos[d],
          b = vecinos[(d + 1) % 6]
        if (!a || !b || [t, clase(a), clase(b)].sort().join('/') !== objetivo) continue
        const ancla = calles && v.tipo === 'pueblo' ? 'soto' : v.tipo
        const candidato = id(t === ancla ? cell : clase(a) === ancla ? a.cell : b.cell)
        const g = grupos.get(candidato)
        const n = medir(candidato),
          largo = g?.tam ?? tam,
          edad = g?.orden ?? Infinity
        if (n > mejor || (n === mejor && (largo > mayor || (largo === mayor && edad < orden)))) {
          inicio = candidato
          mejor = n
          mayor = largo
          orden = edad
        }
      }
      if (!inicio) continue
      cantidad = mejor
    } else cantidad = medir(inicio)
    cantidad = Math.min(cantidad, v.meta)
    if (inicio === antes[i].inicio && cantidad === antes[i].cantidad) continue
    avance[i] = { inicio, cantidad }
    if (cantidad === v.meta) premio.cumplidos.push(i)
    else if (antes[i].inicio && cantidad > antes[i].cantidad) premio.progreso.push(i)
  }
  premio.regiones = avance
  // Avanzar sobre la región del objetivo paga también si ya hay otra
  // región más grande. No se acumulan dos premios por el mismo paso.
  if (!crece && premio.progreso.length) premio.crece = true
  premio.puntos += (premio.crece ? CRECER : 0) + (premio.fusion ? FUSION : 0) + premio.cumplidos.length * META
  if (premio.trazado) {
    const extra = premio.paisaje + premio.encajes * VALOR_ENLACE + (premio.encajes >= 2 ? VALOR_PUENTE : 0)
    premio.puntos = Math.max(5, premio.puntos + extra - premio.cortes * CORTE)
  } else premio.puntos += premio.encajes * ENCAJE
  return premio
}
