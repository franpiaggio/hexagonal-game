import { type Axial } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { icon } from '../06-valle/iconos.ts'
import { Sonido } from '../06-valle/sonido.ts'
import { MAX_FICHAS, Partida, editable, type Pieza, type Zona } from './partida.ts'
import { encargos } from './encargos.ts'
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
  remove: svg('<path d="M3 6h18M9 3h6M6 6l1 15h10l1-15M10 10v7m4-7v7"/>'),
}
const STORE = 'dos-lagos:libre:2:'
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
let partida = Partida.load(read('mapa')) ?? new Partida()
let zona: Zona = read('follaje') === 'lacar' ? 'lacar' : 'bariloche'
let light: Luz = 'tarde'
let pieza: Pieza = 'pueblo'
let oculto = false
type Obra = { cell: Axial; kind: Pieza; design: number }
type Altura = { cell: Axial; sector: number; pisos: number; inicial: number; esquina: string }
let plan: Obra | Altura | null = null
const escena = new Escena($('game'), $('mar'), $('fx'))
const camera = escena.camera
const menu = $<HTMLDialogElement>('settings')
const metas = $<HTMLDialogElement>('metas')
const labels: Record<Pieza, string> = { pueblo: 'Casas', bosque: 'Bosque', monte: 'Cerro', soto: 'Plaza', linde: 'Muelle' }
function estacion() {
  for (const k of ['bariloche', 'lacar']) btn(k).setAttribute('aria-pressed', String(zona === k))
}
function cambiar(z: Zona) {
  menu.close()
  if (z === zona) return
  zona = z
  write('follaje', zona)
  estacion()
  sync()
  sonido.play('rotate')
}
function puntos() {
  const total = partida.board.cells.size
  $('pista').hidden = total > 0
  $('tarea').hidden = !total
  const lista = encargos(partida.board)
  const estrellas = lista.map((e) => (e.actual >= e.meta ? icon('star') : icon('star').replace('<svg', '<svg class="sin"'))).join('')
  $('tarea').innerHTML = '<b>' + estrellas + '</b>' + total + ' / ' + MAX_FICHAS
  btn('tarea').classList.toggle(
    'gana',
    lista.every((e) => e.actual >= e.meta),
  )
  btn('tarea').setAttribute('aria-label', total + ' de ' + MAX_FICHAS + ' fichas · Ver desafíos y postal')
}
function objetivos() {
  const lista = encargos(partida.board)
  metas.classList.remove('ganada')
  $('postal').hidden = $('guardar').hidden = true
  $('otro').hidden = $('lista').hidden = false
  $('titulo').textContent = 'Desafíos opcionales'
  $('lista').innerHTML = lista
    .map(
      (e) =>
        '<article><strong class="' +
        (e.actual >= e.meta ? 'ok' : 'sin') +
        '">' +
        icon('star') +
        e.titulo +
        '<span>' +
        Math.min(e.actual, e.meta) +
        ' / ' +
        e.meta +
        '</span></strong><p>' +
        e.ayuda +
        '</p></article>',
    )
    .join('')
  metas.showModal()
  metas.scrollTop = 0
}
function postal() {
  if (plan) cancel()
  const img = $<HTMLImageElement>('postal')
  const guardar = $<HTMLAnchorElement>('guardar')
  img.src = guardar.href = escena.postal('Mi Patagonia', zona === 'lacar' ? 'Otoño' : 'Verano')
  guardar.download = 'Dos-Lagos.jpg'
  metas.classList.add('ganada')
  img.hidden = guardar.hidden = false
  $('otro').hidden = $('lista').hidden = true
  $('titulo').textContent = 'Tu postal'
  metas.scrollTop = 0
}
const views = ['port', 'home', 'map'] as const
let delay = 0
function notify(s: string) {
  const el = $('toast')
  clearTimeout(delay)
  el.textContent = s
  el.hidden = !s
  delay = window.setTimeout(() => {
    el.hidden = true
  }, 3000)
}
function save() {
  write('mapa', partida.save())
  if (!writable) notify('El guardado local está desactivado')
}
function view(v: (typeof views)[number]) {
  if (v === 'port') camera.port()
  else if (v === 'home') camera.home()
  else camera.map()
}
function sync() {
  puntos()
  btn('undo').disabled = !plan && !partida.canUndo
  btn('redo').disabled = !partida.canRedo
  $('pieces').hidden = !!plan
  $('preview').hidden = !plan
  for (const kind of Object.keys(labels)) btn(kind).setAttribute('aria-pressed', String(pieza === kind))
  const altura = plan && 'sector' in plan ? plan : null
  $('preview').classList.toggle('vertical', !!altura)
  for (const id of ['lower', 'higher', 'count']) btn(id).hidden = !altura
  btn('accept').disabled = false
  if (altura) {
    const { cell, sector, pisos, inicial } = altura
    btn('reroll').hidden = true
    btn('remove').hidden = false
    btn('lower').disabled = pisos <= 1
    btn('higher').disabled = pisos >= 4
    btn('accept').disabled = pisos === inicial
    $('count').textContent = String(pisos)
    $('count').setAttribute('aria-label', pisos === 1 ? 'Un piso' : pisos + ' pisos')
    const draft = pisos === inicial ? partida.board : partida.previewFloor(cell, sector, pisos)
    escena.sync(draft, zona, [], cell, sector)
  } else if (plan && 'kind' in plan) {
    const { cell, kind, design } = plan
    btn('reroll').hidden = kind !== 'pueblo' && kind !== 'soto'
    btn('remove').hidden = !partida.canRemove(cell)
    const draft = partida.preview(cell, kind, design)
    btn('accept').disabled = draft === partida.board
    escena.sync(draft, zona, [], cell)
  } else {
    escena.sync(partida.board, zona, oculto ? [] : partida.abiertos)
  }
}
function cancel() {
  plan = null
  notify('')
  sync()
}
function piso(h: Edificio) {
  if (plan && 'sector' in plan && plan.esquina === h.esquina) {
    subir(1)
    return
  }
  plan = { cell: h.cell, sector: h.sector, inicial: h.pisos, pisos: Math.min(4, h.pisos + 1), esquina: h.esquina }
  notify(h.pisos === 4 ? 'Llegaste a cuatro pisos' : '')
  sonido.play('tap')
  sync()
}
function subir(delta: number) {
  if (!plan || !('sector' in plan)) return
  const n = plan.pisos + delta
  if (n < 1 || n > 4) return
  plan.pisos = n
  notify('')
  sonido.play(delta > 0 ? 'place' : 'undo')
  sync()
}
function finish(ok: boolean, antes: ReturnType<typeof encargos>) {
  if (!ok) {
    sonido.play('no')
    cancel()
    return
  }
  const actual = encargos(partida.board)
  const ganado = actual.find((e, i) => e.actual >= e.meta && antes[i].actual < e.meta)
  cancel()
  save()
  sonido.play(ganado ? 'reward' : 'place')
  if (ganado) notify('★ ' + ganado.titulo)
}
function undo() {
  if (plan) {
    cancel()
    return
  }
  if (partida.undo()) {
    sonido.play('undo')
    save()
    sync()
    if (!partida.board.cells.size) camera.home()
  }
}
function select(kind: Pieza) {
  pieza = kind
  sonido.play('tap')
  notify('')
  for (const k of Object.keys(labels)) btn(k).setAttribute('aria-pressed', String(pieza === k))
}
for (const kind of Object.keys(labels) as Pieza[]) {
  const el = document.createElement('button')
  el.id = kind
  el.innerHTML = '<canvas aria-hidden="true"></canvas><span>' + labels[kind] + '</span>'
  el.onclick = () => select(kind)
  $('pieces').append(el)
  tarjeta(el.querySelector('canvas')!, kind)
}
for (const v of views) {
  btn(v).innerHTML = shapes[v]
  btn(v).onclick = () => {
    sonido.play('tap')
    view(v)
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
  remove: shapes.remove,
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
  }
  menu.close()
}
btn('lower').onclick = () => subir(-1)
btn('higher').onclick = () => subir(1)
btn('inspect').onclick = () => {
  if (plan && 'sector' in plan) escena.zoomCasa()
  else if (plan) camera.focus(plan.cell)
}
btn('reroll').onclick = () => {
  if (plan && 'kind' in plan) {
    notify('')
    plan.design = (plan.design + 1) % (plan.kind === 'soto' ? 3 : 256)
    sonido.play('rotate')
    sync()
  }
}
btn('cancel').onclick = () => {
  sonido.play('tap')
  cancel()
}
btn('accept').onclick = () => {
  const antes = encargos(partida.board)
  if (plan && 'sector' in plan) finish(partida.setFloor(plan.cell, plan.sector, plan.pisos), antes)
  else if (plan) finish(partida.place(plan.cell, plan.kind, plan.design), antes)
}
btn('remove').onclick = () => {
  const antes = encargos(partida.board)
  if (plan) {
    finish(partida.remove(plan.cell), antes)
    if (!partida.board.cells.size) camera.home()
  }
}
function hide(value: boolean) {
  oculto = value
  cancel()
  document.querySelector('main')!.hidden = value
  btn('show').hidden = !value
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
btn('bariloche').onclick = () => cambiar('bariloche')
btn('lacar').onclick = () => cambiar('lacar')
btn('tarea').onclick = objetivos
btn('otro').onclick = postal
btn('seguir').onclick = btn('volver').onclick = () => metas.close()

btn('back').onclick = () => question(false)
btn('reset').onclick = () => {
  partida = new Partida(Math.floor(Math.random() * 2 ** 32))
  pieza = 'pueblo'
  cancel()
  save()
  view('home')
  menu.close()
  sonido.play('reward')
}
menu.onclick = (e) => {
  if (
    e.target === menu &&
    (e.clientX < menu.offsetLeft ||
      e.clientY < menu.offsetTop ||
      e.clientX > menu.offsetLeft + menu.offsetWidth ||
      e.clientY > menu.offsetTop + menu.offsetHeight)
  )
    menu.close()
}
camera.bind($('game'), (point) => {
  if (oculto) return
  const hit = escena.pick(point)
  if (!hit || !editable(hit.cell)) {
    if (plan) cancel()
    else notify('Tocá el agua más cerca o usá la vista de mapa')
    return
  }
  const { cell, casa } = hit
  const old = partida.board.get(cell)
  if (casa && pieza === 'pueblo' && (!plan || 'sector' in plan)) {
    piso(casa)
    return
  }
  if (plan) {
    cancel()
    return
  }
  if (!old) {
    if (partida.board.cells.size >= MAX_FICHAS) {
      notify('Llegaste a 60 fichas. Podés cambiar o quitar una.')
      return
    }
    const antes = encargos(partida.board)
    const ok = partida.place(cell, pieza)
    finish(ok, antes)
    if (ok) escena.onda(cell)
    return
  }
  const misma = old.def.kind === pieza
  const design = misma ? variante(old.def) : 0
  plan = { cell, kind: pieza, design }
  notify('')
  sonido.play('tap')
  sync()
})
addEventListener('keydown', (e) => {
  if (menu.open || metas.open) return
  if (e.key === 'Escape') {
    hide(false)
  }
  if (e.key === 'Enter' && plan && e.target === document.body) btn('accept').click()
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault()
    if (e.shiftKey) btn('redo').click()
    else undo()
  }
})
function resize() {
  escena.resize(innerWidth, innerHeight)
}
addEventListener('resize', resize)
estacion()
sync()
resize()
let shown: string | null | undefined
let dark = false
function frame(t: number) {
  escena.frame(t)
  if (shown !== camera.currentView) {
    shown = camera.currentView
    for (const v of views) btn(v).setAttribute('aria-pressed', String(v === shown))
  }
  const overWater = camera.horizon < innerHeight * 0.1
  if (dark !== overWater) {
    dark = overWater
    document.body.classList.toggle('over-water', dark)
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
