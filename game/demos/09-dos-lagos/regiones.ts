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
export const viajes = [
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
export const porRuta = (r: number) => viajes.flatMap((v, i) => (v.trio % 3 === r ? [i] : []))
export type Avance = { inicio: string; cantidad: number }
export const inicioRegiones = (): Avance[] => viajes.map(() => ({ inicio: '', cantidad: 0 }))
type Region = { orden: number; tipo: Pieza; celdas: Axial[]; tam: number; costas: Axial[]; orillas: number }
type Red = { grupos: Map<string, Region>; top: Partial<Record<Pieza, number>>; n: number }
const redes = new WeakMap<Board, Red>()
const id = (a: Axial) => key(a.q, a.r)
const clase = (p: Placed) => (p.def as { tipo?: Pieza }).tipo ?? (p.def.kind as Pieza)
const familia = (t: Pieza) => (t === 'mercado' || t === 'hosteria' || t === 'refugio' || t === 'soto' || t === 'linde' ? 'pueblo' : t)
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

export function contornoRegion(board: Board, cell: Axial) {
  return red(board).grupos.get(id(cell))?.celdas ?? []
}
export function destacado(board: Board, inicio: string) {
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
  premio.tamano = tam
  premio.crece = crece
  const avance = antes.slice()
  for (let i = 0; i < viajes.length; i++) {
    const v = viajes[i]
    let { inicio, cantidad } = antes[i]
    if (cantidad >= v.meta) continue
    // Si el mismo trío se estrena en dos vértices, seguir el grupo más
    // adelantado. A igualdad de progreso y tamaño, gana el más antiguo.
    // El orden en que se recorren los seis lados no cambia el premio.
    const medir = (clave: string) => {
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
        const a = vecinos[d],
          b = vecinos[(d + 1) % 6]
        if (!a || !b || [t, clase(a), clase(b)].sort().join('/') !== objetivo) continue
        const candidato = id(t === v.tipo ? cell : clase(a) === v.tipo ? a.cell : b.cell)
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
  premio.puntos +=
    (premio.crece ? CRECER : 0) + (premio.fusion ? FUSION : 0) + premio.cumplidos.length * META + premio.encajes * ENCAJE
  return premio
}
