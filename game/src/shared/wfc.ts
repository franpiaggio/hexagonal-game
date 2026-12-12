import { createRng } from './random.ts'

type Arc = { to: number; support: number[] }
type Node = { options: number; weights: number[]; links: Arc[] }
const bitIndex = (bit: number) => 31 - Math.clz32(bit)

// WFC sobre un grafo, con un bit por alternativa. No todas las variables
// necesitan el mismo catálogo (por ejemplo, un piso y una cubierta).
export class Wave {
  private nodes: Node[] = []

  add(weights: readonly number[]) {
    if (weights.length > 30 || weights.some((w) => w < 0 || !Number.isFinite(w))) throw new RangeError('Dominio o peso inválido')
    const options = weights.reduce((bits, w, i) => (w ? bits | (1 << i) : bits), 0)
    return this.nodes.push({ options, weights: [...weights], links: [] }) - 1
  }

  // Compilar una regla direccional y su transpuesta. Un techo elegido
  // primero también restringe la casa que puede tener debajo.
  link(from: number, to: number, compatible: (a: number, b: number) => boolean) {
    const a = this.nodes[from],
      b = this.nodes[to]
    if (!a || !b) throw new RangeError('Nodo desconocido')
    if (from === to) {
      a.weights.forEach((_, i) => {
        if (!compatible(i, i)) a.options &= ~(1 << i)
      })
      return
    }
    const ab = a.weights.map(() => 0),
      ba = b.weights.map(() => 0)
    for (let i = 0; i < ab.length; i++)
      for (let j = 0; j < ba.length; j++)
        if (compatible(i, j)) {
          ab[i] |= 1 << j
          ba[j] |= 1 << i
        }
    a.links.push({ to, support: ab })
    b.links.push({ to: from, support: ba })
  }

  private propagate(domains: number[], pending: number[]) {
    while (pending.length) {
      const from = pending.pop()!
      if (!domains[from]) return false
      for (const { to, support } of this.nodes[from].links) {
        let allowed = 0
        for (let bits = domains[from]; bits; bits &= bits - 1) allowed |= support[bitIndex(bits & -bits)]
        const next = allowed & domains[to]
        if (!next) return false
        if (next !== domains[to]) {
          domains[to] = next
          pending.push(to)
        }
      }
    }
    return true
  }

  solve(seed: number): number[] | null {
    const rng = createRng(seed)
    const initial = this.nodes.map((n) => n.options)
    if (
      !this.propagate(
        initial,
        initial.map((_, i) => i),
      )
    )
      return null
    const search = (domains: number[]): number[] | null => {
      let chosen = -1,
        min = Infinity
      for (let i = 0; i < domains.length; i++) {
        const mask = domains[i]
        if ((mask & (mask - 1)) === 0) continue
        let total = 0,
          logSum = 0
        for (let bits = mask; bits; bits &= bits - 1) {
          const w = this.nodes[i].weights[bitIndex(bits & -bits)]
          total += w
          logSum += w * Math.log(w)
        }
        // Entropía de Shannon con un desempate reproducible.
        const entropy = Math.log(total) - logSum / total + rng() * 1e-8
        if (entropy < min) {
          chosen = i
          min = entropy
        }
      }
      if (chosen < 0) return domains.map(bitIndex)
      // Cada bifurcación conserva los dominios antes del colapso. Si una
      // cadena se contradice, se prueba la siguiente opción sin reiniciar.
      const choices: number[] = [],
        weights: number[] = []
      for (let bits = domains[chosen]; bits; bits &= bits - 1) {
        const bit = bits & -bits
        choices.push(bit)
        weights.push(this.nodes[chosen].weights[bitIndex(bit)])
      }
      while (choices.length) {
        const bit = rng.weighted(choices, weights)
        const copy = domains.slice()
        copy[chosen] = bit
        if (this.propagate(copy, [chosen])) {
          const solution = search(copy)
          if (solution) return solution
        }
        const index = choices.indexOf(bit)
        choices.splice(index, 1)
        weights.splice(index, 1)
      }
      return null
    }
    return search(initial)
  }
}
