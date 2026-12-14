import { BufferGeometry, Color, Float32BufferAttribute, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Wave } from '../../src/shared/wfc.ts'
import { createRng } from '../../src/shared/random.ts'
import type { Board } from '../05-juego/rules.ts'
import { APOTHEM } from '../05-juego/terrain.ts'
import { esSitio, id, tipoDe, vecinas, type Pieza } from './partida.ts'
import { senderos, urbano } from './calles.ts'
import { patronDe } from './conexiones.ts'
import { faro } from './faro.ts'
import { termas } from './termas.ts'
import { chacra } from './chacra.ts'

type Sitio = 'termas' | 'chacra' | 'faro'
export type Plano = {
  tipo: Sitio
  entrada: number
  entradaLibre: boolean
  modo: number
  color: number
  bordes: number[]
  semilla: number
}
const afinidades: Record<Sitio, Pieza[]> = {
  faro: ['hosteria', 'linde', 'lago'],
  termas: ['refugio', 'monte', 'bosque'],
  chacra: ['mercado', 'pueblo', 'bosque'],
}
const ejes = [0, 1, 2, 3, 4, 5]
const angulo = (i: number) => (i * Math.PI) / 3

// Resolver cada conjunto contiguo por separado mantiene quietas las regiones
// lejanas. La orientación decide qué borde necesita camino. En una medianera
// ese camino obliga a la otra Celda a abrir paso aunque mire hacia otro lado.
export function resolverParajes(board: Board) {
  const salida = new Map<string, Plano>()
  const restantes = new Set(
    [...board.cells]
      .filter(([, p]) => esSitio(tipoDe(p.def)))
      .map(([k]) => k)
      .sort(),
  )
  for (const inicio of restantes) {
    const grupo = [inicio]
    restantes.delete(inicio)
    for (const k of grupo) {
      for (const c of vecinas(board.cells.get(k)!.cell)) {
        const otra = id(c)
        if (restantes.delete(otra)) grupo.push(otra)
      }
    }
    const ola = new Wave()
    let seed = 0x7a11b
    const lotes = grupo.map((k) => {
      const { cell, def, rot } = board.cells.get(k)!
      const tipo = tipoDe(def) as Sitio
      const semilla = def.id
      seed = Math.imul(seed ^ semilla, 0x9e3779b1)
      const cerca = vecinas(cell)
      // Una Casa con patrón no abre otra calle de manera automática hacia el
      // Paraje. En sus lindes conservamos el pequeño jardín del acceso libre.
      const tipos = cerca.map((c) => {
        const otra = board.get(c)
        const tipo = tipoDe(otra?.def)
        return otra && tipo === 'pueblo' && patronDe(otra) !== undefined ? undefined : tipo
      })
      const preferidos = afinidades[tipo]
      const elegido = preferidos.find((t) => urbano(t) && tipos.includes(t))
      const conCalle = tipos.some(urbano)
      const preferido = preferidos.find((t) => tipos.includes(t))
      const entrada = ola.add(
        tipos.map((t) => {
          if (elegido) return Number(t === elegido)
          if (conCalle) return Number(urbano(t))
          return preferido ? Number(t === preferido) : esSitio(t) ? 6 : 1
        }),
      )
      // Un faro expuesto sale sobre roca, las termas junto al cerro
      // admiten cascada y la chacra junto al bosque favorece frutales.
      const pesos =
        tipo === 'faro'
          ? tipos.filter((t) => t === 'lago').length > 1
            ? [1, 1, 12]
            : tipos.includes('linde')
              ? [1, 10, 1]
              : [9, 3, 2]
          : tipo === 'termas'
            ? tipos.includes('monte')
              ? [3, 1, 9]
              : tipos.includes('refugio')
                ? [2, 9, 2]
                : [8, 2, 1]
            : tipos.includes('bosque')
              ? [2, 1, 10]
              : tipos.includes('monte')
                ? [2, 10, 1]
                : [8, 3, 2]
      const modo = ola.add(pesos)
      const color = ola.add([6, 4, 3])
      ola.link(modo, color, (m, c) => m !== 0 || c !== 2)
      // 0 mata baja, 1 paso, 2 pedregal, 3 flores, 4 cerco.
      const bordes = tipos.map((t, i) => {
        const p = ola.add(
          urbano(t)
            ? [0, 1, 0, 0, 0]
            : t === 'lago'
              ? [1, 2, 9, 0, 0]
              : t === 'monte'
                ? [3, 2, 7, 1, 0]
                : t === 'bosque'
                  ? [8, 2, 1, 4, 1]
                  : [4, 2, 2, 4, 4],
        )
        // Nadie dibuja la segunda mitad de un camino en un lago o un
        // baldío. Allí sólo puede haber un corto acceso al frente.
        ola.link(entrada, p, (lado, b) => (lado === i ? b === 1 : b !== 1 || urbano(t) || esSitio(t)))
        ola.link(modo, p, (m, b) => b === 1 || b === 0 || ((m !== 2 || b !== 4) && (m !== 1 || b !== 2)))
        return p
      })
      bordes.forEach((p, i) => ola.link(p, bordes[(i + 1) % 6], (a, b) => a !== 3 || b !== 3))
      return { k, tipo, entrada, modo, color, bordes, semilla, cerca, tipos, rot }
    })
    const porClave = new Map(lotes.map((p) => [p.k, p]))
    for (const p of lotes)
      for (const i of [0, 1, 2]) {
        const otra = porClave.get(id(p.cerca[i]))
        if (!otra) continue
        ola.link(p.bordes[i], otra.bordes[i + 3], (a, b) => a === b)
        if (p.tipo === otra.tipo) ola.link(p.modo, otra.modo, (a, b) => a !== 1 || b !== 1)
      }
    const solucion = ola.solve(seed)
    if (!solucion) throw new Error('Parajes sin solución')
    // El giro se mide desde la entrada que eligió el entorno. Los caminos
    // existentes pasan a ser secundarios. Una entrada que daba al campo
    // se vuelve a cerrar y el nuevo paso se abre en ambos lados de la junta.
    for (const p of lotes) {
      if (!p.rot) continue
      const antes = solucion[p.entrada]
      const frente = (antes + p.rot) % 6
      if (!urbano(p.tipos[antes]) && !esSitio(p.tipos[antes])) solucion[p.bordes[antes]] = 0
      solucion[p.entrada] = frente
      solucion[p.bordes[frente]] = 1
      const otro = porClave.get(id(p.cerca[frente]))
      if (otro) solucion[otro.bordes[(frente + 3) % 6]] = 1
    }
    for (const p of lotes) {
      const frente = p.tipos[solucion[p.entrada]]
      salida.set(p.k, {
        tipo: p.tipo,
        modo: solucion[p.modo],
        color: solucion[p.color],
        entrada: solucion[p.entrada],
        entradaLibre: !urbano(frente) && !esSitio(frente),
        bordes: p.bordes.map((n) => solucion[n]),
        semilla: p.semilla,
      })
    }
  }
  return salida
}

// Fajas en coordenadas locales, entre el edificio central y los lados del hexágono.
function jardin(p: Plano) {
  const rgb: number[] = [],
    xyz: number[] = []
  const rng = createRng(p.semilla)
  const tint = new Color()
  const paseo = p.bordes.filter((b) => b === 1).length > 1
  type V = [number, number, number]
  for (const i of ejes) {
    const borde = p.bordes[i],
      cs = Math.cos(angulo(i)),
      sn = Math.sin(angulo(i))
    function punto(u: number, y: number, v: number): V {
      return [v * cs + u * sn, y, u * cs - v * sn]
    }
    function cara(c: number, ...puntos: V[]) {
      tint.setHex(c)
      for (const a of puntos) {
        xyz.push(...a)
        rgb.push(tint.r, tint.g, tint.b)
      }
    }
    function banda(c: number, h: number, u: number, ancho: number, v: number, d: number) {
      const a = punto(u - ancho, h, v),
        b = punto(u + ancho, h, v),
        e = punto(u + ancho, h, v + d),
        f = punto(u - ancho, h, v + d)
      cara(c, a, b, e, a, e, f)
    }
    function piedra(c: number, u: number, h: number, v: number, r: number, alto: number) {
      const cima = punto(u, h + alto, v)
      const radio = Math.min(r, APOTHEM - v - 0.006)
      const base = ejes.map((j) => punto(u + Math.sin(angulo(j)) * radio, h, v + Math.cos(angulo(j)) * radio))
      for (const j of ejes) cara(c, base[j], base[(j + 1) % 6], cima)
    }
    if (borde === 4) {
      for (const u of [-0.52, 0, 0.52]) piedra(0x633e2a, u, -0.03, 1.588, 0.071, 0.36)
      for (const y of [0.11, 0.19]) {
        const a = punto(-0.55, y, 1.588),
          b = punto(0.55, y, 1.588),
          e = punto(0.55, y + 0.053, 1.588),
          f = punto(-0.55, y + 0.053, 1.588)
        cara(0x965529, a, b, e, a, e, f)
        banda(0xe6ac65, y + 0.053, 0, 0.55, 1.565, 0.046)
      }
    }
    for (let j = 0; j < 9; j++) {
      const u = -0.72 + j * 0.18 + 0.06 * rng(),
        v = paseo ? 1.584 + rng() * 0.016 : 1.44 + rng() * 0.14
      if (borde === 1 && Math.abs(u) < 0.29) continue
      if (borde === 2) piedra(rng.pick([0x6b6262, 0x9f9685, 0xbea38b]), u, -0.01, v, 0.08 + rng() * 0.08, 0.08 + rng() * 0.18)
      else if (borde === 3) {
        const h = 0.16 + rng() * 0.22
        piedra(0x548441, u, 0, v, 0.067, h)
        piedra(rng.pick([0xce68b5, 0xfabf42, 0x864fbb, 0xffedb6]), u, h * 0.74, v, 0.065, 0.14)
      } else if (rng.chance(0.64))
        piedra(rng.pick([0x467034, 0x64873a, 0x98aa47]), u, -0.02, v, 0.08 + rng() * 0.067, 0.14 + rng() * 0.19)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  g.computeVertexNormals()
  return g
}

export function construirParaje(p: Plano) {
  const g = { faro, termas, chacra }[p.tipo](p.modo, p.color)
  const giro = Math.PI / 2 + angulo(p.entrada)
  const axis = new Vector3(0, 1, 0)
  g.rotateY(giro)
  const exterior = jardin(p)
  const pasos = senderos(p.bordes, p.entrada, p.entradaLibre)
  const conjunto = mergeGeometries([g, exterior, pasos])!
  conjunto.userData.chimneys = (g.userData.chimneys ?? []).map((v: number[]) =>
    new Vector3().fromArray(v).applyAxisAngle(axis, giro).toArray(),
  )
  g.dispose()
  exterior.dispose()
  pasos.dispose()
  return conjunto
}
