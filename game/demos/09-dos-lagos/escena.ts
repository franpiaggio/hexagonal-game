import { patronDe, salidasDe, salidas, redDe, type Red } from './conexiones.ts'
import { contornoJugada } from './regiones.ts'
import { rumbo, cauces } from './mixtas.ts'
import { firmaBosque } from './flora.ts'
import { arteDelMapa, detalle, maqueta, pintarCorte, sinLagos } from './maqueta.ts'
import { nevar, copos } from './invierno.ts'
import {
  BufferGeometry,
  Float32BufferAttribute,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  DoubleSide,
  MeshLambertMaterial,
  MeshBasicMaterial,
  PCFShadowMap,
  Raycaster,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { type Axial, neighbor } from '../../src/shared/hex.ts'
import { Board } from '../05-juego/rules.ts'
import { APOTHEM, cornerOf } from '../05-juego/terrain.ts'
import { Landscape, release } from '../06-valle/paisaje.ts'
import { type Point } from '../06-valle/gestos.ts'
import { Software } from '../08-bahia/software.ts'
import { Camara, clamp, MAR, world } from './camara.ts'
import { Lago, type Luz } from './lago.ts'
import { amarres, celda, esBarrio, id, vecinas, tipoDe, type Zona, type Pieza } from './partida.ts'
import { variante } from '../../src/shared/variante.ts'
import { nombreVivienda, resolver, type Edificio } from './barrios.ts'
import { resolverParajes } from './parajes.ts'
import { Obras } from './obras.ts'
import { imprimir } from './postal.ts'
import { BASE, labels, type Premio } from './encargos.ts'
import { Asiento, levantar } from './movimiento.ts'
import { proyectarGuias, tocarGuia, ubicarEtiqueta, type Guia } from './guias.ts'
import { firmaLago } from './cuenca.ts'
import { cambiaVecina, describir } from './entorno.ts'
import { costa } from './costa.ts'

const amber = new Color(0xffbe53)
const luces = {
  tarde: [0xffe3ba, 3.25, 0xfff4f0, 0xffc8a0, 1.95],
  dia: [0xfff3d9, 3.1, 0xe0f3ff, 0xffdac3, 1.88],
  noche: [0x95c6ff, 1.5, 0x9e9fe3, 0x967ec2, 1.06],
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

// El filete pertenece a la ficha. Al girar la cámara, los techos, las
// copas y las laderas pasan por delante de él con la profundidad real.
const dorado = new MeshBasicMaterial({ color: 0xffec96, side: DoubleSide })
function contorno(soporte: Group | Mesh) {
  const borde: Vector3[] = []
  if (soporte instanceof Group) {
    const p = (soporte.children[0] as Mesh).geometry.getAttribute('position')
    for (let i = 0; i < p.count; i++) {
      const x = Math.abs(p.getX(i)),
        z = Math.abs(p.getZ(i))
      if (Math.max(x, x * 0.5 + (z * Math.sqrt(3)) / 2) >= APOTHEM - 0.001)
        borde.push(new Vector3(p.getX(i), p.getY(i) + 0.025, p.getZ(i)))
    }
    borde.sort((a, b) => Math.atan2(a.z, a.x) - Math.atan2(b.z, b.x))
  } else {
    for (let i = 0; i < 6; i++) {
      const [x, z] = cornerOf(i)
      borde.push(new Vector3(x, -0.038, z))
    }
  }
  const puntos: number[] = [],
    indices: number[] = []
  for (const [i, v] of borde.entries()) {
    puntos.push(v.x * 1.006, v.y, v.z * 1.006, v.x * 0.978, v.y, v.z * 0.978)
    const a = i * 2,
      b = ((i + 1) % borde.length) * 2
    indices.push(a, b, a + 1, b, b + 1, a + 1)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(puntos, 3))
  g.setIndex(indices)
  const aro = new Mesh(g, dorado)
  aro.raycast = () => {}
  soporte.add(aro)
  return aro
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
  private papel: CanvasRenderingContext2D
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
  propuesta?: Premio
  private puntas: { cell: Axial; lado: number; agua: boolean }[] = []
  opciones(celdas: Axial[], valores: Map<string, number>, red?: Red) {
    this.puntas = []
    if (red && this.mapa) {
      for (const p of this.mapa.cells.values()) {
        if (redDe(tipoDe(p.def)!) !== red) continue
        for (const lado of salidasDe(p)) {
          if (valores.has(id(neighbor(p.cell, lado))) && !this.mapa.get(neighbor(p.cell, lado)))
            this.puntas.push({ cell: p.cell, lado, agua: red === 'agua' })
        }
      }
    }
    this.open = celdas
    this.valores = valores
    this.camera.dirty = true
    this.visibles = this.guias()
    this.lastFx = -Infinity
  }
  private visibles: Guia[] = []
  private seleccionRegion: Axial[] = []
  private relojRegion = 0
  destacar(celdas: Axial[], duracion = 2950) {
    clearTimeout(this.relojRegion)
    this.seleccionRegion = celdas
    this.lastFx = -Infinity
    if (duracion && celdas.length) this.relojRegion = window.setTimeout(() => this.destacar([]), duracion)
  }
  // El contorno recorre únicamente la frontera exterior de toda la región.
  // Así una cadena de seis Cerros tiene una sola silueta al consultarla.
  private marcarRegion(celdas: Axial[], t: number) {
    if (!celdas.length) return
    const ids = new Set(celdas.map(id))
    const g = this.fx
    g.save()
    g.lineJoin = g.lineCap = 'round'
    g.beginPath()
    for (const cell of celdas) {
      const esAgua = this.mapa?.get(cell)?.def.kind === 'lago'
      const centro = world(cell, esAgua ? -0.21 : 0.07)
      for (let k = 0; k < 6; k++) {
        if (ids.has(id(neighbor(cell, k)))) continue
        for (const i of [k - 1, k]) {
          const [x, z] = cornerOf(i)
          const p = this.camera.project(new Vector3(x, 0, z).add(centro))
          if (i === k) g.lineTo(p.x, p.y)
          else g.moveTo(p.x, p.y)
        }
      }
    }
    g.globalAlpha = 0.58
    g.strokeStyle = '#4a361b'
    g.lineWidth = 4
    g.stroke()
    g.globalAlpha = 0.86 + 0.13 * Math.cos(t * 4)
    g.lineWidth = 2.1
    g.strokeStyle = '#ffea88'
    g.stroke()
    g.restore()
  }
  private marcarRumbo(cell: Axial, giro: number, tipo: Pieza, premio?: Premio) {
    if (premio?.trazado) {
      const g = this.fx
      const propios = salidas(premio.patron, giro)
      g.save()
      for (let k = 0; k < 6; k++) {
        const corte = !!(premio.bloqueos & (1 << k)),
          bien = !!(premio.enlaces & (1 << k))
        if (!corte && !bien && !propios.includes(k)) continue
        const a = (k * Math.PI) / 3,
          pt = this.camera.project(
            new Vector3(Math.cos(a) * 1.71, 0, -Math.sin(a) * 1.71).add(world(cell, tipo === 'lago' ? -0.12 : 0.16)),
          )
        if (!pt.visible) continue
        g.beginPath()
        g.arc(pt.x, pt.y, corte || bien ? 8.5 : 5, 0, 2 * Math.PI)
        g.fillStyle = bien ? '#087555' : corte ? '#ad3a1d' : redDe(tipo) === 'agua' ? '#129cc0' : '#da862a'
        g.fill()
        g.lineWidth = 1.6
        g.strokeStyle = '#fff7d2'
        g.stroke()
        if (bien || corte) {
          g.beginPath()
          g.lineWidth = 2
          g.lineCap = 'round'
          g.lineJoin = 'round'
          if (bien) {
            g.moveTo(pt.x - 3.6, pt.y)
            g.lineTo(pt.x - 1, pt.y + 2.5)
            g.lineTo(pt.x + 3.8, pt.y - 3)
          } else {
            g.moveTo(pt.x - 2.5, pt.y - 2.5)
            g.lineTo(pt.x + 2.5, pt.y + 2.5)
            g.moveTo(pt.x + 2.5, pt.y - 2.5)
            g.lineTo(pt.x - 2.5, pt.y + 2.5)
          }
          g.stroke()
        }
      }
      g.restore()
      return
    }
    if (giro < 0) return
    const g = this.fx
    const lados = tipo === 'bosque' ? [giro, (giro + 2) % 6] : [giro]
    g.save()
    const centro = world(cell, tipo === 'lago' ? -0.18 : 0.14)
    for (const k of lados) {
      const a = (k * Math.PI) / 3
      const pt = this.camera.project(new Vector3(Math.cos(a) * 1.7, 0, -Math.sin(a) * 1.7).add(centro))
      if (!pt.visible) continue
      g.beginPath()
      g.arc(pt.x, pt.y, 4.2, 0, 2 * Math.PI)
      g.fillStyle = tipo === 'bosque' || tipo === 'lago' ? '#46d4ea' : '#ffce65'
      g.lineWidth = 4
      g.strokeStyle = '#23594e'
      g.stroke()
      g.lineWidth = 1.6
      g.strokeStyle = '#fff9d5'
      g.stroke()
      g.fill()
    }
    g.restore()
  }
  get fueraDeVista() {
    return this.open.length - this.visibles.length
  }
  private celdas: Axial[] = []
  private mallas = new Map<string, Mesh>()
  private ribera?: Mesh
  private borde = ''
  private arranque = false
  private pulso?: { p: Vector3; t: number; tipo: Pieza }
  private asiento = new Asiento()
  private foco?: {
    grupo?: Axial[]
    nombre?: string
    cell: Axial
    tipo: Pieza
    obj?: Group
    inicio: number
    premio?: Premio
    pista?: string
  }
  private entorno = new Group()
  private ocultas = new Set<Group | Mesh>()
  private mapa?: Board
  private casas: Edificio[] = []
  nombre(cell: Axial, completo = false) {
    const p = this.mapa?.get(cell)
    if (!p || !this.mapa) return ''
    const superficie = this.land.at(cell)?.children[0]
    const familia = superficie instanceof Mesh ? superficie.geometry.userData.cordillera?.familia : undefined
    const tipo = tipoDe(p.def)!
    const nombre = describir(p, this.mapa, this.casas, familia)
    if (!completo || nombre === labels[tipo] || tipo === 'pueblo') return nombre
    if (tipo === 'monte') return nombre + ' · ' + describir(p, this.mapa, this.casas)
    return labels[tipo] + ' · ' + nombre
  }
  private ubicaciones = new Set<string>()
  private chosen?: Axial
  private aro?: Mesh
  constructor(canvas: HTMLCanvasElement, water: HTMLCanvasElement, overlay: HTMLCanvasElement) {
    this.draw = renderer(canvas)
    this.fx = overlay.getContext('2d')!
    this.papel = water.getContext('2d')!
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
  private windows(raiz = this.root) {
    // Los cristales ámbar son parte de las mallas de madera ya combinadas.
    raiz.traverse((obj) => {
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
        .map(([k, p]) => [k, tipoDe(p.def), p.rot, patronDe(p), rumbo(p), cauces(p, board).join(''), variante(p.def)].join(':'))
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
      const vecindad = tipo === 'lago' ? firmaLago(board, p.cell) : ''
      const clave = [
        k,
        tipo,
        p.def.id,
        p.rot,
        n,
        patronDe(p),
        rumbo(p),
        lado,
        zona,
        vecindad,
        plano ? JSON.stringify(plano) : '',
      ].join('/')
      let mesh = this.mallas.get(clave)
      if (!mesh) {
        const g = detalle(board, p.cell, tipo, zona, n, lado, plano)!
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
    this.destacar([])
    const previa = this.foco?.obj && chosen && id(this.foco.cell) === id(chosen) ? this.foco.obj.position.y : undefined
    this.quitarFoco()
    this.asiento.terminar()
    this.aro?.removeFromParent()
    this.aro?.geometry.dispose()
    this.aro = undefined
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
    this.propuesta = undefined
    this.puntas = []
    this.mapa = board
    this.casas = casas
    this.land.art = arteDelMapa(board, zona, casas)
    const tierra = sinLagos(board)
    this.land.sync(tierra)
    this.obras.sync(casas, chosen, previa !== undefined)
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
      pintarCorte(g)
      size = Math.max(size, Math.hypot(g.position.x, g.position.z) + 3)
      for (const v of g.userData.chimneys ?? []) this.fires.push(new Vector3().fromArray(v))
    }
    if (this.light === 'noche') this.windows()
    if (this.invierno) nevar(this.root, true)
    this.cubierto = this.invierno
    if (chosen && !edited) {
      const soporte = this.land.at(chosen) ?? this.detalleEn(chosen)
      if (soporte) this.aro = contorno(soporte)
      if (!this.still) this.asentar(chosen, false, previa)
    }
    const sc = this.sun.shadow.camera
    Object.assign(sc, { left: -size, right: size, top: size, bottom: -size, near: 0.15, far: 100 })
    sc.updateProjectionMatrix()
    this.draw.shadowMap.needsUpdate = this.camera.dirty = true
  }
  resize(w: number, h: number) {
    this.w = w
    this.h = h
    this.camera.resize(w, h)
    this.camera.update()
    this.visibles = this.guias()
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
    this.quitarFoco()
    this.asiento.terminar()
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
  private detalleEn(c: Axial) {
    for (const mesh of this.mallas.values()) if (id(mesh.userData.cell) === id(c)) return mesh
  }
  private asentar(c: Axial, confirmar: boolean, previa?: number) {
    const k = id(c)
    const partes = this.obras.group.children.filter((o) => id(o.userData.cell) === k)
    const suelo = this.land.at(c),
      extra = this.detalleEn(c)
    if (suelo) partes.push(suelo)
    if (extra) partes.push(extra)
    this.asiento.iniciar(partes, performance.now(), confirmar ? 'confirmar' : previa !== undefined ? 'apoyar' : 'colocar', previa)
  }
  onda(c: Axial, tipo: Pieza) {
    if (this.still) return
    this.asentar(c, true)
    this.pulso = { p: world(c, tipo === 'lago' ? -0.22 : 0.04), t: performance.now() + 65, tipo }
  }
  quitarFoco() {
    if (!this.foco) return
    if (this.foco.obj) {
      for (const o of this.ocultas) o.visible = true
      this.ocultas.clear()
      release(this.entorno)
      release(this.foco.obj)
      this.camera.dirty = this.draw.shadowMap.needsUpdate = true
    }
    this.foco = undefined
    this.lastFx = -Infinity
  }
  // Conservar los originales para el raycast y restaurarlos al salir.
  // Así la geometría que aparece bajo el puntero no se elige a sí misma.
  private ocultar(o?: Group | Mesh) {
    if (!o || !o.visible) return
    this.ocultas.add(o)
    o.visible = false
  }
  mirar(cell: Axial, tipo: Pieza, tablero?: Board, premio?: Premio, casa?: Edificio, pista?: string) {
    const nombre = tablero ? undefined : casa ? nombreVivienda(casa) : this.nombre(cell, true)
    if (
      this.foco &&
      id(this.foco.cell) === id(cell) &&
      tipo === this.foco.tipo &&
      nombre === this.foco.nombre &&
      !!tablero === !!this.foco.obj
    )
      return
    this.quitarFoco()
    let obj: Group | undefined
    if (tablero) {
      const borde = vecinas(cell).filter((c) => {
        const otra = tipoDe(tablero.get(c)?.def)
        return otra && cambiaVecina(tipo, otra)
      })
      if (this.mapa && (tipo === 'lago' || tipo === 'bosque' || tipo === 'monte')) {
        for (const [k, anterior] of this.mapa.cells) {
          if (anterior.def.kind !== 'bosque' || borde.some((c) => id(c) === k)) continue
          const nuevo = tablero.cells.get(k)!
          if (firmaBosque(anterior, this.mapa) !== firmaBosque(nuevo, tablero)) borde.push(anterior.cell)
        }
      }
      // Una sola resolución para la ficha y todos los frentes vecinos.
      const casas = esBarrio(tipo) || borde.some((c) => tablero.villages.has(id(c))) ? resolver(tablero) : []
      obj = maqueta(tablero, cell, this.zona!, this.material, casas)
      this.scene.add(obj)
      // Probar la costa completa para que aparezca la misma desembocadura
      // que al apoyar la ficha, sin dejar la playa anterior por encima.
      if (tipo === 'lago' || borde.some((c) => tablero.get(c)?.def.kind === 'lago')) {
        this.ocultar(this.ribera)
        const franja = costa(tablero, this.zona!)
        if (franja) this.entorno.add(new Mesh(franja, this.material))
      }
      obj.updateMatrixWorld(true)
      if (this.light === 'noche') this.windows(obj)
      if (this.invierno) nevar(obj, true)
      for (const vecina of borde) {
        const previo = maqueta(tablero, vecina, this.zona!, this.material, casas)
        this.entorno.add(previo)
        this.ocultar(this.land.at(vecina))
        this.ocultar(this.detalleEn(vecina))
        if (tablero.villages.has(id(vecina))) {
          for (const mesh of this.obras.group.children)
            if (mesh instanceof Mesh && id(mesh.userData.cell) === id(vecina)) this.ocultar(mesh)
        }
      }
      if (this.entorno.children.length) {
        this.scene.add(this.entorno)
        this.entorno.updateMatrixWorld(true)
        if (this.light === 'noche') this.windows(this.entorno)
        if (this.invierno) nevar(this.entorno, true)
      }
      const soporte = obj.children[0]
      if (soporte instanceof Group || soporte instanceof Mesh) contorno(soporte)
      levantar(obj, this.still ? 250 : 0, this.ocultas.size > 0)
      this.camera.dirty = this.draw.shadowMap.needsUpdate = true
    } else if (!this.still) {
      const suelo = this.land.at(cell)
      if (suelo) this.asiento.brisa(suelo, performance.now())
    }
    const grupo = tablero && premio ? contornoJugada(tablero, cell, premio) : undefined
    this.foco = { obj, cell, tipo, premio, pista, nombre, inicio: performance.now(), grupo }
    this.lastFx = -Infinity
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
      .find((h) => h.object.visible || (h.object instanceof Mesh && this.ocultas.has(h.object)))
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
    const foco = this.foco
    const subiendo = !!foco?.obj && !this.still && levantar(foco.obj, time - foco.inicio, this.ocultas.size > 0)
    const colocacion = this.asiento.tick(time)
    const obras = this.obras.tick(time)
    const anim = obras || colocacion || subiendo
    const busy = c.busy || anim
    const cpu = this.draw instanceof Software
    const fondo = c.dirty
    const redraw = fondo || anim || this.working || busy !== this.lastBusy
    if ((anim || this.working) && (!cpu || !anim)) this.draw.shadowMap.needsUpdate = true
    this.working = anim
    if (redraw) {
      if (c.dirty) this.visibles = this.guias()
      const r = this.draw
      if (cpu && (busy !== this.lastBusy || c.dirty)) {
        const pixeles = busy ? (c.busy ? 350000 : 820000) : 1900000
        r.setPixelRatio(Math.min(busy ? 1 : 2, Math.sqrt(pixeles / (this.w * this.h))))
        r.setSize(this.w, this.h)
      }
      this.lastBusy = busy
      r.render(this.scene, c.cam)
      if (fondo) {
        this.agua.compose(c, this.light, foco?.obj ? [...this.celdas, foco.cell] : this.celdas, this.invierno)
        this.grilla()
      }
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
          g.strokeStyle = this.pulso.tipo === 'lago' ? '#dafef4' : '#fff1b9'
          g.lineWidth = 1.7
          g.stroke()
          g.globalAlpha = 1
          this.destellos(p, dt, this.pulso.tipo)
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
    const foco = this.foco
    if (this.seleccionRegion.length) this.marcarRegion(this.seleccionRegion, t)
    else if (foco?.grupo?.length) this.marcarRegion(foco.grupo, t)
    if (this.open.length && this.puntas.length && !this.chosen && !foco?.premio) {
      g.save()
      for (const { cell, lado, agua } of this.puntas) {
        const a = (lado * Math.PI) / 3
        const pt = this.camera.project(new Vector3(Math.cos(a) * 1.83, 0, -Math.sin(a) * 1.83).add(world(cell, 0.04)))
        if (!pt.visible) continue
        g.beginPath()
        g.arc(pt.x, pt.y, 4.3, 0, Math.PI * 2)
        g.fillStyle = agua ? '#118ab0' : '#c36a22'
        g.fill()
        g.strokeStyle = '#fff5cd'
        g.lineWidth = 1.7
        g.stroke()
      }
      g.restore()
    }
    if (this.chosen && this.mapa) {
      const p = this.mapa.get(this.chosen)
      if (p && (this.propuesta || !patronDe(p))) this.marcarRumbo(p.cell, rumbo(p), tipoDe(p.def)!, this.propuesta)
    } else if (foco?.premio) this.marcarRumbo(foco.cell, foco.premio.giro, foco.tipo, foco.premio)
    if (this.visibles.length) this.pintarGuias(t)
    if (this.foco) this.etiqueta()
  }

  private destellos(p: Vector3, t: number, tipo: Pieza) {
    const g = this.fx,
      c = this.camera
    const agua = tipo === 'lago' || tipo === 'termas'
    const hojas = tipo === 'bosque' || tipo === 'monte'
    const color = agua ? ['#b2ffff', '#fffde8'] : hojas ? ['#adc558', '#f3b644'] : ['#ffdd98', '#fffbea']
    const radio = clamp((0.045 * c.focal) / c.distance, 1.3, 3)
    g.save()
    for (let i = 0; i < 15; i++) {
      const a = 2.4 * i + p.x
      const u = clamp((t - (i % 4) * 0.032) * 1.2, 0, 1)
      const d = 1.58 + u * (0.42 + 0.2 * Math.cos(i * 7))
      const altura = 4 * u * (1 - u) * (0.28 + (i % 5) * 0.095)
      const pt = c.project(new Vector3(p.x + Math.sin(a) * d, p.y + altura, p.z + Math.cos(a) * d))
      if (!pt.visible) continue
      g.globalAlpha = 0.88 * Math.sin(Math.PI * u)
      g.fillStyle = color[i % 2]
      g.beginPath()
      g.ellipse(pt.x, pt.y, radio * (hojas ? 1.45 : 1), radio * (hojas ? 0.6 : 1), a + u * 4, 0, 2 * Math.PI)
      g.fill()
    }
    g.restore()
  }
  private etiqueta() {
    const { cell, tipo, premio, pista } = this.foco!
    const g = this.fx,
      c = this.camera
    const p = c.project(world(cell, MAR))
    if (!p.visible) return
    const extra = premio?.extra
    const texto = premio
      ? '+' +
        premio.puntos +
        ' pts' +
        (pista ? '  ·  ' + pista : '') +
        (extra
          ? '  ·  +' + extra + (extra === 1 ? ' turno' : ' turnos')
          : pista
            ? ''
            : premio.cortes
              ? '  ·  ' + premio.cortes + (premio.cortes === 1 ? ' corte' : ' cortes')
              : premio.encajes
                ? '  ·  ' + premio.encajes + (premio.encajes === 1 ? ' enlace' : ' enlaces')
                : '')
      : this.foco!.nombre || labels[tipo]
    g.save()
    g.font = 'bold 14px DM, sans-serif'
    const w = Math.ceil(g.measureText(texto).width) + 24
    const ubicacion = ubicarEtiqueta(c, this.visibles, cell, w)
    if (!ubicacion) return g.restore()
    const { x, y } = ubicacion
    g.beginPath()
    g.roundRect(x - w / 2, y - 15, w, 30, 15)
    g.shadowColor = '#36251850'
    g.shadowBlur = 8
    g.shadowOffsetY = 2
    g.fillStyle = extra ? '#aa4825' : premio ? '#15493e' : '#fffae5'
    g.fill()
    g.shadowColor = 'transparent'
    g.lineWidth = 1.25
    g.strokeStyle = premio ? '#fff1bc' : '#bf935b'
    g.stroke()
    g.fillStyle = premio ? '#fffbe8' : '#21493c'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(texto, x, y + 0.45)
    g.restore()
  }

  // El color de los huecos se imprime sobre el papel, detrás de las casas.
  // Los botones se dibujan en otra capa para poder jugar detrás de un cerro.
  private grilla() {
    const g = this.papel,
      c = this.camera
    const night = this.light === 'noche'
    const ocultar = this.foco?.obj ? id(this.foco.cell) : ''
    const opacidad = this.arranque ? 1 : clamp((c.tilt - 0.32) / 0.54, 0, 1)
    g.save()
    if (opacidad) {
      g.globalAlpha = opacidad
      for (const { cell, central, puntos, elegida } of this.visibles) {
        if (elegida || id(cell) === ocultar) continue
        const premio = puntos !== BASE,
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
    }
    g.restore()
  }

  private pintarGuias(t: number) {
    const g = this.fx
    const c = this.camera
    const ocultar = this.foco?.obj ? id(this.foco.cell) : ''
    g.save()
    g.lineCap = 'round'
    for (const p of this.visibles) {
      if (id(p.cell) === ocultar) continue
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
      if (id(p.cell) === ocultar) continue
      const { central, radio: r, puntos, elegida } = p
      const premio = puntos !== BASE,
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
