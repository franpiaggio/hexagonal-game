// 3D view of the tile pile in the bottom-right HUD. The current tile floats on top of
// the pile, turned the way it will be placed. Below it is the pile itself: the next
// tiles are slabs whose sides are painted with their edge types, and the rest of the
// deck are plain slabs. It has its own small renderer, but shares the kit's geometry
// and materials with the board.

import * as THREE from 'three'
import { HEX_R, PALETTE, tileObject } from './kit'
import { edgeOf, type TileDef } from './rules'

/** Upcoming tiles whose edges are painted on the pile. */
export const PILE_PREVIEW = 3
/** Slabs drawn for the whole deck, at most. */
const MAX_SLABS = 9
const PREVIEW_H = 0.34
const PLAIN_H = 0.12
const GAP = 0.03
/** Height of the current tile above the top of the pile. */
const HOVER = 1.15

const PLAIN = new THREE.Color('#e6dcc6')
const PLAIN_ALT = new THREE.Color('#d8ccb2')

/** Hex prism with one colour per side face; `sides[k]` paints the face towards edge k. */
function slabGeometry(height: number, sides: THREE.Color[], top: THREE.Color) {
  const geo = new THREE.CylinderGeometry(HEX_R, HEX_R, height, 6).toNonIndexed()
  const count = geo.attributes.position.count
  const colors = new Float32Array(count * 3)
  // Non-indexed CylinderGeometry: 6 side segments of 2 triangles, then the top and bottom caps.
  // Segment x is centred at 60°·x + 30° from +Z, which is the direction of tile edge k = x − 1.
  for (let v = 0; v < count; v++) {
    const c = v < 36 ? sides[(Math.floor(v / 6) + 5) % 6] : top
    colors.set([c.r, c.g, c.b], v * 3)
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return geo
}

const slabMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })

type Current = { def: TileDef; group: THREE.Group; grow: number }

export class Pile {
  private readonly renderer: THREE.WebGLRenderer
  private readonly scene = new THREE.Scene()
  private readonly camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  private readonly canvas: HTMLCanvasElement
  private readonly stack = new THREE.Group()
  private readonly plainGeo = [
    slabGeometry(PLAIN_H, Array(6).fill(PLAIN), PLAIN),
    slabGeometry(PLAIN_H, Array(6).fill(PLAIN_ALT), PLAIN_ALT),
  ]
  private current: Current | undefined
  private readonly leaving: THREE.Group[] = []
  private stackTop = 0
  private shownTop = 0
  private time = 0
  /** Soft shadow of the floating tile on top of the pile. */
  private readonly shadow = new THREE.Mesh(
    new THREE.CircleGeometry(HEX_R * 0.95, 6),
    new THREE.MeshBasicMaterial({ color: '#3b3428', transparent: true, opacity: 0.16, depthWrite: false }),
  )

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.toneMapping = THREE.AgXToneMapping
    this.renderer.toneMappingExposure = 1.15

    this.camera.position.set(0, 9.5, 14.5)
    this.camera.lookAt(0, 2.5, 0)

    this.scene.add(new THREE.HemisphereLight('#f4efe2', '#6b7a6a', 1.7))
    const sun = new THREE.DirectionalLight('#fff3dc', 2.4)
    sun.position.set(5, 12, 9)
    this.scene.add(sun)
    this.shadow.rotation.set(-Math.PI / 2, 0, Math.PI / 6)
    this.scene.add(this.stack, this.shadow)
    this.resize()
  }

  resize() {
    const w = this.canvas.clientWidth
    const h = this.canvas.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  /** Start over without animating, e.g. on a new game. */
  reset() {
    if (this.current) this.scene.remove(this.current.group)
    this.current = undefined
    for (const g of this.leaving) this.scene.remove(g)
    this.leaving.length = 0
  }

  /** `current` floats on top; `upcoming` is the deck in draw order. */
  sync(current: TileDef | undefined, upcoming: TileDef[]) {
    this.buildStack(upcoming)
    if (this.current?.def.id === current?.id) return
    const first = !this.current && this.leaving.length === 0
    if (this.current) this.leaving.push(this.current.group)
    this.current = undefined
    if (!current) return
    const group = tileObject(current)
    this.scene.add(group)
    // The new tile comes off the top of the pile, unless the game just started.
    group.position.set(0, first ? this.stackTop + HOVER : this.shownTop, 0)
    group.scale.setScalar(first ? 1 : 0.6)
    this.current = { def: current, group, grow: first ? 1 : 0 }
    if (first) this.shownTop = this.stackTop
  }

  private buildStack(upcoming: TileDef[]) {
    for (const child of this.stack.children) {
      const mesh = child as THREE.Mesh
      if (!this.plainGeo.includes(mesh.geometry)) mesh.geometry.dispose()
    }
    this.stack.clear()
    const shown = upcoming.slice(0, MAX_SLABS)
    // Bottom to top: the last tile shown is at the bottom, the next tile on top.
    let y = 0
    for (let i = shown.length - 1; i >= 0; i--) {
      const def = shown[i]
      const preview = i < PILE_PREVIEW
      const h = preview ? PREVIEW_H : PLAIN_H
      // Only edges 4 and 5 face the camera: turn the slab so a water edge, if any, is one of them.
      const water = def.edges.indexOf('agua')
      const turn = water < 0 ? 0 : 4 - water
      const geo = preview
        ? slabGeometry(h, Array.from({ length: 6 }, (_, k) => new THREE.Color(PALETTE[edgeOf(def, turn, k)])), PLAIN)
        : this.plainGeo[i % 2]
      const slab = new THREE.Mesh(geo, slabMaterial)
      // A little jitter so the plain part reads as a real pile.
      slab.position.set(preview ? 0 : Math.sin(i * 2.3) * 0.06, y + h / 2, preview ? 0 : Math.cos(i * 1.7) * 0.06)
      slab.rotation.y = preview ? 0 : Math.sin(i * 3.1) * 0.05
      this.stack.add(slab)
      y += h + GAP
    }
    this.stackTop = y
  }

  /** `angle` is the current tile's shown rotation, in radians. */
  update(dt: number, angle: number) {
    this.time += dt
    const k = Math.min(1, dt * 10)
    this.shownTop += (this.stackTop - this.shownTop) * k

    for (let i = this.leaving.length - 1; i >= 0; i--) {
      // The played (or discarded) tile shrinks and slides off towards the board.
      const g = this.leaving[i]
      const s = g.scale.x * (1 - Math.min(1, dt * 10))
      g.scale.setScalar(s)
      g.position.x -= dt * 8
      g.position.y += dt * 3
      if (s < 0.02) {
        this.scene.remove(g)
        this.leaving.splice(i, 1)
      }
    }

    if (this.current) {
      const c = this.current
      c.grow = Math.min(1, c.grow + dt * 3)
      const g = c.group
      g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, 1, k))
      const hover = this.shownTop + HOVER + Math.sin(this.time * 2.4) * 0.06 * c.grow
      g.position.y = THREE.MathUtils.lerp(g.position.y, hover, k)
      g.rotation.y = angle
    }
    this.shadow.visible = !!this.current && this.stack.children.length > 0
    this.shadow.position.y = this.shownTop + 0.005
    this.shadow.rotation.z = Math.PI / 6 + angle

    this.renderer.render(this.scene, this.camera)
  }
}
