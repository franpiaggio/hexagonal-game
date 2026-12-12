import type { Group, DirectionalLight, Scene } from 'three'
import { Software } from '../08-bahia/software.ts'
import { Camara, MAR } from './camara.ts'
import { Lago, type Luz } from './lago.ts'
import type { Axial } from '../../src/shared/hex.ts'
import type { Zona } from './partida.ts'

// Una cámara independiente hace la postal con las mismas mallas del Mapa.
// No depende de los píxeles que el navegador conserve del último cuadro WebGL.
export function imprimir(
  scene: Scene,
  root: Group,
  sun: DirectionalLight,
  zona: Zona,
  luz: Luz,
  nombre: string,
  subtitulo: string,
  cells: Axial[] = [],
) {
  const w = 1200,
    h = 782
  const lienzo = () => document.createElement('canvas')
  const mar = lienzo(),
    vista = lienzo(),
    papel = lienzo()
  const cam = new Camara()
  cam.setCells(cells)
  cam.resize(w, h)
  cam.update()
  const agua = new Lago(mar)
  agua.zona = zona
  agua.resize(w, h)
  const render = new Software(vista)
  render.setSize(w, h)
  try {
    root.scale.y = -1
    root.position.y = 2 * MAR
    sun.castShadow = false
    render.render(scene, cam.cam)
    agua.capture(vista)
  } finally {
    root.scale.y = 1
    root.position.y = 0
    sun.castShadow = true
    root.updateMatrixWorld(true)
  }
  render.render(scene, cam.cam)
  agua.compose(cam, luz, true)
  agua.draw(0, false)
  papel.width = w + 56
  papel.height = h + 175
  const c = papel.getContext('2d')!
  c.fillStyle = '#fff2d6'
  c.fillRect(0, 0, papel.width, papel.height)
  c.drawImage(mar, 28, 28, w, h)
  c.drawImage(vista, 28, 28, w, h)
  c.fillStyle = '#153b40'
  c.font = '600 69px Caslon, Georgia, serif'
  c.fillText(nombre, 48, h + 104, 855)
  c.font = '600 24px DM, sans-serif'
  c.fillText(subtitulo.toUpperCase(), 51, h + 146, 855)
  // Matasellos de la cordillera, dibujado sobre el borde y el lago.
  c.translate(w - 100, h + 28)
  c.rotate(-0.19)
  c.fillStyle = '#fff2d6'
  c.beginPath()
  c.arc(0, 0, 107, 0, Math.PI * 2)
  c.fill()
  c.strokeStyle = c.fillStyle = '#a94d34'
  c.lineWidth = 5
  for (const radio of [96, 87]) {
    c.beginPath()
    c.arc(0, 0, radio, 0, Math.PI * 2)
    c.stroke()
    c.lineWidth = 2
  }
  c.lineJoin = 'round'
  c.lineWidth = 4
  c.beginPath()
  c.moveTo(-67, 8)
  for (const [x, y] of [
    [-26, -44],
    [2, -7],
    [26, -33],
    [64, 8],
    [-67, 8],
  ])
    c.lineTo(x, y)
  c.stroke()
  c.beginPath()
  c.arc(7, -47, 9, 0, Math.PI * 2)
  c.fill()
  c.textAlign = 'center'
  c.font = '800 21px DM, sans-serif'
  c.fillText('DOS LAGOS', 0, 38)
  c.font = 'bold 18px serif'
  c.fillText('★  ★  ★', 0, 63)
  return papel.toDataURL('image/jpeg', 0.96)
}
