import { BufferGeometry, Color, Float32BufferAttribute, ShaderMaterial } from 'three'
import { createRng, fbm, valueNoise } from '../../src/shared/random.ts'
import { MOODS } from '../05-juego/moods.ts'
import { APOTHEM, sampleAt, type Field } from '../05-juego/terrain.ts'
import type { Art } from '../06-valle/paisaje.ts'
import { construcciones } from '../06-valle/pueblos.ts'
import { vegetacion } from '../06-valle/vegetacion.ts'
import { key } from '../../src/shared/hex.ts'
import type { Board } from '../05-juego/rules.ts'
import { esPatio, type Edificio } from './manzana.ts'
import { patio, plaza } from './plaza.ts'
import { FARO } from './isla.ts'

const unit = (t: number) => Math.max(0, Math.min(t, 1))
const grass = new Color('#88b942'),
  spring = new Color('#c8d45a'),
  moss = new Color('#447839')
const path = new Color('#f5c586'),
  trail = new Color('#c28b48')
const slate = new Color('#544e66'),
  granite = new Color('#ad8f80')
const ice = new Color('#a5c9eb'),
  snow = new Color('#fffcf0')

// Las agujas se levantan dentro de la Celda, dejando intacto el perfil
// compartido con el resto del Mapa y el apoyo de la vegetación al pie del cerro.
function suelo(g: BufferGeometry, own: Field) {
  const pos = g.getAttribute('position')
  const rgb = g.getAttribute('color')
  const [ox, oz] = own.shapes.center
  const seed = valueNoise(ox, oz, 733)
  const phase = seed * Math.PI * 2
  const heading = phase - (own.rot * Math.PI) / 3
  const ca = Math.cos(heading),
    sa = Math.sin(heading)
  const high = own.shapes.peaks.length > 4
  const spine = Math.exp(-(own.cx ** 2) / 6)
  const summit = Math.min(4.5, (own.shapes.peaks.length > 5 ? 3.63 : 3.28) + 0.59 * seed + 0.73 * spine)
  if (high) {
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i)
      if (y < 0.36) continue
      const x = pos.getX(i) - own.cx,
        z = pos.getZ(i) - own.cz
      const inset = APOTHEM - Math.max(Math.abs(x), Math.abs(x) / 2 + (Math.abs(z) * Math.sqrt(3)) / 2)
      const u = ca * x + sa * z - 0.24,
        v = ca * z - sa * x + 0.14
      const angle = Math.atan2(v, u)
      const spurs = 0.13 * Math.sin(angle * 5 + phase) + 0.09 * Math.cos(angle * 3) + 0.043 * Math.cos(angle * 9)
      const crags = fbm(x * 3.7, z * 3.7, 719) - 0.5
      const tip = 1 - Math.hypot(u * 0.84, v) * (0.84 + spurs)
      const tooth = 0.71 + 0.09 * seed - Math.hypot(u + 0.73, v - 0.19) * (1.1 - spurs)
      const buttress = 0.56 - Math.hypot(u - 0.27, v + 0.68) * (0.7 + spurs)
      const crest = summit * Math.max(tip, tooth, buttress) + 0.38 * crags
      const blend = unit((inset - 0.04) * 1.95) * unit((y - 0.36) * 2.3)
      pos.setY(i, y + Math.max(0, Math.min(4.5, crest) - y) * blend)
    }
    g.computeVertexNormals()
  }

  const normal = g.getAttribute('normal')
  const paint = new Color()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i)
    const rough = fbm(x * 1.45, z * 1.45, 431) - 0.5
    const grain = valueNoise(x * 12, z * 12, 239) - 0.5
    const green = rgb.getY(i)
    const dirt = rgb.getX(i) / green
    paint.copy(grass).lerp(spring, unit((green - 0.24) * 5.8 + rough * 0.93))
    paint.lerp(moss, unit((0.3 - green) * 6.9))
    paint.lerp(trail, unit((dirt - 0.95) * 6)).lerp(path, unit((dirt - 0.985) * 7.6))
    if (y > 0.12) {
      const steep = 1 - normal.getY(i)
      const erosion = rough * 0.57 + grain * 0.15
      const rock = unit((y + erosion - 0.18) * 2.4)
      const seam = Math.sin(0.9 * x + 3.4 * z + y * 8 + 6 * rough)
      paint.lerp(slate, rock).lerp(granite, rock * unit(0.59 + rough - 0.39 * steep + 0.13 * seam))
      // La nieve baja por las canaletas, con hielo azulado en los cortes.
      const line = (high ? summit * 0.39 : 1.2) + steep * 0.63 + erosion * 1.91
      const white = unit((y - line) * 4.7)
      paint.lerp(ice, white).lerp(snow, white * unit(1.26 - steep * 0.85 + rough))
    }
    paint.multiplyScalar(1 + rough * 0.27 + grain * 0.14)
    rgb.setXYZ(i, paint.r, paint.g, paint.b)
  }
}

// Un sendero de ripio conecta la escalera del faro con el muelle.
// Las coordenadas del puerto son relativas al centro de esta Celda.
function jardin(own: Field, fields: Field[], ground: BufferGeometry) {
  const pos = ground.getAttribute('position')
  const rgb = ground.getAttribute('color')
  const c = new Color()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - own.cx,
      z = pos.getZ(i) - own.cz
    const sand = Math.hypot(x + 0.43, z - 0.18) - 0.61
    const walk = Math.hypot(x + 0.25 * (1 - z), Math.max(0, 0.61 - z, z - 1.08)) - 0.19
    const width = 0.07 * valueNoise(x * 8, z * 8, 701)
    const amount = unit((width - Math.min(walk, sand)) * 8)
    c.fromBufferAttribute(rgb, i).lerp(path, amount * 0.91)
    rgb.setXYZ(i, c.r, c.g, c.b)
  }
  // Reservar los cimientos del faro, las dos cabañas y la pasarela.
  const rng = createRng(7105)
  const xyz: number[] = [],
    colors: number[] = []
  const tint = new Color()
  const add = (x: number, y: number, z: number, light: number) => {
    xyz.push(x, y, z)
    colors.push(tint.r * light, tint.g * light, tint.b * light)
  }
  for (let i = 0; i < 163; i++) {
    const a = i * 2.39996
    const r = 0.95 + rng() * 0.67
    const dx = r * Math.cos(a),
      dz = r * Math.sin(a)
    if (Math.hypot(dx + 0.43, dz - 0.18) < 0.78 || (dz > 0.51 && Math.abs(dx) < 0.43)) continue
    if (Math.hypot(dx + 1.18, dz + 0.47) < 0.56 || Math.hypot(dx - 0.895, dz - 0.061) < 0.77) continue
    const x = own.cx + dx,
      z = own.cz + dz
    const s = sampleAt(fields, x, z)
    if (s.road < 0.15) continue
    const y = s.h
    const h = 0.065 + rng() * 0.076
    tint.set(rng.pick([0x699836, 0x9dc13d, 0x749637]))
    for (let j = 0; j < 3; j++) {
      const dx = Math.cos(a + j * 2.09),
        dz = Math.sin(a + j * 2.09)
      add(x - dz * 0.029, y - 0.014, z + dx * 0.029, 0.53)
      add(x + dz * 0.029, y - 0.014, z - dx * 0.029, 0.64)
      add(x + dx * 0.074, y + h, z + dz * 0.074, 1.3)
    }
    if (rng() > 0.47) continue
    tint.set(rng.pick([0xffdf58, 0xfff5e4, 0xff8d5c, 0xce87e4]))
    for (let j = 0; j < 4; j++) {
      const dx = Math.cos(a + (j * Math.PI) / 2),
        dz = Math.sin(a + (j * Math.PI) / 2)
      add(x, y + h * 0.63, z, 0.78)
      add(x + dx * 0.06 - dz * 0.026, y + h, z + dz * 0.06 + dx * 0.026, 1.3)
      add(x + dx * 0.06 + dz * 0.026, y + h, z + dz * 0.06 - dx * 0.026, 1.16)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  g.setAttribute('color', new Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

const island: Art = {
  key: 'bahia',
  light: MOODS.dia,
  water: new ShaderMaterial(),
  ground: suelo,
  flora(p, own, fields, ground) {
    if (p.cell.q === FARO.q && p.cell.r === FARO.r && p.def.kind === 'pradera') return jardin(own, fields, ground)
    return vegetacion(p, own, fields, ground)
  },
  town(p, own, fields, level) {
    const town = construcciones(p, own, fields, level)
    if (!town || p.def.center !== 'pueblo') return town
    // Se conservan los solares y las bases del barrio generado por WFC.
    const lift = (y: number) => y + Math.max(0, y - 0.068) * 0.23
    const pos = town.getAttribute('position')
    for (let i = 0; i < pos.count; i++) pos.setY(i, lift(pos.getY(i)))
    for (const point of town.userData.chimneys) point[1] = lift(point[1])
    town.computeVertexNormals()
    return town
  },
}

export function terreno(board?: Board, casas: Edificio[] = []): Art {
  if (!board) return island
  const lotes = new Map<string, number[]>()
  for (const { cell, sector } of casas) {
    const k = key(cell.q, cell.r)
    if (!lotes.has(k)) lotes.set(k, [])
    lotes.get(k)!.push(sector)
  }
  return {
    ...island,
    town(p, own, fields, level) {
      if (p.def.center === 'pueblo') return plaza(p, own, fields, lotes.get(key(p.cell.q, p.cell.r)) ?? [])
      return island.town(p, own, fields, level)
    },
    flora(p, own, fields, ground, town) {
      if (p.def.center === 'pueblo') return null
      if (esPatio(board, p.cell)) return patio(own, fields)
      return island.flora(p, own, fields, ground, town)
    },
  }
}
