import { type Axial } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { icon } from '../06-valle/iconos.ts'
import { Sonido } from '../06-valle/sonido.ts'
import { CENTRO, Partida, id, editable, type Pieza, type Zona } from './partida.ts'
import { encargos, completo } from './encargos.ts'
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
const STORE = 'dos-lagos:1:'
const sonido = new Sonido()
const nombres = { bariloche: 'Bariloche', lacar: 'San Martín de los Andes' }
const lagos = { bariloche: 'Nahuel Huapi', lacar: 'Lácar' }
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
const mapas = {
  bariloche: Partida.load('bariloche', read('bariloche')) ?? new Partida('bariloche'),
  lacar: Partida.load('lacar', read('lacar')) ?? new Partida('lacar'),
}
const param = new URLSearchParams(location.search).get('lago')
let zona: Zona = param === 'lacar' || (param !== 'bariloche' && read('actual') === 'lacar') ? 'lacar' : 'bariloche'
let partida = mapas[zona]
const registros = { bariloche: Number(read('mejor-bariloche')) || 0, lacar: Number(read('mejor-lacar')) || 0 }
let light: Luz = 'tarde'
let pieza: Pieza | null = null
type Obra = { cell: Axial; kind: Pieza; design: number }
type Altura = { cell: Axial; sector: number; pisos: number; inicial: number; esquina: string }
let plan: Obra | Altura | null = null
const escena = new Escena($('game'), $('mar'), $('fx'))
const camera = escena.camera
const menu = $<HTMLDialogElement>('settings')
const metas = $<HTMLDialogElement>('metas')
const labels: Record<Pieza, string> = { pueblo: 'Casas', bosque: 'Bosque', soto: 'Plaza', monte: 'Cerro' }
function ciudad() {
  document.body.dataset.zona = zona
  $('lugar').textContent = nombres[zona]
  $('lago').textContent = 'Lago ' + lagos[zona]
  for (const k of ['bariloche', 'lacar']) btn(k).setAttribute('aria-pressed', String(zona === k))
}
const siguiente = () => (zona === 'lacar' ? 'bariloche' : 'lacar')
function viajar(z: Zona) {
  menu.close()
  metas.close()
  if (z === zona) return
  zona = z
  partida = mapas[z]
  write('actual', zona)
  if (param) history.replaceState(null, '', '?lago=' + zona)
  ciudad()
  cancel(true)
  view('home')
  sonido.play('rotate')
}
function puntos() {
  const lista = encargos(partida.board, zona)
  const proxima = lista.find((e) => e.actual < e.meta)
  const estrellas = lista.map((e) => (e.actual >= e.meta ? icon('star') : icon('star').replace('<svg', '<svg class="sin"'))).join('')
  const texto = proxima
    ? proxima.titulo + (proxima.meta > 1 ? ' <span>' + proxima.actual + '/' + proxima.meta + '</span>' : '')
    : 'Postal completa'
  $('tarea').innerHTML = '<b>' + estrellas + '</b>' + texto
  btn('tarea').classList.toggle('gana', !proxima)
  btn('tarea').setAttribute('aria-label', (proxima?.titulo ?? 'Postal completa') + ' · Ver objetivos')
}
function objetivos() {
  const lista = encargos(partida.board, zona)
  const win = completo(partida.board, zona)
  const img = $<HTMLImageElement>('postal')
  const guardar = $<HTMLAnchorElement>('guardar')
  metas.classList.toggle('ganada', win)
  img.hidden = guardar.hidden = !win
  $('lista').hidden = win
  if (win) {
    if (plan) cancel(true)
    img.src = guardar.href = escena.postal(nombres[zona], lagos[zona])
    guardar.download = 'Dos-Lagos-' + zona + '.jpg'
  }
  $('titulo').textContent = win ? '¡Postal completa!' : 'Lago ' + lagos[zona]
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
  $('marca').textContent =
    partida.moves +
    (partida.moves === 1 ? ' obra' : ' obras') +
    (registros[zona] ? ' · Mejor partida en ' + registros[zona] : ' · Buscá las tres estrellas a la vez')
  btn('otro').textContent = 'Viajar a ' + nombres[siguiente()]
  metas.showModal()
  metas.scrollTop = 0
}
function ayudas(p: Pieza) {
  const lista = encargos(partida.board, zona)
  const i = lista.findIndex((e) => e.actual < e.meta)
  if (i < 0) return []
  const ayuda: Axial[] = []
  for (const { cell, def } of partida.board.cells.values()) {
    if (!editable(cell) || def.kind === p) continue
    const nuevos = encargos(partida.preview(cell, p), zona)
    if (nuevos[i].actual > lista[i].actual && lista.every((e, j) => e.actual < e.meta || nuevos[j].actual >= e.meta)) ayuda.push(cell)
  }
  return ayuda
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
  write(zona, partida.save())
  if (!writable) notify('El guardado local está desactivado')
}
function view(v: (typeof views)[number]) {
  if (v === 'port') camera.port()
  else if (v === 'home') camera.home()
  else camera.map(Array.from(partida.board.cells.values(), (p) => p.cell))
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
    btn('reroll').hidden = btn('remove').hidden = true
    btn('lower').disabled = pisos <= 1
    btn('higher').disabled = pisos >= 4
    btn('accept').disabled = pisos === inicial
    $('count').textContent = String(pisos)
    $('count').setAttribute('aria-label', pisos === 1 ? 'Un piso' : pisos + ' pisos')
    const draft = pisos === inicial ? partida.board : partida.previewFloor(cell, sector, pisos)
    escena.sync(draft, zona, [], cell, sector)
  } else if (plan && 'kind' in plan) {
    const { cell, kind, design } = plan
    btn('reroll').hidden = kind !== 'pueblo'
    btn('remove').hidden = !partida.canRemove(cell)
    const draft = partida.preview(cell, kind, design)
    btn('accept').disabled = draft === partida.board
    escena.sync(draft, zona, [], cell)
  } else {
    const abiertos = pieza
      ? Array.from(partida.board.cells.values(), (p) => p.cell).filter((c) => editable(c) && partida.board.get(c)?.def.kind !== pieza)
      : []
    escena.sync(partida.board, zona, abiertos, undefined, undefined, pieza ? ayudas(pieza) : [])
  }
}
function cancel(all = false) {
  plan = null
  if (all) pieza = null
  notify('')
  sync()
}
function offer(cell: Axial, kind: Pieza) {
  const p = partida.plan(cell, kind)
  if (!p) {
    notify('Acá ya hay ' + (kind === 'soto' ? 'una plaza' : kind === 'bosque' ? 'un bosque' : 'un cerro'))
    return
  }
  const design = variante(p.def)
  plan = { cell, kind, design }
  notify('')
  sonido.play('tap')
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
  const actual = encargos(partida.board, zona)
  const ganado = actual.find((e, i) => e.actual >= e.meta && antes[i].actual < e.meta)
  const win = completo(partida.board, zona)
  if (win && (!registros[zona] || partida.moves < registros[zona])) {
    registros[zona] = partida.moves
    write('mejor-' + zona, String(partida.moves))
  }
  cancel(win || !!ganado)
  save()
  sonido.play(win && ganado ? 'finish' : ganado ? 'reward' : 'place')
  if (win && ganado) {
    view('home')
    objetivos()
  } else if (ganado) {
    notify('¡Estrella conseguida!')
  }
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
  }
}
function select(kind: Pieza) {
  const first = !pieza
  pieza = pieza === kind ? null : kind
  sonido.play('tap')
  if (first && (camera.tilt < 0.47 || camera.distance < 12)) view('map')
  sync()
  if (!pieza) notify('')
  else notify(ayudas(pieza).length ? 'Los + dorados te acercan al objetivo' : 'Tocá un + para probar la ficha')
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
    if (v !== 'map' && pieza && !plan) cancel(true)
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
    plan.design = (plan.design + 1) % 256
    sonido.play('rotate')
    sync()
  }
}
btn('cancel').onclick = () => {
  sonido.play('tap')
  cancel()
}
btn('accept').onclick = () => {
  const antes = encargos(partida.board, zona)
  if (plan && 'sector' in plan) finish(partida.setFloor(plan.cell, plan.sector, plan.pisos), antes)
  else if (plan) finish(partida.place(plan.cell, plan.kind, plan.design), antes)
}
btn('remove').onclick = () => {
  const antes = encargos(partida.board, zona)
  if (plan) finish(partida.remove(plan.cell), antes)
}
function hide(value: boolean) {
  if (value) cancel(true)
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
btn('restart').onclick = () => {
  $('pregunta').textContent = '¿Reiniciar ' + nombres[zona] + '? Se conservan tu récord y el otro pueblo.'
  question(true)
}
btn('bariloche').onclick = () => viajar('bariloche')
btn('lacar').onclick = () => viajar('lacar')
btn('viaje').onclick = () => viajar(siguiente())
btn('tarea').onclick = objetivos
btn('otro').onclick = () => viajar(siguiente())
btn('seguir').onclick = btn('volver').onclick = () => metas.close()

btn('back').onclick = () => question(false)
btn('reset').onclick = () => {
  partida = mapas[zona] = new Partida(zona)
  cancel(true)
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
  if (!btn('show').hidden) return
  const hit = escena.pick(point)
  if (!hit) {
    if (plan) cancel()
    else if (pieza) notify('Tocá un + o una ficha del pueblo')
    return
  }
  const { cell, casa } = hit
  if (plan && 'sector' in plan && !casa) {
    cancel()
    return
  }
  if (casa && (!pieza || pieza === 'pueblo') && (!plan || 'sector' in plan)) {
    piso(casa)
    return
  }
  if (id(cell) === id(CENTRO)) {
    if (pieza) notify(zona === 'bariloche' ? 'Acá está el Centro Cívico' : 'Acá está la antigua Intendencia')
    else view('port')
  } else if (pieza) offer(cell, pieza)
  else camera.focus(cell)
})
addEventListener('keydown', (e) => {
  if (menu.open || metas.open) return
  if (e.key === 'Escape') {
    hide(false)
    cancel(true)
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
resize()
ciudad()
sync()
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
