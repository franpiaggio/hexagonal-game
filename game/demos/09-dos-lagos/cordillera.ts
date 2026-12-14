import { Color, type BufferGeometry } from 'three'
import { axialToWorld } from '../../src/shared/hex.ts'
import { createRng, fbm, valueNoise } from '../../src/shared/random.ts'
import { variante } from '../../src/shared/variante.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { relieve } from './alturas.ts'
import { trazarPaso, cortePaso } from './pasos.ts'
import { APOTHEM, cornerOf, dirOf, R } from '../05-juego/terrain.ts'

type Pico = readonly [x: number, z: number, alto: number, ancho: number, fondo: number]
type Macizo = { nieve: number; picos: Pico[] }
type Paso = ReturnType<typeof formaPaso>

// Son perfiles locales. La Semilla les da rumbo, asimetría y escala.
// Todas las variantes conservan los mismos empalmes con las Celdas vecinas.
const macizos: Macizo[] = [
  // Cono volcánico, con una lengua de nieve hacia el faldeo.
  {
    nieve: 1.46,
    picos: [
      [0, 0, 3.77, 1.52, 1.44],
      [-0.75, 0.21, 1.72, 0.75, 0.67],
    ],
  },
  // Agujas de granito como las del Catedral.
  {
    nieve: 1.92,
    picos: [
      [-0.62, -0.08, 3.43, 0.59, 0.88],
      [-0.03, 0.1, 4.39, 0.77, 1.01],
      [0.61, -0.14, 3.18, 0.58, 0.91],
      [0.89, 0.31, 2.12, 0.42, 0.59],
    ],
  },
  // Dos cumbres separadas por una horqueta.
  {
    nieve: 1.69,
    picos: [
      [-0.47, 0.04, 3.74, 1.01, 1.23],
      [0.52, -0.08, 3.35, 0.95, 1.35],
      [0.38, 0.68, 1.84, 0.76, 0.65],
    ],
  },
  // Domo glaciario con tres cimas anchas.
  {
    nieve: 1.27,
    picos: [
      [-0.54, -0.24, 3.14, 1.1, 1.17],
      [0.08, 0.33, 3.57, 1.19, 1.16],
      [0.52, -0.32, 3.27, 1.06, 1.2],
    ],
  },
  // Filo bajo, dentado y alargado.
  {
    nieve: 1.64,
    picos: [
      [-0.92, -0.1, 1.7, 0.69, 0.89],
      [-0.32, 0, 2.41, 1.02, 1.06],
      [0.14, 0.05, 2.83, 1.15, 1.02],
      [0.72, -0.12, 2.15, 0.8, 1],
    ],
  },
  // Pirámide de roca con contrafuertes a distintas alturas.
  {
    nieve: 1.86,
    picos: [
      [-0.23, -0.17, 4.12, 1.01, 1.32],
      [0.34, 0.16, 2.91, 1.14, 0.94],
      [0.83, 0.36, 1.82, 0.79, 0.82],
      [-0.53, 0.7, 2.17, 0.75, 0.69],
    ],
  },
]

const unidad = (x: number) => Math.min(1, Math.max(0, x))
const suave = (x: number) => {
  const t = unidad(x)
  return t * t * (3 - 2 * t)
}
const vuelta = 2 * Math.PI
const pasto = new Color(0x99b647),
  bosque = new Color(0x4b773e)
const basalto = new Color(0x534e65),
  granito = new Color(0xb59a87),
  laja = new Color(0x777084)
const hielo = new Color(0xa4c8e3),
  nieve = new Color(0xfffbeb)

// El borde usa la Semilla común. La elevación del hombro y del remate
// interior se resuelve en cada cara y se anula al llegar a la junta.
function formaPaso({ lado, semilla, cota, hombro }: ReturnType<typeof relieve>['pasos'][number]) {
  const rng = createRng(semilla)
  const [nx, nz] = dirOf(lado)
  return {
    lado,
    nx,
    nz,
    alto: [1.31, 1.56, 1.98][cota] + rng() * [0.12, 0.25, 0.39][cota],
    desvio: (rng() - 0.5) * 0.21 * (lado < 3 ? 1 : -1),
    ancho: 0.79 + 0.075 * rng(),
    curva: (rng() - 0.5) * 0.47,
    hombro: [1.33, 1.79, 2.32][hombro] + (rng() - 0.5) * 0.28,
  }
}

// El collado es casi horizontal en el cruce. Se va curvando y ensanchando
// tierra adentro hasta unirse al macizo. La envolvente de varios filos
// da los codos y las bifurcaciones sin sumar alturas en las intersecciones.
function cresta(p: Paso, x: number, z: number) {
  const avance = p.nx * x + p.nz * z
  if (avance <= -0.18) return 0
  const t = unidad(1 - avance / APOTHEM)
  const s = 4 * t * (1 - t)
  const eje = p.desvio * (1 - suave(t)) + s * s * p.curva
  const d = Math.abs(p.nx * z - p.nz * x - eje) / (p.ancho + 0.54 * t)
  if (d >= 1) return 0
  const cota = p.alto + (p.hombro - p.alto) * suave(t * 1.65)
  return cota * (1 - d) * (1 - 0.23 * d) * suave((avance + 0.18) / 0.48)
}

type Orilla = { i: number; angulo: number; compartida: boolean }

// La grilla de Terreno tiene un pequeño solape para disimular juntas.
// En su perímetro recuperamos las coordenadas sin solape para que ambos
// lados de una misma arista consulten exactamente las mismas muestras.
export function cordillera(g: BufferGeometry, p: Placed, board: Board) {
  const pos = g.getAttribute('position'),
    rgb = g.getAttribute('color')
  const [cx, cz] = axialToWorld(p.cell.q, p.cell.r, R)
  const semilla = Math.imul(p.def.id + 627, 0x9e3779b1)
  const azar = createRng(semilla)
  const familia = (azar.int(0, macizos.length - 1) + variante(p.def)) % macizos.length
  const perfil = macizos[familia]
  const { nivel, nieve: manto, pasos: enlaces, eje, faldeo } = relieve(p, board)
  const alturaMeta = [1.68, 2.54, 3.64][nivel - 1] + [0.24, 0.62, 0.77][nivel - 1] * azar()
  const anchura = [1.16, 1.04, 0.98][nivel - 1]
  const libre = (azar() - 0.5) * Math.PI
  const traza = trazarPaso(p, board)
  const camino = traza ? new Uint8Array(pos.count) : undefined
  const ladera = traza || faldeo >= 0 ? new Float32Array(pos.count) : undefined
  // La cumbre puede girar aun dentro de una cadena. Cada collado
  // conserva la dirección y la cota que comparte con el Cerro vecino.
  const inicial = eje === undefined ? libre : eje + libre * (ladera ? 0.075 : 0.15)
  const angulo = traza?.eje ?? inicial - (p.rot * Math.PI) / 3
  const cos = Math.cos(angulo),
    sin = Math.sin(angulo)
  const pasos = enlaces.map(formaPaso)
  // Los tres Cerros que rodean un mismo valle comparten su altura.
  // El radio se mantiene por debajo de la distancia a cualquier otra arista.
  const valles = pasos
    .filter((p) => pasos.some((q) => q.lado === (p.lado + 1) % 6))
    .map(({ lado }) => {
      const [x, z] = cornerOf(lado)
      return { x, z, cota: 0.14 + valueNoise(cx + x, cz + z, 921) * 1.15 }
    })
  const orilla: Orilla[] = []
  const puntos = new Float32Array(pos.count * 3)
  // Una grilla hexagonal de n subdivisiones por arista tiene 6 n²
  // triángulos. Al redondear en esa base, vecinos lejanos al origen
  // también recuperan la misma muestra a pesar del redondeo de Float32.
  const nLado = Math.round(Math.sqrt(g.index!.count / 18))

  // La grilla puede no contener el ápice exacto de un perfil girado.
  // Medir el máximo muestreado conserva la altura al cambiar de silueta.
  const cimas = new Float32Array(pos.count)
  const granos = new Float32Array(pos.count)
  let maximo = 0
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) - cx,
      z = pos.getZ(i) - cz
    const margen = APOTHEM - Math.max(Math.abs(x), 0.5 * Math.abs(x) + 0.5 * Math.sqrt(3) * Math.abs(z))
    const borde = margen < 0.001
    if (borde) {
      const factor = APOTHEM / (APOTHEM - margen)
      x *= factor
      z *= factor
      orilla.push({
        i,
        angulo: (Math.atan2(-z, x) - Math.PI / 6 + vuelta + 0.001) % vuelta,
        compartida: pasos.some((paso) => paso.nx * x + paso.nz * z >= APOTHEM - 0.001),
      })
    }
    const wx = borde ? (Math.round(((x + cx) * nLado) / APOTHEM) * APOTHEM) / nLado : x + cx
    const wz = borde ? Math.round((z + cz) * nLado) / nLado : z + cz
    if (borde) {
      x = wx - cx
      z = wz - cz
    }
    const fuerza = borde ? 0 : suave(margen / 0.53)
    puntos[3 * i] = wx
    puntos[3 * i + 1] = fuerza
    puntos[3 * i + 2] = wz

    const grano = fbm(wx * 3.8, wz * 3.8, 728) - 0.5
    granos[i] = grano
    const u = cos * x + sin * z + grano * 0.14 * fuerza
    const avance = cos * z - sin * x
    // Retirar la línea de cumbres hacia el fondo abre una ladera que se
    // ensancha al descender. Los árboles se apoyan en esta misma máscara.
    if (ladera) ladera[i] = suave((avance - 0.48 * Math.abs(u) - 0.04 + 0.16 * grano) / 0.64)
    const v = avance + (ladera ? 0.49 : 0) + (valueNoise(wx * 2.2, wz * 2.2, 581) - 0.5) * 0.13 * fuerza
    let altura = 0
    for (const [a, b, h, ancho, fondo] of perfil.picos) {
      const dx = Math.abs((u - a) / (ancho * anchura)),
        dz = Math.abs((v - b) / (fondo * anchura))
      const d = Math.max(dx, dz) * 0.4 + Math.hypot(dx, dz) * 0.4 + (dx + dz) * 0.17
      altura = Math.max(altura, h * (1 - d))
    }
    cimas[i] = altura * fuerza * (1 - 0.51 * (ladera?.[i] ?? 0))
    maximo = Math.max(maximo, cimas[i])
  }
  for (let i = 0; i < pos.count; i++) {
    const wx = puntos[3 * i],
      wz = puntos[3 * i + 2],
      fuerza = puntos[3 * i + 1]
    const x = wx - cx,
      z = wz - cz
    const borde = fuerza === 0
    const proporcion = cimas[i] / maximo
    let altura = alturaMeta * proporcion
    for (const paso of pasos) {
      const distancia = APOTHEM - x * paso.nx - z * paso.nz
      if (borde && distancia > 0.001) continue
      altura = Math.max(altura, cresta(paso, x, z))
    }
    let valle = 0
    for (const v of valles) {
      const d2 = (v.x - x) ** 2 + (v.z - z) ** 2
      valle = Math.max(valle, v.cota * suave(1.33 - d2 * 0.55))
    }
    altura += valle * unidad(1 - altura / 2.4) * (1 - proporcion)
    // El perfil original llega intacto al bosque y a la orilla del lago.
    // La escala de erosión es común a ambos lados del paso.
    const base = pos.getY(i) * (1 - (0.42 + 0.24 * (ladera?.[i] ?? 0)) * fuerza)
    const roca = (granos[i] * 0.33 + (valueNoise(wx * 6, wz * 6, 663) - 0.5) * 0.14) * suave(altura)
    let y = Math.max(base, altura + roca * (1 - proporcion ** 4))
    if (traza && camino) {
      const { peso, piso, reserva } = cortePaso(traza, x, z)
      y += (piso - y) * peso
      if (reserva) camino[i] = 1
    }
    pos.setY(i, Math.min(4.5, y))
  }

  g.computeVertexNormals()
  const normal = g.getAttribute('normal')
  orilla.sort((a, b) => a.angulo - b.angulo)
  const alturas = orilla.map(({ i }) => pos.getY(i))
  const n = orilla.length
  // A ambos lados de un paso se comparte la pendiente transversal. En
  // los vértices, donde pueden confluir tres celdas, se nivela el valle.
  for (let j = 0; j < n; j++) {
    const { i, compartida } = orilla[j]
    if (!compartida) continue
    if (j % (n / 6) === 0) {
      normal.setXYZ(i, 0, 1, 0)
      continue
    }
    const a = orilla[(j + n - 1) % n].i,
      b = orilla[(j + 1) % n].i
    const dx = puntos[3 * b] - puntos[3 * a],
      dz = puntos[3 * b + 2] - puntos[3 * a + 2]
    const pendiente = (pos.getY(a) - pos.getY(b)) / (dx * dx + dz * dz)
    const m = 1 / Math.hypot(dx * pendiente, 1, dz * pendiente)
    normal.setXYZ(i, dx * pendiente * m, m, dz * pendiente * m)
  }
  g.userData.cordillera = { familia, nivel, manto, pasos: pasos.map((paso) => paso.lado), alturas, ladera, traza, camino }

  const c = new Color()
  const linea = [3.3, perfil.nieve + 0.37, perfil.nieve - 0.17][manto]
  const limite = [0.68, 0.15, 0][nivel - 1]
  for (let i = 0; i < pos.count; i++) {
    const x = puntos[i * 3],
      y = pos.getY(i),
      z = puntos[i * 3 + 2],
      fuerza = puntos[i * 3 + 1]
    const rugosidad = fbm(x * 1.45, z * 1.45, 431) - 0.5
    const pendiente = 1 - normal.getY(i)
    const banda = Math.sin(y * 11 + x * 1.63 + z * 2.45 + rugosidad * 5)
    const estria = valueNoise(x * 7 + y * 0.55, z * 7, 471) - 0.5
    // El paso conserva su perfil común. El bosque gana terreno sobre el
    // faldeo abierto y termina en las paredes de roca más empinadas.
    const vegetacion = fuerza * (ladera?.[i] ?? 0)
    const bosqueAlto = fuerza * limite + vegetacion * (1.03 - limite)
    // La exposición norte (Z negativo) retiene menos nieve.
    const umbral = 1.67 + (linea - 1.67) * fuerza + 0.64 * pendiente + 1.04 * rugosidad + 0.53 * estria - normal.getZ(i) * 0.24
    const nevada = suave((y - umbral + 0.12) / 0.32)
    const roca = y - bosqueAlto * (1.3 - 0.81 * pendiente)
    c.copy(pasto)
      .lerp(bosque, unidad(0.15 - rugosidad * 0.84 + y * 0.97))
      .lerp(basalto, suave((roca + 0.24 * pendiente + 0.24 * rugosidad - 0.25) / 0.58))
      .lerp(granito, suave((roca - 0.18) / 0.69) * unidad(0.62 + rugosidad + 0.19 * banda - 0.39 * pendiente))
      .lerp(laja, suave(roca - 0.44) * 0.27)
      .multiplyScalar(0.98 + 0.16 * rugosidad + 0.16 * estria + 0.09 * banda)
      .lerp(hielo, nevada)
      .lerp(nieve, nevada * unidad(1.16 - 0.81 * pendiente + 0.36 * estria))
    rgb.setXYZ(i, c.r, c.g, c.b)
  }
}

// La pared lateral se genera antes de modificar la superficie. Prolongarla
// hasta el filo evita que quede un hueco bajo la maqueta suspendida.
export function cerrarPaso(suelo: BufferGeometry, pared: BufferGeometry) {
  let alturas: number[] | undefined = suelo.userData.cordillera?.alturas
  const pos = pared.getAttribute('position')
  if (!alturas && suelo.userData.calle) {
    // La última pendiente del Cerro también modifica la pared de la
    // Pradera o la calle de enfrente. El primer vértice es el centro
    // del abanico. La pared arranca en el vértice a 30 grados.
    const m = suelo.getAttribute('position')
    const borde: { angulo: number; y: number }[] = []
    for (let i = 1; i < m.count; i++) {
      const x = m.getX(i) - m.getX(0),
        z = m.getZ(i) - m.getZ(0)
      if (Math.max(Math.abs(x), 0.5 * Math.abs(x) + 0.5 * Math.sqrt(3) * Math.abs(z)) < APOTHEM - 0.001) continue
      borde.push({ angulo: (Math.atan2(-z, x) - Math.PI / 6 + vuelta + 0.001) % vuelta, y: m.getY(i) })
    }
    alturas = borde.sort((a, b) => a.angulo - b.angulo).map((v) => v.y)
  }
  if (!alturas || alturas.length * 6 !== pos.count) return
  for (let i = 0; i < alturas.length; i++) {
    pos.setY(i * 6, alturas[i])
    pos.setY(i * 6 + 3, alturas[i])
    pos.setY(i * 6 + 4, alturas[(i + 1) % alturas.length])
  }
  pared.computeVertexNormals()
}
