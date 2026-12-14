// Rodales según docs/investigacion-vegetacion/00-contexto-sma-bariloche.md.
// Tres escalas: el dosel regional, los contactos entre rodales y cada pie.
import type { BufferGeometry } from 'three'
import { axialToWorld, neighbor } from '../../src/shared/hex.ts'
import { valueNoise } from '../../src/shared/random.ts'
import { Wave } from '../../src/shared/wfc.ts'
import { variante } from '../../src/shared/variante.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { rumbo } from './mixtas.ts'

const especies = ['coihue', 'cipres', 'lenga', 'nire', 'pehuen', 'arrayan', 'notro'] as const
const lenga = especies.indexOf('lenga')
const pehuen = especies.indexOf('pehuen')
const nire = especies.indexOf('nire')
const arrayan = especies.indexOf('arrayan')
const notro = especies.indexOf('notro')
export type Especie = (typeof especies)[number]
export type Pie = { x: number; y: number; z: number; r: number; ladera?: number; lado?: number }
export type Arbol = { especie: Especie; porte: number; lado: number }
const nombres = ['Bosque mixto', 'Coihual', 'Cipresal', 'Lengal', 'Ñirantal', 'Pehuenal']
// Cada fila corresponde a una opción del dado. Las columnas siguen el
// orden de especies. El arrayán sólo entra al abrir una costa.
const perfiles = [
  [7, 7, 4, 2, 0, 0, 1],
  [18, 2, 1, 1, 0, 0, 1],
  [2, 18, 1, 3, 0, 0, 1],
  [1, 1, 18, 2, 0, 0, 0],
  [1, 3, 2, 18, 0, 0, 2],
  [0, 0, 4, 3, 16, 0, 0],
]
const vecindad = (p: Placed, board?: Board) => Array.from({ length: 6 }, (_, lado) => board?.get(neighbor(p.cell, lado)))

type Dosel = { dominante: number; estrato: number }
const planes = new WeakMap<Board, { cantidad: number; doseles: Map<Placed, Dosel> }>()
const perfilLibre = { dominante: -1, estrato: 1 }

// El bosque crece de afuera hacia adentro. Primero se resuelve la altura
// de las masas continuas y qué especie tiende a dominar en cada una. Los
// huecos de luz y humedad se leen en el espacio del Mapa, sin reiniciar
// el ruido en cada hexágono. Las elecciones manuales se respetan siempre.
function dosel(p: Placed, board?: Board): Dosel {
  if (!board || p.def.kind !== 'bosque') return perfilLibre
  p = board.get(p.cell) ?? p
  if (p.def.kind !== 'bosque') return perfilLibre
  let cache = planes.get(board)
  if (!cache || cache.cantidad !== board.cells.size) {
    cache = { cantidad: board.cells.size, doseles: new Map() }
    planes.set(board, cache)
  }
  const prev = cache.doseles.get(p)
  if (prev) return prev
  const grupo = new Set([p])
  for (const pie of grupo) for (const otro of vecindad(pie, board)) if (otro?.def.kind === 'bosque') grupo.add(otro)
  if (grupo.size === 1) {
    cache.doseles.set(p, perfilLibre)
    return perfilLibre
  }
  const orden = [...grupo].sort((a, b) => a.cell.r - b.cell.r || a.cell.q - b.cell.q)
  const wave = new Wave()
  const nodos = new Map<Placed, Dosel>()
  const [origen] = orden
  const semilla = origen.def.id - origen.cell.q - 17 * origen.cell.r
  for (const actual of orden) {
    const { q, r } = actual.cell
    const [x, z] = axialToWorld(q, r, 2)
    const humedad = valueNoise(x * 0.104, z * 0.104, semilla ^ 9931)
    const vecinos = vecindad(actual, board).filter((v): v is Placed => v?.def.kind === 'bosque')
    const peso = humedad + 0.145 * vecinos.length
    // Las preferencias fuertes conservan los rodales al crecer la región.
    // El estrato medio y la lenga siguen disponibles ante un conflicto.
    const prioridad = 1800 * (1 + Math.abs(peso - 0.67))
    const estrato = wave.add(peso < 0.49 ? [prioridad, 1, 0] : peso > 0.85 ? [0, 1, prioridad] : [0, 1, 0])
    const pedido = variante(actual.def)
    const preferida = humedad < 0.24 ? nire : humedad < 0.44 ? 1 : humedad < 0.6 ? lenga : 0
    const dominante = wave.add(
      [0, 1, 2, 3, 4].map((e) => (pedido ? Number(e === pedido - 1) : e === preferida ? prioridad * 3 : Number(e === lenga))),
    )
    wave.link(estrato, dominante, (altura, especie) => {
      if (altura === 2) return especie !== nire
      if (!altura) return especie !== pehuen && especie !== 0
      return true
    })
    for (const vecino of vecinos) {
      const otro = nodos.get(vecino)
      if (!otro) continue
      wave.link(estrato, otro.estrato, (a, b) => Math.abs(a - b) <= 1)
      // El lengal y el ñirantal hacen la transición al pehuenal. Si se
      // pidieron ambos perfiles a mano, sólo se adapta el borde común.
      if (!pedido || !variante(vecino.def)) {
        wave.link(dominante, otro.dominante, (a, b) => {
          if (a === pehuen || b === pehuen) return Math.min(a, b) >= lenga
          return !(Math.min(a, b) === 0 && Math.max(a, b) === nire)
        })
      }
    }
    nodos.set(actual, { dominante, estrato })
  }
  const solucion = wave.solve(semilla ^ 0x718fa5c)
  if (!solucion) throw new Error('No se pudo unir el dosel del bosque')
  for (const [celda, n] of nodos) cache.doseles.set(celda, { dominante: solucion[n.dominante], estrato: solucion[n.estrato] })
  return cache.doseles.get(p)!
}

// Una expansión puede cambiar el estrato de un rodal más allá del primer
// anillo. La caché de mallas sólo necesita reconstruir los que cambiaron.
export function firmaBosque(p: Placed, board: Board) {
  if (p.def.kind !== 'bosque') return ''
  const { dominante, estrato } = dosel(p, board)
  return dominante + '/' + estrato
}

export function nivelDosel(p: Placed, board?: Board) {
  return dosel(p, board).estrato
}
export function perfilBosque(p: Placed, board?: Board): string {
  if (variante(p.def)) return nombres[variante(p.def)]
  const lados = vecindad(p, board).map((v) => v?.def.kind)
  if (lados.includes('lago')) return lados.includes('monte') ? 'Bosque andino' : 'Bosque de ribera'
  return lados.includes('monte') ? 'Bosque de faldeo' : nombres[0]
}

// Una pareja de Celdas comparte Semilla y orden de colapso, incluso cuando
// la jugada que las une se prueba desde la otra dirección. Siempre admiten
// lenga o ñire como transición, también en el límite del pehuenal.
function encuentro(p: Placed, q: Placed) {
  const [a, b] = p.def.id < q.def.id ? [p, q] : [q, p]
  const wave = new Wave()
  const frente = (v: Placed) => wave.add((v.def.kind === 'monte' ? faldeo : perfiles[variante(v.def)]).slice(0, arrayan))
  const u = frente(a)
  const v = frente(b)
  wave.link(u, v, (i, j) => i === j)
  const resultado = wave.solve(Math.imul(a.def.id, 0x9e3779b1) ^ Math.imul(b.def.id, 0x85ebca6b))
  if (!resultado) throw new Error('Los rodales no tienen especies comunes')
  return resultado[u]
}

const unico = (n: number) => especies.map((_, i) => Number(n === i))
const costa = [5, 1, 0, 1, 0, 15, 1]
const faldeo = [1, 6, 10, 1, 0, 0, 0]

// Sólo el frente de la ladera que mira al bosque continúa el rodal.
export function frenteArbolado(p: Placed, lado: number, v?: Placed) {
  if (p.def.kind === 'monte') return v?.def.kind === 'bosque' && rumbo(p) === lado
  return v?.def.kind === 'bosque' || (v?.def.kind === 'monte' && rumbo(v) === (lado + 3) % 6)
}

export function sectorBosque(x: number, z: number) {
  return Math.hypot(x, z) < 0.84 ? 6 : (Math.round((Math.atan2(-z, x) * 3) / Math.PI) + 6) % 6
}

// La grilla del Terreno está dividida en seis abanicos iguales. Recorrer
// sus vértices en el orden local conserva la Semilla de cada planta al
// girar la ficha, pero la altura se lee en el punto nuevo, ya empalmado.
const ordenes = new Map<number, Uint32Array>()
export function ordenDeSiembra(g: BufferGeometry, rot: number) {
  if (!rot) return
  const indices = g.index!
  const clave = indices.count + rot
  let orden = ordenes.get(clave)
  if (!orden) {
    orden = new Uint32Array(g.getAttribute('position').count)
    const salto = (indices.count / 6) * rot
    for (let k = 0; k < indices.count; k++) orden[indices.getX(k)] = indices.getX((k + salto) % indices.count)
    ordenes.set(clave, orden)
  }
  return orden
}

// Los puntos están en el marco local. Cada sector se resuelve por separado
// para que al agregar una costa siga intacto el extremo opuesto del bosque.
export function rodales(p: Placed, pies: Pie[], board?: Board): Arbol[] {
  const monte = p.def.kind === 'monte'
  const perfil = monte ? 0 : variante(p.def)
  const vecinos = vecindad(p, board)
  const { dominante, estrato } = dosel(p, board)
  const comunidad = !perfil && dominante >= 0 ? perfiles[0].map((v, i) => (i === dominante ? v + 16 : v)) : perfiles[perfil]
  const grupos = Array.from({ length: 7 }, () => [] as number[])
  pies.forEach(({ x, z, lado }, i) => {
    grupos[lado ?? sectorBosque(x, z)].push(i)
  })
  const bosque: Arbol[] = []
  grupos.forEach((grupo, lado) => {
    if (!grupo.length) return
    const vecino = vecinos[lado]
    const tipo = vecino?.def.kind
    const ribera = tipo === 'lago' && !monte
    const piedra = tipo === 'monte' || monte
    const union = vecino && frenteArbolado(p, lado, vecino) ? encuentro(p, vecino) : undefined
    const pesos = ribera ? costa : piedra ? faldeo : comunidad
    const ola = new Wave()
    // La copa principal fija la comunidad. Las secundarias pueden ser de
    // transición, pero los estratos bajos no compiten con el dosel emergente.
    const principal = ola.add(
      union !== undefined ? unico(union) : ribera ? unico(arrayan) : perfil && !piedra ? unico(perfil - 1) : pesos.slice(0, arrayan),
    )
    const ejes = grupo
      .sort((i, j) => pies[j].r - pies[i].r)
      .map((idx, orden) => {
        const pie = pies[idx]
        const limite = monte && pie.y > 0.47 + 0.36 * (pie.ladera ?? 0)
        const especie = ola.add(limite ? unico(lenga) : pesos)
        const porte = ola.add(
          limite ? [1, 0, 0] : monte || pie.r < 0.24 ? [3, 5, 0] : orden === 0 ? [0, 3, 5] : [3 - estrato, 5, 1 + estrato],
        )
        if (!limite)
          ola.link(principal, especie, (a, b) => {
            if (!orden) return a === b
            if (a === pehuen) return b === lenga || b === nire || b === pehuen
            if (a === arrayan) return b !== lenga && b !== pehuen
            return b !== pehuen && b !== arrayan
          })
        ola.link(especie, porte, (e, h) => h < 2 || (e !== nire && e !== arrayan && e !== notro))
        return { especie, porte, idx }
      })
    for (let i = 1; i < ejes.length; i++) {
      for (let j = 0; j < i; j++) {
        const a = ejes[i],
          b = ejes[j]
        const u = pies[a.idx],
          v = pies[b.idx]
        if (Math.hypot(u.x - v.x, u.z - v.z) > 0.96) continue
        ola.link(a.porte, b.porte, (s, t) => s + t < 4)
        ola.link(a.especie, b.especie, (s, t) => s !== notro || t !== notro)
      }
    }
    const sector = lado === 6 ? 6 : (lado + 6 - p.rot) % 6
    const elegidos = ola.solve(Math.imul(p.def.id + 371, 0x9e3779b1) ^ Math.imul(sector + 1, 0x85ebca6b))
    if (!elegidos) throw new Error('No hay una combinación de copas compatibles')
    for (const { idx, especie, porte } of ejes) bosque[idx] = { especie: especies[elegidos[especie]], porte: elegidos[porte], lado }
  })
  return bosque
}
