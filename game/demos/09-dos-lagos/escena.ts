import { nevar, copos } from './invierno.ts'
import {
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  DoubleSide,
  MeshLambertMaterial,
  OrthographicCamera,
  PCFShadowMap,
  Raycaster,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { type Axial } from '../../src/shared/hex.ts'
import { Board } from '../05-juego/rules.ts'
import { cornerOf } from '../05-juego/terrain.ts'
import { Landscape, miniature, release } from '../06-valle/paisaje.ts'
import { Software as Tarjetas } from '../06-valle/software.ts'
import { type Point } from '../06-valle/gestos.ts'
import { Software } from '../08-bahia/software.ts'
import { Camara, clamp, MAR, world } from './camara.ts'
import { Lago, type Luz } from './lago.ts'
import { amarres, celda, id, vecinas, ficha, esSitio, esBarrio, tipoDe, type Zona, type Pieza } from './partida.ts'
import { createRng } from '../../src/shared/random.ts'
import { variante } from '../../src/shared/variante.ts'
import { terreno } from '../08-bahia/terreno.ts'
import { patio } from '../08-bahia/plaza.ts'
import { resolver, type Edificio } from './barrios.ts'
import { edificar } from './arquitectura.ts'
import { construirParaje, resolverParajes } from './parajes.ts'
import { Obras } from './obras.ts'
import { civico } from './civico.ts'
import { lanin } from './lanin.ts'
import { imprimir } from './postal.ts'
import { muelle } from './muelle.ts'
import { agua } from './agua.ts'
import { BASE } from './encargos.ts'
import { proyectarGuias, tocarGuia, type Guia } from './guias.ts'
import { costa } from './costa.ts'

const amber = new Color(0xffbe53)
const luces = {
  tarde: [0xffe3ba, 3.25, 0xfff4f0, 0xffc8a0, 1.95],
  dia: [0xfff3d9, 3.1, 0xe0f3ff, 0xffdac3, 1.88],
  noche: [0x95c6ff, 1.5, 0x9e9fe3, 0x967ec2, 1.06],
}

export function tarjeta(canvas: HTMLCanvasElement, kind: Pieza) {
  const render = new Tarjetas(canvas)
  render.setSize(192, 192)
  const def = ficha(kind, kind === 'refugio' ? 67 : 91)!
  const b = new Board(createRng(91)),
    cell = { q: 0, r: 0 }
  b.put(def, 0, cell)
  const casas = esBarrio(kind) ? resolver(b) : []
  const art = terreno(b, casas)
  const obj =
    kind === 'lago'
      ? new Group()
      : miniature(
          { def, cell, rot: 0 },
          kind === 'linde'
            ? { ...art, flora: () => muelle('bariloche', 5) }
            : kind === 'soto'
              ? { ...art, flora: (_p, f, around) => patio(f, around) }
              : esSitio(kind)
                ? { ...art, flora: () => null }
                : art,
        )
  const material = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
  if (kind === 'lago') {
    obj.add(new Mesh(agua(b, cell), material))
    obj.position.y = 0.3
  }
  if (esSitio(kind)) {
    obj.add(
      new Mesh(
        construirParaje({
          tipo: kind,
          modo: kind === 'termas' ? 2 : 0,
          entrada: 5,
          color: 0,
          semilla: def.id,
          bordes: [3, 0, 2, 0, 3, 1],
        }),
        material,
      ),
    )
  }
  for (const casa of casas) obj.add(new Mesh(edificar(casa, 'lacar'), material))
  const scene = new Scene(),
    sun = new DirectionalLight()
  scene.add(obj, sun)
  const cam = new OrthographicCamera(-2.22, 2.22, 2.22, -2.22, 0.1, 70)
  const top = kind === 'monte'
  if (top) cam.zoom = 0.71
  if (kind === 'faro') cam.zoom = 0.83
  if (kind === 'linde') cam.zoom = 0.81
  if (kind === 'bosque') cam.zoom = 0.91
  cam.updateProjectionMatrix()
  cam.position.set(4.6, top ? 7 : 8, 10)
  cam.lookAt(0, top ? 1.27 : kind === 'faro' ? 0.9 : kind === 'lago' ? 0.08 : 0.32, 0)
  render.render(scene, cam)
  release(obj)
  material.dispose()
}

function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!gl) return new Software(canvas)
  const r = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  r.shadowMap.enabled = true
  r.shadowMap.type = PCFShadowMap
  r.shadowMap.autoUpdate = false
  r.setClearColor(0, 0)
  return r
}

export class Escena {
  invierno = false
  private cubierto = false
  camera = new Camara()
  private scene = new Scene()
  private root = new Group()
  private land = new Landscape()
  private obras = new Obras()
  private selected: Edificio[] = []
  private working = false
  private paisaje = new Group()
  private material = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
  private zona?: Zona
  private sun = new DirectionalLight()
  private ambient = new HemisphereLight()
  private draw: ReturnType<typeof renderer>
  private agua: Lago
  private fx: CanvasRenderingContext2D
  private fires: Vector3[] = []
  private nightWindows = new WeakMap<Mesh, number[]>()
  private ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0))
  private still = matchMedia('(prefers-reduced-motion: reduce)').matches
  private lastFx = -Infinity
  private lastBusy = false
  private w = 1
  private h = 1
  private light: Luz = 'tarde'
  private open: Axial[] = []
  private valores = new Map<string, number>()
  opciones(celdas: Axial[], valores: Map<string, number>) {
    this.open = celdas
    this.valores = valores
    this.visibles = this.guias()
    this.lastFx = -Infinity
  }
  private visibles: Guia[] = []
  get fueraDeVista() {
    return this.open.length - this.visibles.length
  }
  private celdas: Axial[] = []
  private mallas = new Map<string, Mesh>()
  private ribera?: Mesh
  private borde = ''
  private arranque = false
  private pulso?: { p: Vector3; t: number }
  private ubicaciones = new Set<string>()
  private chosen?: Axial
  constructor(canvas: HTMLCanvasElement, water: HTMLCanvasElement, overlay: HTMLCanvasElement) {
    this.draw = renderer(canvas)
    this.fx = overlay.getContext('2d')!
    this.agua = new Lago(water)
    this.root.add(this.land.group, this.paisaje, this.obras.group)
    this.scene.add(this.root, this.sun, this.sun.target, this.ambient)
    const sun = this.sun
    sun.castShadow = true
    sun.shadow.mapSize.setScalar(1536)
    sun.shadow.normalBias = 0.019
    sun.shadow.bias = -0.00026
    sun.shadow.intensity = 0.84
    this.setLight('tarde')
    this.camera.surface = (x, z) => {
      this.ray.ray.origin.set(x, 12, z)
      const close = this.land.group.children.filter((g) => Math.abs(g.position.x - x) < 2 && Math.abs(g.position.z - z) < 2)
      return (
        this.ray.intersectObjects(
          close.map((g) => g.children[0]),
          false,
        )[0]?.point.y ?? MAR
      )
    }
    canvas.addEventListener('webglcontextrestored', () => {
      this.camera.dirty = this.draw.shadowMap.needsUpdate = true
    })
  }
  private windows() {
    // Los cristales ámbar son parte de las mallas de madera ya combinadas.
    this.root.traverse((obj) => {
      if (!(obj instanceof Mesh)) return
      const a = obj.geometry.getAttribute('color')
      if (!a) return
      let glass = this.nightWindows.get(obj)
      if (!glass) {
        glass = []
        for (let i = 0; i < a.count; i++)
          if (Math.abs(a.getX(i) - amber.r) + Math.abs(a.getY(i) - amber.g) + Math.abs(a.getZ(i) - amber.b) < 0.0001)
            glass.push(i, a.getX(i), a.getY(i), a.getZ(i))
        this.nightWindows.set(obj, glass)
      }
      for (let i = 0; i < glass.length; i += 4) {
        if (this.light === 'noche') a.setXYZ(glass[i], 15, 4.7, 0.34)
        else a.setXYZ(glass[i], glass[i + 1], glass[i + 2], glass[i + 3])
      }
      if (glass.length) a.needsUpdate = true
    })
  }
  setLight(m: Luz) {
    this.light = m
    const [col, str, sky, earth, fill] = luces[m]
    this.ambient.color.set(sky)
    this.ambient.groundColor.set(earth)
    this.ambient.intensity = fill
    this.sun.color.set(col)
    this.sun.intensity = str
    this.sun.position.set(-19, m === 'dia' ? 36 : 20, m === 'noche' ? -12 : 11)
    if (this.cubierto) nevar(this.root, false)
    this.windows()
    if (this.cubierto) nevar(this.root, true)
    this.draw.shadowMap.needsUpdate = this.camera.dirty = true
  }
  // El contorno y los muelles siguen la silueta que dibuja el jugador.
  // Las plazas son fichas opcionales y nunca hay una Celda protegida.
  private litoral(board: Board, zona: Zona) {
    const borde =
      zona +
      '|' +
      [...board.cells]
        .map(([k, p]) => k + p.def.kind)
        .sort()
        .join(';')
    if (this.borde !== borde) {
      this.borde = borde
      if (this.ribera) {
        this.ribera.removeFromParent()
        this.ribera.geometry.dispose()
        this.ribera = undefined
      }
      const g = costa(board, zona)
      if (g) {
        this.ribera = new Mesh(g, this.material)
        this.ribera.receiveShadow = true
        this.ribera.raycast = () => {}
        this.paisaje.add(this.ribera)
      }
    }
    const barcos = amarres(board)
    const parajes = resolverParajes(board)
    const activos = new Map<string, Mesh>()
    for (const [k, p] of board.cells) {
      const tipo = tipoDe(p.def)!
      const plano = parajes.get(k)
      const n = variante(p.def)
      if (!plano && tipo !== 'lago' && tipo !== 'linde' && (tipo !== 'soto' || n === 0)) continue
      const lado = barcos.get(k) ?? -1
      const vecindad =
        tipo === 'lago'
          ? vecinas(p.cell)
              .map((c) => board.get(c)?.def.kind ?? '-')
              .join(',')
          : ''
      const clave = [k, tipo, p.def.id, n, lado, zona, vecindad, plano ? JSON.stringify(plano) : ''].join('/')
      let mesh = this.mallas.get(clave)
      if (!mesh) {
        const g = plano
          ? construirParaje(plano)
          : tipo === 'lago'
            ? agua(board, p.cell)
            : tipo === 'linde'
              ? muelle(zona, lado)
              : n === 1
                ? civico()
                : lanin()
        mesh = new Mesh(g, this.material)
        mesh.position.copy(world(p.cell))
        mesh.userData.cell = p.cell
        mesh.userData.agua = tipo === 'lago' || tipo === 'termas'
        mesh.receiveShadow = mesh.castShadow = true
        this.paisaje.add(mesh)
      }
      activos.set(clave, mesh)
    }
    for (const [k, mesh] of this.mallas)
      if (!activos.has(k)) {
        mesh.removeFromParent()
        mesh.geometry.dispose()
      }
    this.mallas = activos
  }
  sync(board: Board, zona: Zona, open: Axial[] = [], chosen?: Axial, sector?: number) {
    if (this.cubierto) nevar(this.root, false)
    this.zona = this.agua.zona = zona
    this.celdas = [...board.cells.values()].map((p) => p.cell)
    this.ubicaciones = new Set(board.cells.keys())
    this.camera.setCells(
      this.celdas,
      this.celdas.filter((c) => board.villages.has(id(c))),
    )
    this.arranque = !this.celdas.length
    if (this.arranque) this.pulso = undefined
    this.litoral(board, zona)
    const casas = resolver(board)
    const edited = casas.find((h) => h.cell.q === chosen?.q && h.cell.r === chosen?.r && sector === h.sector)
    this.selected = edited ? [edited, ...casas.filter((h) => h !== edited && h.esquina === edited.esquina)] : []
    const art = terreno(board, casas)
    this.land.art = {
      ...art,
      key: zona,
      ground(g, f) {
        art.ground(g, f)
        // El patio del edificio histórico queda a una sola cota.
        const def = board.get(celda(f.cx, f.cz))?.def
        if (def && (esSitio(tipoDe(def)) || def.kind === 'linde' || (def.kind === 'soto' && variante(def) > 0))) {
          const pos = g.getAttribute('position')
          for (let i = 0; i < pos.count; i++) {
            const radial = Math.max(
              Math.abs(pos.getX(i) - f.cx),
              Math.abs(pos.getX(i) - f.cx) * 0.5 + Math.abs(pos.getZ(i) - f.cz) * 0.8660254,
            )
            const t = clamp((radial - 1.5) * 4.31, 0, 1)
            pos.setY(i, pos.getY(i) * t)
          }
          g.computeVertexNormals()
        }
      },
      flora(p, f, vecinas, g, town) {
        if (esSitio(tipoDe(p.def)) || p.def.kind === 'linde' || (p.def.kind === 'soto' && variante(p.def))) return null
        if (p.def.kind === 'soto') return patio(f, vecinas)
        const arboles = art.flora(p, f, vecinas, g, town)
        if (!arboles) return null
        const color = arboles.getAttribute('color')
        // Coihues de verano junto al Nahuel Huapi. Lengas de otoño sobre el Lácar.
        for (let i = 0; i < color.count; i++) {
          const r = color.getX(i),
            v = color.getY(i),
            b = color.getZ(i)
          if (zona === 'bariloche' && r > v * 1.65 && v > b * 1.8)
            color.setXYZ(i, 0.22 * r + 0.09 * v, 0.46 * r + 0.1 * v, 0.11 * r + 0.05 * v)
          if (zona === 'lacar' && v > r && r > b * 1.7) color.setXYZ(i, v * 1.78, r * 0.82, b * 0.85)
        }
        return arboles
      },
    }
    // La superficie de cada lago tiene su propia malla. Filtrar el agua
    // evita que se mezcle el Terreno de la 05 a través de la orilla.
    const tierra = board.clone()
    for (const [k, p] of board.cells) if (p.def.kind === 'lago') tierra.cells.delete(k)
    this.land.sync(tierra)
    this.obras.sync(casas, chosen)
    this.root.updateMatrixWorld(true)
    this.open = open
    this.visibles = []
    this.chosen = edited ? undefined : chosen
    this.fires = [...this.obras.chimneys]
    for (const mesh of this.mallas.values()) {
      for (const v of mesh.geometry.userData.chimneys ?? []) this.fires.push(new Vector3().fromArray(v).add(mesh.position))
    }
    let size = 14
    for (const { cell } of tierra.cells.values()) {
      const g = this.land.at(cell)!
      g.userData.cell = cell
      const geo = (g.children[1] as Mesh).geometry
      if (!geo.userData.ribera) {
        geo.userData.ribera = true
        const pos = geo.getAttribute('position'),
          col = geo.getAttribute('color')
        for (let i = 0; i < pos.count; i++) {
          const y = pos.getY(i),
            d = clamp(-y / 0.38, 0, 1)
          if (y < -0.85) pos.setY(i, -0.85)
          col.setXYZ(i, col.getX(i) * (0.87 - 0.34 * d), col.getY(i) * 0.95 + 0.028 * d, col.getZ(i) + 0.056 * d)
        }
        geo.computeBoundingSphere()
      }
      size = Math.max(size, Math.hypot(g.position.x, g.position.z) + 3)
      for (const v of g.userData.chimneys ?? []) this.fires.push(new Vector3().fromArray(v))
    }
    if (this.light === 'noche') this.windows()
    if (this.invierno) nevar(this.root, true)
    this.cubierto = this.invierno
    const sc = this.sun.shadow.camera
    Object.assign(sc, { left: -size, right: size, top: size, bottom: -size, near: 0.15, far: 100 })
    sc.updateProjectionMatrix()
    this.draw.shadowMap.needsUpdate = this.camera.dirty = true
  }
  resize(w: number, h: number) {
    this.w = w
    this.h = h
    this.camera.resize(w, h)
    this.agua.resize(w, h)
    const d = Math.min(2, devicePixelRatio, Math.sqrt(1800000 / (w * h)))
    this.fx.canvas.width = Math.round(w * d)
    this.fx.canvas.height = Math.round(h * d)
    this.fx.setTransform(d, 0, 0, d, 0, 0)
    if (!(this.draw instanceof Software)) {
      this.draw.setPixelRatio(Math.min(2.25, devicePixelRatio, Math.sqrt(2500000 / (w * h))))
      this.draw.setSize(w, h, false)
    }
  }
  postal(nombre: string, lago: string) {
    const t = performance.now()
    this.obras.tick(t)
    this.obras.tick(t + 1000)
    this.camera.dirty = this.draw.shadowMap.needsUpdate = true
    return imprimir(this.scene, this.zona!, this.light, nombre, lago, this.celdas, this.invierno)
  }
  zoomCasa() {
    const h = this.selected[0]
    if (!h) return
    const x = this.selected.reduce((acc, e) => acc + e.x, 0) / this.selected.length
    const z = this.selected.reduce((acc, e) => acc + e.z, 0) / this.selected.length
    const cam = this.camera
    // Buscar una vista lateral sin que un techo, un cerro o la plaza
    // queden delante de la obra. El giro más corto desempata.
    const base = h.ala ? h.ala.angle + Math.PI / 2 : cam.yaw
    const ray = new Raycaster()
    let best = Infinity,
      yaw = cam.yaw,
      tilt = 29
    for (const pitch of [28, 43, 57])
      for (const offset of [-0.27, 0.27, Math.PI - 0.27, Math.PI + 0.27, -0.84, 0.84, Math.PI - 0.84, Math.PI + 0.84]) {
        const a = base + offset
        const r = (pitch * Math.PI) / 180
        const normal = new Vector3(Math.cos(r) * Math.sin(a), Math.sin(r), Math.cos(r) * Math.cos(a))
        const eye = new Vector3(x, 0.28 + h.pisos * 0.21, z).addScaledVector(normal, 7)
        let cost =
          0.027 * (pitch - 28) +
          0.22 * Math.abs(Math.atan2(Math.sin(a - cam.yaw), Math.cos(a - cam.yaw))) +
          0.24 * Math.abs(Math.sin(offset))
        if (cost >= best) continue
        for (const wing of this.selected) {
          const aim = new Vector3(wing.x, 0.23 + 0.31 * wing.pisos, wing.z)
          ray.set(eye, aim.clone().sub(eye).normalize())
          ray.far = eye.distanceTo(aim)
          const hit = ray.intersectObject(this.root, true)[0]
          if (hit && hit.object.userData.casa?.esquina !== wing.esquina) cost += 2
        }
        if (cost < best) {
          best = cost
          yaw = a
          tilt = pitch
        }
      }
    cam.detail(x, z, h.pisos, yaw, tilt)
  }
  onda(c: Axial) {
    if (!this.still) this.pulso = { p: world(c, MAR), t: performance.now() }
  }
  private guias() {
    return proyectarGuias(this.camera, this.open, this.valores, this.arranque, this.chosen)
  }
  pick(point: Point): { cell: Axial; casa?: Edificio } | undefined {
    // Una guía dibujada encima de un techo recibe el toque antes que el
    // edificio, sin depender de la inclinación ni de la técnica de render.
    const guia = tocarGuia(this.visibles, point)
    if (guia) return { cell: guia.cell }
    const hit = this.camera
      .cast(point)
      .intersectObject(this.root, true)
      .find((h) => h.object.visible)
    if (hit) {
      const cell = hit.object.userData.cell ?? hit.object.parent?.userData.cell
      if (cell) return { cell, casa: hit.object.userData.casa }
    }
    const plano = this.camera.plane(point, MAR)
    if (!plano) return
    const cell = celda(plano.x, plano.z)
    if (!this.ubicaciones.has(id(cell))) return { cell }
  }
  frame(time: number) {
    const c = this.camera
    if (c.busy || c.dirty || this.lastBusy) c.update(time)
    const anim = this.obras.tick(time)
    if (anim || this.working) {
      c.dirty = true
      if (!(this.draw instanceof Software) || !anim) this.draw.shadowMap.needsUpdate = true
    }
    this.working = anim
    const busy = c.busy || anim
    const redraw = c.dirty || busy !== this.lastBusy
    if (redraw) {
      this.visibles = this.guias()
      this.lastBusy = busy
      const r = this.draw
      const cpu = r instanceof Software
      if (cpu) {
        r.setPixelRatio(Math.min(busy ? 1 : 2, Math.sqrt((busy ? 230000 : 1600000) / (this.w * this.h))))
        r.setSize(this.w, this.h)
      }
      r.render(this.scene, c.cam)
      this.agua.compose(c, this.light, this.celdas, this.invierno)
      c.dirty = false
    }
    this.agua.draw(time, busy)
    if (redraw || this.lastFx === -Infinity || (!this.still && time - this.lastFx > 48)) {
      this.overlay(this.still ? 0 : time * 0.001)
      this.lastFx = time
    }
  }
  private overlay(t: number) {
    const g = this.fx,
      c = this.camera
    g.clearRect(0, 0, this.w, this.h)
    if (this.invierno) copos(g, t, this.w, this.h)
    const night = this.light === 'noche'
    g.fillStyle = night ? '#bbc8e6' : '#fff7df'
    for (let i = 0; i < this.fires.length; i++) {
      const v = this.fires[i]
      for (let j = 0; j < 6; j++) {
        const s = (t * 0.26 + i * 0.36 + j / 6) % 1
        const pt = c.project(new Vector3(v.x + s * s * 0.52 + 0.04 * Math.sin(t + i + s * 6), v.y + s * 0.94, v.z + s * 0.15))
        if (!pt.visible) continue
        g.globalAlpha = 0.31 * (1 - s)
        g.beginPath()
        g.arc(pt.x, pt.y, ((0.038 + s * 0.13) * c.focal) / c.distance, 0, Math.PI * 2)
        g.fill()
      }
    }
    g.globalAlpha = 1
    if (this.pulso) {
      const dt = (t * 1000 - this.pulso.t) / 740
      if (dt >= 1) this.pulso = undefined
      else if (dt > 0) {
        const { p } = this.pulso
        const pt = c.project(p),
          radius = ((1.9 + dt * 1.32) * c.focal) / c.distance
        if (pt.visible) {
          g.globalAlpha = (1 - dt) * 0.64
          g.beginPath()
          g.ellipse(pt.x, pt.y, radius, radius * Math.sin(c.tilt), 0, 0, 2 * Math.PI)
          g.strokeStyle = '#dafef4'
          g.lineWidth = 1.7
          g.stroke()
          g.globalAlpha = 1
        }
      }
    }
    if (this.selected.length) {
      // Un pequeño indicador sobre cada ala muestra hasta dónde llega la obra.
      for (const [i, e] of this.selected.entries()) {
        const y = 0.47 * e.pisos + 0.57 + (e.ala?.torre ? 0.82 : 0) + (e.casa.techo === 'torre' && !e.ala ? 0.66 : 0)
        const p = c.project(new Vector3(e.x, y, e.z))
        if (!p.visible) continue
        const r = i === 0 ? 6 : 3
        const h = p.y - 6 + Math.sin(t * 3) * 1.4
        g.beginPath()
        if (i === 0) {
          g.moveTo(p.x - r, h - r * 0.9)
          g.lineTo(p.x, h + r * 0.28)
          g.lineTo(p.x + r, h - r * 0.9)
          g.closePath()
        } else g.arc(p.x, h, r, 0, 2 * Math.PI)
        g.strokeStyle = '#462412'
        g.lineWidth = 2
        g.lineJoin = 'round'
        g.stroke()
        g.fillStyle = i === 0 ? '#fff6b8' : '#ffcd67'
        g.fill()
      }
    }
    if (this.chosen) this.contorno(this.chosen)
    if (this.visibles.length) this.pintarGuias(t, night)
  }

  private contorno(cell: Axial) {
    const g = this.fx,
      c = this.camera
    const center = world(cell, 0.13)
    g.beginPath()
    for (let i = 0; i < 6; i++) {
      const [x, z] = cornerOf(i, 1.985)
      const pt = c.project(new Vector3(x, 0, z).add(center))
      if (!pt.visible) return
      g.lineTo(pt.x, pt.y)
    }
    g.closePath()
    g.lineJoin = 'round'
    g.lineWidth = 5
    g.strokeStyle = '#402c2850'
    g.stroke()
    g.lineWidth = 2.5
    g.strokeStyle = '#fff1a8'
    g.stroke()
  }

  private pintarGuias(t: number, night: boolean) {
    const g = this.fx,
      c = this.camera
    // Primero la grilla completa. Ningún hexágono posterior tapa los puntos.
    const opacidad = this.arranque ? 1 : clamp((c.tilt - 0.32) / 0.54, 0, 1)
    g.save()
    if (opacidad) {
      g.globalAlpha = opacidad
      for (const { cell, central, puntos, elegida } of this.visibles) {
        if (elegida) continue
        const premio = puntos > BASE,
          combo = puntos >= BASE + 20
        const center = world(cell, MAR)
        g.beginPath()
        let completa = true
        for (let i = 0; i < 6; i++) {
          const [x, z] = cornerOf(i, 1.9)
          const v = c.project(new Vector3(x, 0, z).add(center))
          if (!v.visible) {
            completa = false
            break
          }
          g.lineTo(v.x, v.y)
        }
        if (!completa) continue
        g.closePath()
        g.lineWidth = central ? 2 : 1
        g.fillStyle = central ? '#fffbdfbd' : combo ? '#ffcf676b' : premio ? '#fff9db6b' : '#fffde733'
        g.fill()
        if (!central) g.setLineDash([4, 4])
        g.strokeStyle = central ? '#b16931' : night ? '#fff6ca7a' : combo ? '#a75e1d' : '#345b4575'
        g.stroke()
        g.setLineDash([])
      }
      g.globalAlpha = 1
    }
    g.lineCap = 'round'
    for (const p of this.visibles) {
      if (Math.hypot(p.x - p.ancla.x, p.y - p.ancla.y) <= p.radio + 1) continue
      g.beginPath()
      g.moveTo(p.ancla.x, p.ancla.y)
      g.lineTo(p.x, p.y)
      g.strokeStyle = '#203f37ab'
      g.lineWidth = 3
      g.stroke()
      g.strokeStyle = '#fff7dd'
      g.lineWidth = 1.5
      g.stroke()
      g.beginPath()
      g.arc(p.ancla.x, p.ancla.y, 2.3, 0, Math.PI * 2)
      g.fillStyle = '#fff7dd'
      g.fill()
    }
    for (const p of this.visibles) {
      const { central, radio: r, puntos, elegida } = p
      const premio = puntos > BASE,
        combo = puntos >= BASE + 20
      const velo = elegida && Math.hypot(p.x - p.ancla.x, p.y - p.ancla.y) <= r ? clamp((1.04 - c.tilt) / 0.24, 0, 1) : 1
      if (!velo) continue
      g.globalAlpha = velo
      if (central) {
        g.beginPath()
        g.arc(p.x, p.y, r + 5 + 1.3 * Math.sin(t * 3), 0, Math.PI * 2)
        g.fillStyle = '#fffad737'
        g.fill()
      }
      g.beginPath()
      g.arc(p.x, p.y, r, 0, Math.PI * 2)
      g.fillStyle = elegida ? '#ffdf94' : central ? '#b7552f' : combo ? '#ba5126' : premio ? '#216353' : '#285749e3'
      g.fill()
      g.strokeStyle = elegida ? '#275044' : central || combo ? '#fff4cf' : '#ffffe7dd'
      g.lineWidth = 1.5
      g.stroke()
      g.beginPath()
      if (elegida) {
        g.moveTo(p.x - r * 0.43, p.y)
        g.lineTo(p.x - r * 0.1, p.y + r * 0.3)
        g.lineTo(p.x + r * 0.47, p.y - r * 0.34)
        g.strokeStyle = '#204f42'
        g.lineWidth = 2.5
        g.stroke()
        continue
      }
      if (premio) {
        g.font = 'bold ' + Math.round(r * 0.9) + 'px DM, sans-serif'
        g.textAlign = 'center'
        g.textBaseline = 'middle'
        g.fillStyle = '#ffffec'
        g.fillText(String(puntos), p.x, p.y + 0.4, r * 1.7)
        continue
      }
      g.moveTo(p.x - r * 0.44, p.y)
      g.lineTo(p.x + r * 0.44, p.y)
      g.moveTo(p.x, p.y - r * 0.44)
      g.lineTo(p.x, p.y + r * 0.44)
      g.strokeStyle = '#fffceb'
      g.lineWidth = central ? 2.6 : 1.8
      g.stroke()
    }
    g.restore()
  }
}
