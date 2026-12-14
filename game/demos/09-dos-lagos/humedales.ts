import { BufferGeometry, Color, Float32BufferAttribute } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { neighbor } from '../../src/shared/hex.ts'
import { createRng, valueNoise, type Rng } from '../../src/shared/random.ts'
import { variante } from '../../src/shared/variante.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { APOTHEM, dirOf, type Field } from '../05-juego/terrain.ts'
import { arroyo, distanciaArroyo } from './arroyos.ts'
import { ordenDeSiembra } from './flora.ts'
import { caminoRural } from './calles.ts'
import { salidasDe, uneCamino } from './conexiones.ts'
import { tipoDe, type Zona } from './partida.ts'

const unidad = (n: number) => Math.max(0, Math.min(1, n))
const vuelta = Math.PI * 2
const direcciones = [0, 1, 2, 3, 4, 5].map(dirOf)
const turba = new Color(0x764433),
  cobre = new Color(0xc65d33),
  miel = new Color(0xd19538)
const verde = new Color(0x69883a),
  seco = new Color(0xd5c863),
  pasto = new Color(0x83b74c)
const flores = [0xfff8d3, 0xffce42, 0xf8f1e4, 0xd49fe2]

// Las pozas son parte del mismo espejo que el cauce, incluso si desemboca
// en otra ficha. La depresión central recibe a todos los brazos posibles.
function lagunas(rng: Rng, estilo: number, angulo: number) {
  const giro = rng() * vuelta - angulo
  const dx = Math.cos(giro),
    dz = Math.sin(giro)
  const extra = rng.chance(0.55)
  const forma = rng() * 7
  return (x: number, z: number) => {
    const u = x * dx + z * dz,
      v = z * dx - x * dz
    const grano = valueNoise(u * 4.3, v * 5, 419) - 0.5
    const onda = 0.1 * Math.sin(u * 5 + forma) + 0.11 * grano
    if (estilo === 2) {
      const cuenco = Math.hypot(u * 0.73, v + onda) - 0.76
      const bahia = Math.hypot(u - 0.35, v - 0.55) - 0.45
      return Math.min(cuenco, bahia) + grano * 0.12
    }
    if (estilo === 1) {
      const hilo = Math.abs(v + onda * 1.7 + 0.06 * Math.sin(2.5 * u))
      const banda = Math.min(hilo * 0.8, Math.abs(hilo - 0.72))
      return Math.max(banda - 0.165, Math.hypot(u * 0.87, v) - 1.16) + grano * 0.081
    }
    const centro = Math.hypot(u * 0.58, v + onda) - 0.49
    const baja = Math.hypot((u - 0.32) * 0.56, v - 1.02 + onda * 0.61) - 0.27
    const alta = extra ? Math.hypot((u + 0.45) * 0.8, v + 0.99 - u * 0.17) - 0.31 : Infinity
    return Math.min(centro, baja, alta) + grano * 0.087
  }
}

function tapiz(rng: Rng, otono: boolean) {
  const xyz: number[] = [],
    rgb: number[] = []
  const color = new Color()
  function punto(x: number, y: number, z: number, luz: number) {
    xyz.push(x, y, z)
    rgb.push(color.r * luz, color.g * luz, color.b * luz)
  }
  function mata(x: number, y: number, z: number, junco: boolean, flor: boolean) {
    const h = (0.7 + 0.5 * rng()) * (junco ? 0.27 : 0.15)
    const ancho = junco ? 0.024 : 0.033
    const tinte = junco ? (otono ? 0xb55c26 : 0x83932f) : otono ? 0xd08b38 : 0x85a834
    const brisa = h * 0.18
    const a = rng() * vuelta
    for (let i = 0; i < 6; i++) {
      const ang = a + i * 2.4
      const dx = Math.cos(ang),
        dz = Math.sin(ang)
      const r = 0.07 + rng() * 0.05
      color.set(rng.chance(0.3) ? 0xe4c858 : tinte)
      punto(x - dz * ancho, y - 0.025, z + dx * ancho, 0.37)
      punto(x + dz * ancho, y - 0.025, z - dx * ancho, 0.57)
      punto(x + dx * r + brisa, y + h * (0.62 + 0.39 * rng()), z + dz * r, 1.49)
    }
    if (!flor) return
    // Las espigas crecen en la orilla. Las flores bajas dejan visible el claro.
    const cima = y + h * 1.19
    color.set(0x727632)
    punto(x - 0.016, y, z, 0.72)
    punto(x + 0.016, y, z, 0.82)
    punto(x + brisa, cima, z, 1)
    color.set(junco ? 0xdf9a3b : rng.pick(flores))
    for (let i = 0; i < 5; i++) {
      const ang = a + (i * vuelta) / 5
      const dx = Math.cos(ang),
        dz = Math.sin(ang)
      const r = junco ? 0.036 : 0.082,
        s = junco ? 0.022 : 0.036
      punto(x + brisa, cima + (junco ? 0.082 : -0.036), z, 0.81)
      punto(x + brisa + r * dx - s * dz, cima, z + r * dz + s * dx, 1.36)
      punto(x + brisa + r * dx + s * dz, cima, z + r * dz - s * dx, 1.21)
    }
  }
  function musgo(x: number, y: number, z: number) {
    const r = 0.084 + rng() * 0.089,
      fase = rng() * vuelta
    color.set(rng.pick([0x789130, 0x919936, 0xc18a33, 0xb45027]))
    for (let i = 0; i < 6; i++) {
      const a = fase + (i * vuelta) / 6,
        b = fase + ((i + 1) * vuelta) / 6
      punto(x, y + r * 0.76, z, 1.46)
      punto(x + Math.cos(b) * r, y - 0.04, z + Math.sin(b) * r, 0.65)
      punto(x + Math.cos(a) * r, y - 0.04, z + Math.sin(a) * r, 0.55)
    }
  }
  function terminar() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(xyz, 3))
    g.setAttribute('color', new Float32BufferAttribute(rgb, 3))
    g.computeVertexNormals()
    return g
  }
  return { mata, musgo, terminar }
}

export function humedal(p: Placed, f: Field, board: Board, zona: Zona, g: BufferGeometry): BufferGeometry {
  const tipo = tipoDe(p.def),
    turbal = tipo === 'turbal'
  const rng = createRng(Math.imul(p.def.id + 23, 0x190751) ^ Math.imul(variante(p.def), 0x15bc8b))
  const otono = zona === 'lacar'
  const orden = ordenDeSiembra(g, p.rot)
  const angulo = (p.rot * Math.PI) / 3
  const pozas = lagunas(rng, variante(p.def), angulo)
  const { mata, musgo, terminar } = tapiz(rng, otono)
  const lados = salidasDe(p)
  const vecinos = direcciones.map((_, i) => board.get(neighbor(p.cell, i)))
  const ejes = lados.map((l) => {
    const vecino = vecinos[l]
    const cerro = vecino && tipoDe(vecino.def) === 'monte' && uneCamino(p, vecino, l)
    const [nx, nz] = direcciones[l]
    return { nx, nz, cerro }
  })
  if (ejes.some((e) => e.cerro)) g.userData.calle = true
  const pos = g.getAttribute('position'),
    rgb = g.getAttribute('color')
  const base = new Color(),
    tono = new Color()
  for (let j = 0; j < pos.count; j++) {
    const i = orden?.[j] ?? j
    const X = pos.getX(i),
      Z = pos.getZ(i)
    const x = X - f.cx,
      z = Z - f.cz
    let margen = APOTHEM,
      libre = APOTHEM
    for (let k = 0; k < 6; k++) {
      const [nx, nz] = direcciones[k]
      const d = APOTHEM - x * nx - z * nz
      margen = Math.min(margen, d)
      if (tipoDe(vecinos[k]?.def) !== tipo) libre = Math.min(libre, d)
    }
    // El mosaico de musgos de dos turbales vecinos se muestrea en
    // coordenadas del Mapa. Solo se corta al cambiar de paisaje.
    const correccion = margen < 0 ? APOTHEM / (APOTHEM - margen) - 1 : 0
    const mx = X + x * correccion,
      mz = Z + z * correccion
    const fibra = valueNoise(1.81 * mx, 2.62 * mz, 133)
    const grano = valueNoise(6 * mx, 8 * mz, 781)
    const mezcla = unidad(libre * 2.8)
    const interior = unidad(margen * 3)
    let y = pos.getY(i)
    let junco = false,
      permitido = margen > 0.19
    if (turbal) {
      const d = Math.min(pozas(x, z), distanciaArroyo(x, z, lados) - 0.18)
      const elevacion = unidad((d - 0.03) * 4.2)
      const rojo = unidad(0.8 * fibra + 0.36 * grano + (otono ? 0.11 : 0))
      tono
        .copy(verde)
        .lerp(miel, unidad((rojo - 0.28) * 2.96))
        .lerp(cobre, unidad((rojo - 0.57) * 3.4))
      tono.lerp(turba, (1 - elevacion) * 0.71).multiplyScalar(0.74 + 0.51 * grano)
      const almohadilla = elevacion * (0.043 + grano * 0.135 + 0.041 * Math.sin(fibra * 7))
      y += interior * (almohadilla - y)
      permitido &&= d > 0.073
      junco = d < 0.23
    } else {
      tono.copy(pasto).lerp(seco, unidad(0.71 * fibra + 0.22 * grano + (otono ? 0.33 : 0)))
      // El coirón queda al costado de las banquinas de ripio.
      if (ejes.length) {
        let d = Math.hypot(x, z) - 0.47
        for (const { nx, nz, cerro } of ejes) {
          const v = x * nx + z * nz
          if (v <= 0) continue
          const u = Math.abs(x * nz - z * nx)
          d = Math.min(d, u - 0.205)
          // El camino continúa a la misma altura que el paso entre Cerros.
          if (cerro && v > 1.4) {
            const peso = unidad((u * (1 + correccion) - 0.278) / (0.828 - 0.278))
            y *= peso * peso * (3 - 2 * peso)
          }
        }
        permitido &&= d > 0.11
        y *= 1 - interior * unidad(1.5 - d * 4)
      }
    }
    base.fromBufferAttribute(rgb, i).lerp(tono, mezcla * (turbal ? 1 : 0.79))
    rgb.setXYZ(i, base.r, base.g, base.b)
    pos.setY(i, y)
    if (!permitido) continue
    // La distribución del coirón y las flores pertenece a la ficha.
    // Se conserva la altura recién calculada en el punto de destino.
    const sx = pos.getX(j),
      sz = pos.getZ(j)
    const densidad = orden ? valueNoise(1.81 * sx, 2.62 * sz, 133) : fibra
    if (rng.chance(junco ? 0.23 : 0.025 + 0.077 * unidad((densidad - 0.44) * 4))) {
      if (turbal && !junco && (orden ? valueNoise(6 * sx, 8 * sz, 781) : grano) > 0.42) musgo(sx, y, sz)
      else mata(sx, y, sz, junco, rng.chance(junco ? 0.52 : turbal ? 0.07 : 0.26))
    }
  }
  g.computeVertexNormals()
  const vegetacion = terminar()
  if (orden) vegetacion.translate(-f.cx, 0, -f.cz).rotateY(angulo).translate(f.cx, 0, f.cz)
  const trazo = turbal ? arroyo(p, board, g, pozas) : caminoRural(p, board)
  if (!trazo) return vegetacion
  const malla = mergeGeometries([vegetacion, trazo])!
  vegetacion.dispose()
  trazo.dispose()
  return malla
}
