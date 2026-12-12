import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { axialToWorld, neighbor } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { Wave } from '../../src/shared/wfc.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { APOTHEM, R, dirOf, withStreets, type Field } from '../05-juego/terrain.ts'
import { plaza, type Plantar } from '../08-bahia/plaza.ts'
import { esBarrio, tipoDe, type Pieza } from './partida.ts'

const lados = [0, 1, 2, 3, 4, 5]
const centros = ['jardín', 'ripio', 'adoquines', 'rosetón'] as const
const pisos = ['ripio', 'adoquines', 'tablones'] as const
const orillas = ['canto', 'cordón', 'durmiente'] as const
const adornos = ['libre', 'farol', 'balizas'] as const
const ancho = [0.164, 0.202, 0.189]
const semilla = (p: Placed) => Math.imul(p.def.id + 989, 0x9e3779b1) ^ Math.imul(variante(p.def), 0x85ebca6b)

// Cada par de vecinos propone una superficie para la boca de calle.
// Resolver los dos extremos en orden canónico deja intacta la cuadra al
// crecer el barrio del otro lado. La Plaza abre adoquines y el Muelle una
// pasarela. Un Refugio favorece el ripio y el Mercado las calles de piedra.
function preferencias(tipo: Pieza) {
  if (tipo === 'soto') return [0, 1, 0]
  if (tipo === 'linde') return [0, 0, 1]
  if (tipo === 'refugio') return [10, 2, 1]
  if (tipo === 'mercado') return [1, 12, 1]
  if (tipo === 'hosteria') return [2, 5, 3]
  return [6, 5, 1]
}
function boca(a: Placed, b: Placed) {
  const ola = new Wave()
  const i = ola.add(preferencias(tipoDe(a.def)!))
  const j = ola.add(preferencias(tipoDe(b.def)!))
  ola.link(i, j, (x, y) => x === y)
  const solucion = ola.solve(semilla(a) ^ Math.imul(semilla(b), 0x27d4eb2d))
  if (!solucion) throw new Error('Los vecinos no comparten una boca de calle')
  return solucion[i]
}

// La otra ola decide la terminación de la esquina. Propaga desde la
// calzada hacia las veredas y de allí al alumbrado en el anillo de seis
// salidas. Nunca debe retroceder sobre una calle de otra Celda.
export function planCalles(p: Placed, board: Board) {
  const barrio = p.def.center === 'pueblo'
  const acceso = p.def.kind === 'soto' || p.def.kind === 'linde'
  const calles = lados.map((i) => {
    if (!barrio && !acceso) return null
    const vecino = board.get(neighbor(p.cell, i))
    const tipo = tipoDe(vecino?.def)
    if (!vecino || !tipo || !(esBarrio(tipo) || (barrio && (tipo === 'soto' || tipo === 'linde')))) return null
    return i < 3 ? boca(p, vecino) : boca(vecino, p)
  })
  const cantidad = calles.filter((v) => v !== null).length
  const ola = new Wave()
  const centro = ola.add(
    cantidad === 0 ? [1, 0, 0, 0] : [0, calles.includes(0) ? 7 : 0, calles.includes(1) ? 8 : 1, cantidad >= 3 ? 6 : 1],
  )
  const tramos = calles.map((piso) => {
    if (piso === null) return null
    const vereda = ola.add(
      [
        [7, 2, 1],
        [1, 8, 0],
        [0, 1, 9],
      ][piso],
    )
    const adorno = ola.add(cantidad > 3 ? [5, 3, 2] : [2, 5, 3])
    ola.link(centro, vereda, (c, v) => (c === 1 ? v !== 1 || piso === 1 : c !== 3 || v !== 0))
    ola.link(vereda, adorno, (v, d) => (v === 1 ? d !== 2 : d !== 1))
    return { piso, vereda, adorno }
  })
  tramos.forEach((t, i) => {
    const otro = tramos[(i + 1) % 6]
    if (t && otro) ola.link(t.adorno, otro.adorno, (a, b) => a === 0 || a !== b)
  })
  const sol = ola.solve(semilla(p))
  if (!sol) throw new Error('No se pudo resolver el cruce de calles')
  const salidas = tramos.map((t) =>
    !t
      ? null
      : {
          piso: pisos[t.piso],
          ancho: ancho[t.piso],
          vereda: orillas[sol[t.vereda]],
          adorno: adornos[sol[t.adorno]],
        },
  )
  return { centro: centros[sol[centro]], salidas }
}

type Plano = ReturnType<typeof planCalles>
type Salida = NonNullable<Plano['salidas'][number]>
type Punto = [number, number, number]
const hierro = 0x243e44,
  piedra = 0x947663,
  miel = 0xd99657,
  pino = 0x874329
const lajas = [0xc8aa8d, 0xdabe9f, 0xb79884, 0xe2cdb2]
const tablas = [0xcf9051, 0xb97941, 0xe09954, 0xd29b5b]
const ripio = [0xf1bd78, 0xe4ad6f, 0xe7b578, 0xecbb7f]
const y = 0.039

function pavimento(cx: number, cz: number) {
  const pos: number[] = [],
    rgb: number[] = []
  const color = new Color()
  function cara(c: number, a: Punto, b: Punto, d: Punto, e?: Punto) {
    color.setHex(c)
    for (const v of e ? [a, b, d, a, d, e] : [a, b, d]) {
      pos.push(...v)
      rgb.push(color.r, color.g, color.b)
    }
  }

  // En cada eje v apunta al vecino y u a la derecha. Las losas del
  // terraplén terminan a la misma altura a ambos lados de la junta.
  function eje(i: number) {
    const [dx, dz] = dirOf(i)
    const punto = (u: number, v: number, h: number): Punto => [cx + v * dx - u * dz, h, cz + v * dz + u * dx]
    function caja(c: number, u: number, v: number, h: number, r: number, s: number, alto: number) {
      const a = punto(u - r, v - s, h),
        b = punto(u + r, v - s, h),
        d = punto(u + r, v + s, h),
        e = punto(u - r, v + s, h)
      const f = punto(u - r, v - s, alto),
        g = punto(u + r, v - s, alto),
        j = punto(u + r, v + s, alto),
        k = punto(u - r, v + s, alto)
      cara(c, f, g, j, k)
      cara(c, a, b, g, f)
      cara(c, b, d, j, g)
      cara(c, d, e, k, j)
      cara(c, e, a, f, k)
    }
    function tramo(t: Salida, inicio: number) {
      const n = Math.ceil((APOTHEM - inicio) / 0.11)
      const step = (APOTHEM - inicio) / n
      const semiancho = (v: number) => 0.13 + (t.ancho - 0.13) * Math.max(0, (v - 1) / (APOTHEM - 1))
      const madera = t.piso === 'tablones'
      const adoquin = t.piso === 'adoquines'
      const orilla = t.vereda === 'cordón' ? 0xcdbaa3 : t.vereda === 'durmiente' ? pino : 0xb58862
      const marco = madera ? pino : adoquin ? piedra : 0xb48451
      for (let j = 0; j < n; j++) {
        const a = inicio + j * step,
          b = inicio + (j + 1) * step
        function banda(c: number, izq: number, der: number, h: number, margen = 0) {
          const v = a + margen,
            w = b - margen
          const r = semiancho(v),
            s = semiancho(w)
          cara(c, punto(r * izq, v, h), punto(r * der, v, h), punto(s * der, w, h), punto(s * izq, w, h))
        }
        banda(marco, -1, 1, y)
        if (j === n - 1) {
          banda(madera ? miel : adoquin ? lajas[0] : ripio[0], -0.78, 0.78, y + 0.006, 0.003)
        } else if (adoquin) {
          const corte = j % 2 ? 0.2 : -0.2
          banda(lajas[j % 4], -0.77, corte - 0.027, y + 0.006, 0.004)
          banda(lajas[(j + 1) % 4], corte + 0.027, 0.77, y + 0.006, 0.004)
        } else {
          banda((madera ? tablas : ripio)[j % 4], -0.78, 0.78, y + 0.006, madera ? 0.006 : 0)
        }
        for (const lado of [-1, 1]) {
          const l = lado === 1 ? 0.8 : -1,
            r = lado === 1 ? 1 : -0.8
          banda(j === n - 1 ? marco : orilla, l, r, y + 0.012, 0.003)
          const u = lado * semiancho(a),
            v = lado * semiancho(b)
          const p = punto(u, a, y),
            q = punto(v, b, y),
            s = punto(v, b, -0.04),
            t = punto(u, a, -0.04)
          if (lado < 0) cara(marco, p, q, s, t)
          else cara(marco, t, s, q, p)
        }
      }
      if (t.adorno === 'farol') {
        const u = 0.256,
          v = 1.568
        caja(piedra, u, v, -0.05, 0.058, 0.058, 0.094)
        caja(hierro, u, v, 0.093, 0.022, 0.022, 0.43)
        caja(hierro, u, v, 0.403, 0.067, 0.067, 0.431)
        caja(0xffbe53, u, v, 0.431, 0.055, 0.055, 0.533)
        caja(hierro, u, v, 0.533, 0.082, 0.082, 0.555)
        caja(hierro, u, v, 0.555, 0.042, 0.042, 0.605)
      } else if (t.adorno === 'balizas') {
        for (const u of [-0.238, 0.238]) {
          caja(pino, u, 1.596, -0.041, 0.033, 0.033, 0.2)
          caja(miel, u, 1.596, 0.2, 0.039, 0.039, 0.227)
        }
      }
    }
    function acceso(piedras: boolean) {
      for (let j = 0; j < 5; j++) {
        const v = 0.478 + j * 0.095
        const r = j % 2 ? 0.095 : 0.081
        caja(piedras ? lajas[j % 4] : tablas[j % 4], 0, v, -0.037, r, 0.042, 0.044)
      }
    }
    return { tramo, acceso }
  }
  function cruce(centro: Plano['centro']) {
    const roseton = centro === 'rosetón'
    const adoquin = centro === 'adoquines'
    const paleta = adoquin || roseton ? lajas : ripio
    const n = 24
    const p = (i: number, r: number, h: number): Punto => {
      const a = (i * Math.PI * 2) / n
      return [cx + r * Math.cos(a), h, cz - r * Math.sin(a)]
    }
    for (let i = 0; i < n; i++) {
      const k = i + 1
      cara(roseton ? (i % 2 ? 0x9a684c : 0xffd383) : paleta[Math.floor(i / 6)], p(i, 0.278, 0.053), p(k, 0.278, 0.053), [
        cx,
        0.053,
        cz,
      ])
      cara(paleta[i % 4], p(i, 0.382, 0.053), p(k, 0.382, 0.053), p(k, 0.278, 0.053), p(i, 0.278, 0.053))
      cara(i % 2 ? piedra : 0xc09973, p(i, 0.42, 0.052), p(k, 0.42, 0.052), p(k, 0.382, 0.053), p(i, 0.382, 0.053))
      cara(piedra, p(i, 0.424, -0.015), p(k, 0.424, -0.015), p(k, 0.42, 0.052), p(i, 0.42, 0.052))
    }
  }
  function armar() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
    g.computeVertexNormals()
    return g
  }
  return { eje, cruce, armar }
}

export function calle(p: Placed, f: Field, vecinas: Field[], ocupados: readonly number[], plantar: Plantar, board: Board) {
  const plan = planCalles(p, board)
  const piso = pavimento(f.cx, f.cz)
  const nuevos: number[] = []
  piso.cruce(plan.centro)
  for (const lado of lados) {
    if (ocupados.includes(lado)) piso.eje(lado + 0.5).acceso(plan.centro !== 'jardín' && plan.centro !== 'ripio')
    const t = plan.salidas[lado]
    if (!t) continue
    piso.eje(lado).tramo(t, 0.36)
    if (board.get(neighbor(p.cell, lado))?.def.center !== 'pueblo') nuevos.push(lado)
  }
  // Reservar también los accesos externos antes de situar los árboles,
  // faroles y canteros. Se conserva el rango de vértices de cada copa.
  const propio = withStreets(f, nuevos)
  const jardin = plaza(p, propio, [propio, ...vecinas.slice(1)], ocupados, plantar)
  const pav = piso.armar()
  if (!jardin) return pav
  const unido = mergeGeometries([jardin, pav])!
  unido.userData.arboles = jardin.userData.arboles
  jardin.dispose()
  pav.dispose()
  return unido
}

// Del lado de la Plaza o del Muelle sólo se abre el umbral de la
// calle. La longitud respeta los jardines, las alas del Centro Cívico,
// la hilera de cipreses del Lanín y el espacio de maniobra del puerto.
export function accesos(p: Placed, board: Board) {
  if (p.def.kind !== 'soto' && p.def.kind !== 'linde') return null
  const [cx, cz] = axialToWorld(p.cell.q, p.cell.r, R)
  const piso = pavimento(cx, cz)
  let abierto = false
  const inicio =
    p.def.kind === 'linde'
      ? [1.43, 1.43, 1.43]
      : [
          [1.48, 1.4, 1.45],
          [1.615, 1.36, 1.51],
          [1.608, 1.57, 1.47],
        ][variante(p.def)]
  for (const i of lados) {
    const vecino = board.get(neighbor(p.cell, i))
    if (vecino?.def.center !== 'pueblo') continue
    const material = boca(p, vecino)
    const v = inicio[i === 0 || i === 3 ? 0 : i < 3 ? 1 : 2]
    piso.eje(i).tramo({ piso: pisos[material], ancho: ancho[material], vereda: 'cordón', adorno: 'libre' }, v)
    abierto = true
  }
  return abierto ? piso.armar() : null
}
