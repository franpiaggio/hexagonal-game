import { key, type Axial } from '../../src/shared/hex.ts'
import { variante } from '../../src/shared/variante.ts'
import { icon } from '../06-valle/iconos.ts'
import { Sonido } from '../06-valle/sonido.ts'
import { FARO, Isla, MAX_FICHAS, type Pieza } from './isla.ts'
import type { Edificio } from './manzana.ts'
import { Escena, tarjeta } from './escena.ts'
import type { Luz } from './lago.ts'

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const btn = (id: string) => $<HTMLButtonElement>(id)
const svg = (path: string) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`
const shapes = {
  port: svg('<path d="M7 21 9 10h6l2 11M8 10h8M9 10V6l3-2 3 2v4m-3-6V2M3 21h18M9 14l6-2m-7 6 8-2M5 7 2 6m17 1 3-1"/>'),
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
const STORE = 'bahia-austral:1'
const sonido = new Sonido()
let writable = true
function restore() {
  try {
    return Isla.load(localStorage.getItem(STORE) ?? '')
  } catch {
    writable = false
    return null
  }
}
let island = restore() ?? new Isla(161)
let light: Luz = 'tarde'
let pieza: Pieza | null = null
type Obra = { cell: Axial; kind: Pieza; design: number }
type Altura = { cell: Axial; sector: number; pisos: number; inicial: number; esquina: string }
let plan: Obra | Altura | null = null
const isla = new Escena($('game'), $('mar'), $('fx'))
const camera = isla.camera
const menu = $<HTMLDialogElement>('settings')
const id = (c: Axial) => key(c.q, c.r)
const labels: Record<Pieza, string> = { pueblo: 'Pueblo', bosque: 'Bosque', monte: 'Cumbre', pradera: 'Prado' }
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
  try {
    localStorage.setItem(STORE, island.save())
    writable = true
  } catch {
    writable = false
    notify('No se pudo guardar en este navegador')
  }
}
function view(v: (typeof views)[number]) {
  if (v === 'port') camera.port()
  else if (v === 'home') camera.home()
  else camera.map([...Array.from(island.board.cells.values(), (p) => p.cell), ...island.cells()])
}
function sync() {
  btn('undo').disabled = !plan && !island.canUndo
  btn('redo').disabled = !island.canRedo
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
    const draft = pisos === inicial ? island.board : island.previewFloor(cell, sector, pisos)
    isla.sync(draft, [], cell, sector)
  } else if (plan && 'kind' in plan) {
    const { cell, kind, design } = plan
    btn('reroll').hidden = kind !== 'pueblo'
    btn('remove').hidden = !island.canRemove(cell)
    const actual = island.board.get(cell)
    btn('accept').disabled =
      kind === 'pueblo' && !!actual && island.board.villages.get(id(cell))?.level === 3 && design === variante(actual.def)
    // Reproducir la obra entera, incluido el crecimiento de las vecinas,
    // para que la vista previa coincida con el resultado de confirmarla.
    const draft = island.preview(cell, kind, design)
    isla.sync(draft, [], cell)
  } else isla.sync(island.board, pieza ? island.cells() : [])
}
function cancel(all = false) {
  plan = null
  if (all) pieza = null
  notify('')
  sync()
}
function offer(cell: Axial, kind: Pieza) {
  const p = island.plan(cell, kind)
  if (!p) return
  const design = variante(p.def)
  plan = { cell, kind, design }
  const lleno = kind === 'pueblo' && island.board.villages.get(id(cell))?.level === 3
  notify(lleno ? 'Pueblo completo · El dado cambia el diseño' : '')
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
function finish(ok: boolean) {
  if (ok) {
    save()
    sonido.play('place')
  } else sonido.play('no')
  cancel()
}
function undo() {
  if (plan) {
    cancel()
    return
  }
  if (island.undo()) {
    sonido.play('undo')
    save()
    sync()
  }
}
function select(kind: Pieza) {
  const first = !pieza
  pieza = pieza === kind ? null : kind
  sonido.play('tap')
  if (first && camera.tilt < 0.47) view('map')
  sync()
  if (!pieza) notify('')
  else if (island.count === MAX_FICHAS) notify('Isla llena · Tocá una ficha para cambiarla')
  else notify(pieza === 'pueblo' ? 'Sumalo junto a otro para unir las casas' : 'Tocá un + o una ficha de la isla')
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
  remove: shapes.remove,
  inspect: shapes.inspect,
  light: shapes.tarde,
  hide: shapes.hide,
  show: shapes.hide,
  redo: icon('undo') + 'Rehacer',
}))
  btn(k).innerHTML = shape
for (const el of Array.from(document.querySelectorAll<HTMLButtonElement>('button[aria-label]'))) el.title = el.getAttribute('aria-label')!
btn('light').onclick = () => {
  light = light === 'tarde' ? 'noche' : light === 'noche' ? 'dia' : 'tarde'
  btn('light').innerHTML = shapes[light]
  document.body.dataset.light = light
  isla.setLight(light)
  sonido.play('rotate')
}
btn('undo').onclick = undo
btn('redo').onclick = () => {
  if (island.redo()) {
    save()
    cancel()
    sonido.play('place')
  }
  menu.close()
}
btn('lower').onclick = () => subir(-1)
btn('higher').onclick = () => subir(1)
btn('inspect').onclick = () => {
  if (plan && 'sector' in plan) isla.zoomCasa()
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
  if (plan && 'sector' in plan) finish(island.setFloor(plan.cell, plan.sector, plan.pisos))
  else if (plan) finish(island.place(plan.cell, plan.kind, plan.design))
}
btn('remove').onclick = () => {
  if (plan) finish(island.remove(plan.cell))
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
btn('restart').onclick = () => question(true)
btn('back').onclick = () => question(false)
btn('reset').onclick = () => {
  island = new Isla(crypto.getRandomValues(new Uint32Array(1))[0])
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
  const hit = isla.pick(point)
  if (!hit) {
    if (plan) cancel()
    else if (pieza) notify('Tocá un + o una ficha de la isla')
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
  if (id(cell) === id(FARO)) {
    if (pieza) notify('El muelle queda libre para el velero')
    else view('port')
  } else if (pieza) offer(cell, pieza)
  else if (island.board.get(cell)?.def.center === 'pueblo') camera.focus(cell)
  else camera.focus(cell)
})
addEventListener('keydown', (e) => {
  if (menu.open) return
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
  isla.resize(innerWidth, innerHeight)
}
addEventListener('resize', resize)
resize()
sync()
if (!island.canUndo) notify('Tocá un techo para sumar un piso')
let shown: string | null | undefined
let dark = false
function frame(t: number) {
  isla.frame(t)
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
