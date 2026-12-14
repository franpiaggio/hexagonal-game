import { DoubleSide, Group, Matrix4, Mesh, MeshLambertMaterial, Vector3 } from 'three'
import { hexDistance, key, type Axial } from '../../src/shared/hex.ts'
import { edificar } from './arquitectura.ts'
import type { Edificio } from './barrios.ts'

type Casa = {
  mesh: Mesh
  clave: string
  altura: number
  bocas: Vector3[]
  humo: Vector3[]
}

type Cambio = {
  inicio?: number
  espera: number
  duracion: number
  alto: number
  largo: number
  ajuste: number
}

export function modeloCasa(e: Edificio) {
  // Las alas que comparten techo también comparten materiales. Ambos
  // estilos conviven en el Mapa y no cambian al alternar el follaje.
  const estilo = e.ala ? e.ala.techo : e.casa.paleta + (e.sectorLocal ?? e.sector)
  return edificar(e, estilo % 2 === 0 ? 'bariloche' : 'lacar')
}

export class Obras {
  readonly group = new Group()
  private material = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
  private solares = new Map<string, Casa>()
  private cambios = new Map<Casa, Cambio>()
  private chimeneas: Vector3[] = []
  private inicial = true
  private quieto = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : undefined

  // La escena conserva estas referencias entre ediciones. El humo acompaña
  // al techo sin crear vectores nuevos en cada cuadro.
  get chimneys(): Vector3[] {
    return this.chimeneas
  }

  private construir(e: Edificio): Casa {
    const g = modeloCasa(e)
    g.computeBoundingBox()
    const base = g.boundingBox!.min.y
    const salidas: number[][] = g.userData.chimneys ?? []
    // Una torre puede superar la cumbrera. La chimenea sigue la altura
    // de la casa incluso cuando cambia el remate de la esquina.
    const altura = Math.max(0.01, (salidas[0]?.[1] ?? g.boundingBox!.max.y) - base)
    const mesh = new Mesh(g, this.material)
    mesh.castShadow = mesh.receiveShadow = true
    // El eje Z local de cada ala apunta a la medianera. Al extenderla,
    // su ancho y el apoyo de los cimientos permanecen fijos.
    mesh.position.set(e.x, base, e.z)
    mesh.rotation.y = e.ala?.angle ?? 0
    mesh.updateMatrix()
    const local = new Matrix4().copy(mesh.matrix).invert()
    g.applyMatrix4(local)
    const bocas = salidas.map((v) => new Vector3().fromArray(v).applyMatrix4(local))
    this.group.add(mesh)
    return { mesh, clave: e.clave, altura, bocas, humo: bocas.map(() => new Vector3()) }
  }

  private aplicar(casa: Casa, alto: number, largo: number) {
    const { mesh, bocas, humo } = casa
    mesh.scale.set(1, alto, largo)
    mesh.updateWorldMatrix(true, false)
    for (let i = 0; i < bocas.length; i++) humo[i].copy(bocas[i]).applyMatrix4(mesh.matrixWorld)
  }

  private retirar(casa: Casa) {
    this.cambios.delete(casa)
    casa.mesh.removeFromParent()
    casa.mesh.geometry.dispose()
  }

  sync(casas: Edificio[], origen?: Axial, desdeVista = false): void {
    const nuevos = new Map<string, Casa>()
    const animar = !this.inicial && !this.quieto?.matches
    this.chimeneas = []
    for (const e of casas) {
      const id = key(e.cell.q, e.cell.r) + '/' + e.sector
      const anterior = this.solares.get(id)
      let casa: Casa
      if (anterior?.clave === e.clave) {
        // Confirmar la vista previa conserva la malla y su reloj.
        casa = anterior
        this.solares.delete(id)
      } else {
        casa = this.construir(e)
        // El barrio suspendido ya se veía completo antes del clic.
        const visible = desdeVista && origen && hexDistance(origen, e.cell) === 0
        if (animar && !visible) {
          // Si se toca de nuevo durante la obra, partir de la altura visible.
          const techo = anterior ? anterior.mesh.position.y + anterior.altura * anterior.mesh.scale.y : 0.055
          const alto = Math.max(0.04, (techo - casa.mesh.position.y) / casa.altura)
          const previa: Edificio | undefined = anterior?.mesh.userData.casa
          // Una medianera ya unida no vuelve a abrirse al cambiar los pisos.
          const unir = e.ala && !previa?.ala
          const largo = unir ? 0.54 : (anterior?.mesh.scale.z ?? 0.86)
          const distancia = origen ? hexDistance(origen, e.cell) : 0
          this.cambios.set(casa, {
            espera: Math.min(126, distancia * 73) + e.sector * 7,
            duracion: anterior ? 290 : 340,
            alto,
            largo,
            // Una reforma a igual altura se asienta una sola vez.
            ajuste: previa?.pisos === e.pisos && !unir ? Math.max(0, 0.1 - Math.abs(alto - 1)) : 0,
          })
          this.aplicar(casa, alto, largo)
        } else this.aplicar(casa, 1, 1)
      }
      casa.mesh.userData.casa = e
      casa.mesh.userData.cell = e.cell
      this.chimeneas.push(...casa.humo)
      nuevos.set(id, casa)
    }
    // Tanto las bajas como las sustituciones dejan de participar del raycast.
    for (const vieja of this.solares.values()) this.retirar(vieja)
    this.solares = nuevos
    this.inicial = false
  }

  tick(ms: number): boolean {
    if (!this.cambios.size) return false
    const terminar = this.quieto?.matches
    for (const [casa, c] of this.cambios) {
      c.inicio ??= ms + c.espera
      if (!terminar && ms < c.inicio) continue
      const t = terminar ? 1 : Math.min(1, (ms - c.inicio) / c.duracion)
      const u = t * t * (3 - 2 * t)
      const alto = c.alto * (1 - u) + u - c.ajuste * 4 * u * (1 - u)
      this.aplicar(casa, alto, c.largo * (1 - u) + u)
      if (t === 1) this.cambios.delete(casa)
    }
    return true
  }

  dispose(): void {
    for (const casa of this.solares.values()) this.retirar(casa)
    this.solares.clear()
    this.chimeneas = []
    this.material.dispose()
    this.group.removeFromParent()
    this.inicial = true
  }
}
