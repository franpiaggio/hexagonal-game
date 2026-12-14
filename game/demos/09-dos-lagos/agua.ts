import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { axialToWorld, neighbor, type Axial } from '../../src/shared/hex.ts'
import { createRng, valueNoise } from '../../src/shared/random.ts'
import { variante } from '../../src/shared/variante.ts'
import { cortesPlaya, resolverLago, riberas } from './cuenca.ts'
import type { Board } from '../05-juego/rules.ts'
import { APOTHEM, dirOf, R } from '../05-juego/terrain.ts'

type Punto = [x: number, y: number, z: number]
type Vertice = { p: Punto; c: Color }

export const NIVEL_LAGO = -0.26
const nivel = NIVEL_LAGO
const fondo = -0.85
const profundo = new Color(0x0b599f)
const cristal = new Color(0x167fd1)
const celeste = new Color(0x1bc8de)
const playa = new Color(0x7debd3)
const glaciar = new Color(0x43cfd7)
const garganta = new Color(0x078ab0)
const rapido = new Color(0x3de6cb)
const puerto = [profundo, glaciar, new Color(0x284e9c), new Color(0x149b89)]
const sedimento = [0, 0.85, 0.18, 0.33]
const espuma = 0xd8fff6
const tau = Math.PI * 2
const unidad = (t: number) => Math.max(0, Math.min(1, t))

/** El lago forma parte de la maqueta. Cada Celda tiene su propia superficie
 * cuya profundidad se calcula desde los bordes que no continúan en agua. */
export function agua(board: Board, cell: Axial): BufferGeometry {
  const xyz: number[] = [],
    rgb: number[] = []
  const [cx, cz] = axialToWorld(cell.q, cell.r, R)
  const plano = resolverLago(board, cell)
  const perfiles = riberas(cell, plano)
  const ficha = board.get(cell)!
  const semilla = ficha.def.id ^ Math.imul(4127, plano.estilo)
  const rng = createRng(semilla ^ 0x123abc)
  const lados = Array.from({ length: 6 }, (_, k) => {
    const [nx, nz] = dirOf(k)
    const vecina = board.get(neighbor(cell, k))?.def
    const tipo = vecina?.kind
    const tinte = vecina?.kind === 'lago' ? sedimento[variante(vecina)] : 0
    const sitio = (u: number, d: number, y: number = nivel): Punto => [nx * (APOTHEM - d) + nz * u, y, nz * (APOTHEM - d) - nx * u]
    const ribera = perfiles[k]
    const caleta = plano.caleta === k
    const arroyo = plano.bocas[k]
    const abertura = plano.abertura[k]
    // El arco es radial. Cada lado usa los mismos puntos en sus dos
    // diagonales y reserva el ancho de la boca en todo el descenso.
    const arco = (u: number, d: number, y: number = nivel) => {
      const margen = abertura ? Math.sign(u) * 0.25 : 0
      const l = u - ((u - margen) * d) / (APOTHEM * (1 - Math.abs(margen)))
      return sitio(l, d, y)
    }
    return { nx, nz, tipo, tinte, sitio, paso: plano.pasos[k], orilla: plano.orillas[k], k, ribera, caleta, arroyo, abertura, arco }
  })
  const velero = plano.centro === 'vela'
  const isla = plano.centro === 'isla'
  const islote = isla || plano.centro === 'peñasco'
  const ix = (rng() - 0.5) * 0.4,
    iz = (rng() - 0.5) * 0.32
  const giro = (ficha.rot * Math.PI) / 3
  const cos = Math.cos(giro), sen = Math.sin(giro)
  // El banco de arena sigue al islote cuando gira alrededor del centro.
  const bancoX = ix * cos + iz * sen, bancoZ = iz * cos - ix * sen
  const pigmento = new Color()
  function punto(p: Punto, c: Color, brillo = 1) {
    xyz.push(...p)
    rgb.push(c.r * brillo, c.g * brillo, c.b * brillo)
  }
  function cara(tinte: number, a: Punto, b: Punto, c: Punto, d?: Punto) {
    pigmento.setHex(tinte)
    for (const p of d ? [a, b, c, a, c, d] : [a, b, c]) punto(p, pigmento)
  }
  // Proyectar sobre los segmentos finitos y no sobre sus rectas evita
  // costuras en la esquina interior donde se juntan dos o tres lagos.
  function superficie(p: Punto): Vertice {
    const [x, , z] = p
    let distancia = 1.5,
      tono = sedimento[plano.estilo],
      suma = 1
    let somero = 1.5,
      bordeComun = 1.5,
      limo = 0,
      corriente = 0
    for (const { nx, nz, paso, tinte, ribera, caleta, arroyo, abertura } of lados) {
      const normal = APOTHEM - x * nx - z * nz
      const u = x * nz - z * nx
      const fuera = Math.max(0, Math.abs(u) - 1)
      const borde = Math.hypot(normal, fuera)
      if (caleta || arroyo) {
        const radio = caleta ? 0.92 : 0.59
        const r = ((u + (caleta ? 0.225 : 0)) / radio) ** 2 + ((normal - 0.39) / radio) ** 2
        limo = Math.max(limo, unidad(1 - r) ** 2)
      }
      // La franja de color sigue el cauce. Cuando ambas caletas miran
      // al mismo paso, la velocidad y el color coinciden en el corte.
      if (paso?.correntada || (abertura && plano.estuario >= 0)) {
        const d = unidad(normal / 0.87)
        const radio = paso ? 0.43 + 0.06 * d * d : 0.3 + 0.16 * d * d
        corriente = unidad(1 - (u / radio) ** 2) * (1 - d * d * (3 - 2 * d))
      }
      if (paso) {
        bordeComun = Math.min(bordeComun, borde)
        // La harina glaciaria cruza la unión. En una punta compartida
        // los tres Lagos pesan igual y convergen al mismo turquesa.
        const f = unidad(1 - borde / 1.42)
        const peso = f * f * (3 - 2 * f)
        tono += tinte * peso
        suma += peso
        if (paso.extremos[u > 0 ? 1 : 0] !== 'libre') {
          // El banco de arena no se proyecta sobre ninguna otra arista.
          const bajo = Math.hypot(normal * 0.75, Math.abs(u) - 0.74)
          if (bajo < 0.2) distancia = Math.min(distancia, bajo * 5.5)
        }
        continue
      }
      distancia = Math.min(distancia, borde)
      if (ribera && normal < 1.6) {
        const t = unidad(0.5 + (0.5 * u) / (1 - normal / APOTHEM)) * cortesPlaya
        const i = Math.min(cortesPlaya - 1, Math.floor(t))
        const profundidad = ribera[i] + (ribera[i + 1] - ribera[i]) * (t - i)
        const fuera = Math.max(0, Math.abs(u) - (1 - profundidad / APOTHEM))
        somero = Math.min(somero, Math.hypot(Math.max(0, normal - profundidad), fuera))
      }
    }
    // El delta y la playa aportan sedimento al fondo somero de este
    // Lago hasta fundirse con el color común en los canales.
    const f = unidad(bordeComun / 0.415)
    const mezcla = f * f * (3 - 2 * f)
    distancia += (Math.min(somero, distancia) - distancia) * mezcla
    const cuenca = valueNoise((cx + x) * 0.158, (cz + z) * 0.184, 1481)
    const a = valueNoise((cx + x) * 1.35, (cz + z) * 1.62, 711)
    const b = valueNoise((cx + x) * 1.7, (cz + z) * 5, 1254)
    if (islote) distancia = Math.min(distancia, Math.max(0, (Math.hypot(x - bancoX, z - bancoZ) - (isla ? 0.41 : 0.31)) * 1.95))
    const d = distancia * (0.79 + 0.42 * a + 0.23 * cuenca)
    const c = profundo
      .clone()
      .lerp(cristal, 0.024 + 0.298 * a + 0.65 * cuenca)
      .lerp(glaciar, tono / suma)
      .lerp(celeste, unidad(1 - d / 1.08) ** 1.45)
      .lerp(playa, unidad(1 - d / 0.36) * 0.84)
      .lerp(playa, limo * mezcla * 0.73)
      .multiplyScalar(0.93 + b * 0.17)
    // Se extingue antes del borde, incluso en un canal abierto.
    if (plano.puerto && plano.estilo >= 2) {
      const f = unidad(1 - Math.hypot(x, z) / 1.54)
      c.lerp(puerto[plano.estilo], f * f * (3 - 2 * f) * 0.85)
    }
    if (corriente > 0) c.lerp(plano.bocas[plano.estuario] || plano.pasos[plano.estuario] ? rapido : garganta, corriente * 0.84)
    return { p, c }
  }
  function triangulo(a: Vertice, b: Vertice, c: Vertice) {
    for (const v of [a, b, c]) punto(v.p, v.c)
  }
  const centro = superficie([0, nivel, 0])
  const n = 10
  for (const { tipo, sitio, paso, k, orilla, caleta, arco, ribera, arroyo, abertura } of lados) {
    let fila = [centro]
    for (let j = 1; j <= n; j++) {
      const f = j / n
      const sig = Array.from({ length: j + 1 }, (_, i) => superficie(sitio((2 * i - j) / n, (1 - f) * APOTHEM)))
      for (let i = 0; i < j; i++) {
        triangulo(fila[i], sig[i], sig[i + 1])
        if (i) triangulo(fila[i - 1], sig[i], fila[i])
      }
      fila = sig
    }
    if (paso) {
      // El desnivel de las dos medias puntas es el mismo en el corte.
      // Se modelan por mitades para que cada malla respete su hexágono.
      const signo = k < 3 ? 1 : -1
      for (let j = 0; j < 2; j++) {
        const estilo = paso.extremos[j]
        if (estilo === 'libre') continue
        const arbol = estilo === 'arboleda'
        const mano = j ? 1 : -1
        const u = mano * 0.743
        const azar = createRng(paso.semilla ^ (mano * signo * 531))
        const alto = (arbol ? 0.14 : 0.22) + azar() * 0.082
        const r = 0.189 + azar() * 0.038
        const anillo = (i: number, f: number, h: number) => {
          const t = (i * Math.PI) / 6
          return sitio(u + Math.cos(t) * r * f, Math.sin(t) * 0.44 * f, nivel + h)
        }
        for (let i = 0; i < 6; i++) {
          const a = anillo(i, 1, -0.017),
            b = anillo(i + 1, 1, -0.017)
          const c = anillo(i + 1, 0.67, alto * 0.72),
            d = anillo(i, 0.67, alto * 0.72)
          cara(arbol ? 0xc79162 : 0x686675, a, b, c, d)
          cara(arbol ? 0x84a942 : 0xa19b92, c, d, sitio(u, 0, nivel + alto))
        }
        if (arbol && signo > 0) cipres(sitio(u, 0.169, nivel + alto * 0.77), 0.59)
      }
      if (paso.correntada) {
        // Tres hilos de espuma curvados cruzan los dos medios canales.
        // En la arista, las dos mallas parten de los mismos seis puntos.
        for (let j = -1; j <= 1; j++) {
          const largo = (j ? 0.562 : 0.75) * (plano.puerto ? 0.64 : 1)
          const trazo = (i: number, mano: number) => {
            const t = i / 7
            const u = j * signo * (0.19 + 0.095 * t * t)
            const desvio = 0.076 * Math.sin(t * 3.03) * (1 - 0.22 * j)
            const ancho = (j ? 0.027 : 0.037) * (1 - t * t)
            return sitio(u + desvio + mano * ancho, t * largo, nivel + 0.009 + 0.005 * t)
          }
          const tono = j === 1 ? 0xa0efe3 : espuma
          for (let i = 0; i < 6; i++) cara(tono, trazo(i, -1), trazo(i, 1), trazo(i + 1, 1), trazo(i + 1, -1))
          cara(tono, trazo(6, -1), trazo(6, 1), trazo(7, 0))
        }
        continue
      }
      // Un reflejo continuo atraviesa la junta. El sentido de la otra
      // mitad invierte la tangente y la normal de la arista.
      const viento = createRng(paso.semilla ^ 1024)
      for (let i = 0; i < 2; i++) {
        const u = signo * ((viento() - 0.5) * 0.24 + (i ? 0.205 : -0.205))
        const largo = 0.18 + viento() * 0.21
        const sesgo = (viento() - 0.5) * 0.26
        const y = nivel + 0.008
        cara(i ? 0x71cde4 : 0xbefff4, sitio(u - 0.024, 0, y), sitio(u + 0.024, 0, y), sitio(u + sesgo, largo, y))
      }
      if (caleta) {
        // Cuando el Lago crece sobre la ensenada queda un bajo, con
        // tres rompientes en abanico y el paso del centro intacto.
        for (let i = 0; i < 3; i++) {
          const d = 0.335 + 0.105 * i
          const a = -0.568 + i * 0.072
          const y = nivel + 0.013
          cara(
            i === 1 ? espuma : 0x9ce6dc,
            sitio(a, d - 0.015, y),
            sitio(a + 0.19, d + 0.063, y),
            sitio(a + 0.48, d - 0.041, y),
            sitio(a + 0.21, d + 0.017, y),
          )
        }
      }
      continue
    }
    // Corte del lago. Debajo de la lámina azul se ve el lecho de ripio.
    if (!tipo) {
      const capas = [0x46cede, 0x136292, 0xc79262, 0x86573e, 0x603530]
      const perfil = (u: number) => {
        const [x, , z] = sitio(u, 0)
        const r = valueNoise((cx + x) * 2, (cz + z) * 2, 523)
        const limo = -0.544 + 0.065 * r
        return [nivel, nivel - 0.047, limo, limo - 0.044 - 0.034 * r, -0.777 + 0.06 * r, fondo].map((y) => sitio(u, 0, y))
      }
      let a = perfil(-1)
      for (let i = 1; i <= n; i++) {
        const b = perfil((2 * i) / n - 1)
        for (let j = 0; j < capas.length; j++) cara(capas[j], a[j], b[j], b[j + 1], a[j + 1])
        a = b
      }
    }
    if (!ribera) continue
    // El abanico en el extremo seco de un arroyo queda abierto. Los
    // dos hombros de la playa alcanzan la cota del Lago a sus lados.
    const seccion = (i: number) => {
      const u = (2 * i) / cortesPlaya - 1
      const d = ribera[i]
      const [x, , z] = sitio(u, 0)
      const grano = valueNoise(3.1 * (cx + x), 3.1 * (cz + z), 328)
      const raiz = unidad(9 * d)
      const frente = (t: number, h: number) => arco(u, d * t, nivel + raiz * h)
      const puntos = [
        frente(0, 0.275),
        frente(0.205, 0.253),
        frente(0.506, 0.124),
        frente(0.866, 0.036),
        frente(1, -0.004),
        arco(u, 0.003, nivel - 0.009),
      ]
      return { puntos, grano }
    }
    const arena = orilla === 'pedrero' ? [0x9c8d77, 0xc1a482, 0xc9af8b, 0xafa388] : [0xba935e, 0xddad73, 0xf7d99a, 0xead29b]
    let a = seccion(0)
    for (let i = 1; i <= cortesPlaya; i++) {
      const b = seccion(i)
      const u = (2 * i - 1) / cortesPlaya - 1
      if (!abertura || Math.abs(u) > 0.25) {
        // La cara posterior queda a la vista si la caleta está en el
        // perímetro. El zócalo se separa apenas de la pared de tierra.
        const va = a.puntos,
          vb = b.puntos
        cara(0x96633e, va[5], vb[5], vb[0], va[0])
        for (let j = 0; j < 4; j++) {
          const tinta = j === 0 && (caleta || tipo === 'bosque') ? 0x92a64d : arena[j]
          pigmento.setHex(tinta)
          const l = 0.833 + 0.22 * a.grano,
            m = 0.833 + 0.22 * b.grano
          if (ribera[i] > 0) {
            punto(va[j], pigmento, l)
            punto(vb[j], pigmento, m)
            punto(vb[j + 1], pigmento, m)
          }
          if (ribera[i - 1] > 0) {
            punto(va[j], pigmento, l)
            punto(vb[j + 1], pigmento, m)
            punto(va[j + 1], pigmento, l)
          }
        }
        if (!plano.puerto && Math.abs(u) < 0.87 && (i + (semilla >>> 1)) % 5 !== 1) {
          const t = ((i - 1) * 2) / cortesPlaya - 1,
            v = t + 2 / cortesPlaya
          const h = nivel + 0.011
          const d = ribera[i - 1] + 0.04 + 0.052 * a.grano,
            e = ribera[i] + 0.04 + 0.052 * b.grano
          cara(espuma, arco(t, d, h), arco(v, e, h), arco(v, e + 0.03 * b.grano, h), arco(t, d + 0.03 * a.grano, h))
        }
      }
      a = b
    }

    if (abertura) {
      for (let j = 0; j < 3; j++) {
        const d = (arroyo ? 0.35 : 0.174) + j * 0.107
        const r = 0.165 + j * 0.053
        const h = nivel + 0.014
        for (const mano of [-1, 1]) {
          const l = mano * r
          cara(
            j === 1 ? 0x8febe5 : espuma,
            sitio(l, d - 0.068, h),
            sitio(l * 0.48, d, h),
            sitio(l * 0.21, d + 0.012, h),
            sitio(l * 0.47, d + 0.029, h),
          )
        }
      }
    }
    if (plano.puerto) continue
    if (caleta) {
      const d = ribera[3]
      const estuario = plano.estuario === k
      cipres(arco(-0.625, d * 0.187, -0.023), estuario ? 0.98 : 0.78)
      cipres(arco(-0.5, ribera[4] * 0.255, -0.046), 0.482)
      if (estuario) {
        // Dos barrancas distintas ayudan a ubicar el borde en miniatura.
        // Las matas quedan a un costado, lejos de la caída del arroyo.
        cipres(arco(0.625, ribera[13] * 0.205, -0.04), 0.68)
        for (let i = 0; i < 8; i++) {
          const u = 0.44 + i * 0.038
          const d = ribera[Math.round(8 * (u + 1))] * 0.61
          cara(
            i % 2 ? 0xaab642 : 0x618640,
            arco(u - 0.054, d, nivel),
            arco(u + 0.05, d, nivel),
            arco(u + 0.025 * Math.sin(i * 2), d + 0.056, 0.044 + 0.052 * (i % 3)),
          )
        }
      }
    }
    // Un pedrero nuevo no debe volver a sortear el rumbo del
    // velero, la isla ni la vegetación de las otras orillas.
    const riberaRng = createRng(semilla ^ Math.imul(k + 1, 0x27d4eb2d))
    const signo = riberaRng.chance(0.5) ? 1 : -1
    if (orilla === 'pedrero')
      for (let i = 0; i < 3; i++) {
        const u = signo * (i * 0.21 - 0.13 + 0.08 * riberaRng())
        const r = (0.22 - i * 0.061) * (0.89 + riberaRng() * 0.34)
        const perfil = Math.round((u + 1) * 0.5 * cortesPlaya)
        const d = ribera[perfil] * 0.91 + 0.077 * riberaRng()
        const cima = arco(u + r * 0.1, d, nivel + 1.37 * r)
        const piedra = (j: number, alto: boolean) => {
          const t = (tau * j) / 5
          const f = r * (alto ? 0.69 : 1)
          return arco(u + f * Math.cos(t), Math.max(0.006, d + f * Math.sin(t)), nivel + (alto ? 0.84 * r : -0.009))
        }
        for (let j = 0; j < 5; j++) {
          cara(0x787678, piedra(j, false), piedra(j + 1, false), piedra(j + 1, true), piedra(j, true))
          cara(0xb3a38d, piedra(j, true), piedra(j + 1, true), cima)
        }
      }
    if (orilla === 'juncos')
      for (let i = 0; i < 15; i++) {
        const u = -signo * (0.05 + riberaRng() * 0.58)
        const d = ribera[Math.round((u + 1) * 0.5 * cortesPlaya)] + 0.067 * riberaRng()
        const h = 0.171 + 0.238 * riberaRng()
        cara(
          riberaRng.pick([0x9cab34, 0x6e9835, 0xd3ab43]),
          arco(u - 0.026, d, nivel - 0.088),
          arco(u + 0.026, d, nivel - 0.088),
          arco(u + (riberaRng() - 0.5) * 0.18, d + 0.078, nivel + h),
        )
      }
  }
  // Los canales, la espuma de sus bordes y las playas ya se resolvieron
  // con los vecinos. Sólo gira el interior, incluida la estela del velero.
  const interior = xyz.length
  // Una copa cónica de ciprés joven como las de la costa pedregosa.
  function cipres([x, y, z]: Punto, h: number) {
    const anillo = (i: number, radio: number, arriba: number): Punto => {
      const t = (i * tau) / 6
      return [x + Math.cos(t) * h * radio, y + h * arriba, z + Math.sin(t) * h * radio]
    }
    for (let j = 0; j < 6; j++) {
      cara(0x754527, anillo(j, 0.038, -0.09), anillo(j + 1, 0.038, -0.09), anillo(j + 1, 0.032, 0.45), anillo(j, 0.032, 0.45))
      for (let i = 0; i < 3; i++) {
        const base = 0.26 + 0.185 * i + 0.047 * (j % 2)
        const ancho = 0.223 - 0.045 * i
        cara([0x184c40, 0x276243, 0x488043][i], anillo(j, ancho, base), anillo(j + 1, ancho, base), anillo(0, 0, 0.72 + 0.14 * i))
      }
    }
  }
  if (islote) {
    // Arena húmeda, escalón de roca y lomo más alto hacia barlovento.
    const anillo = (i: number, r: number, y: number): Punto => {
      const t = (i * tau) / 11
      const d = r * (0.94 + 0.15 * Math.sin(t * 3 + semilla) + 0.095 * Math.cos(t * 5 - semilla))
      return [ix + d * Math.cos(t), nivel + y, iz + d * 0.77 * Math.sin(t)]
    }
    const playa = Array.from({ length: 11 }, (_, i) => anillo(i, 0.619, -0.01))
    const roca = playa.map((_, i) => anillo(i, 0.49, 0.057 + rng() * 0.04))
    const cima = playa.map((_, i) => anillo(i, 0.34, (isla ? 0.17 : 0.205) + rng() * 0.058))
    for (let i = 0; i < 11; i++) {
      const j = (i + 1) % 11
      cara(isla ? 0xe1bb81 : 0xa89781, playa[i], playa[j], roca[j], roca[i])
      cara(i % 2 ? 0x8c8276 : 0x746c67, roca[i], roca[j], cima[j], cima[i])
      cara(isla ? 0x8eac3d : 0xbbac95, cima[i], cima[j], [ix, nivel + (isla ? 0.224 : 0.39), iz])
      if (i % 3) cara(espuma, anillo(i, 0.68, 0.01), anillo(j, 0.63, 0.01), anillo(i, 0.64, 0.01))
    }
    if (isla) {
      cipres([ix - 0.101, nivel + 0.206, iz - 0.07], 0.94)
      cipres([ix + 0.15, nivel + 0.19, iz + 0.018], 0.686)
      cipres([ix - 0.174, nivel + 0.19, iz + 0.122], 0.49)
    } else {
      for (let i = 0; i < 3; i++) {
        const x = ix - 0.28 + i * 0.26
        const z = iz + 0.13 * Math.sin(3 * i + semilla)
        const base = (j: number): Punto => [x + Math.cos((tau * j) / 5) * 0.216, nivel + 0.12, z + Math.sin((tau * j) / 5) * 0.19]
        const punta: Punto = [x - 0.063, nivel + [0.484, 0.75, 0.549][i], z + 0.073]
        for (let j = 0; j < 5; j++) cara([0x746b65, 0xb5a698, 0x756972, 0x8f8382, 0xab9d8b][j], base(j), base(j + 1), punta)
      }
    }
  }
  // El viento dibuja brillos alargados entre las piedras y el velero.
  for (let i = 0; i < 23; i++) {
    const t = rng() * tau
    const r = Math.sqrt(rng()) * 1.345
    const x = Math.cos(t) * r,
      z = Math.sin(t) * r
    if ((velero || islote || plano.puerto) && r < 0.92) continue
    const w = 0.068 + 0.163 * rng()
    const h = 0.011 + 0.024 * rng()
    const y = nivel + 0.006 + rng() * 0.004
    cara(i % 3 ? 0x72dceb : espuma, [x - w, y, z], [x, y, z + h], [x + w, y, z - 0.023], [x + w * 0.12, y, z - h - 0.016])
  }
  if (velero) {
    const ang = (rng() - 0.5) * 1.1 + 0.1
    const s = Math.sin(ang),
      c = Math.cos(ang)
    // Proa hacia +X. La sombra de contacto y la estela también se ven
    // en las miniaturas, que no usan mapas de sombras.
    const pt = (x: number, y: number, z: number): Punto => [x * c - z * s, nivel + y, x * s + z * c]
    for (const mano of [-1, 1]) {
      cara(0x09577c, pt(0.68, 0.012, 0), pt(-0.31, 0.012, 0.272 * mano), pt(-0.57, 0.012, 0.218 * mano), pt(-0.53, 0.012, 0))
      cara(
        espuma,
        pt(0.37, 0.014, 0.13 * mano),
        pt(-0.66, 0.014, 0.33 * mano),
        pt(-1.17, 0.014, 0.52 * mano),
        pt(-0.44, 0.014, 0.324 * mano),
      )
      cara(0x91e8e6, pt(-0.38, 0.015, 0.38 * mano), pt(-1.16, 0.015, 0.604 * mano), pt(-0.68, 0.015, 0.511 * mano))
    }
    const casco = [
      [-0.53, -0.142],
      [-0.15, -0.211],
      [0.25, -0.165],
      [0.685, 0],
      [0.25, 0.165],
      [-0.15, 0.211],
      [-0.53, 0.142],
    ]
    const cubierta = pt(0, 0.216, 0)
    const tabla = (i: number, h: number, f: number) => {
      const [x, z] = casco[i % casco.length]
      return pt(x * f, h, z * f)
    }
    for (let i = 0; i < casco.length; i++) {
      cara(0x9f3521, tabla(i, -0.012, 0.78), tabla(i + 1, -0.012, 0.78), tabla(i + 1, 0.101, 0.96), tabla(i, 0.101, 0.96))
      cara(0xf0e2ca, tabla(i, 0.101, 0.96), tabla(i + 1, 0.101, 0.96), tabla(i + 1, 0.172, 1), tabla(i, 0.172, 1))
      cara(0x593929, tabla(i, 0.172, 1), tabla(i + 1, 0.172, 1), tabla(i + 1, 0.207, 1), tabla(i, 0.207, 1))
      cara(0xda9651, cubierta, tabla(i + 1, 0.207, 1), tabla(i, 0.207, 1))
    }
    cara(0x244352, pt(-0.42, 0.217, -0.103), pt(-0.42, 0.217, 0.103), pt(-0.12, 0.217, 0.103), pt(-0.12, 0.217, -0.103))
    const mastil = (i: number, h: number) => pt(0.064 + 0.018 * Math.cos((tau * i) / 5), h, 0.018 * Math.sin((tau * i) / 5))
    for (let i = 0; i < 5; i++) cara(0x653722, mastil(i, 0.19), mastil(i, 1.47), mastil(i + 1, 1.47), mastil(i + 1, 0.19))
    cara(0xe74324, pt(0.06, 1.47, 0), pt(-0.26, 1.399, 0.085), pt(0.06, 1.338, 0))
    // La curvatura de la lona deja ver ambas velas también desde arriba.
    for (const mano of [-1, 1]) {
      const vela = (u: number, t: number) => {
        const panza = Math.sin(u * Math.PI) * 0.153
        const pie = mano === -1 ? 0.343 : 0.263
        return pt(
          0.064 + mano * (0.037 + u * (1 - 0.953 * t) * (mano === -1 ? 0.634 : 0.516)),
          pie + t * (mano === -1 ? 0.975 : 0.902) - u * 0.042 * (1 - t),
          (panza + 0.229 * u) * (1 - t) + 0.026 * u,
        )
      }
      const bandas = [0, 0.1, 0.59, 0.725, 1]
      for (let j = 1; j < bandas.length; j++) {
        const a = bandas[j - 1],
          b = bandas[j]
        const color = mano === 1 ? (j === 2 ? 0xff9228 : 0xef4c20) : j === 3 ? 0xffb73b : 0xfff5db
        for (let i = 0; i < 4; i++) {
          const u = mano === 1 ? i / 4 : 1 - i / 4,
            v = u + mano / 4
          cara(color, vela(u, a), vela(v, a), vela(v, b), vela(u, b))
        }
      }
    }
  }
  if (giro) {
    for (let i = interior; i < xyz.length; i += 3) {
      const x = xyz[i], z = xyz[i + 2]
      xyz[i] = x * cos + z * sen
      xyz[i + 2] = z * cos - x * sen
    }
  }
  const g = new BufferGeometry()
  g.userData.cuenca = plano
  g.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
  g.computeVertexNormals()
  return g
}
