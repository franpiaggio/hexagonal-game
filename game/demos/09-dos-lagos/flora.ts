// Rodales según docs/investigacion-vegetacion/00-contexto-sma-bariloche.md.
// Dos niveles: en el límite entre Bosques se acuerda una especie en común.
// Dentro del rodal se resuelven los árboles, su porte y sus vecinos.
import { neighbor } from '../../src/shared/hex.ts'
import { Wave } from '../../src/shared/wfc.ts'
import { variante } from '../../src/shared/variante.ts'
import type { Board, Placed } from '../05-juego/rules.ts'

const especies = ['coihue', 'cipres', 'lenga', 'nire', 'pehuen', 'arrayan', 'notro'] as const
const lenga = especies.indexOf('lenga')
const pehuen = especies.indexOf('pehuen')
const nire = especies.indexOf('nire')
const arrayan = especies.indexOf('arrayan')
const notro = especies.indexOf('notro')
export type Especie = (typeof especies)[number]
export type Pie = { x: number; y: number; z: number; r: number }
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
  const frente = (v: Placed) => wave.add(perfiles[variante(v.def)].slice(0, arrayan))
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
export function sectorBosque(x: number, z: number) {
  return Math.hypot(x, z) < 0.84 ? 6 : (Math.round((Math.atan2(-z, x) * 3) / Math.PI) + 6) % 6
}

// Los puntos están en el marco local. Cada sector se resuelve por separado
// para que al agregar una costa siga intacto el extremo opuesto del bosque.
export function rodales(p: Placed, pies: Pie[], board?: Board): Arbol[] {
  const monte = p.def.kind === 'monte'
  const perfil = monte ? 0 : variante(p.def)
  const vecinos = vecindad(p, board)
  const grupos = Array.from({ length: 7 }, () => [] as number[])
  pies.forEach(({ x, z }, i) => {
    grupos[sectorBosque(x, z)].push(i)
  })
  const bosque: Arbol[] = []
  grupos.forEach((grupo, lado) => {
    if (!grupo.length) return
    const vecino = vecinos[lado]
    const tipo = vecino?.def.kind
    const ribera = tipo === 'lago' && !monte
    const piedra = tipo === 'monte' || monte
    const union = vecino && tipo === 'bosque' && !monte ? encuentro(p, vecino) : undefined
    const pesos = ribera ? costa : piedra ? faldeo : perfiles[perfil]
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
        const limite = monte && pie.y > 0.47
        const especie = ola.add(limite ? unico(lenga) : pesos)
        const porte = ola.add(limite ? [1, 0, 0] : monte || pie.r < 0.24 ? [3, 5, 0] : orden === 0 ? [0, 3, 5] : [2, 5, 2])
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
    const elegidos = ola.solve(Math.imul(p.def.id + 371, 0x9e3779b1) ^ Math.imul(lado + 1, 0x85ebca6b))
    if (!elegidos) throw new Error('No hay una combinación de copas compatibles')
    for (const { idx, especie, porte } of ejes) bosque[idx] = { especie: especies[elegidos[especie]], porte: elegidos[porte], lado }
  })
  return bosque
}
