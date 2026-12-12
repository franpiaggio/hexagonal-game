import { neighbor, type Axial } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { Wave } from '../../src/shared/wfc.ts'
import type { Board } from '../05-juego/rules.ts'
import { tipoDe, vecinas, type Pieza } from './partida.ts'

export const estilosLago = ['Abierto', 'Glaciar', 'Peñascos', 'Islotes'] as const
// Cerca del muelle se conserva la preferencia para los canales, pero el
// centro queda navegable y la alternativa se reconoce por el agua.
export const estilosPuerto = ['Abierto', 'Glaciar', 'Cobalto', 'Esmeralda'] as const
const puntas = ['libre', 'roca', 'arboleda'] as const
const orillas = ['libre', 'playa', 'pedrero', 'juncos'] as const
const centros = ['agua', 'vela', 'peñasco', 'isla'] as const
export type Punta = (typeof puntas)[number]
export type Paso = { semilla: number; extremos: readonly [Punta, Punta] }

// El plano de una Celda consulta sólo sus seis vecinas. Cada extremo de
// una arista depende de la tercera Celda que comparte ese vértice.
export function firmaLago(board: Board, cell: Axial) {
  return vecinas(cell)
    .map((c) => {
      const def = board.get(c)?.def
      if (!def) return '-'
      return def.kind === 'lago' ? def.id + ':' + variante(def) : tipoDe(def)
    })
    .join(',')
}

function pesoPunta(tipo: Pieza | undefined, roca: boolean, bosque: boolean) {
  if (tipo === 'lago' || tipo === 'linde') return [1, 0, 0]
  if (tipo === 'monte') return [1, 8, 0]
  if (tipo === 'bosque') return [1, 1, 9]
  return [1, roca ? 9 : 4, bosque ? 8 : 2]
}

// Dos Lagos comparten un único problema, orientado siempre desde los
// lados 0, 1 o 2. El ancho del canal restringe ambos cabos y viceversa.
// Un tercer Lago abre su vértice. Un Muelle mantiene libre la maniobra.
function paso(board: Board, cell: Axial, lado: number): Paso {
  const invertir = lado >= 3
  const k = lado % 3
  const origen = invertir ? neighbor(cell, lado) : cell
  const a = board.get(origen)!.def
  const b = board.get(neighbor(origen, k))!.def
  const preferencias = [variante(a), variante(b)]
  const roca = preferencias.includes(2)
  const bosque = preferencias.includes(3)
  const semilla = Math.imul(a.id, 0x85ebca6b) ^ Math.imul(b.id, 0x9e3779b1) ^ (k * 313)
  const extremos = [5, 1].map((d) => tipoDe(board.get(neighbor(origen, (k + d) % 6))?.def))
  const ola = new Wave()
  // Máscara de los extremos ocupados. Siempre debe quedar como mínimo
  // la mitad central de la arista disponible para navegar.
  const ancho = ola.add(
    extremos.includes('linde')
      ? [1, 0, 0, 0]
      : roca || bosque
        ? [1, 5, 5, 10]
        : preferencias.includes(1)
          ? [12, 2, 2, 1]
          : [6, 3, 3, 2],
  )
  const nodos = extremos.map((tipo, i) => {
    const nodo = ola.add(pesoPunta(tipo, roca, bosque))
    ola.link(ancho, nodo, (mascara, tipo) => !!(mascara & (1 << i)) === !!tipo)
    return nodo
  })
  // Una sola mancha de árboles por paso, incluso entre dos bosques.
  ola.link(nodos[0], nodos[1], (a, b) => a !== 2 || b !== 2)
  const solucion = ola.solve(semilla)
  if (!solucion) throw new Error('No hay paso navegable')
  const [izq, der] = nodos.map((n) => puntas[solucion[n]])
  return { semilla, extremos: invertir ? [der, izq] : [izq, der] }
}

const prioridad = (n: number) => Math.imul(n, 0x9e3779b1) >>> 0
export function resolverLago(board: Board, cell: Axial) {
  const def = board.get(cell)!.def
  const estilo = variante(def)
  const vecinos = vecinas(cell).map((c) => board.get(c)?.def)
  const tipos = vecinos.map(tipoDe)
  const puerto = tipos.includes('linde')
  const pasos = tipos.map((t, k) => (t === 'lago' ? paso(board, cell, k) : undefined))
  const conexiones = pasos.filter(Boolean).length
  const aislado = !vecinos.some(Boolean)
  // Una prioridad local impide que dos veleros queden pegados.
  const vela = vecinos.every((v) => v?.kind !== 'lago' || prioridad(v.id) > prioridad(def.id))
  const ola = new Wave()
  const centro = ola.add(
    puerto || estilo === 1
      ? [1, 0, 0, 0]
      : estilo === 2
        ? [0, 0, 1, 0]
        : estilo === 3
          ? [0, 0, 0, 1]
          : aislado
            ? [0, 1, 0, 0]
            : [5, vela ? 9 : 0, conexiones >= 2 ? 1 : 0, conexiones >= 3 ? 2 : 0],
  )
  const nodos = tipos.map((t, k) => {
    // Los extremos de los canales ya resueltos dejan espacio para sus
    // salientes en los tramos de playa que los rodean.
    const punta = pasos[(k + 5) % 6]?.extremos[1] ?? 'libre'
    const otra = pasos[(k + 1) % 6]?.extremos[0] ?? 'libre'
    const angosto = punta !== 'libre' || otra !== 'libre'
    const nodo = ola.add(
      !t || t === 'lago'
        ? [1, 0, 0, 0]
        : puerto || angosto
          ? [0, 1, 0, 0]
          : [
              0,
              estilo === 1 ? 8 : 2,
              t === 'monte' || estilo === 2 ? 9 : 3,
              t === 'monte' ? 0 : t === 'bosque' || estilo === 3 ? 9 : 2,
            ],
    )
    // El islote central necesita un anillo despejado de bloques grandes.
    ola.link(centro, nodo, (c, b) => c !== 3 || b !== 2)
    return nodo
  })
  nodos.forEach((n, i) => ola.link(n, nodos[(i + 1) % 6], (a, b) => a < 2 || a !== b))
  const solucion = ola.solve(Math.imul(def.id, 0x27d4eb2d) ^ estilo)
  if (!solucion) throw new Error('No hay una orilla compatible')
  return { estilo, puerto, centro: centros[solucion[centro]], pasos, orillas: nodos.map((n) => orillas[solucion[n]]) }
}
