import {
  giros,
  salidas,
  redDe,
  orientable,
  giroInicial,
  nombreTraza,
  VALOR_ENLACE,
  VALOR_PUENTE,
  CORTE,
  type Patron,
} from './conexiones.ts'
import { PUNTOS_PEDIDO, VIGENCIA_PEDIDO } from './pedidos.ts'
import { caminos, dosOrillas, dosCalles } from './desafio.ts'
import {
  CRECER,
  ENCAJE,
  FUSION,
  META,
  viajes as actuales,
  viajesAnteriores,
  porRuta,
  destacado,
  contornoJugada,
} from './regiones.ts'
import { Giros } from './giros.ts'
import { type Axial } from '../../src/shared/hex.ts'
import { icon } from '../06-valle/iconos.ts'
import { Sonido } from '../06-valle/sonido.ts'
import {
  id,
  Partida,
  TURNOS,
  cantidadDisenos,
  SILUETAS,
  otroDiseno,
  otraAltura,
  tipoDe,
  type Pieza,
  type Zona,
} from './partida.ts'
import {
  labels,
  paisajes,
  BASE,
  UNION,
  ESQUINA,
  PREMIO,
  ESTRENO,
  SERVICIO,
  REPETIDO,
  LIMITE_PUENTES,
  rutas,
  camino,
  siguiente,
  type Premio,
} from './encargos.ts'
import type { Edificio } from './barrios.ts'
import { variante } from '../../src/shared/variante.ts'
import { nivelCerro } from './alturas.ts'
import { union } from './entorno.ts'
import { crearObjetivos } from './objetivos.ts'
import { Escena } from './escena.ts'
import { tarjeta, enlazarMiniatura } from './miniaturas.ts'
import type { Luz } from './lago.ts'

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const btn = (id: string) => $<HTMLButtonElement>(id)
const svg = (path: string) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`
const shapes = {
  port: svg('<path d="m2 10 10-8 10 8M5 8v12h14V8M10 20v-7h4v7M3 20h18"/>'),
  home: svg('<path d="m2 16 6-10 4.6 7.3 3.6-5.8L22 16H2Zm3 3.6h14"/><circle cx="13.9" cy="5" r="1.6"/>'),
  map: svg('<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15"/>'),
  tarde: svg('<path d="M2 16h20M5 20h14M6.5 16a5.5 5.5 0 1 1 11 0M12 4v2M4.2 8l1.5 1.5M18.3 9.5 20 8"/>'),
  dia: svg(
    '<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.5 4.5 6 6m12 12 1.5 1.5m0-15L18 6M6 18l-1.5 1.5"/>',
  ),
  noche: svg('<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14ZM17 3v5m-2.5-2.5h5"/>'),
  hide: svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'),
  inspect: svg('<circle cx="10" cy="10" r="6.7"/><path d="m15 15 6 6M7 10h6M10 7v6"/>'),
}
// El desafío se reinicia al abrir el enlace y no toca el guardado, los sellos ni los récords.
const parametros = new URLSearchParams(location.search)
const retoCentro = parametros.get('desafio') === 'centro'
const retoCaminos = parametros.get('desafio') === 'caminos'
const desafio = retoCentro || retoCaminos || parametros.get('desafio') === 'dos-orillas'
const anterior = !desafio && parametros.get('partida') === 'anterior'
const previa = !desafio && parametros.get('partida') === 'caminos'
const viajes = anterior || (desafio && !retoCaminos && !retoCentro) ? viajesAnteriores : actuales
const nombreJuego = $('nombreJuego').textContent!.trim()
// La clave histórica permite retomar los mapas guardados antes del cambio de nombre.
const STORE = 'dos-lagos:mano:3:'
const sonido = new Sonido()
let writable = true
function read(k: string) {
  if (desafio) return ''
  try {
    return localStorage.getItem(STORE + k) ?? ''
  } catch {
    writable = false
    return ''
  }
}
function write(k: string, s: string) {
  if (desafio) return
  try {
    localStorage.setItem(STORE + k, s)
  } catch {
    writable = false
  }
}
const semilla = () => Math.floor(Math.random() * 2 ** 32)
// Mantener separadas la partida y la marca de cada modo. La clave
// original sigue abriendo las manos de tres fichas previas a Travesía.
const partidas = new Map<boolean, Partida>()
const clave = (cl: boolean) => (cl ? 'partida' : anterior ? 'travesia' : previa ? 'caminos' : 'pedidos')
const marca = (cl: boolean) => (cl ? 'record' : anterior ? 'record4' : previa ? 'record6' : 'record7')
function abrir(cl: boolean) {
  let p = partidas.get(cl)
  if (!p) {
    const cargada = Partida.load(read(clave(cl)))
    p = cargada?.clasico === cl ? cargada : new Partida(semilla(), cl, anterior, !previa)
    partidas.set(cl, p)
  }
  return p
}
let partida = retoCentro
  ? dosCalles()
  : retoCaminos
    ? caminos()
    : desafio
      ? dosOrillas()
      : abrir(!anterior && !previa && read('modo') === 'clasico')
let record = Number(read(marca(partida.clasico))) || 0
const turnosExtra = (n: number) => '+' + n + (n === 1 ? ' turno' : ' turnos')
const logroFinal = () =>
  '3ª estrella · ' +
  partida.metas[2] +
  ' pts · ' +
  partida.sellos +
  '/3 sellos · ' +
  Math.min(1, partida.puentes) +
  '/1 enlace doble'
let ruta = retoCentro || retoCaminos ? 1 : desafio ? 2 : 0
let sellos = (Number(read('sellos')) || 0) & 7
let invierno = sellos === 7 && read('estacion') === 'invierno'

let zona: Zona = read('follaje') === 'lacar' ? 'lacar' : 'bariloche'
let light: Luz = 'tarde'
let pieza: Pieza = retoCentro ? 'pueblo' : (partida.mano[0] ?? 'pueblo')
// premio nulo identifica una edición de una ficha que ya está en el Mapa.
type Obra = { cell: Axial; kind: Pieza; design: number; premio: Premio | null }
const propuestas = new Map<Pieza, number>()
const orientaciones = new Giros()
const rotacion = (tipo: Pieza) => orientaciones.leer(partida, tipo)
const giro = btn('giro')
type Altura = { cell: Axial; sector: number; pisos: number; inicial: number; esquina: string }
let plan: Obra | Altura | null = null
let oculto = false
const escena = new Escena($('game'), $('mar'), $('fx'))
const camera = escena.camera
const menu = $<HTMLDialogElement>('settings')
const metas = $<HTMLDialogElement>('metas')
const views = ['port', 'home', 'map'] as const
const nav = document.querySelector('nav')!
const main = document.querySelector('main')!
const dibujitos = new Map<Pieza, string>()
const cartas = new Map<Pieza, HTMLButtonElement>()
let avisando = 0

function notify(texto: string, duracion = 2300) {
  clearTimeout(avisando)
  $('toast').hidden = !texto
  $('toast').textContent = texto
  if (texto)
    avisando = window.setTimeout(() => {
      $('toast').hidden = true
    }, duracion)
}
function save() {
  partidas.set(partida.clasico, partida)
  write(clave(partida.clasico), partida.save())
  // Los sellos de los tres recorridos son del jugador. Deshacer revierte
  // la mano y los puntos pero no borra estas recompensas cosméticas.
  if (!partida.clasico) {
    const antes = sellos
    rutas.forEach((_, i) => {
      if (partida.logros[6 + i]) sellos |= 1 << i
    })
    if (antes !== sellos) write('sellos', String(sellos))
  }
  if (partida.fin && partida.puntos > record) {
    record = partida.puntos
    write(marca(partida.clasico), String(record))
  }
  if (!writable) notify('El guardado local está desactivado')
}
const imagen = (k: Pieza) => '<img src="' + dibujitos.get(k) + '" alt="' + labels[k] + '">'
const puntaje = () =>
  partida.metas.map((_, i) => (partida.estrellas > i ? icon('star') : icon('star').replace('<svg', '<svg class="sin"'))).join('')
const trios = crearObjetivos(
  imagen,
  (r) => {
    ruta = r
    objetivosDialog()
  },
  (i) => {
    if (plan) cancel()
    const v = viajes[i],
      a = partida.regiones[i]
    camera.map()
    escena.destacar(destacado(partida.board, a.inicio))
    notify(v.titulo + ' · ' + a.cantidad + '/' + v.meta, 2750)
  },
)
function marcador() {
  const { puntos, restantes, fin } = partida
  $('intro').hidden = partida.moves !== 0 || !!plan || camera.currentView !== 'map'
  trios.actualizar(partida, zona, (!!partida.moves || !!plan) && !fin)
  $('score').innerHTML = '<b>' + puntos + '</b><small>puntos</small>'
  $('stars').innerHTML = puntaje()
  $('left').innerHTML =
    icon('tiles') + '<span><b>' + restantes + '</b><small>' + (restantes === 1 ? 'turno' : 'turnos') + '</small></span>'
  $('left').classList.toggle('pocos', restantes <= 3)
  btn('tarea').title = partida.actualizada ? logroFinal() : 'Objetivos y puntaje'
  btn('tarea').setAttribute(
    'aria-label',
    puntos + ' puntos · ' + restantes + ' turnos · ' + partida.estrellas + ' estrellas · ' + btn('tarea').title,
  )
}
function mostrarRuta() {
  const { logros, clasico } = partida
  const indices = clasico ? [0, 1, 2] : camino(ruta)
  const actual = siguiente(logros, ruta)
  const tabs = $('rutas')
  tabs.hidden = clasico
  if (!clasico) {
    const botones = rutas.map((nombre, r) => {
      const b = document.createElement('button')
      b.setAttribute('aria-pressed', String(ruta === r))
      b.innerHTML =
        nombre + '<small>' + camino(r).filter((i) => logros[i]).length + ' / 3' + (sellos & (1 << r) ? ' ✦' : '') + '</small>'
      b.onclick = () => {
        ruta = r
        mostrarRuta()
      }
      return b
    })
    tabs.replaceChildren(...botones)
  }
  $('pasos').innerHTML = indices
    .map((i) => {
      const { trio, titulo, abre } = paisajes[i]
      const hecho = logros[i]
      const activa = !clasico && i === actual && !hecho
      const premio = clasico ? '' : abre ? 'Abre ' + labels[abre] : 'Sello de ' + rutas[ruta].toLowerCase()
      return (
        '<article class="' +
        (hecho ? 'alcanzado' : activa ? 'ahora' : '') +
        '"><div class="trio">' +
        trio.map(imagen).join('') +
        '</div><div><b>' +
        titulo +
        '</b><small>' +
        (partida.actualizada && i === 1
          ? 'Dos calles de Casas hacia la Plaza'
          : partida.actualizada && i === 2
            ? 'Una calle de Casas al Muelle junto al Lago'
            : trio.map((k) => labels[k]).join(' · ')) +
        '</small>' +
        (premio ? '<small class="premio">' + premio + '</small>' : '') +
        '</div><strong>' +
        (hecho ? '×' + hecho : activa ? '→' : '') +
        '</strong></article>'
      )
    })
    .join('')
  const pedido = partida.pedidos.find((p) => p.ruta === ruta)
  if (pedido) {
    const n = Math.min(partida.restantes, VIGENCIA_PEDIDO - partida.board.cells.size + pedido.desde)
    $('pasos').insertAdjacentHTML(
      'beforeend',
      '<article class="ahora"><div class="trio">' +
        pedido.trio.map(imagen).join('') +
        '</div><div><b>' +
        pedido.titulo +
        '</b><small>' +
        pedido.trio.map((t) => labels[t]).join(' · ') +
        '</small><small class="premio">Pedido · +' +
        PUNTOS_PEDIDO +
        ' pts · ' +
        n +
        (n === 1 ? ' turno' : ' turnos') +
        '</small></div></article>',
    )
  }
  const regiones = $('regiones')
  regiones.hidden = clasico
  regiones.innerHTML = clasico
    ? ''
    : '<h3>Regiones · +' +
      META +
      ' cada una</h3>' +
      porRuta(ruta)
        .map((i) => {
          const v = viajes[i],
            a = partida.regiones[i],
            listo = a.cantidad >= v.meta
          return (
            '<article class="viaje ' +
            (listo ? 'alcanzado' : a.inicio ? 'ahora' : '') +
            '">' +
            imagen(v.tipo) +
            '<div><b>' +
            v.titulo +
            '</b><small>' +
            v.texto +
            '</small>' +
            (a.inicio ? '' : '<small class="premio">Se activa con ' + paisajes[v.trio].titulo + '</small>') +
            '</div><strong>' +
            (listo ? '✓' : a.cantidad + '/' + v.meta) +
            '</strong></article>'
          )
        })
        .join('')
  $('sellos').hidden = clasico
  $('sellos').textContent =
    sellos === 7
      ? '✦ Invierno disponible en el menú'
      : 'Sellos ' + rutas.filter((_, i) => sellos & (1 << i)).length + '/3 · Reunilos para desbloquear Invierno'
}
function objetivosDialog() {
  trios.cerrar()
  menu.close()
  const { fin, puntos, logros } = partida
  metas.classList.remove('postal')
  $('titulo').textContent = fin
    ? 'Fin de la partida'
    : partida.clasico
      ? 'Cómo sumar'
      : 'Travesía · ' + logros.filter(Boolean).length + '/9'
  $('otro').hidden = !partida.moves
  $('lista').hidden = false
  $('guardar').hidden = $('postal').hidden = true
  $('repetir').hidden = $('otra').hidden = !fin
  $('seguir').textContent = fin ? 'Ver mi mapa' : 'Seguir jugando'
  const detalle = fin
    ? '<p class="resumen"><b>' +
      puntos +
      ' puntos</b>' +
      puntaje() +
      '</p><p>' +
      partida.board.cells.size +
      ' fichas · ' +
      (partida.clasico ? '' : partida.regiones.filter((a, i) => a.cantidad >= viajes[i].meta).length + '/5 regiones · ') +
      'Récord de ' +
      record +
      ' puntos</p>'
    : partida.actualizada
      ? '<p>Juntá las tres fichas en una esquina <b>sin cortar caminos ni agua</b>. Cada trío nuevo da <b>+50 y un turno</b>. Cada sello abre pedidos de <b>+' +
        PUNTOS_PEDIDO +
        '</b> según tu mapa.</p>'
      : '<p><b>+' +
        BASE +
        '</b> por ficha y <b>+' +
        UNION +
        '</b> por cada lado que toque otra del mismo tipo.</p><p>Juntá estas tres fichas en <b>una esquina</b>. Cada trío suma <b>+' +
        ESQUINA +
        '</b>. La primera vez de cada clase ganás <b>+' +
        ESTRENO +
        ' más y ' +
        PREMIO +
        ' turnos</b>.</p>'
  const umbrales =
    '<div class="metas">' +
    partida.metas
      .map((m, i) => '<span class="' + (partida.estrellas > i ? '' : 'sin') + '">' + icon('star') + m + '</span>')
      .join('') +
    '</div>'
  const travesia = partida.actualizada
    ? '<section class="balance">' +
      umbrales +
      '<b>' +
      logroFinal() +
      '</b>' +
      '<small>Casas conectadas · ' +
      partida.servicios +
      ' &nbsp; Pedidos · ' +
      partida.entregas +
      '</small></section>'
    : ''
  const reglas = partida.actualizada
    ? '<p>Por ficha, <b>+' +
      BASE +
      '</b>. Cada vecino igual suma ' +
      UNION +
      '. Los tríos repetidos dan ' +
      REPETIDO +
      '. Cada Casa que llega por primera vez a un destino suma <b>+' +
      SERVICIO +
      '</b>.</p>' +
      '<p>Uní dos o más salidas en una jugada sin cortes para lograr un <b>enlace doble</b>. Los primeros ' +
      LIMITE_PUENTES +
      ' te devuelven un turno cada uno. Llevás ' +
      Math.min(partida.puentes, LIMITE_PUENTES) +
      '/' +
      LIMITE_PUENTES +
      '.</p>' +
      '<p>Los pedidos se renuevan al completarlos, si se cierra la última esquina posible o después de ' +
      VIGENCIA_PEDIDO +
      ' jugadas.</p>'
    : ''
  $('lista').innerHTML =
    detalle +
    travesia +
    '<section id="rutas"></section><div id="pasos"></div><div id="regiones"></div><small id="sellos"></small>' +
    (partida.clasico || fin
      ? ''
      : partida.trazado
        ? '<details><summary>Caminos, arroyos y puntos</summary>' +
          reglas +
          '<p>La marca ocre indica camino. La azul indica agua. Girá la ficha para unir dos salidas del mismo color. Las plazas, muelles, mercados, hosterías y refugios reciben caminos.</p><p><b>+' +
          VALOR_ENLACE +
          '</b> por enlace y <b>+' +
          VALOR_PUENTE +
          '</b> extra por unir dos o más a la vez. Si tapás una salida, restás ' +
          CORTE +
          ' por borde. Siempre sumás al menos 5.</p><p>Pradera sin camino junto a dos tipos distintos, +10. Con tres o más, +30. El Turbal gana +10 por estar junto al Lago y +10 por el Bosque. Sin arroyo y junto a ambos, +30 en total.</p><p><b>+' +
          CRECER +
          '</b> por extender tu mayor bosque, cordillera o lago hasta su meta o avanzar en una región activa. <b>+' +
          FUSION +
          '</b> por unir grupos separados.</p></details>'
        : '<details><summary>Cómo sumar por conexiones</summary><p><b>+' +
          CRECER +
          '</b> por agrandar tu mayor bosque, cordillera o lago hasta su meta, o avanzar en una región activa. <b>+' +
          FUSION +
          '</b> por unir grupos separados. <b>+' +
          ENCAJE +
          '</b> por cada par de arroyos alineados o una caleta frente a cabañas o un arroyo.</p><p>La flecha gira el borde de la ficha antes de confirmar. Tocá una región en la tarjeta del objetivo para verla en el mapa.</p></details>') +
    (partida.actualizada ? '' : umbrales) +
    (fin ? '' : '<small>' + TURNOS + ' turnos iniciales · Récord de ' + record + ' puntos</small>')
  mostrarRuta()
  if (!metas.open) metas.showModal()
  metas.scrollTop = 0
}
function postal() {
  if (plan) cancel()
  const guardar = $<HTMLAnchorElement>('guardar')
  const img = $<HTMLImageElement>('postal')
  img.src = guardar.href = escena.postal(
    nombreJuego,
    partida.puntos + ' puntos · ' + (invierno ? 'Invierno' : zona === 'lacar' ? 'Otoño' : 'Verano'),
  )
  guardar.download = nombreJuego.replace(/\s+/g, '-') + '-' + partida.puntos + '.jpg'
  metas.classList.add('postal')
  img.hidden = guardar.hidden = false
  $('otro').hidden = $('lista').hidden = $('otra').hidden = $('repetir').hidden = true
  $('titulo').textContent = 'Tu postal'
  $('seguir').textContent = 'Volver al mapa'
  metas.scrollTop = 0
}
function guias() {
  const valores = new Map<string, number>()
  const celdas = partida.abiertos.filter((c) => {
    const p = partida.calcular(c, pieza, rotacion(pieza).rumbo)
    if (p) valores.set(id(c), p.puntos)
    return !!p
  })
  escena.opciones(celdas, valores, orientable(partida.patron(pieza)) ? redDe(pieza) : undefined)
}
function dibujo(patron: Patron | undefined, g: number) {
  const brazos = salidas(patron, g)
    .map((k) => {
      const a = (k * Math.PI) / 3,
        x = 12 + 10 * Math.cos(a),
        y = 12 - 10 * Math.sin(a)
      return '<path d="M12 12L' + x + ' ' + y + '"/>'
    })
    .join('')
  return (
    '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-width="3.6">' +
    brazos +
    '<circle cx="12" cy="12" r="2.4" stroke="none" fill="currentColor"/></svg>'
  )
}
function mostrarMano() {
  if (!partida.fin && !partida.mano.includes(pieza)) pieza = partida.mano[0]
  const mano = $('pieces')
  mostrarGiro()
  for (const k of partida.mano) {
    const el = cartas.get(k)!
    const patron = partida.patron(k)
    const { rumbo, rot } = rotacion(k)
    const giro = rumbo ?? giroInicial(patron)
    const llave = [zona, patron, giro, rot].join('-')
    const canvas = el.querySelector('canvas')!
    if (el.dataset.llave !== llave) {
      el.dispatchEvent(new Event('actualizar'))
      tarjeta(canvas, k, zona, patron, giro, rot)
      el.dataset.llave = llave
      el.dataset.miniatura = canvas.toDataURL()
      const detalle = nombreTraza(k, patron)
      el.setAttribute('aria-label', labels[k] + (detalle ? ' · ' + detalle : patron === 'libre' ? ' · Sin salidas' : ''))
      el.title = el.getAttribute('aria-label')!
    }
    const signo = el.querySelector('i')!
    signo.hidden = !orientable(patron)
    if (!signo.hidden) {
      signo.dataset.red = redDe(k)
      if (signo.dataset.dibujo !== llave) {
        signo.innerHTML = dibujo(patron, giro)
        signo.dataset.dibujo = llave
      }
    }
  }
  if (mano.dataset.actual !== partida.mano.join('-')) {
    mano.replaceChildren(...partida.mano.map((k) => cartas.get(k)!))
    mano.dataset.actual = partida.mano.join('-')
  }
  for (const [k, el] of cartas) {
    el.setAttribute('aria-pressed', String(k === pieza))
    el.title = el.getAttribute('aria-label') + (k === pieza ? ' · Tocá de nuevo para girar' : '')
    el.classList.toggle('nueva', partida.nuevas.includes(k))
  }
}
// La pieza que sigue al mouse es una consulta. Sólo probar() fija una
// posición y confirmar() consume el turno. Las dos usan la misma Celda.
const tablero = $<HTMLCanvasElement>('game')
let puntero: { x: number; y: number; arrastre?: HTMLImageElement } | undefined
let apuntada:
  { clave: string; desde: number; cell: Axial; tipo: Pieza; casa?: Edificio; ocupada: boolean; visible: boolean } | undefined
let revisarPuntero = false
function salir() {
  puntero = apuntada = undefined
  revisarPuntero = false
  delete tablero.dataset.cursor
  delete tablero.dataset.vista
  escena.quitarFoco()
}
function apuntar(t: number) {
  if (!puntero || (!revisarPuntero && apuntada?.visible)) return
  if (oculto || partida.fin || plan || menu.open || metas.open) return salir()
  if (trios.abierto || camera.busy) return
  const { arrastre } = puntero
  if (revisarPuntero) {
    revisarPuntero = false
    const hit = escena.pick(puntero)
    const cell = hit?.cell
    const tipo = cell && tipoDe(partida.board.get(cell)?.def)
    const ocupada = !!tipo
    const disponible = cell && !ocupada && !!partida.calcular(cell, pieza, rotacion(pieza).rumbo)
    if (!cell || (!disponible && (!ocupada || arrastre))) {
      if (arrastre) arrastre.hidden = false
      salir()
      return
    }
    const clave = id(cell) + '/' + (tipo ?? pieza) + '/' + (hit?.casa?.sector ?? '')
    tablero.dataset.cursor = disponible ? 'colocar' : tipo && cantidadDisenos(tipo) > 1 ? 'editar' : 'mirar'
    if (apuntada?.clave === clave) {
      if (apuntada.visible) return
    } else {
      escena.quitarFoco()
      if (ocupada) delete tablero.dataset.vista
      if (arrastre) arrastre.hidden = false
      apuntada = { clave, cell, tipo: tipo ?? pieza, casa: hit?.casa, ocupada, desde: t, visible: false }
    }
  }
  if (!apuntada || t - apuntada.desde < (apuntada.ocupada ? 135 : arrastre ? 20 : 48)) return
  const { cell, tipo, ocupada } = apuntada
  if (ocupada) escena.mirar(cell, tipo, undefined, undefined, apuntada.casa)
  else {
    const premio = partida.calcular(cell, tipo, rotacion(tipo).rumbo)
    if (!premio) return salir()
    tablero.dataset.vista = 'true'
    escena.mirar(
      cell,
      tipo,
      partida.preview(cell, tipo, propuestas.get(tipo), rotacion(tipo).rumbo, rotacion(tipo).rot),
      premio,
      undefined,
      pistaDeGiro(cell, tipo, premio),
    )
    if (arrastre) arrastre.hidden = true
  }
  apuntada.visible = true
}
function moverPuntero(e: PointerEvent, arrastre?: HTMLImageElement) {
  if (e.pointerType !== 'mouse' || (!arrastre && e.buttons)) return salir()
  puntero = { x: e.clientX, y: e.clientY, arrastre }
  revisarPuntero = true
}
tablero.addEventListener('pointermove', (e) => moverPuntero(e))
for (const evento of ['pointerleave', 'pointercancel', 'wheel']) tablero.addEventListener(evento, salir)
window.addEventListener('blur', salir)
window.addEventListener('keydown', (e) => {
  if (!/^[123rg]$/i.test(e.key)) salir()
})
document.addEventListener('visibilitychange', salir)
// Indicar si hay una solución en esta misma Celda, sin girar por el jugador.
// Sólo se exploran alternativas de la ficha que está mirando.
function pistaDeGiro(cell: Axial, kind: Pieza, premio: Premio) {
  if (!partida.actualizada) return ''
  if (premio.estrenos.length) return paisajes[premio.estrenos[0]].titulo + ' ✓'
  if (premio.pedidos.length) return premio.pedidos.length === 1 ? 'Pedido ✓' : premio.pedidos.length + ' pedidos ✓'
  const bloqueado = premio.bloqueados.find((i) => !partida.logros[i])
  const n = giros(premio.patron)
  if (n > 1 && (bloqueado !== undefined || premio.cortes)) {
    for (let g = 0; g < n; g++) {
      if (g === premio.giro) continue
      const otra = partida.calcular(cell, kind, g)
      if (otra?.nuevos || otra?.pedidos.length)
        return 'Girá para ' + (otra.nuevos ? paisajes[otra.estrenos[0]].titulo : 'el pedido')
    }
  }
  if (bloqueado === 1) return 'Faltan calles a la Plaza'
  if (bloqueado === 2) return 'Falta calle al Muelle'
  if (bloqueado !== undefined) return 'Corte en el trío'
  if (premio.puente) return 'Enlace doble'
  if (premio.servicios && !premio.cortes) return premio.servicios === 1 ? 'Casa conectada' : premio.servicios + ' conectadas'
  return ''
}

function verPropuesta({ cell, kind, design, premio }: Obra) {
  const mapa = premio
    ? partida.preview(cell, kind, design, rotacion(kind).rumbo, rotacion(kind).rot)
    : partida.previewDesign(cell, design)
  const ficha = mapa.get(cell)!
  escena.sync(mapa, zona, [], cell)
  escena.propuesta = premio ?? undefined
  const monte = kind === 'monte'
  const total = monte ? SILUETAS : cantidadDisenos(kind)
  $('perfil').textContent = escena.nombre(cell)
  const dado = btn('reroll')
  dado.hidden = total === 1
  dado.title = 'Otro diseño de ' + labels[kind] + ' · ' + ((design % total) + 1) + ' de ' + total
  dado.setAttribute('aria-label', dado.title + ' · ' + $('perfil').textContent)
  dado.title += ' (D)'
  const boton = btn('cota')
  boton.hidden = !monte
  if (monte) {
    const modo = Math.floor(design / SILUETAS)
    const nivel = nivelCerro(ficha, mapa)
    const nombres = ['Auto', 'Baja', 'Media', 'Alta']
    $('alturaCerro').textContent = nombres[modo]
    boton.title = 'Cambiar altura · ' + (modo ? nombres[modo] : 'Automática (' + nombres[nivel].toLowerCase() + ')')
    boton.setAttribute('aria-label', boton.title)
    boton.dataset.nivel = String(nivel)
  }
  if (!premio) {
    btn('accept').disabled = mapa === partida.board
    $('delta').innerHTML = '<b>Diseño</b><small>Sin costo</small>'
    return
  }
  escena.destacar(contornoJugada(mapa, cell, premio), 0)
  const nombres = [...new Set(premio.esquinas)].map((i) => paisajes[i].titulo).join(' + ')
  const i = premio.cumplidos[0] ?? premio.progreso[0]
  const territorio = i === undefined ? '' : viajes[i].titulo + ' ' + premio.regiones[i].cantidad + '/' + viajes[i].meta
  const detalle = premio.extra
    ? turnosExtra(premio.extra)
    : premio.cortes
      ? premio.cortes === 1
        ? '1 corte'
        : premio.cortes + ' cortes'
      : premio.cumplidos.length > 1
        ? premio.cumplidos.length + ' regiones'
        : premio.cumplidos.length === 1
          ? viajes[premio.cumplidos[0]].titulo + ' ✓'
          : premio.encajes > 1
            ? premio.encajes + ' enlaces'
            : premio.fusion
              ? 'Fusión'
              : territorio
                ? territorio
                : premio.encajes
                  ? 'Encaje'
                  : premio.paisaje
                    ? 'Paisaje'
                    : premio.esquinas.length > 1
                      ? premio.esquinas.length + ' tríos'
                      : nombres ||
                        union(ficha, mapa) ||
                        (premio.iguales ? premio.iguales + (premio.iguales === 1 ? ' unión' : ' uniones') : labels[kind])
  const pista = pistaDeGiro(cell, kind, premio)
  giro.classList.toggle('sugerido', pista.startsWith('Girá'))
  const texto = pista ? pista + (premio.extra ? ' · ' + turnosExtra(premio.extra) : '') : detalle
  $('delta').innerHTML = '<b>+' + premio.puntos + ' pts</b><small>' + texto + '</small>'
  for (const i of premio.estrenos) $('recetas').children[i % 3]?.classList.add('lista')
  for (const p of premio.pedidos) $('recetas').children[p.ruta]?.classList.add('lista')
  if (partida.moves) guias()
}

function sync() {
  escena.invierno = invierno
  mostrarMano()
  marcador()
  for (const el of $('recetas').querySelectorAll('.lista')) el.classList.remove('lista')
  giro.classList.remove('sugerido')
  const altura = plan && 'sector' in plan ? plan : null
  nav.hidden = !!plan
  const edicion = plan && 'kind' in plan && !plan.premio
  $('pieces').hidden = partida.fin || !!altura || !!edicion
  $('result').hidden = !partida.fin
  $('preview').hidden = !plan
  $('preview').classList.toggle('altura', !!altura)
  $('dock').classList.toggle('editando', !!plan)
  for (const k of ['lower', 'higher', 'count', 'inspect']) $(k).hidden = !altura
  $('delta').hidden = !!altura
  btn('accept').disabled = false
  btn('undo').disabled = !partida.canUndo
  btn('redo').disabled = !partida.canRedo
  if (altura) {
    const { cell, sector, pisos, inicial } = altura
    $('giro').hidden = $('reroll').hidden = $('cota').hidden = true
    $('count').textContent = String(pisos)
    btn('lower').disabled = pisos <= 1
    btn('higher').disabled = pisos >= 4
    btn('accept').disabled = pisos === inicial
    escena.sync(partida.previewFloor(cell, sector, pisos), zona, [], cell, sector)
  } else if (plan && 'kind' in plan) {
    verPropuesta(plan)
  } else {
    escena.sync(partida.board, zona)
    if (!oculto && !partida.fin) guias()
  }
  salir()
}
function cancel() {
  orientaciones.clear()
  propuestas.clear()
  plan = null
  notify('')
  sync()
}
function seleccionar(kind: Pieza) {
  if (partida.fin || !partida.mano.includes(kind)) return
  salir()
  pieza = kind
  sonido.play('tap')
  notify('')
  if (plan && 'kind' in plan && !plan.premio) cancel()
  if (plan && 'kind' in plan) {
    const premio = partida.calcular(plan.cell, kind, rotacion(kind).rumbo)
    plan = premio ? { cell: plan.cell, kind, design: propuestas.get(kind) ?? 0, premio } : null
    sync()
  } else if (!plan) {
    mostrarMano()
    guias()
  }
  if (!plan && kind === 'faro') notify('Faro junto a un lago')
  if (!plan && kind === 'linde')
    notify(partida.actualizada && !partida.logros[2] ? 'Puerto · Calle al Muelle junto al Lago' : 'Muelle junto a un lago libre')
  if (!plan && kind === 'soto')
    notify(partida.actualizada && !partida.logros[1] ? 'Centro · Dos calles hacia la Plaza' : 'Plaza junto a las casas')
}
function probar(cell: Axial) {
  const premio = partida.calcular(cell, pieza, rotacion(pieza).rumbo)
  if (!premio) {
    sonido.play('no')
    notify(
      pieza === 'faro'
        ? 'Buscá una orilla libre'
        : pieza === 'linde'
          ? 'Elegí un lago sin muelle'
          : pieza === 'soto'
            ? 'Buscá un lugar junto a las casas'
            : 'Tocá un hueco junto al mapa',
    )
    return
  }
  notify('')
  plan = { cell, kind: pieza, design: propuestas.get(pieza) ?? 0, premio }
  sonido.play('tap')
  sync()
}
function piso(h: Edificio) {
  plan = { cell: h.cell, sector: h.sector, inicial: h.pisos, pisos: Math.min(4, h.pisos + 1), esquina: h.esquina }
  notify('')
  sonido.play('tap')
  sync()
}
function subir(delta: number) {
  if (!plan || !('sector' in plan)) return
  const n = plan.pisos + delta
  if (n < 1 || n > 4) return
  plan.pisos = n
  sonido.play('tap')
  sync()
}
function confirmar() {
  if (!plan) return
  if ('sector' in plan) {
    if (partida.setFloor(plan.cell, plan.sector, plan.pisos)) {
      sonido.play('place')
      save()
    }
    cancel()
    return
  }
  const { cell, kind, design, premio } = plan
  if (!premio) {
    if (partida.setDesign(cell, design)) {
      sonido.play('place')
      save()
    }
    cancel()
    return
  }
  const prev = partida.estrellas
  const antes = sellos
  if (!partida.place(cell, kind, design, rotacion(kind).rumbo, rotacion(kind).rot)) return cancel()
  pieza = partida.mano[0] ?? 'pueblo'
  cancel()
  save()
  camera.ajustar()
  escena.onda(cell, kind)
  const nueva = partida.estrellas > prev
  sonido.play(
    partida.fin ? 'finish' : nueva || premio.esquinas.length || premio.pedidos.length || premio.puente ? 'reward' : 'place',
  )
  if (partida.fin) {
    objetivosDialog()
    return
  }
  const texto =
    [...new Set(premio.esquinas.map((i) => paisajes[i].titulo)), ...premio.pedidos.map((p) => p.titulo)].join(' + ') ||
    (premio.puente
      ? 'Enlace doble'
      : premio.servicios
        ? premio.servicios === 1
          ? 'Casa conectada'
          : premio.servicios + ' casas conectadas'
        : '')
  if (!nueva && !texto && pieza === 'linde')
    notify(partida.actualizada && !partida.logros[2] ? 'Puerto · Calle al Muelle junto al Lago' : 'Muelle junto a un lago libre')
  if (!nueva && !texto && pieza === 'faro') notify('Faro junto a un lago')
  if (!nueva && !texto && pieza === 'soto')
    notify(partida.actualizada && !partida.logros[1] ? 'Centro · Dos calles hacia la Plaza' : 'Plaza junto a las casas')
  if ((nueva || texto) && !partida.nuevas.length && antes === sellos)
    notify((nueva ? '★ ' : '') + texto + ' +' + premio.puntos + ' pts' + (premio.extra ? ' · ' + turnosExtra(premio.extra) : ''))
  if (!partida.clasico && premio.estrenos.length) ruta = premio.estrenos[0] % 3
  if (partida.nuevas.length) {
    const avance = partida.nuevas.map((k) => labels[k]).join(' y ')
    notify((texto ? texto + ' → ' : 'Nueva ficha · ') + avance + (premio.extra ? ' · ' + turnosExtra(premio.extra) : ''), 3200)
  }
  if (sellos !== antes) {
    const nombres = rutas.filter((_, i) => (sellos ^ antes) & (1 << i))
    notify(
      sellos === 7
        ? '✦ Tres sellos · Invierno en el menú'
        : '✦ Sello de ' + nombres.join(' y ') + ' · ' + turnosExtra(premio.extra),
      3600,
    )
  }
  if (premio.cumplidos.length) {
    const i = premio.cumplidos[0]
    escena.destacar(destacado(partida.board, partida.regiones[i].inicio))
    notify(
      premio.cumplidos.map((i) => viajes[i].titulo).join(' y ') +
        ' ✓ · +' +
        premio.puntos +
        ' pts' +
        (premio.extra ? ' · ' + turnosExtra(premio.extra) : ''),
      2850,
    )
  } else if (!texto && !nueva && (premio.fusion || premio.progreso.length)) {
    const i = premio.progreso[0]
    notify(
      premio.fusion
        ? 'Fusión · +' + premio.puntos + ' pts'
        : viajes[i].titulo + ' · ' + partida.regiones[i].cantidad + '/' + viajes[i].meta,
      1450,
    )
  }
  if (partida.actualizada && premio.estrenos.some((i) => i >= 6) && partida.pedidos.length) {
    notify('✦ Sello de ' + rutas[premio.estrenos.find((i) => i >= 6)! - 6] + ' · Nuevo pedido +' + PUNTOS_PEDIDO, 3050)
  } else if (partida.actualizada && nueva && partida.estrellas === 3) notify('★★★ · Travesía completa', 2900)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('score').animate([{ transform: 'scale(1.22)' }, { transform: 'scale(1)' }], { duration: 370 })
}
function undo() {
  if (plan) return cancel()
  if (partida.undo()) {
    pieza = partida.mano[0]
    sonido.play('undo')
    cancel()
    if (!partida.moves) camera.map()
    save()
  }
}
function nueva(seed: number) {
  menu.close()
  metas.close()
  partida = new Partida(seed, partida.clasico, anterior, !previa)
  ruta = 0
  pieza = partida.mano[0]
  cancel()
  save()
  camera.map()
  sonido.play('rotate')
}
// Arrastrar da la misma vista previa que tocar. Al soltar nunca se gasta
// un turno. Un segundo dedo anula el arrastre antes de que empiece el zoom.
function arrastrar(el: HTMLButtonElement, k: Pieza) {
  let inicio: { pointer: number; x: number; y: number; prev: Pieza; plan: typeof plan } | undefined
  let copia: HTMLImageElement | undefined
  let bloquearClick = false
  const terminar = (e: PointerEvent, cancelado: boolean) => {
    if (!inicio || e.pointerId !== inicio.pointer) return
    const datos = inicio
    inicio = undefined
    if (!copia) return
    copia.remove()
    copia = undefined
    bloquearClick = true
    const hit = cancelado ? null : escena.pick({ x: e.clientX, y: e.clientY })
    if (hit && partida.calcular(hit.cell, k)) probar(hit.cell)
    else {
      pieza = datos.prev
      plan = datos.plan
      sync()
    }
  }
  el.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0 || partida.fin) return
    bloquearClick = false
    inicio = { pointer: e.pointerId, x: e.clientX, y: e.clientY, prev: pieza, plan }
    el.setPointerCapture(e.pointerId)
  }
  el.onpointermove = (e) => {
    if (!inicio || inicio.pointer !== e.pointerId) return
    const x = e.clientX,
      y = e.clientY
    if (!copia) {
      if (Math.hypot(x - inicio.x, y - inicio.y) < 10) return
      if (plan) {
        plan = null
        sync()
      }
      seleccionar(k)
      notify('')
      copia = document.createElement('img')
      copia.className = 'volando'
      copia.src = el.dataset.miniatura ?? dibujitos.get(k)!
      copia.alt = ''
      document.body.append(copia)
    }
    if (e.pointerType === 'mouse') moverPuntero(e, copia)
    copia.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-106%)'
  }
  el.onpointerup = (e) => terminar(e, false)
  el.onpointercancel = el.onlostpointercapture = (e) => terminar(e, true)
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (inicio && e.pointerId !== inicio.pointer) {
        el.releasePointerCapture(inicio.pointer)
        bloquearClick = true
      }
    },
    true,
  )
  el.onclick = (e) => {
    if (bloquearClick && e.detail !== 0) return
    if (k === pieza) girarFicha(e.shiftKey ? -1 : 1)
    else seleccionar(k)
  }
}
for (const k of Object.keys(labels) as Pieza[]) {
  const canvas = document.createElement('canvas')
  tarjeta(canvas, k, zona)
  dibujitos.set(k, canvas.toDataURL())
  const el = document.createElement('button')
  el.id = k
  el.append(canvas)
  const nombre = document.createElement('span')
  nombre.textContent = labels[k]
  el.append(nombre)
  const signo = document.createElement('i')
  signo.className = 'traza'
  signo.setAttribute('aria-hidden', 'true')
  signo.hidden = true
  el.append(signo)
  el.dataset.llave = zona + '-'
  enlazarMiniatura(
    el,
    canvas,
    k,
    () => zona,
    () => partida.patron(k),
    () => rotacion(k).rumbo,
    () => rotacion(k).rot,
  )
  arrastrar(el, k)
  cartas.set(k, el)
}
for (const v of views) {
  btn(v).innerHTML = shapes[v]
  btn(v).onclick = () => {
    sonido.play('tap')
    camera[v]()
  }
}
for (const [k, shape] of Object.entries({
  menu: icon('menu'),
  undo: icon('undo'),
  lower: icon('minus'),
  higher: icon('plus'),
  cancel: icon('close'),
  accept: icon('check'),
  reroll: icon('dice') + '<span id="perfil"></span>',
  close: icon('close'),
  volver: icon('close'),
  inspect: shapes.inspect,
  light: shapes.tarde,
  hide: shapes.hide,
  show: shapes.hide,
  redo: icon('undo') + 'Rehacer',
}))
  btn(k).innerHTML = shape
for (const el of Array.from(document.querySelectorAll<HTMLButtonElement>('button[aria-label]')))
  el.title = el.getAttribute('aria-label')!
btn('light').onclick = () => {
  light = light === 'tarde' ? 'noche' : light === 'noche' ? 'dia' : 'tarde'
  btn('light').innerHTML = shapes[light]
  document.body.dataset.light = light
  escena.setLight(light)
  sonido.play('rotate')
}
btn('undo').onclick = undo
btn('redo').onclick = () => {
  if (partida.redo()) {
    save()
    cancel()
    sonido.play('place')
    camera.ajustar()
    if (partida.fin) objetivosDialog()
  }
  menu.close()
}
btn('lower').onclick = () => subir(-1)
btn('higher').onclick = () => subir(1)
btn('inspect').onclick = () => escena.zoomCasa()
function cambiarDiseno(altura: boolean, paso = 1) {
  if (!plan || !('kind' in plan) || cantidadDisenos(plan.kind) < 2 || (altura && plan.kind !== 'monte')) return
  plan.design = altura ? otraAltura(plan.design) : otroDiseno(plan.kind, plan.design, paso)
  if (plan.premio) propuestas.set(plan.kind, plan.design)
  sonido.play('rotate')
  sync()
}
btn('reroll').onclick = (e) => cambiarDiseno(false, e.shiftKey ? -1 : 1)
// Un solo botón, tanto en la mano como en la vista previa. Se mantiene
// fuera de las ediciones para que no se puedan rehacer los enlaces cobrados.
function mostrarGiro() {
  giro.hidden = partida.fin || !!(plan && (!('kind' in plan) || !plan.premio))
  if (giro.hidden) return
  const destino = plan ? $('cota') : $('hide')
  if (giro.nextElementSibling !== destino) destino.before(giro)
  const premio = plan && 'kind' in plan ? plan.premio : null
  const { pasos, indice } = orientaciones.leer(partida, pieza, premio?.giro)
  const nombre = nombreTraza(pieza, partida.patron(pieza)) || labels[pieza]
  const posicion = indice < 0 ? 'Sin borde mixto' : indice + 1 + ' de ' + pasos
  const texto = 'Girar ficha · ' + nombre + ' · ' + posicion
  giro.setAttribute('aria-label', texto)
  giro.title = texto + ' (R / Shift + R)'
  giro.classList.toggle('encaja', !!premio?.encajes && !premio.cortes)
  $('marcaGiro').setAttribute('transform', 'rotate(' + -60 * Math.max(0, indice) + ' 12 12)')
}
function girarFicha(paso = 1) {
  if (partida.fin || oculto || menu.open || metas.open) return
  if (plan && (!('kind' in plan) || !plan.premio)) return
  const mouse = puntero
  const propuesta = plan && 'kind' in plan ? plan : null
  orientaciones.girar(partida, pieza, paso, propuesta?.premio?.giro)
  sonido.play('rotate')
  notify('')
  if (propuesta) {
    propuesta.premio = partida.calcular(propuesta.cell, pieza, rotacion(pieza).rumbo)
    sync()
  } else {
    // Actualizar también el fantasma si el mouse sigue quieto o se está
    // arrastrando. La vista previa nunca consume la ficha.
    salir()
    mostrarMano()
    guias()
    if (mouse) {
      if (mouse.arrastre) mouse.arrastre.src = cartas.get(pieza)!.dataset.miniatura!
      puntero = mouse
      revisarPuntero = true
    }
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const options = { duration: 205, easing: 'cubic-bezier(.16,.78,.25,1)' }
    giro.querySelector('svg')!.animate([{ rotate: 60 * paso + 'deg' }, { rotate: '0deg' }], options)
    cartas
      .get(pieza)!
      .querySelector('canvas')!
      .animate(
        [
          { rotate: 12 * paso + 'deg', translate: '0 -4px' },
          { rotate: '0deg', translate: '0 0' },
        ],
        options,
      )
  }
}
giro.onclick = (e) => girarFicha(e.shiftKey ? -1 : 1)
btn('cota').onclick = () => cambiarDiseno(true)
btn('cancel').onclick = cancel
btn('accept').onclick = confirmar
function hide(value: boolean) {
  oculto = value
  main.hidden = value
  btn('show').hidden = !value
  cancel()
}
btn('hide').onclick = () => hide(true)
btn('show').onclick = () => hide(false)
function soundButton() {
  btn('sound').innerHTML = icon(sonido.active ? 'audio' : 'mute') + (sonido.active ? 'Silenciar' : 'Sonido')
}
btn('sound').onclick = () => {
  sonido.toggle()
  soundButton()
}
function question(ask: boolean) {
  $('guide').hidden = ask
  $('question').hidden = !ask
}
btn('menu').onclick = () => {
  question(false)
  opcionesMenu()
  soundButton()
  $('pistaCaminos').hidden = !partida.trazado
  $('pistaCaminos').textContent = partida.actualizada
    ? 'Centro necesita dos calles hacia la Plaza. Puerto necesita una hacia el Muelle. El agua se conecta por las puntas azules.'
    : 'Ocre para caminos, azul para agua. Uní las puntas del mismo color.'
  $('travesia').querySelector('small')!.textContent = anterior || previa ? '9 tríos · 5 regiones' : '9 tríos y pedidos'
  $('saved').textContent =
    anterior || previa
      ? 'Versión anterior · Guardado por separado'
      : desafio
        ? 'Partida temporal · Tu mapa sigue guardado'
        : writable
          ? 'Guardado en este dispositivo'
          : 'Guardado local desactivado'
  menu.showModal()
}
btn('jugarCentro').hidden = desafio || anterior || previa
btn('jugarCentro').onclick = () => {
  const url = new URL(location.href)
  url.searchParams.set('desafio', 'centro')
  location.assign(url.href)
}
btn('jugarCaminos').hidden = desafio || anterior || previa
btn('jugarCaminos').onclick = () => {
  const url = new URL(location.href)
  url.searchParams.set('desafio', 'caminos')
  location.assign(url.href)
}
const volverSeis = btn('versionSeis')
volverSeis.hidden = desafio || anterior || (!previa && !read('caminos'))
volverSeis.textContent = previa ? 'Jugar con pedidos' : 'Retomar mapa sin pedidos'
volverSeis.onclick = () => {
  const url = new URL(location.href)
  if (previa) url.searchParams.delete('partida')
  else url.searchParams.set('partida', 'caminos')
  location.assign(url.href)
}
const volverVersion = btn('version')
volverVersion.hidden = desafio || previa || (!anterior && !read('travesia'))
volverVersion.textContent = anterior ? 'Jugar con pedidos' : 'Retomar mapa anterior'
volverVersion.onclick = () => {
  const url = new URL(location.href)
  if (anterior) url.searchParams.delete('partida')
  else url.searchParams.set('partida', 'anterior')
  location.assign(url.href)
}
btn('close').onclick = () => menu.close()
btn('restart').onclick = () => question(true)

function opcionesMenu() {
  for (const z of ['bariloche', 'lacar', 'invierno'])
    btn(z).setAttribute('aria-pressed', String((invierno ? 'invierno' : zona) === z))
  btn('invierno').disabled = sellos !== 7
  btn('invierno').textContent = sellos === 7 ? 'Invierno' : 'Invierno ✦'
  for (const cl of [false, true]) btn(cl ? 'clasico' : 'travesia').setAttribute('aria-pressed', String(partida.clasico === cl))
}
for (const cl of [false, true]) {
  btn(cl ? 'clasico' : 'travesia').onclick = () => {
    menu.close()
    if (cl === partida.clasico) return
    save()
    partida = abrir(cl)
    pieza = partida.mano[0] ?? 'pueblo'
    record = Number(read(marca(cl))) || 0
    write('modo', cl ? 'clasico' : 'travesia')
    ruta = 0
    cancel()
    save()
    camera.map()
    notify(cl ? 'Clásico · 3 tríos' : 'Travesía · 9 tríos')
  }
}
for (const z of ['bariloche', 'lacar', 'invierno'] as const) {
  btn(z).onclick = () => {
    menu.close()
    invierno = z === 'invierno'
    if (z !== 'invierno') {
      zona = z
      for (const k of ['bosque', 'monte', 'turbal', 'pradera'] as const) {
        const canvas = document.createElement('canvas')
        tarjeta(canvas, k, zona)
        dibujitos.set(k, canvas.toDataURL())
      }
      write('follaje', z)
    }
    write('estacion', z)
    sync()
  }
}
for (const k of ['tarea', 'result', 'rules']) btn(k).onclick = objetivosDialog
btn('otro').onclick = postal
btn('seguir').onclick = btn('volver').onclick = () => metas.close()
btn('back').onclick = () => question(false)
btn('reset').onclick = btn('otra').onclick = () => nueva(semilla())
btn('repetir').onclick = () => nueva(partida.seed)
if (desafio) {
  const titulo = retoCentro ? 'Dos calles' : retoCaminos ? 'Camino al pueblo' : 'Dos orillas'
  document.title = nombreJuego + ' · ' + titulo
  $('modos').hidden = true
  $('nombreJuego').textContent = titulo
  $('reiniciarDesafio').hidden = false
  $('reiniciarDesafio').onclick = btn('repetir').onclick = () => location.reload()
  $('reiniciarDesafio').textContent = $('repetir').textContent = 'Reintentar desafío'
  $('restart').textContent = $('otra').textContent = 'Salir a mi partida'
  btn('restart').onclick = btn('otra').onclick = () => {
    const url = new URL(location.href)
    url.searchParams.delete('desafio')
    location.assign(url.href)
  }
}
for (const dialog of [menu, metas])
  dialog.onclick = (e) => {
    if (e.target !== dialog) return
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close()
  }
camera.bind($('game'), (point) => {
  if (oculto || partida.fin) return
  const hit = escena.pick(point)
  if (!hit) {
    if (plan) cancel()
    else notify('Elegí un espacio marcado')
    return
  }
  if (plan && 'sector' in plan) {
    if (hit.casa?.esquina === plan.esquina) subir(1)
    else cancel()
    return
  }
  if (plan && !plan.premio && id(hit.cell) !== id(plan.cell)) return cancel()
  if (plan && id(hit.cell) === id(plan.cell)) {
    confirmar()
    return
  }
  if (partida.board.get(hit.cell)) {
    if (plan) cancel()
    else if (hit.casa) piso(hit.casa)
    else {
      const p = partida.board.get(hit.cell)!
      const kind = tipoDe(p.def)!
      if (cantidadDisenos(kind) === 1) return notify(labels[kind])
      plan = { cell: hit.cell, kind, design: variante(p.def), premio: null }
      notify('')
      sonido.play('tap')
      sync()
    }
    return
  }
  probar(hit.cell)
})
addEventListener('keydown', (e) => {
  if (menu.open || metas.open) return
  if (trios.abierto && e.key === 'Escape') {
    trios.cerrar(true)
    return
  }
  if (e.key === 'Escape') {
    if (oculto) hide(false)
    else if (plan) cancel()
    return
  }
  if (oculto) return
  if (trios.abierto && (e.key === 'Enter' || e.key === ' ')) return
  if (trios.abierto && !e.ctrlKey && !e.metaKey && /^[123zfrg]$/i.test(e.key)) trios.cerrar()
  if (e.key === 'Enter' && plan && (e.target === document.body || $('pieces').contains(e.target as Node))) {
    e.preventDefault()
    btn('accept').click()
  }
  if (e.key.toLowerCase() === 'z') {
    e.preventDefault()
    if (e.shiftKey) btn('redo').click()
    else undo()
  }
  if (!e.metaKey && !e.ctrlKey) {
    if (!e.altKey && !e.repeat && !trios.abierto) {
      if (/^[rg]$/i.test(e.key)) {
        e.preventDefault()
        girarFicha(e.shiftKey ? -1 : 1)
      }
      if (e.key.toLowerCase() === 'd') cambiarDiseno(false, e.shiftKey ? -1 : 1)
      if (e.key.toLowerCase() === 'h') cambiarDiseno(true)
    }
    const k = partida.mano[Number(e.key) - 1]
    if (k) {
      const mouse = puntero
      seleccionar(k)
      if (mouse && !mouse.arrastre && !plan) {
        puntero = mouse
        revisarPuntero = true
      }
    }
    if (e.key.toLowerCase() === 'f') camera.map()
  }
})
function resize() {
  escena.resize(innerWidth, innerHeight)
  // Una ventana que cambia de tamaño puede dejar el mouse quieto sobre
  // la misma Celda. Recalcular el toque con la nueva proyección.
  revisarPuntero = !!puntero
}
addEventListener('resize', resize)
sync()
resize()
main.hidden = false
save()
if (retoCentro) {
  probar({ q: 0, r: 1 })
  notify('Girá las Casas para conectar la Plaza', 4500)
} else if (desafio) notify(retoCaminos ? 'Uní los caminos en el hueco central' : 'Dos orillas · Uní los dos lagos', 3900)
let shown: string | null | undefined
let fuera = 0
const verMapa = btn('map')
const textoMapa = verMapa.title
function frame(t: number) {
  apuntar(t)
  escena.frame(t)
  if (fuera !== escena.fueraDeVista) {
    fuera = escena.fueraDeVista
    if (fuera) verMapa.dataset.fuera = '+' + fuera
    else delete verMapa.dataset.fuera
    verMapa.title =
      textoMapa + (fuera ? ' · ' + fuera + (fuera === 1 ? ' opción fuera de vista' : ' opciones fuera de vista') : '')
    verMapa.setAttribute('aria-label', verMapa.title)
  }
  if (shown !== camera.currentView) {
    shown = camera.currentView
    for (const v of views) btn(v).setAttribute('aria-pressed', String(v === shown))
    $('intro').hidden = partida.moves !== 0 || !!plan || shown !== 'map'
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
