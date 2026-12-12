import { variante } from './variante.ts'
import type { Placed } from '../../demos/05-juego/rules.ts'
import { type Field, APOTHEM, WATER_LEVEL, fieldOf, sampleAt, sampleOwn, toBoard, withStreets } from '../../demos/05-juego/terrain.ts'
import { createRng } from './random.ts'
import { Wave } from './wfc.ts'

const formas = ['cabana', 'hosteria', 'capilla', 'galpon', 'refugio'] as const
const techos = ['dosAguas', 'cruzado', 'unaAgua', 'torre'] as const
const anexos = ['nada', 'alaIzq', 'alaDer', 'patio', 'galeria'] as const
export type Casa = {
  x: number
  y: number
  z: number
  angle: number
  scale: number
  radius: number
  forma: (typeof formas)[number]
  pisos: 1 | 2 | 3
  techo: (typeof techos)[number]
  anexo: (typeof anexos)[number]
  paleta: 0 | 1 | 2 | 3 | 4
}
type Estilo = 'valle' | 'atlas'
type Lote = { x: number; z: number; angle: number; libre: number; costa: boolean; calle: boolean; sector: number }
const step = Math.PI / 3
const pie = { valle: [0.535, 0.655], atlas: [0.44, 0.55] } as const

// Tres solares iniciales y espacio para crecer entre las salidas de la
// plaza. En una caleta también hay dos solares angostos a orillas del lago.
// Su marco local permite girar toda la construcción con la ficha.
function lotes(p: Placed, own: Field, seed: number) {
  const rng = createRng(seed)
  const plots: Lote[] = []
  const water = p.def.edges.filter((e) => e === 'lago').length
  const first = Math.max(0, p.def.edges.indexOf('lago'))
  const dry = [0, 1, 2, 3, 4, 5].filter((k) => p.def.edges[k] !== 'lago' && p.def.edges[(k + 1) % 6] !== 'lago')
  const candidates = rng.shuffle(dry).map((k) => ({ sector: k, deg: 60 * k + 30, coast: false }))
  if (water) {
    candidates.push(
      { sector: (first + water - 1) % 6, deg: (first + water) * 60 - 10, coast: true },
      { sector: (first + 5) % 6, deg: first * 60 - 50, coast: true },
    )
  }
  // Tener en cuenta la calle posible antes de que se agregue el vecino.
  // Las casas principales quedan entre dos calles, incluso en un cruce.
  const intrinsic = fieldOf(p)
  const reserve = withStreets(
    intrinsic,
    p.def.edges.flatMap((e, k) => (e === 'pradera' ? [(k + p.rot) % 6] : [])),
  )
  for (const { sector, deg, coast } of candidates) {
    let best: Lote | undefined
    let score = -Infinity
    const base = 1.11 + rng() * 0.11
    const facing = (rng() - 0.5) * 0.26
    for (const offset of [0, -4, 4, -8, 8]) {
      const a = ((deg + offset) * Math.PI) / 180
      for (const r of [base, 1.257, 1.327]) {
        const dx = r * Math.cos(a),
          dz = -r * Math.sin(a)
        const [x, z] = toBoard(own, dx, dz)
        const s = sampleOwn(coast ? intrinsic : reserve, x, z)
        const rim = APOTHEM - Math.max(Math.abs(dx), 0.5 * Math.abs(dx) + 0.866025404 * Math.abs(dz))
        const libre = Math.min(
          rim - 0.01,
          s.road - 0.008,
          s.water - 0.05,
          s.plaza - 0.015,
          ...plots.map((t) => Math.hypot(x - t.x, z - t.z) - t.libre - 0.01),
        )
        const quality = libre - 0.21 * (r - base) - 0.002 * Math.abs(offset)
        if (libre < 0.295 || quality <= score) continue
        best = {
          x,
          z,
          libre,
          angle: own.rot * step + a - Math.PI / 2 + facing,
          sector,
          costa: coast || s.water < 0.84,
          calle: p.def.edges[sector] === 'camino' || p.def.edges[(sector + 1) % 6] === 'camino',
        }
        score = quality
      }
    }
    if (best) plots.push(best)
  }
  return plots
}

// Cinco dominios acoplados por solar. El orden de construcción no dicta
// el de resolución. Un terreno estrecho puede definir primero el anexo,
// un campanario puede obligar a bajar las construcciones de al lado.
function plan(plots: Lote[], seed: number, crossing: boolean, style: Estilo) {
  const wave = new Wave()
  const [simple, wide] = pie[style]
  const homes = plots.map(({ costa, calle, libre }, i) => {
    const room = libre / wide > 0.69
    const landmark = crossing && i === 0
    const shape = wave.add(
      landmark ? [0, 0, 1, 0, 0] : [5, calle ? 4 : 2.5, costa || i === 0 ? 0 : 1.4, i === 0 ? 0 : costa ? 4 : 1.4, costa ? 3 : 2.6],
    )
    const floors = wave.add([5, calle ? 5 : 3, libre / simple > 0.78 ? 1.8 : 0])
    const roof = wave.add([5, 3, 2, 1])
    const wing = wave.add(room ? [3, 2, 2, costa ? 4 : 1.5, calle ? 4 : 2.5] : [1])
    const paint = wave.add([4, 3, 1.6, 1.4, 2.8])
    wave.link(shape, floors, (s, h) => {
      switch (formas[s]) {
        case 'hosteria':
          return h >= 1
        case 'cabana':
          return h < 2
        default:
          return h === 0
      }
    })
    wave.link(shape, roof, (s, r) => {
      switch (formas[s]) {
        case 'capilla':
          return techos[r] === 'torre'
        case 'galpon':
          return techos[r] === 'unaAgua' || techos[r] === 'dosAguas'
        case 'refugio':
          return techos[r] === 'dosAguas'
        default:
          return techos[r] === 'dosAguas' || techos[r] === 'cruzado'
      }
    })
    wave.link(shape, wing, (s, w) => {
      switch (formas[s]) {
        case 'capilla':
          return w === 0
        case 'refugio':
          return w === 0 || w >= 3
        case 'galpon':
          return w !== 4
        default:
          return true
      }
    })
    wave.link(roof, wing, (r, w) => techos[r] !== 'cruzado' || w === 1 || w === 2)
    wave.link(floors, wing, (h, w) => h !== 2 || anexos[w] !== 'patio')
    wave.link(shape, paint, (s, c) => formas[s] !== 'capilla' || c === 0 || c === 4)
    return { shape, floors, roof, wing, paint }
  })

  for (let i = 0; i < plots.length; i++)
    for (let j = i + 1; j < plots.length; j++) {
      const a = homes[i],
        b = homes[j]
      const gap = (plots[j].sector - plots[i].sector + 6) % 6
      const near = gap === 1 || gap === 5
      // Una sola capilla y una sola hostería por plaza. Las fachadas
      // contiguas no repiten color ni enfrentan dos alas en el mismo paso.
      wave.link(a.shape, b.shape, (u, v) => u !== v || (!near && formas[u] !== 'capilla' && formas[u] !== 'hosteria'))
      if (!near) continue
      wave.link(a.paint, b.paint, (u, v) => u !== v)
      wave.link(a.floors, b.floors, (u, v) => Math.abs(u - v) <= 1)
      wave.link(a.wing, b.wing, (u, v) => {
        if (u === v && u !== 0) return false
        // La fachada mira al centro. El lado izquierdo da al ángulo creciente.
        return gap === 1 ? !(u === 1 && v === 2) : !(u === 2 && v === 1)
      })
      wave.link(a.roof, b.roof, (u, v) => u !== v || techos[u] === 'dosAguas')
    }
  const solved = wave.solve(seed ^ 0xc0557a)
  if (!solved) throw new Error('No hay una configuración de barrio compatible')
  return homes.map((h) => ({
    forma: formas[solved[h.shape]],
    pisos: (1 + solved[h.floors]) as Casa['pisos'],
    techo: techos[solved[h.roof]],
    anexo: anexos[solved[h.wing]],
    paleta: solved[h.paint] as Casa['paleta'],
  }))
}

// El borde del lago se funde con los vecinos. El campo de costa en el
// centro solo aproxima la distancia real. Comprobar la huella final también
// evita invadir una calle recién conectada a través de la orilla.
function cabe(fields: Field[], x: number, z: number, radius: number) {
  for (let k = 0; k < 32; k++) {
    const a = (k * Math.PI) / 16
    const s = sampleAt(fields, x + Math.cos(a) * radius, z + Math.sin(a) * radius)
    if (s.water < 0.012 || s.h < WATER_LEVEL + 0.005 || s.road < 0.005) return false
  }
  return true
}

export function barrio(p: Placed, own: Field, fields: Field[], level: number, style: Estilo): Casa[] {
  if (p.def.center !== 'pueblo') return []
  // Una misma Semilla para mano, fantasma, ficha colocada y deshacer.
  // La ola abarca también las obras futuras. Al crecer, solo se habilitan
  // nuevos solares del plan, sin volver a sortear los anteriores.
  const seed = Math.imul(p.def.id + 1697, 0x9e3779b1) ^ Math.imul(variante(p.def), 0x85ebca6b) ^ (p.def.kind === 'caleta' ? 617 : 516)
  const plots = lotes(p, own, seed)
  const homes = plan(plots, seed, p.def.kind === 'cruce', style)
  const n = level <= 1 ? 3 : level === 2 ? 4 : 6
  const result: Casa[] = []
  for (const [i, { x, z, angle, libre }] of plots.entries()) {
    if (result.length >= n) break
    const home = homes[i]
    const r = pie[style][home.anexo === 'nada' ? 0 : 1]
    const s = sampleAt(fields, x, z)
    if (s.water < 0.04 || s.road < 0.04 || s.h < WATER_LEVEL) continue
    let radius = Math.min(libre, r * (style === 'atlas' ? 1.12 : 1.015))
    while (radius > 0.21 && !cabe(fields, x, z, radius)) radius *= 0.92
    if (radius <= 0.21) continue
    result.push({ ...home, x, z, y: s.h, angle, scale: radius / r, radius })
  }
  return result
}
