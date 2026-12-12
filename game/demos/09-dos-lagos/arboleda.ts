import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { createRng, type Rng } from '../../src/shared/random.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { APOTHEM, type Field } from '../05-juego/terrain.ts'
import type { Plantar } from '../08-bahia/plaza.ts'
import { rodales, sectorBosque, type Especie, type Pie } from './flora.ts'
import type { Zona } from './partida.ts'

type Punto = [number, number, number]
type Tronco = ReturnType<Plantar>
type Sitio = { i: number; x: number; y: number; z: number; borde: number; normal: number }
const vuelta = Math.PI * 2
const alturas: Record<Especie, number> = {
  coihue: 1.74,
  cipres: 1.48,
  lenga: 1.31,
  nire: 0.86,
  pehuen: 1.81,
  arrayan: 1.12,
  notro: 0.77,
}
const cipreses = [0x206747, 0x275e4d, 0x18634e, 0x367b52, 0x216653]
const coihues = [0x426e40, 0x547b49, 0x659248, 0x35704c]
const verano = [0x69963d, 0x579441, 0x7d9d3a, 0x4b833f]
const lengas = [0xe26b31, 0xc44930, 0xe69136, 0xe7a331, 0xd45627]

function radial(p: Punto, a: number, r: number, h: number): Punto {
  return [p[0] + Math.cos(a) * r, p[1] + h, p[2] - Math.sin(a) * r]
}

// Una sola malla sin índices por celda. Los rangos de los árboles se guardan
// por separado para que cada copa pueda moverse alrededor de su propio pie.
function formas(vertices: number[], colores: number[], f: Field, zona: Zona, monte: boolean) {
  const tono = new Color()
  function vertice(p: Punto, luz: number) {
    vertices.push(p[0], p[1], p[2])
    colores.push(tono.r * luz, tono.g * luz, tono.b * luz)
  }
  function cara(a: Punto, b: Punto, c: Punto, la: number, lb = la, lc = la) {
    vertice(a, la)
    vertice(b, lb)
    vertice(c, lc)
  }

  // Un fuste que se afina y se bifurca. Las raíces penetran el terreno
  // ligeramente para que el tronco apoye también del lado bajo de la ladera.
  function madera(pie: Punto, punta: Punto, ancho: number, lados = 4, color = 0x815233) {
    tono.set(color)
    for (let i = 0; i < lados; i++) {
      const a = (vuelta * i) / lados,
        b = a + vuelta / lados
      cara(radial(pie, a, ancho, 0), radial(pie, b, ancho, 0), punta, 0.57, 0.7, 1.22)
    }
  }

  // Cada gajo tiene un lomo iluminado, un envés y una punta que cae.
  // Los nacimientos alternados evitan anillos horizontales en la silueta.
  function cipres(pie: Punto, h: number, r: number, azar: Rng, tinte?: number) {
    const viento = azar() * vuelta
    const eje = (v: number) => radial(pie, viento, r * 0.13 * v * v, v * h)
    madera(eje(-0.105), eje(0.91), 0.042 * h, 5)
    const base = tinte ?? azar.pick(cipreses)
    const n = monte ? 10 : 14
    for (let i = 0; i < n; i++) {
      const t = i / n,
        a = viento + i * 2.4 + azar() * 0.31
      const y = 0.19 + 0.56 * t + azar() * 0.027
      const c = eje(y)
      const radio = r * (0.8 + azar() * 0.24) * (1 - 0.54 * t)
      const alto = h * (0.3 - 0.06 * t)
      const arriba = eje(y + 0.29 - 0.04 * t)
      const lomo = radial(c, a, radio * 0.47, alto * (0.48 + azar() * 0.19))
      const punta = radial(c, a, radio, alto * (azar() * 0.24 - 0.07))
      const izq = radial(c, a - 0.67, radio * 0.69, 0)
      const der = radial(c, a + 0.67, radio * 0.73, 0.04 * alto)
      const luz = 0.72 + 0.58 * t + azar() * 0.24
      tono.set(base).multiplyScalar(luz)
      cara(arriba, izq, lomo, 0.97, 0.68, 1.37)
      cara(arriba, lomo, der, 0.98, 1.36, 0.79)
      cara(lomo, izq, punta, 1.37, 0.68, 1.06)
      cara(lomo, punta, der, 1.37, 1.06, 0.78)
      cara(c, punta, izq, 0.34, 0.69, 0.52)
      cara(c, der, punta, 0.34, 0.55, 0.69)
    }
    // Guía vertical con las últimas ramitas jóvenes.
    const cima = eje(1)
    const borde = Array.from({ length: 10 }, (_, j) =>
      radial(eje(0.74), viento + (j * vuelta) / 10, r * (j % 2 ? 0.22 : 0.4), h * (j % 2 ? 0.06 : azar() * 0.042)),
    )
    tono.set(base).lerp(new Color(0x7eaa47), 0.18)
    for (let j = 0; j < borde.length; j++) cara(cima, borde[j], borde[(j + 1) % 10], 1.65, 0.84, 1.02)
  }

  // Dos coronas desfasadas, de contorno irregular. Las caras superiores
  // toman luz y reciben la nieve, la parte baja queda al reparo de las hojas.
  function mata(centro: Punto, r: number, h: number, azar: Rng) {
    const fase = azar() * vuelta
    const cima = radial(centro, fase, r * 0.24, h)
    const base = radial(centro, 0, 0, -h * 0.87)
    const baja: Punto[] = [],
      alta: Punto[] = []
    for (let i = 0; i < 5; i++) {
      const a = fase + (vuelta * i) / 5
      baja.push(radial(centro, a, (0.81 + azar() * 0.27) * r, h * (-0.4 + azar() * 0.35)))
      alta.push(radial(centro, a + 0.61, (0.65 + azar() * 0.24) * r, h * (0.23 + azar() * 0.43)))
    }
    for (let i = 0; i < 5; i++) {
      const j = (i + 1) % 5
      cara(cima, alta[i], alta[j], 1.57, 1.25, 1.13)
      cara(alta[i], baja[j], alta[j], 1.25, 0.61, 1.13)
      cara(alta[i], baja[i], baja[j], 1.16, 0.58, 0.65)
      cara(base, baja[j], baja[i], 0.3, 0.63, 0.61)
    }
  }

  function frondosa(pie: Punto, h: number, r: number, azar: Rng, tinte?: number, perenne = false) {
    const fase = azar() * vuelta
    const cima = radial(pie, fase, r * 0.13, 0.84 * h)
    madera(radial(pie, 0, 0, -0.09 * h), cima, h * (perenne ? 0.068 : 0.052), 5, 0x735849)
    const color = tinte ?? azar.pick(perenne ? coihues : zona === 'lacar' ? lengas : verano)
    for (let i = 0; i < 4; i++) {
      const a = fase + i * 2.4
      const y = 0.48 + 0.07 * i + azar() * 0.04
      const extremo = radial(pie, a, (0.4 + azar() * 0.13) * r, h * y)
      madera(radial(pie, 0, 0, h * (0.24 + i * 0.065)), extremo, 0.025 * h, 3)
      tono.set(color).multiplyScalar(0.65 + 0.1 * i + azar() * 0.24)
      mata(extremo, r * (perenne ? 0.57 : 0.46), h * ((perenne ? 0.115 : 0.16) + azar() * 0.07), azar)
    }
    tono.set(color).multiplyScalar(1.25)
    mata(cima, r * 0.63, h * 0.185, azar)
  }

  // En el pehuén adulto queda despejada la mayor parte del tronco.
  // Cada verticilo arma una sombrilla de brazos de puntas ascendentes.
  function pehuen(pie: Punto, h: number, r: number, azar: Rng) {
    const base = azar.pick([0x255341, 0x254e3d, 0x376749])
    const fase = azar() * vuelta
    madera(radial(pie, 0, 0, -0.08 * h), radial(pie, 0, 0, h), 0.05 * h, 6, 0x6c5243)
    for (let i = 0; i < 8; i++) {
      const a = fase + i * 2.4
      const altura = 0.61 + i * 0.032
      const brazo = radial(pie, a, r * (0.77 - i * 0.05), h * (altura + 0.052))
      const arranque = radial(pie, a, 0, h * altura)
      madera(arranque, brazo, 0.026 * h, 3, 0x594131)
      tono.set(base).multiplyScalar(0.8 + i * 0.087)
      const l = radial(brazo, a - 1.57, r * 0.22, 0.031 * h)
      const d = radial(brazo, a + 1.57, r * 0.22, 0.031 * h)
      const punta = radial(brazo, a, 0.13 * r, h * 0.131)
      cara(arranque, l, punta, 0.48, 0.98, 1.5)
      cara(arranque, punta, d, 0.48, 1.5, 0.98)
      cara(l, brazo, punta, 0.97, 0.62, 1.4)
      cara(brazo, d, punta, 0.62, 0.95, 1.4)
      cara(arranque, brazo, l, 0.4, 0.6, 0.96)
      cara(arranque, d, brazo, 0.4, 0.96, 0.6)
    }
    tono.set(base).multiplyScalar(1.23)
    mata(radial(pie, fase, 0.07 * r, h * 0.914), r * 0.51, h * 0.086, azar)
  }

  // La corteza canela del arrayán queda visible entre ejes curvos. Ñire
  // y lenga de altura abren sus copas casi al ras de la roca. El notro
  // conserva el verde en otoño, cuando ya no tiene racimos bermellón.
  function matorral(pie: Punto, h: number, r: number, azar: Rng, especie: Especie) {
    const arrayan = especie === 'arrayan'
    const notro = especie === 'notro'
    const corteza = arrayan ? 0xda722e : 0x79533a
    const fase = azar() * vuelta
    const color = azar.pick(
      arrayan || notro ? [0x216447, 0x397c45, 0x447b3f] : zona === 'lacar' ? lengas : [0x80a440, 0x91ac47, 0x76a044],
    )
    for (let i = 0; i < 4; i++) {
      const a = fase + 2.39 * i
      const base = radial(pie, a, r * 0.09, -0.09 * h)
      const codo = radial(pie, a - 0.66, r * (arrayan ? 0.2 : 0.36), h * (arrayan ? 0.38 : 0.2))
      const punta = radial(pie, a, r * (i === 3 ? 0.12 : 0.49), h * ((arrayan ? 0.62 : 0.47) + i * (arrayan ? 0.066 : 0.1)))
      madera(base, radial(codo, a, 0, 0.145 * h), arrayan ? 0.067 * h : 0.042, 4, corteza)
      madera(codo, punta, arrayan ? 0.049 * h : 0.035, 4, corteza)
      if (arrayan && i % 2 === 0) madera(radial(codo, a, 0.032 * h, 0), radial(codo, a, 0.027 * h, 0.095 * h), 0.021 * h, 3, 0xf5c692)
      tono.set(color).multiplyScalar(0.72 + i * 0.16 + azar() * 0.17)
      mata(punta, r * 0.51, h * (arrayan ? 0.19 : 0.24), azar)
      if (notro && zona === 'bariloche') {
        tono.set(i % 2 ? 0xfa4223 : 0xe62d19)
        const flor = radial(punta, a, 0.23 * r, h * 0.2)
        racimo(flor, r * 0.165, h * 0.13, a)
      }
    }
  }
  function racimo(p: Punto, r: number, h: number, a: number) {
    const arriba = radial(p, a, 0.45 * r, h)
    const abajo = radial(p, 0, 0, -h * 0.63)
    for (let i = 0; i < 4; i++) {
      const l = radial(p, a + (i * Math.PI) / 2, r, 0)
      const d = radial(p, a + ((i + 1) * Math.PI) / 2, r, 0)
      cara(arriba, l, d, 1.74, 0.94, 1.23)
      cara(abajo, d, l, 0.57, 1.23, 0.94)
    }
  }
  function plantar(pie: Punto, h: number, r: number, especie: Especie, azar: Rng, tinte?: number): Tronco {
    const inicio = vertices.length / 3
    if (especie === 'cipres') cipres(pie, h, r, azar, tinte)
    else if (especie === 'pehuen') pehuen(pie, h, r, azar)
    else if (especie === 'coihue' || (especie === 'lenga' && (!monte || pie[1] < 0.47)))
      frondosa(pie, h, r, azar, tinte, especie === 'coihue')
    else matorral(pie, h, r, azar, especie)
    return { inicio, fin: vertices.length / 3, x: pie[0] - f.cx, y: pie[1], z: pie[2] - f.cz }
  }
  return { plantar, tono, cara, madera, mata }
}

// La plaza conserva los lotes libres, la paleta de otoño y el tamaño reservado
// para cada copa. Cada lote tiene su propia semilla, independiente de sus vecinos.
export function jardinAndino(p: Placed, f: Field, zona: Zona): Plantar {
  return (pie, h, frondosa, color, angulo, vertices, colores) => {
    const azar = createRng(Math.imul(p.def.id + 371, 0x9e3779b1) ^ Math.round(angulo * 10000))
    const { plantar } = formas(vertices, colores, f, zona, false)
    return plantar(pie, h, h * (frondosa ? 0.3 : 0.21), frondosa ? 'lenga' : 'cipres', azar, color)
  }
}

export function arboleda(p: Placed, f: Field, fields: Field[], ground: BufferGeometry, zona: Zona, board?: Board): BufferGeometry {
  const pos = ground.getAttribute('position')
  const normal = ground.getAttribute('normal')
  const piso = ground.getAttribute('color')
  const semilla = Math.imul(p.def.id + 371, 0x9e3779b1)
  const rng = createRng(semilla)
  const monte = p.def.kind === 'monte'
  const vertices: number[] = [],
    colores: number[] = []
  const arboles: Tronco[] = []
  const { plantar, tono, cara, madera, mata } = formas(vertices, colores, f, zona, monte)

  // Se plantan sobre vértices de la superficie ya modelada, incluidas
  // las agujas y laderas que se elevan después de generar la grilla base.
  const sitios: Sitio[] = []
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i)
    const dx = Math.abs(x - f.cx),
      dz = Math.abs(z - f.cz)
    const borde = APOTHEM - Math.max(dx, dx * 0.5 + dz * 0.8660254)
    if (borde > 0.065) sitios.push({ i, x, y, z, borde, normal: normal.getY(i) })
  }
  const a = rng() * vuelta
  const claro = radial([f.cx, 0, f.cz], a, 0.42 + rng() * 0.65, 0)
  // Reservar posiciones y espacio de copa antes del colapso. La costa
  // puede cambiar la especie sin desplazar los árboles del sector opuesto.
  const pies: (Pie & { i: number })[] = []
  const faldeo = ground.userData.cordillera?.nivel === 1
  const limite = monte ? (faldeo ? rng.int(12, 16) : rng.int(7, 12)) : rng.int(17, 22)
  rng.shuffle(sitios)
  const ocupados = new Set<number>()
  for (let ronda = 0; ronda < (monte ? 1 : 2); ronda++)
    for (const s of sitios) {
      if (pies.length === limite) break
      const x = s.x - f.cx,
        z = s.z - f.cz
      const lado = sectorBosque(x, z)
      const bordePrioritario = !monte && !ronda
      if (bordePrioritario && (ocupados.has(lado) || Math.hypot(x, z) < 1.01)) continue
      if (s.normal < 0.49 || s.y > (faldeo ? 1.23 : 0.86)) continue
      const azar = createRng(semilla ^ Math.imul(s.i, 0x85ebca6b))
      const r = monte ? 0.125 + azar() * 0.099 : (bordePrioritario ? 0.295 : 0.195) + azar() * 0.136
      if (s.borde < r * 1.12 || (!monte && Math.hypot(s.x - claro[0], s.z - claro[2]) < 0.28 + r)) continue
      if (pies.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < (p.r + r + 0.022) ** 2)) continue
      pies.push({ x, z, r, y: s.y, i: s.i })
      ocupados.add(lado)
    }
  const plan = rodales(p, pies, board)
  for (const [i, { x, y, z, r, i: indice }] of pies.entries()) {
    const { especie, porte } = plan[i]
    const azar = createRng(semilla ^ Math.imul(indice, 0x9e3779b1))
    const alto = alturas[especie] * (0.69 + 0.16 * porte + azar() * 0.15)
    const altura = monte ? (y > 0.47 ? 0.21 + azar() * 0.18 : alto * 0.62) : alto
    const radio = especie === 'cipres' ? Math.min(r, altura * 0.207) : r
    arboles.push(plantar([x + f.cx, y, z + f.cz], altura, radio, especie, azar))
  }

  // Sombra de contacto suave en la hierba. El borde común conserva su color.
  for (const { i, x, z, borde } of sitios) {
    let luz = 1
    for (const p of pies) {
      const d = ((x - f.cx - p.x) ** 2 + (z - f.cz - p.z) ** 2) / (p.r * p.r)
      luz = Math.min(luz, 0.35 + d * 0.33)
    }
    const factor = 1 - (1 - luz) * Math.min(1, borde * 4)
    piso.setXYZ(i, piso.getX(i) * factor, piso.getY(i) * factor, piso.getZ(i) * factor)
  }
  // El claro se lee desde arriba por los lupinos y las matas de pasto.
  let flores = monte ? 0 : 3,
    piedras = monte ? 9 : 5,
    pastos = monte ? 12 : 33
  const vecinos = fields.filter((v) => v !== f && v.shapes.plazas.length)
  const coihual = pies.filter((_, i) => plan[i].especie === 'coihue')
  for (const { x, y, z, borde, normal } of sitios) {
    if (!flores && !piedras && !pastos) break
    if (y > 0.99 || normal < 0.55 || pies.some((p) => (p.x + f.cx - x) ** 2 + (p.z + f.cz - z) ** 2 < (p.r * 0.69) ** 2)) continue
    const centro: Punto = [x, y - 0.018, z]
    if (flores && borde > 0.28 && Math.hypot(x - claro[0], z - claro[2]) < 0.43) {
      flores--
      const color = rng.pick([0x9862cb, 0xbd78e1, 0xe975b3])
      for (let j = 0; j < 4; j++) {
        const c = radial(centro, j * 2.4, 0.04 * j, 0)
        const h = 0.19 + rng() * 0.15
        madera(c, radial(c, 0, 0, h * 0.83), 0.012, 3)
        tono.set(color)
        mata(radial(c, 0, 0, h * 0.73), 0.042, h * 0.36, rng)
      }
    } else if (piedras && borde > 0.19 && (monte || borde < 0.55)) {
      piedras--
      tono.set(rng.pick([0x977e67, 0x948879, 0xa5987a]))
      mata(centro, 0.065 + rng() * 0.102, 0.046 + rng() * 0.094, rng)
    } else if (pastos && !vecinos.some((v) => Math.hypot(x - v.cx, z - v.cz) < 1.87)) {
      pastos--
      // Las cañas de colihue del sotobosque asoman junto a los coihues.
      // Su generador no modifica la posición de los pastos de otras zonas.
      if (!monte && borde > 0.2 && coihual.some((p) => (x - f.cx - p.x) ** 2 + (z - f.cz - p.z) ** 2 < (p.r * 1.31) ** 2)) {
        for (let j = 0; j < 3; j++) {
          const a = j * 2.4 + x
          const punta = radial(centro, a, 0.097, 0.33 + j * 0.06)
          madera(centro, punta, 0.014, 3, 0x94a84d)
          tono.set(0x78a033)
          for (let k = 0; k < 5; k++) {
            const eje = a + 2.4 * k
            const c = radial(punta, a, -0.01 * k, -k * 0.045)
            cara(
              radial(c, eje - 1.57, 0.032, -0.04),
              radial(c, eje + 1.57, 0.032, -0.04),
              radial(c, eje, 0.11, 0.061),
              0.69,
              0.94,
              1.5,
            )
          }
        }
      }
      tono.set(rng.pick([0x8fad3c, 0xb7ba57, 0x629140]))
      for (let j = 0; j < 4; j++) {
        const a = rng() * vuelta
        cara(
          radial(centro, a - 1.57, 0.03, 0),
          radial(centro, a + 1.57, 0.03, 0),
          radial(centro, a, 0.074, 0.08 + rng() * 0.085),
          0.46,
          0.61,
          1.56,
        )
      }
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  g.setAttribute('color', new Float32BufferAttribute(colores, 3))
  g.computeVertexNormals()
  g.userData.arboles = arboles
  g.userData.rodales = plan
  return g
}
