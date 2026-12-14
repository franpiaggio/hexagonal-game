import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { axialToWorld, neighbor } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { Wave } from '../../src/shared/wfc.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { APOTHEM, R, dirOf, type Curve, type Field } from '../05-juego/terrain.ts'
import { plaza, type Plantar } from '../08-bahia/plaza.ts'
import { esBarrio, esSitio, tipoDe, type Pieza } from './partida.ts'
import { patronDe, redDe, salidasDe, uneCamino } from './conexiones.ts'

const lados = [0, 1, 2, 3, 4, 5]
const centros = ['jardín', 'ripio', 'adoquines', 'rosetón'] as const
const pisos = ['ripio', 'adoquines', 'tablones', 'sendero'] as const
const orillas = ['canto', 'cordón', 'durmiente'] as const
const adornos = ['libre', 'farol', 'balizas'] as const
const ancho = [0.164, 0.202, 0.189, 0.136]
const sendero = pisos.indexOf('sendero')
export const urbano = (t?: Pieza) => !!t && (esBarrio(t) || t === 'soto' || t === 'linde')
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
  const origen = tipoDe(p.def)
  const fija = origen === 'pueblo' && patronDe(p) !== undefined
  const caminos = origen && redDe(origen) === 'camino' ? salidasDe(p) : []
  const salidasLibres = new Set<number>()
  const sinPaso = new Set<number>()
  const calles = lados.map((i) => {
    const vecino = board.get(neighbor(p.cell, i))
    const tipo = tipoDe(vecino?.def)
    // Las bocas vienen impresas en la ficha. Una salida libre conserva
    // el ripio hasta el borde. Una bloqueada se remata con una tranquera.
    if (caminos.includes(i) && (!vecino || !uneCamino(p, vecino, i))) {
      if (vecino) sinPaso.add(i)
      else salidasLibres.add(i)
      return 0
    }
    if (!vecino || !tipo || !origen) return null
    if (fija || (tipo === 'pueblo' && patronDe(vecino) !== undefined)) {
      if (!uneCamino(p, vecino, i)) return null
    }
    // El paso del Cerro y los caminos de la Pradera son siempre de ripio.
    if ((!urbano(origen) || !urbano(tipo)) && uneCamino(p, vecino, i)) return 0
    // El sendero rural se conoce por los dos tipos. La resolución de
    // los Parajes puede elegir libremente la fachada sin cortar el paso.
    if ((urbano(origen) && esSitio(tipo)) || (esSitio(origen) && urbano(tipo))) return sendero
    if (!urbano(origen) || !urbano(tipo)) return null
    if (!esBarrio(origen) && !esBarrio(tipo) && origen !== tipo) return sendero
    return i < 3 ? boca(p, vecino) : boca(vecino, p)
  })
  const cantidad = calles.filter((v) => v !== null).length
  const ola = new Wave()
  const centro = ola.add(
    (origen === 'pradera' || origen === 'monte') && cantidad
      ? [0, 1, 0, 0]
      : cantidad === 0
        ? [1, 0, 0, 0]
        : [0, calles.includes(0) || calles.includes(sendero) ? 7 : 0, calles.includes(1) ? 8 : 1, cantidad >= 3 ? 6 : 0],
  )
  const tramos = calles.map((piso, i) => {
    if (piso === null) return null
    const vereda = ola.add(
      [
        [7, 2, 1],
        [1, 8, 0],
        [0, 1, 9],
        [1, 0, 0],
      ][piso],
    )
    const adorno = ola.add(
      piso === sendero || sinPaso.has(i) || origen === 'pradera' || origen === 'monte'
        ? [1, 0, 0]
        : cantidad > 3
          ? [6, 2, 1]
          : [3, 4, 2],
    )
    ola.link(centro, vereda, (c, v) => piso === sendero || (c === 1 ? v !== 1 || piso === 1 : c !== 3 || v !== 0))
    ola.link(vereda, adorno, (v, d) => (v === 1 ? d !== 2 : d !== 1))
    return { piso, vereda, adorno }
  })
  tramos.forEach((t, i) => {
    const otro = tramos[(i + 1) % 6]
    if (t && otro) ola.link(t.adorno, otro.adorno, (a, b) => a === 0 || a !== b)
  })
  const sol = ola.solve(semilla(p))
  if (!sol) throw new Error('No se pudo resolver el cruce de calles')
  const segmentos = tramos.map((t) =>
    !t
      ? null
      : {
          piso: pisos[t.piso],
          ancho: ancho[t.piso],
          vereda: orillas[sol[t.vereda]],
          adorno: adornos[sol[t.adorno]],
        },
  )
  // Sólo salidas cuenta para el grafo de calles efectivamente unidas.
  const salidas = segmentos.map((t, i) => (sinPaso.has(i) || salidasLibres.has(i) ? null : t))
  return { centro: centros[sol[centro]], salidas, segmentos, sinPaso }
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
    function tramo(t: Salida, inicio: number, desvio = 0, fin = APOTHEM) {
      const rural = t.piso === 'sendero'
      const n = Math.ceil((fin - inicio) / (rural ? 0.14 : 0.11))
      const step = (fin - inicio) / n
      // De la plaza principal al embarcadero se lee una calle más ancha.
      // El sendero de tierra serpentea y vuelve a la normal antes de la junta.
      const media = rural ? 0.105 : t.piso === 'ripio' ? 0.132 : 0.145
      const semiancho = (v: number) => media + (t.ancho - media) * Math.max(0, (v - 1) / (APOTHEM - 1))
      const centro = (v: number) => {
        if ((!rural && !desvio) || v === fin) return 0
        const fase = (Math.PI * (v - inicio)) / (fin - inicio)
        const sin = Math.sin(fase)
        return sin * (desvio * sin + (rural ? 0.023 * Math.sin(2 * fase) : 0))
      }
      const madera = t.piso === 'tablones'
      const adoquin = t.piso === 'adoquines'
      const orilla = t.vereda === 'cordón' ? 0xcdbaa3 : t.vereda === 'durmiente' ? pino : 0xb58862
      const marco = madera ? pino : adoquin ? piedra : rural ? 0xb97f4a : 0xb48451
      for (let j = 0; j < n; j++) {
        const a = inicio + j * step,
          b = j + 1 === n ? fin : inicio + (j + 1) * step
        function banda(c: number, izq: number, der: number, h: number, margen = 0) {
          const v = a + margen,
            w = b - margen
          const r = semiancho(v),
            s = semiancho(w)
          const u = centro(v)
          const z = centro(w)
          cara(c, punto(u + r * izq, v, h), punto(u + r * der, v, h), punto(z + s * der, w, h), punto(z + s * izq, w, h))
        }
        banda(marco, -1, 1, y)
        if (rural) {
          banda(ripio[(n - j - 1) % 4], -0.86, 0.86, y + 0.005)
        } else if (j === n - 1) {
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
          if (!rural) banda(j === n - 1 ? marco : orilla, l, r, y + 0.012, 0.003)
          const u = centro(a) + lado * semiancho(a),
            v = centro(b) + lado * semiancho(b)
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
    function acceso(piedras: boolean, recta: boolean) {
      for (let j = recta ? -2 : 0; j < 5; j++) {
        const v = 0.478 + j * 0.095
        const r = j % 2 ? 0.095 : 0.081
        caja((piedras ? lajas : tablas)[(j + 4) % 4], 0, v, -0.037, r, 0.042, 0.044)
      }
    }
    function travesia(adoquin: boolean) {
      // Dos calles enfrentadas atraviesan la manzana sin otra rotonda.
      const tonos = adoquin ? lajas : ripio
      caja(adoquin ? piedra : 0xad8054, 0, 0, -0.015, 0.168, 0.409, 0.048)
      for (let j = -3; j <= 3; j++) caja(tonos[(j + 3) % 4], 0, 0.116 * j, 0.047, 0.137, 0.055, 0.055)
    }
    function tranquera() {
      const v = APOTHEM - 0.251
      for (const u of [-0.176, 0.176]) {
        caja(pino, u, v, -0.058, 0.028, 0.033, 0.23)
        caja(0xe1b27d, u, v, 0.23, 0.032, 0.037, 0.249)
      }
      for (const h of [0.087, 0.162]) caja(0xbc7641, 0, v - 0.025, h, 0.166, 0.014, h + 0.032)
      cara(
        0xe4aa70,
        punto(-0.15, v - 0.04, 0.087),
        punto(0.15, v - 0.04, 0.162),
        punto(0.15, v - 0.04, 0.194),
        punto(-0.15, v - 0.04, 0.119),
      )
    }
    return { tramo, acceso, travesia, tranquera }
  }
  // Curva tangente a ambos tramos. Sólo redondeamos el codo del
  // centro para conservar las fachadas y los árboles entre las salidas.
  function curva(a: number, b: number) {
    const [ax, az] = dirOf(a),
      [bx, bz] = dirOf(b)
    const largo = 0.444
    function pt(t: number, u: number, h: number): Punto {
      const s = 1 - t
      const vx = t * bx - s * ax,
        vz = t * bz - s * az
      const r = u / Math.hypot(vx, vz)
      return [cx + largo * (s * s * ax + t * t * bx) - vz * r, h, cz + largo * (s * s * az + t * t * bz) + vx * r]
    }
    for (let j = 0; j < 10; j++) {
      const s = j / 10,
        t = (j + 1) / 10
      cara(0xb48451, pt(s, -0.135, y), pt(s, 0.135, y), pt(t, 0.135, y), pt(t, -0.135, y))
      cara(ripio[j % 4], pt(s, -0.109, y + 0.006), pt(s, 0.109, y + 0.006), pt(t, 0.109, y + 0.006), pt(t, -0.109, y + 0.006))
    }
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
  // El tramo más corto de paseo que reúne las bocas. Se omite el
  // intervalo libre más largo para dejar respirar el jardín trasero.
  function paseo(abiertas: number[], muelle: boolean) {
    if (abiertas.length < 2) return
    let primero = 0,
      hueco = 0
    for (let i = 0; i < abiertas.length; i++) {
      const siguiente = abiertas[(i + 1) % abiertas.length]
      const salto = (siguiente + 6 - abiertas[i]) % 6
      if (salto > hueco) {
        primero = siguiente
        hueco = salto
      }
    }
    const radio = muelle ? 1.522 : 1.408
    const divisiones = muelle ? 15 : 10
    const ancho = muelle ? 0.112 : 0.092
    const p = (j: number, r: number, h: number): Punto => {
      const a = ((primero + j / divisiones) * Math.PI) / 3
      const d = radio + r + (muelle ? 0 : 0.025 * Math.sin(6 * a))
      return [cx + d * Math.cos(a), h, cz - d * Math.sin(a)]
    }
    for (let i = 0; i < (6 - hueco) * divisiones; i++) {
      const j = i + 1
      const m = muelle ? 0.032 : 0
      const r = ancho * 0.83
      const color = (muelle ? tablas : ripio)[i % 4]
      cara(muelle ? pino : 0xb97f4a, p(i, -ancho, 0.033), p(i, ancho, 0.033), p(j, ancho, 0.033), p(j, -ancho, 0.033))
      cara(color, p(i + m, -r, 0.037), p(i + m, r, 0.037), p(j - m, r, 0.037), p(j - m, -r, 0.037))
    }
  }
  function armar() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
    g.computeVertexNormals()
    return g
  }
  return { eje, cruce, paseo, curva, armar }
}

function pavimentar(p: Placed, board: Board, ocupados: readonly number[], cx: number, cz: number) {
  const plan = planCalles(p, board)
  const piso = pavimento(cx, cz)
  const abiertas = lados.filter((i) => plan.segmentos[i])
  const recta = abiertas.length === 2 && abiertas[1] === abiertas[0] + 3
  const patron = patronDe(p)
  const curva = patron === 'curva' && abiertas.length === 2
  if (recta) piso.eje(abiertas[0]).travesia(plan.centro === 'adoquines')
  else if (curva) piso.curva(abiertas[0], abiertas[1])
  else if (abiertas.length || patron === undefined) piso.cruce(plan.centro)
  for (const lado of lados) {
    if (ocupados.includes(lado) && patron === undefined)
      piso.eje(lado + 0.5).acceso(plan.centro !== 'jardín' && plan.centro !== 'ripio', recta)
    const t = plan.segmentos[lado]
    if (!t) continue
    const eje = piso.eje(lado)
    const cerrada = plan.sinPaso.has(lado)
    eje.tramo(t, curva ? 0.444 : 0.36, 0, cerrada ? APOTHEM - 0.25 : APOTHEM)
    if (cerrada) eje.tranquera()
  }
  return { abiertas, piso }
}

// Las Praderas y las Casas comparten material, ancho y cota de calzada.
export function caminoRural(p: Placed, board: Board) {
  if (!salidasDe(p).length) return null
  const [cx, cz] = axialToWorld(p.cell.q, p.cell.r, R)
  return pavimentar(p, board, [], cx, cz).piso.armar()
}

export function calle(p: Placed, f: Field, vecinas: Field[], ocupados: readonly number[], plantar: Plantar, board: Board) {
  const { abiertas, piso } = pavimentar(p, board, ocupados, f.cx, f.cz)
  // Reservar todos los tramos, incluso las puntas aún sin conectar.
  const [cx, cz] = f.shapes.center
  const roads: Curve[] = abiertas.map((i) => {
    const [x, z] = dirOf(i - f.rot)
    return {
      pts: [
        [cx, cz],
        [cx + x * APOTHEM, cz + z * APOTHEM],
      ],
      hw: 0.203,
    }
  })
  const propio = { ...f, shapes: { ...f.shapes, roads } }
  const jardin = plaza(p, propio, [propio, ...vecinas.slice(1)], ocupados, plantar)
  const pav = piso.armar()
  if (!jardin) return pav
  const unido = mergeGeometries([jardin, pav])!
  unido.userData.arboles = jardin.userData.arboles
  jardin.dispose()
  pav.dispose()
  return unido
}

// La glorieta conserva su anillo de piedra. El paseo del Muelle
// conecta los tablones con la orilla sin depender del amarre elegido.
export function accesos(p: Placed, board: Board) {
  if (p.def.kind !== 'soto' && p.def.kind !== 'linde') return null
  const { salidas } = planCalles(p, board)
  if (!salidas.some(Boolean)) return null
  const [cx, cz] = axialToWorld(p.cell.q, p.cell.r, R)
  const piso = pavimento(cx, cz)
  const muelle = p.def.kind === 'linde'
  const glorieta = !muelle && variante(p.def) === 0
  // Las alas del Centro Cívico y los cipreses del Lanín necesitan
  // umbrales cortos. Hacia la explanada queda más espacio.
  const inicio = muelle
    ? [1.48, 1.48, 1.48]
    : [
        [0.974, 0.974, 0.974],
        [1.6, 1.2, 1.25],
        [1.608, 1.57, 1.47],
      ][variante(p.def)]
  for (const i of lados) {
    const t = salidas[i]
    if (!t) continue
    // El umbral gira con la Plaza, pero la boca sigue mirando al vecino.
    const local = (i + 6 - p.rot) % 6
    const v = inicio[local === 0 || local === 3 ? 0 : local < 3 ? 1 : 2]
    const desvio = glorieta ? (local === 2 ? -0.165 : 0.167) : 0
    piso.eje(i).tramo({ ...t, adorno: 'libre' }, v, desvio)
  }
  if (muelle)
    piso.paseo(
      lados.filter((i) => salidas[i] || board.get(neighbor(p.cell, i))?.def.kind === 'lago'),
      true,
    )
  return piso.armar()
}

// La entrada y las salidas secundarias de cada Paraje usan el mismo
// perfil de ripio que la calle vecina, en coordenadas locales.
export function senderos(bordes: number[], entrada: number, entradaLibre: boolean) {
  const piso = pavimento(0, 0)
  const abiertas = lados.filter((i) => bordes[i] === 1)
  const t: Salida = { piso: 'sendero', ancho: ancho[sendero], vereda: 'canto', adorno: 'libre' }
  for (const lado of abiertas) {
    const frente = lado === entrada
    piso.eje(lado).tramo(t, frente ? 0.99 : 1.37, 0, frente && entradaLibre ? 1.56 : APOTHEM)
  }
  piso.paseo(abiertas, false)
  return piso.armar()
}
