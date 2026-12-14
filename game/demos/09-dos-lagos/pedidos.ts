import { key, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { conexiones, giros, orientable, redDe, type Patron } from './conexiones.ts'
import { paisajes } from './encargos.ts'
import type { Pieza } from './partida.ts'

type Trio = readonly [Pieza, Pieza, Pieza]
export type Pedido = { ruta: number; titulo: string; trio: Trio; desde: number; anterior?: string }
export const PUNTOS_PEDIDO = 45
export const VIGENCIA_PEDIDO = 6

type Estado = {
  board: Board
  abiertos: Axial[]
  logros: number[]
  mano: Pieza[]
  trazas: Map<Pieza, Patron>
  puertos: Set<string>
  costas: Set<string>
  plazas: Set<string>
  restantes: number
}

// Cada sello abre nuevas combinaciones. El orden en el catálogo es solo
// visual: en el Mapa la última ficha puede ser cualquiera de las tres.
const catalogo: [string, ...Trio][][] = [
  [
    ['Filo andino', 'monte', 'monte', 'bosque'],
    ['Lengal alto', 'bosque', 'bosque', 'monte'],
    ['Ventisquero', 'monte', 'monte', 'lago'],
    ['Puesto alto', 'monte', 'monte', 'refugio'],
    ['Pinar', 'bosque', 'bosque', 'refugio'],
    ['Vertiente', 'bosque', 'monte', 'termas'],
    ['Vega', 'pradera', 'bosque', 'monte'],
    ['Mallín', 'turbal', 'bosque', 'monte'],
    ['Paso', 'pueblo', 'monte', 'refugio'],
    ['Mirador', 'refugio', 'monte', 'lago'],
    ['Aguas tibias', 'termas', 'lago', 'bosque'],
  ],
  [
    ['Caserío', 'pueblo', 'pueblo', 'bosque'],
    ['Ladera', 'pueblo', 'pueblo', 'monte'],
    ['Arboleda', 'pueblo', 'soto', 'bosque'],
    ['Portal', 'pueblo', 'soto', 'monte'],
    ['Quinta', 'pueblo', 'chacra', 'bosque'],
    ['La posta', 'pueblo', 'mercado', 'pradera'],
    ['Paseo', 'soto', 'mercado', 'bosque'],
    ['Alameda', 'pueblo', 'pradera', 'bosque'],
    ['Veranada', 'pueblo', 'pradera', 'monte'],
    ['Piedemonte', 'pueblo', 'monte', 'bosque'],
    ['Estancia', 'pueblo', 'pueblo', 'chacra'],
  ],
  [
    ['Península', 'lago', 'lago', 'bosque'],
    ['Acantilado', 'lago', 'lago', 'monte'],
    ['Bosque azul', 'bosque', 'bosque', 'lago'],
    ['Juncal', 'turbal', 'bosque', 'lago'],
    ['Playa', 'lago', 'pradera', 'pueblo'],
    ['Caleta', 'lago', 'lago', 'linde'],
    ['Embarcadero', 'lago', 'bosque', 'linde'],
    ['Ensenada', 'lago', 'pueblo', 'bosque'],
    ['Ribera', 'lago', 'pueblo', 'pueblo'],
    ['Balneario', 'lago', 'pueblo', 'hosteria'],
    ['Vigía', 'lago', 'faro', 'monte'],
  ],
]

const firma = (trio: Trio) => [...trio].sort().join('/')
const reservadas = new Set(paisajes.map((p) => firma(p.trio)))
const tipo = (p: Placed) => (p.def as { tipo?: Pieza }).tipo ?? (p.def.kind as Pieza)

// Se consulta para cada giro y cada marcador. Solo revisar las seis esquinas
// que acaba de crear la jugada, incluso si había un trío igual en otro lado.
export function formaTrio(trio: Trio, kind: Pieza, lados: (Pieza | undefined)[]) {
  const i = trio.indexOf(kind)
  if (i < 0) return false
  const a = trio[(i + 1) % 3],
    b = trio[(i + 2) % 3]
  for (let k = 0; k < 6; k++) {
    const x = lados[k],
      y = lados[(k + 1) % 6]
    if ((x === a && y === b) || (x === b && y === a)) return true
  }
  return false
}

export function cerrarPedidos(pedidos: Pedido[], kind: Pieza, lados: (Pieza | undefined)[], cortes: number): Pedido[] {
  if (cortes || !pedidos.length) return []
  return pedidos.filter(({ trio }) => formaTrio(trio, kind, lados))
}

// Solo se piden tríos que ya tienen una pareja en una esquina abierta.
// Una esquina tapada por otra ficha deja de ser candidata inmediatamente.
function esquinas(e: Estado) {
  const lista = []
  for (const c of e.abiertos) {
    const vecinos = Array.from({ length: 6 }, (_, i) => e.board.get(neighbor(c, i)))
    const pares: [Pieza, Pieza][] = []
    for (let i = 0; i < 6; i++) {
      const a = vecinos[i],
        b = vecinos[(i + 1) % 6]
      if (a && b) pares.push([tipo(a), tipo(b)])
    }
    if (pares.length) lista.push({ id: key(c.q, c.r), vecinos, pares })
  }
  return lista
}

const pasos: readonly Patron[] = ['libre', 'recta', 'curva']
const trazas: readonly Patron[] = [...pasos, 'cruce']
const caletas: readonly Patron[] = ['libre', 'caleta']
function entra(t: Pieza, patron: Patron | undefined, vecinos: (Placed | undefined)[]) {
  for (let giro = 0; giro < giros(patron); giro++) {
    if (!conexiones(t, patron, orientable(patron) ? giro : -1, vecinos).cortes) return true
  }
  return false
}

export function renovarPedidos(e: Estado, previos: Pedido[], cumplidos: Pedido[], seed: number): Pedido[] {
  if (!e.restantes || !e.logros.slice(6).some(Boolean)) return []
  const turno = e.board.cells.size
  const huecos = esquinas(e)
  const habilitadas: Pieza[] = ['bosque', 'monte', 'pueblo', 'lago', 'pradera', 'turbal', 'linde', 'soto']
  paisajes.forEach(({ abre }, i) => {
    if (abre && e.logros[i]) habilitadas.push(abre)
  })
  // 2 = se cierra hoy, 1 = puede cerrarse con otro reparto. No se mira
  // la próxima mano. En el último turno solo sirve un giro real de la actual.
  function oportunidad(trio: Trio) {
    let futura = 0
    for (const { id, vecinos, pares } of huecos) {
      for (const [a, b] of pares) {
        const i = trio.indexOf(a)
        if (i < 0) continue
        const x = trio[(i + 1) % 3],
          y = trio[(i + 2) % 3]
        const t = x === b ? y : y === b ? x : undefined
        if (!t || !habilitadas.includes(t)) continue
        if (t === 'soto' && !e.plazas.has(id)) continue
        if (t === 'linde' && !e.puertos.has(id)) continue
        if (t === 'faro' && !e.costas.has(id)) continue
        if (e.mano.includes(t) && entra(t, e.trazas.get(t), vecinos)) return 2
        if (futura || e.restantes === 1) continue
        if (!redDe(t)) futura = Number(entra(t, undefined, vecinos))
        else {
          const patrones = t === 'lago' ? caletas : t === 'monte' ? pasos : trazas
          if (patrones.some((p) => entra(t, p, vecinos))) futura = 1
        }
      }
    }
    return futura
  }

  const activos = [0, 1, 2].filter((r) => e.logros[r + 6])
  const elegidos = previos.filter(
    (p) =>
      activos.includes(p.ruta) &&
      !cumplidos.some((c) => c.ruta === p.ruta) &&
      turno - p.desde < VIGENCIA_PEDIDO &&
      oportunidad(p.trio),
  )
  const usados = new Set([...reservadas, ...elegidos.map((p) => firma(p.trio))])
  for (const ruta of activos) {
    if (elegidos.some((p) => p.ruta === ruta)) continue
    const rng = createRng(seed ^ Math.imul(turno + 1, 0x6754bef9) ^ ruta)
    const previo = previos.find((p) => p.ruta === ruta)
    const anterior = previo && firma(previo.trio)
    const vistos = new Set(usados)
    let mejor = -Infinity
    let nuevo: Pedido | undefined
    function probar(titulo: string, trio: Trio) {
      const clave = firma(trio)
      if (vistos.has(clave)) return
      vistos.add(clave)
      const cuando = oportunidad(trio)
      if (!cuando) return
      const valor =
        rng() +
        (cuando === 2 && e.restantes <= 2 ? 1 : 0) -
        (clave === previo?.anterior ? 2 : 0) -
        (previos.some((p) => firma(p.trio) === clave) ? 4 : 0)
      if (valor > mejor) {
        mejor = valor
        nuevo = { ruta, titulo, trio, desde: turno, anterior }
      }
    }
    for (const [titulo, a, b, c] of catalogo[ruta]) probar(titulo, [a, b, c])
    // Si el barrio se encerró, el nuevo pedido puede cruzar paisajes.
    // Usar un par real también en este caso, sin repetir los nueve originales.
    if (mejor < 0) {
      const titulo = ['Abra', 'Vecindad', 'Recodo'][ruta]
      for (const { pares } of huecos) {
        for (const [a, b] of pares) {
          for (const t of e.restantes === 1 ? e.mano : habilitadas) probar(titulo, [a, b, t])
        }
      }
    }
    if (nuevo) {
      elegidos.push(nuevo)
      usados.add(firma(nuevo.trio))
    }
  }
  return elegidos.sort((a, b) => a.ruta - b.ruta)
}
