// Cada vértice del Mapa reúne hasta tres solares. Sus módulos se eligen
// juntos, incluso cuando pertenecen a fichas colocadas en distintos turnos.
import { barrio, type Casa } from '../../src/shared/barrio.ts'
import { type Axial, axialToWorld, key, neighbor } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { Wave } from '../../src/shared/wfc.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { fieldOf } from '../05-juego/terrain.ts'
import { alturas, FARO } from './isla.ts'

export type Ala = {
  x: number
  z: number
  angle: number
  pisos: number
  paleta: number
  techo: number
  modo: 'hilera' | 'galeria' | 'mirador'
  largo: number
  torre: boolean
}
export type Edificio = {
  cell: Axial
  sector: number
  x: number
  z: number
  pisos: number
  clave: string
  esquina: string
  ala: Ala | null
  casa: Casa
}
type Lote = { cell: Axial; sector: number; base: Casa; fijo: number; activo: boolean; semilla: number; x: number; z: number }
type Vertice = { id: string; lotes: Lote[]; x: number; z: number }
const direccion = Math.PI / 3
const coord = (c: Axial) => key(c.q, c.r)
const esquinas = [0, 1, 2, 3, 4, 5]
const modo = ['hilera', 'galeria', 'mirador'] as const
const igual = (a: number, b: number) => a === b
const baseCache = new WeakMap<Placed, Casa[]>()
// El plan de estilo de una plaza no depende de cuánto creció el Mapa.
// Reutilizarlo evita cambiar de color o mover las viviendas no afectadas.
function estilos(p: Placed) {
  let planos = baseCache.get(p)
  if (planos) return planos
  const f = fieldOf(p)
  planos = barrio(p, f, [f], 3, 'valle')
  baseCache.set(p, planos)
  return planos
}
// Un retiro permite a otra demo dejar un solar separado de la medianera.
type Retiro = (board: Board, cell: Axial, sector: number) => string
function solares(board: Board, retiro?: Retiro) {
  const mapa = new Map<string, Vertice>()
  for (const [k, v] of board.villages) {
    const p = board.cells.get(k)!,
      cell = p.cell
    const fachadas = estilos(p)
    const [cx, cz] = axialToWorld(cell.q, cell.r, 2)
    const semilla = Math.imul(p.def.id + 307, 0x9e3779b1) ^ Math.imul(variante(p.def), 0x85ebca6b)
    const pedidos = alturas(board, cell)
    const orden = fachadas.map((c) => Math.floor(Math.atan2(cz - c.z, c.x - cx) / direccion + 6) % 6)
    for (const sector of esquinas) {
      const vecinas = [cell, neighbor(cell, sector), neighbor(cell, sector + 1)]
      // Clave entera de la esquina común, independiente del orden de inserción.
      const id = vecinas.map(coord).sort().join('|') + (retiro?.(board, cell, sector) ?? '')
      const a = (sector + 0.5) * direccion,
        dx = Math.cos(a),
        dz = -Math.sin(a)
      let punto = mapa.get(id)
      if (!punto) mapa.set(id, (punto = { id, lotes: [], x: cx + 2 * dx, z: cz + 2 * dz }))
      let i = orden.indexOf(sector)
      if (i < 0) i = 6 + sector
      const x = cx + 1.2 * dx,
        z = cz + 1.2 * dz
      const base = fachadas[i] ?? fachadas[sector % fachadas.length]
      const fijo = pedidos[sector]
      const activo = i < (v.level === 1 ? 3 : v.level === 2 ? 4 : 6) || fijo > 0
      punto.lotes.push({ cell, sector, base, semilla, fijo, activo, x, z })
    }
  }
  for (const v of mapa.values()) v.lotes.sort((a, b) => a.cell.q - b.cell.q || a.cell.r - b.cell.r)
  return mapa
}

function individual(l: Lote, esquina: string): Edificio {
  const { x, z, cell, sector, base, fijo } = l
  const angle = (sector + 0.5) * direccion - Math.PI / 2
  const pisos = fijo || base.pisos
  const casa = { ...base, x, z, y: 0.052, angle, scale: base.anexo === 'nada' ? 0.98 : 0.84 }
  if (fijo && pisos !== base.pisos) {
    casa.forma = pisos >= 2 ? 'hosteria' : 'cabana'
    casa.techo = 'dosAguas'
    casa.anexo = pisos > 1 ? 'nada' : 'galeria'
  }
  const clave = [esquina, 'libre', pisos, casa.forma, casa.techo, casa.paleta, casa.anexo, casa.scale].join('/')
  return { cell, sector, x, z, clave, esquina, pisos, casa, ala: null }
}

// Resolver cada frente con las dos esquinas que comparten una calle.
// Las restricciones de una mitad viajan a través de la medianera y pueden
// obligar a cambiar también el paso del otro extremo. Los vértices de tres
// pueblos se resuelven aparte, con tres brazos para un único mirador.
function unir(vertices: Vertice[], out: Edificio[]) {
  const ola = new Wave()
  // Los colores de chapa y la estructura son dominios independientes.
  // Resolverlos por separado mantiene la cubierta al subir un piso.
  const colores = new Wave()
  let seed = 71237
  const grupos = vertices.map((v) => {
    const triple = v.lotes.length === 3,
      alto = v.lotes.some((l) => l.fijo === 4)
    const nodos = v.lotes.map((l) => {
      seed = Math.imul(seed ^ l.semilla ^ l.sector, 0x45d9f3b)
      const pref = l.base.pisos
      const h = ola.add(
        [1, 2, 3, 4].map((i) => (l.fijo ? Number(i === l.fijo) : i === 4 ? (alto ? 1 : 0) : i === pref ? 6 : i === 2 ? 3 : 1)),
      )
      const tipo = ola.add(triple ? [0, 0, 1] : [4, 3, 0])
      const chapa = colores.add([0, 1, 2, 3, 4].map((i) => (i === l.base.paleta ? 12 : 1)))
      // La galería deja la planta baja libre. Cuando se edita una altura,
      // pedir un segundo piso abre el pasaje, bajarlo a uno lo cierra.
      ola.link(h, tipo, (altura, t) => t === 2 || (t === 1 ? altura >= 1 : !l.fijo || altura === 0))
      return { h, tipo, chapa }
    })
    const primero = nodos[0]
    for (const otro of nodos.slice(1)) {
      ola.link(primero.h, otro.h, igual)
      ola.link(primero.tipo, otro.tipo, igual)
      colores.link(primero.chapa, otro.chapa, igual)
    }
    return { v, nodos, primero, manual: v.lotes.some((l) => l.fijo) }
  })
  if (grupos.length === 2) {
    const [a, b] = grupos
    // En un tramo de calle con dos extremos libres siempre hay un paso
    // abierto y una cubierta corrida. Los pedidos explícitos tienen prioridad.
    if (!a.manual || !b.manual) ola.link(a.primero.tipo, b.primero.tipo, (i, j) => i !== j)
    colores.link(a.primero.chapa, b.primero.chapa, (i, j) => i !== j)
    if (!a.manual || !b.manual) ola.link(a.primero.h, b.primero.h, (i, j) => Math.abs(i - j) <= 2)
  }
  const sol = ola.solve(seed)
  const color = colores.solve(seed ^ 0x18c113)
  if (!sol || !color) throw new Error('La manzana no admite esos módulos')
  for (const { v, nodos } of grupos) {
    const mts = v.lotes
    const x = mts.length === 3 ? v.x : (mts[0].x + mts[1].x) / 2
    const z = mts.length === 3 ? v.z : (mts[0].z + mts[1].z) / 2
    mts.forEach((l, i) => {
      const n = nodos[i]
      const pisos = sol[n.h] + 1,
        techo = color[n.chapa]
      const angle = mts.length === 3 ? (l.sector + 0.5) * direccion + Math.PI / 2 : Math.atan2(x - l.x, z - l.z)
      const largo = mts.length === 3 ? 0.8 : Math.hypot(x - l.x, z - l.z)
      const ala: Ala = {
        x: l.x,
        z: l.z,
        largo,
        angle,
        pisos,
        techo,
        modo: modo[sol[n.tipo]],
        torre: mts.length === 3 && i === 0,
        paleta: l.base.paleta,
      }
      const clave = [v.id, ala.modo, pisos, techo, ala.paleta, ala.torre, angle.toFixed(6)].join('/')
      out.push({ cell: l.cell, sector: l.sector, x: l.x, z: l.z, pisos, esquina: v.id, ala, casa: l.base, clave })
    })
  }
}

export function resolver(board: Board, retiro?: Retiro): Edificio[] {
  const out: Edificio[] = []
  const frentes = new Map<string, Vertice[]>()
  for (const v of solares(board, retiro).values()) {
    if (v.lotes.length === 1) {
      if (v.lotes[0].activo) out.push(individual(v.lotes[0], v.id))
    } else if (v.lotes.length === 3) unir([v], out)
    else {
      const calle = v.lotes.map((l) => coord(l.cell)).join('|')
      if (!frentes.has(calle)) frentes.set(calle, [])
      frentes.get(calle)!.push(v)
    }
  }
  for (const grupo of frentes.values())
    unir(
      grupo.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)),
      out,
    )
  return out
}

export function esPatio(board: Board, cell: Axial) {
  return (
    board.get(cell)?.def.kind === 'pradera' &&
    coord(cell) !== coord(FARO) &&
    esquinas.every((s) => board.get(neighbor(cell, s))?.def.center === 'pueblo')
  )
}
