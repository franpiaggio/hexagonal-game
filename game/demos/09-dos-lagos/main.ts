import { type Axial } from '../../src/shared/hex.ts'
import { icon } from '../06-valle/iconos.ts'
import { Sonido } from '../06-valle/sonido.ts'
import { id, Partida, TURNOS, type Pieza, type Zona } from './partida.ts'
import { labels, paisajes, BASE, UNION, ESQUINA, PREMIO, ESTRENO, estrellas, metas as objetivos, type Premio } from './encargos.ts'
import type { Edificio } from '../08-bahia/manzana.ts'
import { Escena, tarjeta } from './escena.ts'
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
const STORE = 'dos-lagos:mano:3:'
const sonido = new Sonido()
let writable = true
function read(k: string) {
  try {
    return localStorage.getItem(STORE + k) ?? ''
  } catch {
    writable = false
    return ''
  }
}
function write(k: string, s: string) {
  try {
    localStorage.setItem(STORE + k, s)
  } catch {
    writable = false
  }
}
const semilla = () => Math.floor(Math.random() * 2 ** 32)
let partida = Partida.load(read('partida')) ?? new Partida(semilla())
let record = Number(read('record')) || 0
let zona: Zona = read('follaje') === 'lacar' ? 'lacar' : 'bariloche'
let light: Luz = 'tarde'
let pieza: Pieza = partida.mano[0] ?? 'pueblo'
type Obra = { cell: Axial; kind: Pieza; design: number; premio: Premio }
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

function notify(texto: string) {
  clearTimeout(avisando)
  $('toast').hidden = !texto
  $('toast').textContent = texto
  if (texto)
    avisando = window.setTimeout(() => {
      $('toast').hidden = true
    }, 2300)
}
function save() {
  write('partida', partida.save())
  if (partida.fin && partida.puntos > record) {
    record = partida.puntos
    write('record', String(record))
  }
  if (!writable) notify('El guardado local está desactivado')
}
const imagen = (k: Pieza) => '<img src="' + dibujitos.get(k) + '" alt="' + labels[k] + '">'
const puntaje = (p: number) =>
  objetivos.map((m) => (p >= m ? icon('star') : icon('star').replace('<svg', '<svg class="sin"'))).join('')
function marcador() {
  const { puntos, restantes, fin, logros } = partida
  $('intro').hidden = partida.moves !== 0 || !!plan || camera.currentView !== 'map'
  $('recetas').hidden = !partida.moves || fin
  $('score').innerHTML = '<b>' + puntos + '</b><small>puntos</small>'
  $('stars').innerHTML = puntaje(puntos)
  $('left').innerHTML =
    icon('tiles') + '<span><b>' + restantes + '</b><small>' + (restantes === 1 ? 'turno' : 'turnos') + '</small></span>'
  $('left').classList.toggle('pocos', restantes <= 3)
  btn('tarea').setAttribute('aria-label', puntos + ' puntos · ' + restantes + ' turnos · Cómo sumar puntos')
  const previo = logros.join(',')
  if ($('recetas').dataset.trios === previo) return
  $('recetas').dataset.trios = previo
  $('recetas').innerHTML = paisajes
    .map(
      ({ trio }, i) =>
        '<span class="' + (logros[i] ? 'hecho' : '') + '">' + trio.map(imagen).join('') + (logros[i] ? icon('check') : '') + '</span>',
    )
    .join('')
}
function objetivosDialog() {
  menu.close()
  const { fin, puntos, logros } = partida
  metas.classList.remove('postal')
  $('titulo').textContent = fin ? 'Fin de la partida' : 'Cómo sumar'
  $('otro').hidden = !partida.moves
  $('lista').hidden = false
  $('guardar').hidden = $('postal').hidden = true
  $('repetir').hidden = $('otra').hidden = !fin
  $('seguir').textContent = fin ? 'Ver mi mapa' : 'Seguir jugando'
  const detalle = fin
    ? '<p class="resumen"><b>' +
      puntos +
      ' puntos</b>' +
      puntaje(puntos) +
      '</p><p>' +
      partida.board.cells.size +
      ' fichas · Récord de ' +
      record +
      ' puntos</p>'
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
  $('lista').innerHTML =
    detalle +
    paisajes
      .map(
        ({ titulo, trio }, i) =>
          '<article><div class="trio">' +
          trio.map(imagen).join('') +
          '</div><div><b>' +
          titulo +
          '</b><small>' +
          trio.map((k) => labels[k]).join(' · ') +
          '</small></div><strong>' +
          (logros[i] ? '×' + logros[i] : '—') +
          '</strong></article>',
      )
      .join('') +
    '<div class="metas">' +
    objetivos.map((m) => '<span class="' + (puntos >= m ? '' : 'sin') + '">' + icon('star') + m + '</span>').join('') +
    '</div>' +
    (fin ? '' : '<small>' + TURNOS + ' turnos iniciales · Récord de ' + record + ' puntos</small>')
  if (!metas.open) metas.showModal()
  metas.scrollTop = 0
}
function postal() {
  if (plan) cancel()
  const guardar = $<HTMLAnchorElement>('guardar')
  const img = $<HTMLImageElement>('postal')
  img.src = guardar.href = escena.postal('Dos Lagos', partida.puntos + ' puntos · ' + (zona === 'lacar' ? 'Otoño' : 'Verano'))
  guardar.download = 'Dos-Lagos-' + partida.puntos + '.jpg'
  metas.classList.add('postal')
  img.hidden = guardar.hidden = false
  $('otro').hidden = $('lista').hidden = $('otra').hidden = $('repetir').hidden = true
  $('titulo').textContent = 'Tu postal'
  $('seguir').textContent = 'Volver al mapa'
  metas.scrollTop = 0
}
function guias(excepto?: Axial) {
  const valores = new Map<string, number>()
  const celdas = partida.abiertos.filter((c) => {
    if (excepto && id(excepto) === id(c)) return false
    const p = partida.calcular(c, pieza)
    if (p) valores.set(id(c), p.puntos)
    return !!p
  })
  escena.opciones(celdas, valores)
}
function mostrarMano() {
  if (!partida.fin && !partida.mano.includes(pieza)) pieza = partida.mano[0]
  const mano = $('pieces')
  if (mano.dataset.actual !== partida.mano.join('-')) {
    mano.replaceChildren(...partida.mano.map((k) => cartas.get(k)!))
    mano.dataset.actual = partida.mano.join('-')
  }
  for (const [k, el] of cartas) el.setAttribute('aria-pressed', String(k === pieza))
}
function sync() {
  mostrarMano()
  marcador()
  const altura = plan && 'sector' in plan ? plan : null
  nav.hidden = !!plan
  $('pieces').hidden = partida.fin || !!altura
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
    $('reroll').hidden = true
    $('count').textContent = String(pisos)
    btn('lower').disabled = pisos <= 1
    btn('higher').disabled = pisos >= 4
    btn('accept').disabled = pisos === inicial
    escena.sync(partida.previewFloor(cell, sector, pisos), zona, [], cell, sector)
  } else if (plan && 'kind' in plan) {
    const { cell, kind, design, premio } = plan
    $('reroll').hidden = kind !== 'soto' && kind !== 'pueblo'
    const nombres = [...new Set(premio.esquinas)].map((i) => paisajes[i].titulo).join(' + ')
    const detalle = premio.extra
      ? '+' + premio.extra + ' turnos'
      : premio.esquinas.length > 1
        ? premio.esquinas.length + ' tríos'
        : nombres || (premio.iguales ? premio.iguales + (premio.iguales === 1 ? ' unión' : ' uniones') : labels[kind])
    $('delta').innerHTML = '<b>+' + premio.puntos + ' pts</b><small>' + detalle + '</small>'
    escena.sync(partida.preview(cell, kind, design), zona, [], cell)
    if (partida.moves) guias(cell)
  } else {
    escena.sync(partida.board, zona)
    if (!oculto && !partida.fin) guias()
  }
}
function cancel() {
  plan = null
  notify('')
  sync()
}
function seleccionar(kind: Pieza) {
  if (partida.fin || !partida.mano.includes(kind)) return
  pieza = kind
  sonido.play('tap')
  notify('')
  if (plan && 'kind' in plan) {
    const premio = partida.calcular(plan.cell, kind)
    plan = premio ? { cell: plan.cell, kind, design: 0, premio } : null
    sync()
  } else if (!plan) {
    mostrarMano()
    guias()
  }
  if (!plan && kind === 'linde') notify('Muelle junto a un lago libre')
  if (!plan && kind === 'soto') notify('Plaza junto a las casas')
}
function probar(cell: Axial) {
  const premio = partida.calcular(cell, pieza)
  if (!premio) {
    sonido.play('no')
    notify(
      pieza === 'linde'
        ? 'Elegí un lago sin muelle'
        : pieza === 'soto'
          ? 'Buscá un lugar junto a las casas'
          : 'Tocá un hueco junto al mapa',
    )
    return
  }
  notify('')
  plan = { cell, kind: pieza, design: 0, premio }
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
  const prev = estrellas(partida.puntos)
  if (!partida.place(cell, kind, design)) return cancel()
  pieza = partida.mano[0] ?? 'pueblo'
  cancel()
  save()
  camera.ajustar()
  escena.onda(cell)
  const nueva = estrellas(partida.puntos) > prev
  sonido.play(partida.fin ? 'finish' : nueva || premio.esquinas.length ? 'reward' : 'place')
  if (partida.fin) {
    objetivosDialog()
    return
  }
  const texto = [...new Set(premio.esquinas)].map((i) => paisajes[i].titulo).join(' + ')
  if (!nueva && !texto && pieza === 'linde') notify('Muelle junto a un lago libre')
  if (!nueva && !texto && pieza === 'soto') notify('Plaza junto a las casas')
  if (nueva || texto)
    notify((nueva ? '★ ' : '') + texto + ' +' + premio.puntos + ' pts' + (premio.extra ? ' · +' + premio.extra + ' turnos' : ''))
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
  partida = new Partida(seed)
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
      if (plan) cancel()
      seleccionar(k)
      notify('')
      copia = document.createElement('img')
      copia.className = 'volando'
      copia.src = dibujitos.get(k)!
      copia.alt = ''
      document.body.append(copia)
    }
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
    if (!bloquearClick || e.detail === 0) seleccionar(k)
  }
}
for (const k of Object.keys(labels) as Pieza[]) {
  const canvas = document.createElement('canvas')
  tarjeta(canvas, k)
  dibujitos.set(k, canvas.toDataURL())
  const el = document.createElement('button')
  el.id = k
  el.append(canvas)
  const nombre = document.createElement('span')
  nombre.textContent = labels[k]
  el.append(nombre)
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
  reroll: icon('dice'),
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
btn('reroll').onclick = () => {
  if (plan && 'kind' in plan) {
    plan.design = (plan.design + 1) % (plan.kind === 'soto' ? 3 : 256)
    sonido.play('rotate')
    sync()
  }
}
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
  soundButton()
  $('saved').textContent = writable ? 'Guardado en este dispositivo' : 'Guardado local desactivado'
  menu.showModal()
}
btn('close').onclick = () => menu.close()
btn('restart').onclick = () => question(true)
for (const z of ['bariloche', 'lacar'] as const) {
  btn(z).onclick = () => {
    menu.close()
    zona = z
    write('follaje', z)
    for (const k of ['bariloche', 'lacar']) btn(k).setAttribute('aria-pressed', String(z === k))
    sync()
  }
  btn(z).setAttribute('aria-pressed', String(zona === z))
}
for (const k of ['tarea', 'recetas', 'result', 'rules']) btn(k).onclick = objetivosDialog
btn('otro').onclick = postal
btn('seguir').onclick = btn('volver').onclick = () => metas.close()
btn('back').onclick = () => question(false)
btn('reset').onclick = btn('otra').onclick = () => nueva(semilla())
btn('repetir').onclick = () => nueva(partida.seed)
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
  if (plan && id(hit.cell) === id(plan.cell)) {
    confirmar()
    return
  }
  if (partida.board.get(hit.cell)) {
    if (plan) cancel()
    else if (hit.casa) piso(hit.casa)
    else notify('El mapa crece desde los bordes')
    return
  }
  probar(hit.cell)
})
addEventListener('keydown', (e) => {
  if (menu.open || metas.open) return
  if (e.key === 'Escape') {
    if (oculto) hide(false)
    else if (plan) cancel()
    return
  }
  if (oculto) return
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
    const k = partida.mano[Number(e.key) - 1]
    if (k) seleccionar(k)
    if (e.key.toLowerCase() === 'f') camera.map()
  }
})
function resize() {
  escena.resize(innerWidth, innerHeight)
}
addEventListener('resize', resize)
sync()
resize()
main.hidden = false
if (!read('partida')) save()
let shown: string | null | undefined
function frame(t: number) {
  escena.frame(t)
  if (shown !== camera.currentView) {
    shown = camera.currentView
    for (const v of views) btn(v).setAttribute('aria-pressed', String(v === shown))
    $('intro').hidden = partida.moves !== 0 || !!plan || shown !== 'map'
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
