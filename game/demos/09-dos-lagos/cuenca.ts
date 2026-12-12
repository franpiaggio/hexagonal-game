import { axialToWorld, neighbor, type Axial } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { valueNoise } from '../../src/shared/random.ts'
import { Wave } from '../../src/shared/wfc.ts'
import { cauces, rumbo } from './mixtas.ts'
import { patronDe, salidasDe, uneAgua } from './conexiones.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { tipoDe, vecinas, type Pieza } from './partida.ts'

export const estilosLago = ['Abierto', 'Glaciar', 'Peñascos', 'Islotes'] as const
// Cerca del muelle se conserva la preferencia para los canales, pero el
// centro queda navegable y la alternativa se reconoce por el agua.
export const estilosPuerto = ['Abierto', 'Glaciar', 'Cobalto', 'Esmeralda'] as const
const puntas = ['libre', 'roca', 'arboleda'] as const
const orillas = ['libre', 'playa', 'pedrero', 'juncos'] as const
const centros = ['agua', 'vela', 'peñasco', 'isla'] as const
export type Punta = (typeof puntas)[number]
export type Paso = { semilla: number; extremos: readonly [Punta, Punta]; correntada: boolean }

export function ladoCaleta(p: Placed) {
  return patronDe(p) === undefined ? rumbo(p) : (salidasDe(p)[0] ?? -1)
}

// Las dos mallas de costa consultan el mismo encaje. Un cauce que mira
// al costado cerrado del Lago termina en el Bosque o Turbal vecino.
export function desemboca(lago: Placed, p: Placed | undefined, lado: number, board: Board) {
  if (!p || (p.def.kind !== 'bosque' && tipoDe(p.def) !== 'turbal')) return false
  if (patronDe(lago) === undefined && patronDe(p) === undefined) return cauces(p, board).includes((lado + 3) % 6)
  return uneAgua(lago, p, lado)
}

// Para el cauce de la otra orilla alcanza con mirar si llega a este
// Lago. Así un afluente nuevo puede abrir la playa en la vista previa.
export function firmaLago(board: Board, cell: Axial) {
  const lago = board.get(cell)!
  return [
    patronDe(lago),
    ladoCaleta(lago),
    ...vecinas(cell).map((c, k) => {
      const p = board.get(c)
      if (!p) return '-'
      if (p.def.kind === 'lago') return [p.def.id, variante(p.def), patronDe(p), ladoCaleta(p)].join(':')
      return desemboca(lago, p, k, board) ? 'arroyo' : tipoDe(p.def)
    }),
  ].join(',')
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
  const p = board.get(origen)!
  const q = board.get(neighbor(origen, k))!
  const a = p.def
  const b = q.def
  const caleta = ladoCaleta(p) === k || ladoCaleta(q) === k + 3
  const correntada = patronDe(p) === 'caleta' && patronDe(q) === 'caleta' && uneAgua(p, q, k)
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
      : correntada
        ? [1, 7, 7, 38]
        : caleta
          ? [6, 11, 11, 1]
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
  return { semilla, correntada, extremos: invertir ? [der, izq] : [izq, der] }
}

const prioridad = (n: number) => Math.imul(n, 0x9e3779b1) >>> 0
export function resolverLago(board: Board, cell: Axial) {
  const ficha = board.get(cell)!
  const def = ficha.def
  const estilo = variante(def)
  const caleta = ladoCaleta(ficha)
  const estuario = patronDe(ficha) === 'caleta' ? caleta : -1
  const adyacentes = vecinas(cell).map((c) => board.get(c))
  const bocas = adyacentes.map((p, k) => desemboca(ficha, p, k, board))
  const abertura = bocas.map((llega, k) => llega || (k === estuario && !adyacentes[k]))
  const vecinos = adyacentes.map((p) => p?.def)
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
        : puerto || angosto || caleta === k || bocas[k]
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
  return {
    estilo,
    puerto,
    caleta,
    estuario,
    bocas,
    abertura,
    centro: centros[solucion[centro]],
    pasos,
    orillas: nodos.map((n) => orillas[solucion[n]]),
  }
}

export type Cuenca = ReturnType<typeof resolverLago>
export const cortesPlaya = 16
const unidad = (t: number) => Math.max(0, Math.min(1, t))
const suave = (t: number) => unidad(t) ** 2 * (3 - 2 * unidad(t))
const loma = (t: number) => Math.exp(-t * t)

// Perfil radial de la costa. Se muestrea una vez y se comparte entre
// arena, piedras, espuma y fondo somero. Las dos playas de un rincón
// terminan en la misma diagonal, con la misma anchura y pendiente.
// Una salida al agua abierta, en cambio, termina en el vértice original.
export function riberas(cell: Axial, plano: Cuenca) {
  const [cx, cz] = axialToWorld(cell.q, cell.r, 2)
  const seca = plano.orillas.map((o, k) => o !== 'libre' || (plano.caleta === k && !plano.pasos[k]))
  const extremos = seca.map((activa, k) => {
    const siguiente = (k + 1) % 6
    if (!activa || !seca[siguiente]) return 0
    const t = ((k + 0.5) * Math.PI) / 3
    const h = valueNoise(cx + 2 * Math.cos(t), cz - 2 * Math.sin(t), 423)
    return plano.puerto ? 0.165 + 0.088 * h : 0.384 + 0.289 * h
  })
  return seca.map((activa, k) => {
    if (!activa) return null
    const t = (k * Math.PI) / 3
    const nx = Math.cos(t),
      nz = -Math.sin(t)
    const x = cx + nx * Math.sqrt(3),
      z = cz + nz * Math.sqrt(3)
    const ancho = plano.orillas[k] === 'pedrero' ? 0.192 : 0.303
    const caleta = plano.caleta === k
    const viento = valueNoise(x * 0.52, z * 0.52, 372)
    const cabo = caleta ? -0.58 : (viento - 0.5) * 1.24
    return Array.from({ length: cortesPlaya + 1 }, (_, i) => {
      const u = (i * 2) / cortesPlaya - 1
      const fondo = extremos[(u < 0 ? k + 5 : k) % 6]
      if (Math.abs(u) === 1) return fondo
      const wx = x + nz * u,
        wz = z - nx * u
      const h = valueNoise(wx * 2.4, wz * 2.4, 171)
      const canto = valueNoise(wx * 7.5, wz * 7.5, 47)
      const lengua = loma((u - cabo) / (0.27 + 0.28 * viento))
      const banco =
        plano.estuario === k
          ? 0.2 + 0.64 * lengua + 0.42 * loma((u - 0.545) / 0.31)
          : caleta
            ? 0.14 + 0.535 * lengua + 0.232 * loma((u - 0.566) / 0.36)
            : ancho + 0.29 * lengua + 0.13 * (viento - 0.5)
      // El abrigo alterna socavones, cabos y ensenadas. En el puerto
      // la costa retrocede para dejar lugar a la rampa y al barco.
      const d = Math.max(0.092, banco + 0.177 * (h - 0.5) + 0.073 * (canto - 0.5))
      const costa = plano.puerto ? Math.min(0.295, d * 0.58) : Math.min(0.78, d)
      const f = suave((Math.abs(u) - 0.507) / 0.493)
      const esquina = fondo ? fondo - (1 - Math.abs(u)) * (Math.sqrt(3) - fondo) * 0.25 : 0
      const curva = costa * (1 - f) + esquina * f
      return plano.abertura[k] ? curva * suave((Math.abs(u) - 0.25) / (plano.estuario === k ? 0.28 : 0.39)) : curva
    })
  })
}
