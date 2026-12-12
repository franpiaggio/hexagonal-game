import { vivienda } from '../06-valle/pueblos.ts'
import { hosteria } from './hosteria.ts'
import type { Edificio } from './manzana.ts'

export function edificar(e: Edificio) {
  if (e.ala) return hosteria(e.ala)
  const g = vivienda({ ...e.casa, pisos: e.pisos })
  const pos = g.getAttribute('position')
  const lift = (y: number) => (y < 0 ? -0.058 : y + Math.max(0, y - 0.068) * 0.23)
  for (let i = 0; i < pos.count; i++) pos.setY(i, lift(pos.getY(i)))
  for (const v of g.userData.chimneys) v[1] = lift(v[1])
  g.computeVertexNormals()
  return g
}
