import { BufferAttribute, Color, Mesh, type BufferGeometry, type Group } from 'three'
import { createRng, valueNoise } from '../../src/shared/random.ts'

type Manto = { base: Float32Array; nieve: Float32Array; vidrios: number[] }
const mantos = new WeakMap<BufferGeometry, Manto>()
const ambar = new Color(0xffbe53)
const unidad = (x: number) => Math.max(0, Math.min(1, x))

// El terreno comparte vértices. Las casas y la vegetación usan triángulos
// independientes, así que se pueden conservar las paredes y los bajos de cada rama.
function acumular(mesh: Mesh<BufferGeometry>, base: Float32Array): Manto {
  const geo = mesh.geometry
  const p = geo.getAttribute('position'),
    n = geo.getAttribute('normal')
  const suelo = !!geo.index
  const nieve = base.slice(),
    vidrios: number[] = []
  const origen = mesh.matrixWorld.elements
  for (let i = 0; i < p.count; i++) {
    const j = i * 3
    const r = base[j],
      g = base[j + 1],
      b = base[j + 2]
    if (r > 2 || Math.abs(r - ambar.r) + Math.abs(g - ambar.g) + Math.abs(b - ambar.b) < 0.0001) {
      vidrios.push(j)
      continue
    }
    const cara = n.getY(i)
    const arriba = mesh.userData.casa && cara < 0 && cara > -0.98 ? -cara : cara
    const y = p.getY(i)
    if (arriba < 0.12 || y < -0.03) continue
    const x = p.getX(i) + origen[12],
      z = p.getZ(i) + origen[14]
    // Coordenadas continuas entre fichas, con grandes claros y vetas finas.
    const viento = valueNoise(x * 1.18, z * 1.18, 611) - 0.5
    let carga: number
    if (suelo) {
      const grano = valueNoise(x * 5, z * 5, 994) - 0.5
      const altura = unidad((y - 0.2) * 1.15)
      const camino = unidad((r / (g + 0.001) - 0.95) * 3.5) * (1 - altura)
      const pendiente = unidad((arriba - 0.27 + altura * 0.24) * 1.8)
      carga = unidad(0.73 + viento * 0.76 + grano * 0.18 + altura * 0.21) * pendiente * (1 - 0.79 * camino)
      if (y > 0.8 && b > 0.55) carga *= 0.26
    } else if (!mesh.userData.casa && g > r * 1.2 && g > b * 1.13) {
      // En las coronas cónicas se cubre la punta sin borrar el verde del borde.
      const a = i - (i % 3)
      const pie = Math.min(p.getY(a), p.getY(a + 1), p.getY(a + 2))
      const punta = unidad((y - pie - 0.035) * 4.2)
      carga = (0.04 + 0.52 * punta + 0.2 * arriba) * (0.83 + 0.43 * viento)
    } else {
      // La chapa de la vertiente a sotavento retiene más nieve que la opuesta.
      const expuesta = unidad((arriba - 0.18) * 1.85)
      const abrigo = 0.55 + viento * 0.34 + n.getX(i) * 0.16
      carga = expuesta * abrigo * (y < 0.17 ? 0.48 : 1)
    }
    const brillo = 0.87 + arriba * 0.1 + viento * 0.12
    nieve[j] += (0.73 * brillo - r) * carga
    nieve[j + 1] += (0.84 * brillo - g) * carga
    nieve[j + 2] += (0.98 * brillo - b) * carga
  }
  return { base, nieve, vidrios }
}

// Solo se calcula la capa al estrenar una geometría. El mismo atributo conserva
// su búfer en la GPU y los cristales acompañan los cambios de iluminación.
export function nevar(root: Group, activo: boolean): void {
  root.traverse((mesh) => {
    if (!(mesh instanceof Mesh)) return
    const geo: BufferGeometry = mesh.geometry
    const color = geo.getAttribute('color')
    if (!(color instanceof BufferAttribute) || !(color.array instanceof Float32Array) || color.itemSize !== 3) return
    let m = mantos.get(geo)
    const cubrir = activo && !mesh.userData.agua && !geo.userData.ribera
    if (!m || (color.array !== m.base && color.array !== m.nieve)) {
      if (!cubrir || !geo.hasAttribute('normal') || !geo.hasAttribute('position')) return
      m = acumular(mesh, color.array)
      mantos.set(geo, m)
    }
    const destino = cubrir ? m.nieve : m.base
    if (color.array === destino) return
    for (const j of m.vidrios) {
      destino[j] = color.array[j]
      destino[j + 1] = color.array[j + 1]
      destino[j + 2] = color.array[j + 2]
    }
    color.array = destino
    color.needsUpdate = true
  })
}

const azar = createRng(5289)
const particulas = Array.from({ length: 120 }, () => ({
  x: azar(),
  y: azar(),
  fase: azar() * Math.PI * 2,
  velocidad: 0.74 + azar() * 0.56,
}))

// Tres planos de deriva, una sola pasada de relleno por plano.
export function copos(g: CanvasRenderingContext2D, t: number, w: number, h: number): void {
  if (w <= 0 || h <= 0) return
  const cantidad = Math.min(particulas.length, Math.max(30, Math.round((w * h) / 6500)))
  g.save()
  for (let plano = 0; plano < 3; plano++) {
    g.beginPath()
    g.fillStyle = plano === 0 ? 'rgba(255,255,255,.42)' : plano === 1 ? 'rgba(255,255,255,.69)' : 'rgba(255,255,255,.53)'
    for (let i = plano; i < cantidad; i += 3) {
      const p = particulas[i]
      const tiempo = t * p.velocidad
      const radio = (0.65 + plano * 0.55) * p.velocidad
      const x = ((p.x * (w + 40) + tiempo * (4 + plano * 2) + 12 * Math.sin(tiempo * 0.64 + p.fase)) % (w + 40)) - 20
      const y = ((p.y * (h + 10) + tiempo * (14 + plano * 11)) % (h + 10)) - 5
      g.moveTo(x + radio, y)
      g.arc(x, y, radio, 0, Math.PI * 2)
    }
    g.fill()
  }
  g.restore()
}
