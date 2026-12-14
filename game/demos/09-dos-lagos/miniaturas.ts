import { giroInicial, orientable, type Patron } from './conexiones.ts'
import { DirectionalLight, DoubleSide, Group, Mesh, MeshLambertMaterial, OrthographicCamera, Scene } from 'three'
import { neighbor } from '../../src/shared/hex.ts'
import { createRng } from '../../src/shared/random.ts'
import { Board } from '../05-juego/rules.ts'
import { release } from '../06-valle/paisaje.ts'
import { Software } from '../06-valle/software.ts'
import { maqueta } from './maqueta.ts'
import { esSitio, ficha, ORIGEN, type Pieza, type Zona } from './partida.ts'

const inclinacion = 0.075

// Encuadrar una vez la envolvente de giro. Las puntas de los árboles y las
// torres entran en la tarjeta sin que el zoom respire al mover el mouse.
function encuadre(obj: Group, angulo: number) {
  let arriba = -Infinity,
    abajo = Infinity,
    ancho = 0
  const a = angulo - inclinacion,
    b = angulo + inclinacion
  const ca = Math.cos(a),
    sa = Math.sin(a),
    cb = Math.cos(b),
    sb = Math.sin(b)
  obj.traverse((m) => {
    if (!(m instanceof Mesh)) return
    const p = m.geometry.getAttribute('position')
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i),
        y = p.getY(i)
      const r = Math.sqrt(x * x + z * z)
      ancho = Math.max(ancho, r)
      arriba = Math.max(arriba, y * ca + r * sa, y * cb + r * sb)
      abajo = Math.min(abajo, y * ca - r * sa, y * cb - r * sb)
    }
  })
  const mitad = (arriba + abajo) / 2
  const radio = Math.max(ancho, (arriba - abajo) / 2) * 1.048
  return new OrthographicCamera(-radio, radio, mitad + radio, mitad - radio, 0.1, 70)
}

function miniatura(canvas: HTMLCanvasElement, kind: Pieza, zona: Zona, patron?: Patron, rumbo = giroInicial(patron), rot = 0) {
  const render = new Software(canvas)
  render.setSize(224, 224)
  // Las Semillas de los lugares especiales dejan los accesos de frente.
  const semilla = kind === 'refugio' ? 67 : kind === 'termas' ? 180 : esSitio(kind) ? 11 : 91
  const board = new Board(createRng(91))
  const def = ficha(kind, semilla)!
  if (patron) def.patron = patron
  if (orientable(patron) || (patron === undefined && rumbo >= 0)) def.rumbo = rumbo
  board.put(def, rot, ORIGEN)
  if (kind === 'linde') board.put(ficha('lago', 92)!, 0, neighbor(ORIGEN, 4))
  const material = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
  const obj = maqueta(board, ORIGEN, zona, material)
  // En el Muelle centramos el giro en la rampa para incluir la lancha.
  if (kind === 'linde')
    obj.traverse((m) => {
      if (m instanceof Mesh) m.geometry.translate(0.5, 0, -0.866)
    })
  const scene = new Scene()
  scene.add(obj, new DirectionalLight())
  const angulo = orientable(patron) ? 0.72 : kind === 'monte' || kind === 'faro' ? 0.48 : 0.61
  const cam = encuadre(obj, angulo)
  const distancia = Math.hypot(4.6, 10)
  return {
    dibujar(giro = 0, altura = 0) {
      obj.rotation.y = giro
      cam.position.set(4.6, distancia * Math.tan(angulo + altura), 10)
      cam.lookAt(0, 0, 0)
      render.render(scene, cam)
    },
    liberar() {
      release(obj)
      material.dispose()
    },
  }
}

// El primer cuadro también alimenta los objetivos y la ficha arrastrada.
export function tarjeta(
  canvas: HTMLCanvasElement,
  kind: Pieza,
  zona: Zona = 'bariloche',
  patron?: Patron,
  rumbo = giroInicial(patron),
  rot = 0,
) {
  const vista = miniatura(canvas, kind, zona, patron, rumbo, rot)
  vista.dibujar()
  vista.liberar()
}

export function enlazarMiniatura(
  boton: HTMLButtonElement,
  canvas: HTMLCanvasElement,
  kind: Pieza,
  zona: () => Zona,
  patron: () => Patron | undefined = () => undefined,
  rumbo: () => number | undefined = () => undefined,
  rot: () => number = () => 0,
) {
  const reducido = matchMedia('(prefers-reduced-motion: reduce)')
  let vista: ReturnType<typeof miniatura> | undefined
  let cuadro = 0,
    inicio = 0,
    ultimo = 0,
    giro = 0,
    altura = 0,
    x = 0,
    y = 0
  let base = 0
  let salida: { inicio: number; giro: number; altura: number } | undefined

  const detener = () => {
    if (cuadro) cancelAnimationFrame(cuadro)
    cuadro = 0
    salida = undefined
    base = giro = altura = 0
    vista?.dibujar()
    vista?.liberar()
    vista = undefined
    window.removeEventListener('blur', detener)
    document.removeEventListener('visibilitychange', detener)
  }

  const animar = (t: number) => {
    if (reducido.matches || !boton.isConnected || boton.closest('[hidden]')) return detener()
    cuadro = requestAnimationFrame(animar)
    // Breve espera al pasar por encima de la mano. Sólo construimos el
    // modelo que se inspecciona y el rasterizador queda en reposo al salir.
    if ((!vista && t - inicio < 80) || t - ultimo < 30) return
    vista ??= miniatura(canvas, kind, zona(), patron(), rumbo(), rot())
    const dt = Math.min(0.05, (t - ultimo) * 0.001)
    ultimo = t
    if (salida) {
      const u = Math.max(0, (t - salida.inicio) / (195 + Math.abs(salida.giro) * 95))
      if (u >= 1) return detener()
      const peso = 1 - u * u * (3 - 2 * u)
      giro = salida.giro * peso
      altura = salida.altura * peso
    } else {
      const mezcla = 1 - Math.exp(-dt * 7)
      base += dt * 0.62
      giro += (base + x * 0.52 - giro) * mezcla
      altura += (y * inclinacion - altura) * mezcla
    }
    vista.dibujar(giro, altura)
  }

  const seguir = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.buttons || reducido.matches) return
    const r = boton.getBoundingClientRect()
    x = Math.max(-1, Math.min(1, (2 * (e.clientX - r.left)) / r.width - 1))
    y = Math.max(-1, Math.min(1, 1 - (2 * (e.clientY - r.top)) / r.height))
    if (salida) {
      salida = undefined
      base = giro - x * 0.52
    }
    if (cuadro) return
    inicio = ultimo = performance.now()
    cuadro = requestAnimationFrame(animar)
    window.addEventListener('blur', detener)
    document.addEventListener('visibilitychange', detener)
  }
  boton.addEventListener('actualizar', detener)
  boton.addEventListener('pointerenter', seguir)
  boton.addEventListener('pointermove', seguir)
  boton.addEventListener('pointerdown', detener)
  boton.addEventListener('pointercancel', detener)
  boton.addEventListener('pointerleave', () => {
    if (!vista) return detener()
    giro = Math.atan2(Math.sin(giro), Math.cos(giro))
    salida = { inicio: performance.now(), giro, altura }
  })
}
