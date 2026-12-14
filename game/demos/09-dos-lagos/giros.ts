import { giroInicial, giros, orientable } from './conexiones.ts'
import { girable, siguienteRumbo } from './mixtas.ts'
import type { Partida, Pieza } from './partida.ts'

type Modo = Pick<Partida, 'trazado' | 'clasico' | 'patron'>

// En una ficha libre el jugador puede girar la maqueta sin crear una
// calle o un arroyo. El rumbo sólo existe si lo usan las reglas.
export function giroLibre(p: Modo, t: Pieza) {
  return p.trazado ? !orientable(p.patron(t)) : p.clasico || !girable(t)
}

export class Giros {
  private valores = new Map<Pieza, number>()

  clear() {
    this.valores.clear()
  }

  leer(p: Modo, t: Pieza, sugerencia?: number) {
    const libre = giroLibre(p, t)
    const mixto = !p.trazado && !libre
    const pasos = libre || mixto ? 6 : giros(p.patron(t))
    const manual = this.valores.get(t)
    const indice = manual ?? (libre ? 0 : (sugerencia ?? giroInicial(p.patron(t))))
    return { pasos, indice, mixto, rot: libre ? indice : 0, rumbo: libre ? undefined : manual }
  }

  girar(p: Modo, t: Pieza, paso: number, sugerencia?: number) {
    const { pasos, indice, mixto } = this.leer(p, t, sugerencia)
    this.valores.set(t, mixto ? siguienteRumbo(indice, paso) : (indice + paso + pasos) % pasos)
  }
}
