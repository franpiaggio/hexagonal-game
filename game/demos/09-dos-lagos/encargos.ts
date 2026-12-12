import type { Axial } from '../../src/shared/hex.ts'
import type { Board } from '../05-juego/rules.ts'
import { alturas } from '../08-bahia/isla.ts'
import { id, vecinas, type Zona, type Pieza } from './partida.ts'

type Encargo = { titulo: string; ayuda: string; actual: number; meta: number; pieza: Pieza }
function bosqueMayor(b: Board) {
  const vistos = new Set<string>()
  let max = 0
  for (const p of b.cells.values()) {
    if (p.def.kind !== 'bosque' || vistos.has(id(p.cell))) continue
    const cola = [p.cell]
    vistos.add(id(p.cell))
    for (const c of cola)
      for (const n of vecinas(c)) {
        if (b.get(n)?.def.kind !== 'bosque' || vistos.has(id(n))) continue
        vistos.add(id(n))
        cola.push(n)
      }
    max = Math.max(cola.length, max)
  }
  return max
}
// Las tres condiciones deben cumplirse al mismo tiempo. La primera vez que
// se consigue una postal, se conserva aunque el jugador siga modificando el Mapa.
export function encargos(b: Board, z: Zona): Encargo[] {
  let pares = 0,
    torres = 0,
    plaza = 0,
    playa = 0,
    refugio = 0
  const tipo = (c: Axial) => b.get(c)?.def.kind
  for (const { cell, def } of b.cells.values()) {
    const lados = vecinas(cell).map(tipo)
    if (def.kind === 'soto') {
      plaza = Math.max(plaza, lados.filter((k) => k === 'pueblo').length)
      if (cell.r === 0) playa = Math.max(playa, 1 + lados.filter((k) => k === 'bosque').length)
    }
    if (def.kind === 'pueblo') {
      for (let i = 0; i < 3; i++) if (lados[i] === 'pueblo') pares++
      // Cada trío tiene una única arista horizontal. Contar sus dos posibles vértices.
      if (lados[0] === 'pueblo') for (const i of [1, 5]) if (lados[i] === 'pueblo') torres++
      if (lados.includes('bosque'))
        refugio = Math.max(refugio, 1 + Number(lados.includes('monte')) + Number(alturas(b, cell).some((h) => h >= 3)))
    }
  }
  return z === 'bariloche'
    ? [
        {
          titulo: 'Uní dos barrios',
          ayuda: 'Poné una ficha de casas al lado de otra. Se van a unir los techos.',
          actual: pares,
          meta: 1,
          pieza: 'pueblo',
        },
        {
          titulo: 'Formá dos miradores',
          ayuda: 'Juntá tres barrios en una misma esquina. La torre aparece sola. Repetilo en otra esquina.',
          actual: torres,
          meta: 2,
          pieza: 'pueblo',
        },
        {
          titulo: 'Rodeá una plaza con 4 barrios',
          ayuda: 'Dejá una plaza con casas en cuatro de sus seis lados.',
          actual: plaza,
          meta: 4,
          pieza: 'soto',
        },
      ]
    : [
        {
          titulo: 'Uní cinco bosques',
          ayuda: 'Conectá cinco fichas de bosque por sus bordes.',
          actual: bosqueMayor(b),
          meta: 5,
          pieza: 'bosque',
        },
        {
          titulo: 'Hacé una plaza en la playa',
          ayuda: 'En la primera fila junto al agua, poné una plaza y rodeala con dos bosques.',
          actual: playa,
          meta: 3,
          pieza: 'soto',
        },
        {
          titulo: 'Levantá un refugio',
          ayuda: 'Junto a un bosque y un cerro, tocá el techo de una casa y fijalo en tres o cuatro pisos.',
          actual: refugio,
          meta: 3,
          pieza: 'pueblo',
        },
      ]
}
export const completo = (b: Board, z: Zona) => encargos(b, z).every((e) => e.actual >= e.meta)
