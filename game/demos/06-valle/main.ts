import { otra } from '../../src/shared/variante.ts'
import '@fontsource/fraunces/latin-600.css'
import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-800.css'
import './style.css'
import fraunces from '@fontsource/fraunces/LICENSE?raw'
import nunito from '@fontsource/nunito/LICENSE?raw'
import { mod6, neighbor, type Axial } from '../../src/shared/hex.ts'
import { Partida, type Goal } from './partida.ts'
import { Fondo } from './fondo.ts'
import { icon, type Icon } from './iconos.ts'
import { Vista, idOf } from './vista.ts'
import { Gestos, type Point } from './gestos.ts'
import { controls } from './controles.ts'
import { names } from './nombres.ts'
import { dragTiles } from './arrastre.ts'
import { Brisa } from './brisa.ts'
import { Sonido } from './sonido.ts'

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const button = (id: string) => $<HTMLButtonElement>(id)
const canvas = $<HTMLCanvasElement>('game')
const sheet = $<HTMLDialogElement>('sheet')
const sound = new Sonido()
const storageKey = 'valle-austral:partida-v1'
const recordKey = 'valle-austral:mejor'
function read(k: string) {
  try {
    return localStorage.getItem(k) ?? ''
  } catch {
    return ''
  }
}
function store(k: string, v: string) {
  try {
    localStorage.setItem(k, v)
  } catch {
    /* Se puede jugar sin almacenamiento. */
  }
}
const seed = () => Math.floor(Math.random() * 4294967296)
let game = Partida.load(read(storageKey)) ?? new Partida(seed())
let view: Vista
let cursor: Axial | null = null
let rot = 0
let flash = 0
const fingers = new Gestos()
let carry: ReturnType<typeof dragTiles>
let breeze: Brisa
let backdrop: Fondo
let slots: number[] = []
const isLandscapePhone = () => innerHeight <= 600 && innerWidth > innerHeight

const fmt = (n: number) => n.toLocaleString('es-AR')
const save = () => {
  store(storageKey, game.save())
  if (game.score > Number(read(recordKey))) store(recordKey, String(game.score))
}
function notify(msg: string) {
  clearTimeout(flash)
  const text = $('toast')
  text.textContent = msg
  text.hidden = false
  flash = window.setTimeout(() => {
    text.hidden = true
  }, 1550)
}

let limits: [number, number] = [0, 0]
function layout() {
  const landscape = isLandscapePhone()
  const top = landscape ? 9 : $('menu').getBoundingClientRect().bottom + 10
  const bottom = landscape ? 10 : innerHeight - $('dock').getBoundingClientRect().top + 10
  limits = [top, bottom]
}
let readyToPlace = false
let centreHint = false
function updateView() {
  if (!view) return
  breeze?.sync(view)
  const inFrame = view.onScreen(...limits, cursor)
  const guide = !inFrame
  if (centreHint !== guide) {
    centreHint = guide
    $('center').classList.toggle('guide', centreHint)
  }
  if (cursor) {
    const blocked = !readyToPlace || !inFrame || view.rotating
    if (button('place').disabled !== blocked) button('place').disabled = blocked
  }
  bubble()
}
function bubble() {
  if (!cursor) return
  const p = view.point(cursor)
  const el = $('bubble')
  const w = el.offsetWidth
  const x = Math.min(innerWidth - w - 6, Math.max(6, p.x - w / 2))
  const above = p.y - Math.max(41, view.radius * 1.32) - el.offsetHeight
  // Prefer the free side of the map so the point total doesn't cover the
  // village or river that the player is trying to connect.
  const lower = p.y + Math.max(34, view.radius * 1.07)
  const mid = (limits[0] + innerHeight - limits[1]) * 0.5
  const y = (p.y >= mid && lower + el.offsetHeight <= innerHeight - limits[1]) || above < limits[0] ? lower : above
  el.style.transform = 'translate(' + x + 'px,' + Math.max(5, y) + 'px)'
  el.style.visibility = p.x < 0 || p.x > innerWidth || p.y < limits[0] || p.y > innerHeight - limits[1] ? 'hidden' : 'visible'
}

// Keep the physical slots still when the logical queue rotates. A new draw
// fills only the slot that was played, so a second tap always hits the same tile.
function fillHand() {
  const hand = $('hand')
  const ids = game.queue.map((d) => d.id)
  const fresh = ids.filter((id) => !slots.includes(id))
  slots = slots.map((id) => (ids.includes(id) ? id : (fresh.shift() ?? -1))).filter((id) => id >= 0)
  slots.push(...fresh)
  hand.replaceChildren()
  for (const id of slots) {
    const b = document.createElement('button')
    b.className = 'piece'
    b.dataset.piece = String(id)
    const i = game.queue.findIndex((d) => d.id === id)
    const def = game.queue[i]
    b.title = names[def.kind]
    b.setAttribute('aria-label', b.title)
    b.setAttribute('aria-pressed', String(i === 0))
    b.innerHTML = '<canvas aria-hidden="true"></canvas>'
    b.onclick = (e) => {
      if (e.detail === 0) choose(id)
    }
    hand.append(b)
    view.card(def, i === 0 ? rot : 0, b.querySelector('canvas')!)
  }
}
function updateCard() {
  const canvas = $('hand').querySelector<HTMLCanvasElement>('[aria-pressed=true] canvas')
  if (canvas && !game.ended) view.card(game.queue[0], rot, canvas)
}
function renderGoals() {
  const goals = $('goals')
  goals.replaceChildren()
  for (const g of game.goals) {
    const b = document.createElement('button')
    b.className = 'goal'
    b.dataset.id = g.id
    b.style.setProperty('--progress', (g.value / g.target) * 100 + '%')
    b.setAttribute('aria-label', g.label + ' ' + g.value + ' de ' + g.target + '. Ver encargo')
    b.title = g.label + ' · ' + g.value + ' / ' + g.target
    b.innerHTML = `<i>${icon(g.id)}</i><b>${g.done ? '✓' : g.value + '/' + g.target}</b>`
    b.onclick = () => showGoal(g)
    goals.append(b)
  }
}
function hud() {
  $('score').textContent = fmt(game.score)
  $('stack').textContent = String(game.remaining)
  $('dock').hidden = false
  renderGoals()
}

function start() {
  view.resetHeading()
  cursor = null
  rot = 0
  view.aim(null)
  view.setBoard(game.board)
  view.optionsFor(game.queue[0])
  hud()
  slots = []
  layout()
  view.resize(...limits)
  fillHand()
  clearSelection()
  layout()
  view.home(...limits)
  updateView()
  requestAnimationFrame(() => {
    $('loading').hidden = true
  })
  if (game.ended) finish()
}

function clearSelection() {
  cursor = null
  rot = 0
  $('bubble').hidden = true
  $('undo').hidden = false
  $('dice').hidden = true
  button('undo').disabled = !game.canUndo
  $('actions').hidden = true
  $('goals').hidden = false
  view.aim(null)
  updateCard()
}

function choose(id: number) {
  if (fingers.active || view.rotating) return
  const index = game.queue.findIndex((d) => d.id === id)
  if (index <= 0) return
  sound.play('tap')
  game.cycle(index)
  save()
  const prev = cursor
  rot = 0
  view.optionsFor(game.queue[0])
  fillHand()
  if (prev) {
    const choice = view.option(prev)
    if (choice && choice.count >= 0) {
      select(prev, choice.rot)
      return
    }
  }
  clearSelection()
}
function select(cell: Axial, r: number) {
  $('toast').hidden = true
  const preview = game.preview(cell, r)
  cursor = cell
  rot = mod6(r)
  view.aim(cell, game.queue[0], rot, preview)
  $('dice').hidden = game.queue[0].center !== 'pueblo'
  $('undo').hidden = !$('dice').hidden
  button('undo').disabled = true
  button('rotate').disabled = (view.option(cell)?.rotations.length ?? 0) < 2
  $('actions').hidden = false
  $('goals').hidden = true
  readyToPlace = preview.valid
  $('bubble').hidden = false
  $('bubble').innerHTML = preview.valid
    ? `${icon('star')}+${preview.points}${preview.tiles ? `<span>${icon('tiles')}+${preview.tiles}</span>` : ''}`
    : icon('turn') + ' Girá'
  updateCard()
  updateView()
}
function spin(d = -1) {
  if (!cursor || fingers.active || view.rotating) return
  const turns = view.option(cursor)?.rotations
  if (!turns || turns.length < 2) return
  sound.play('rotate')
  select(cursor, turns[(turns.indexOf(rot) + d + turns.length) % turns.length])
}

function commit() {
  if (!cursor || game.ended || fingers.active || view.rotating || !readyToPlace || !view.onScreen(...limits, cursor)) return
  const cell = cursor
  const prize = game.place(cell, rot)
  if (!prize) {
    sound.play('no')
    notify('Probá otro giro')
    return
  }
  save()
  cursor = null
  rot = 0
  sound.play('place')
  breeze.reward(view.point(cell), !!prize.tiles || prize.perfect)
  if (prize.tiles || prize.goals.length) sound.play('reward')
  view.setBoard(game.board, cell)
  view.optionsFor(game.queue[0])
  hud()
  fillHand()
  clearSelection()
  layout()
  view.refreshLimits(...limits)
  // A short local score pop replaces the full-width post-turn notification.
  const score = $('stats')
  if (typeof score.animate === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    score.animate([{ scale: 1 }, { scale: 1.08 }, { scale: 1 }], { duration: 320 })
  }
  if (prize.goals.length) notify('✓ ' + prize.goals.map((g) => g.label).join(' · '))
  else if (prize.perfect) notify('¡Perfecto!')
  if (game.ended) {
    sound.play('finish')
    finish()
  }
}
function undo() {
  if (!cursor && !view.rotating && !fingers.active && game.undo()) {
    save()
    sound.play('undo')
    view.setBoard(game.board)
    hud()
    rot = 0
    fillHand()
    clearSelection()
    view.optionsFor(game.queue[0])
    layout()
    view.refreshLimits(...limits)
  }
}

function updateAudio() {
  const label = sound.active ? 'Silenciar' : 'Activar sonido'
  for (const id of ['audio', 'toggle']) {
    if (!$(id)) continue
    $(id).innerHTML = icon(sound.active ? 'audio' : 'mute') + (id === 'toggle' ? label : '')
    $(id).setAttribute('aria-label', label)
    $(id).title = label
    $(id).onclick = () => {
      sound.toggle()
      updateAudio()
    }
  }
}
function dialog(title: string, html: string, action: string, fn: () => void = () => sheet.close()) {
  $('heading').textContent = title
  $('detail').innerHTML = html + '<button class="main" id="next">' + action + '</button>'
  button('next').onclick = () => {
    sound.play('tap')
    fn()
  }
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop = 0
}
function inspect(cell: Axial) {
  const id = idOf(cell)
  const b = game.board,
    p = b.get(cell)!
  const v = b.villages.get(id)
  const forest = b.forests().find((f) => f.includes(id))
  if (v) {
    const request = { agua: 'Agua cerca', lena: 'Dos bosques vecinos', pasto: 'Tres bordes de pradera', camino: 'Camino a otro pueblo' }
    const free = [0, 1, 2, 3, 4, 5].some((k) => !b.get(neighbor(cell, k)))
    const info = v.need && (free || v.need === 'camino') ? request[v.need] : names[p.def.kind]
    notify(info + ' · ' + v.level + '/3')
    view.markRegion([cell])
  } else if (forest) {
    view.markRegion(forest.map((k) => b.cells.get(k)!.cell))
    notify('Bosque · ' + forest.length)
  } else if (p.def.edges.some((e) => e === 'rio' || e === 'lago')) {
    const basin = b.basins().find((a) => a.cells.some((c) => idOf(c) === id))
    view.markRegion(basin?.cells ?? [cell])
    notify(basin?.closed ? 'Cuenca cerrada' : basin?.open ? 'Río abierto' : names[p.def.kind])
  } else view.hideRegion()
}

function showGoal(g: Goal) {
  sound.play('tap')
  const b = game.board
  const cells =
    g.id === 'agua'
      ? [...b.cells.values()].filter((p) => p.def.edges.some((e) => e === 'rio' || e === 'lago')).map((p) => p.cell)
      : g.id === 'bosque'
        ? b
            .forests()
            .filter((f) => f.length >= g.value)
            .flat()
            .map((id) => b.cells.get(id)!.cell)
        : [...b.villages.keys()].map((id) => b.cells.get(id)!.cell)
  view.markRegion(cells)
  const text = {
    agua: ['Sumá un río o lago', 'Cerrá una cuenca', 'Cerrá dos cuencas'][g.stage - 1],
    bosque: 'Uní ' + g.target + ' fichas de bosque',
    pueblo: 'Conectá ' + g.target + ' pueblos',
  }
  notify(g.done ? '✓ ' + g.label : text[g.id])
}
function help() {
  dialog(
    'Cómo jugar',
    `
    <p>${icon('plus')} Arrastrá una ficha o tocá un +.</p>
    <p>${icon('turn')} El dorado sugiere dónde encaja. El giro salta posiciones imposibles.</p>
    <p>${icon('dice')} Probá otro diseño del pueblo.</p>
    <p>${icon('check')} Confirmá para colocarla.</p>
    <details><summary>Encargos y premios</summary>
    <p>Tocá un encargo para verlo en el mapa. Uní bosques y pueblos, y llevá ríos desde su naciente hasta un lago.</p>
    <p>Verde suma 10 puntos. Naranja se permite. Un encaje perfecto con cuatro o más vecinos o un anillo completo te dan una ficha extra.</p></details>
    <details><summary>Controles</summary><p>Arrastrá para moverte. Separá dos dedos para acercarte. Usá el botón de encuadre para ver todo el valle.</p>
    <p>Con teclado, 1–3 para elegir, Q y E para girar, Enter para colocar y Z para deshacer.</p></details>
    <details><summary>Tipografías</summary><pre id="licenses"></pre></details>`,
    'Jugar',
  )
  $('licenses').textContent = fraunces + '\n' + nunito
}
function restart() {
  sheet.close()
  game = new Partida(seed())
  $('toast').hidden = true
  save()
  start()
}
function finish() {
  const count = game.goals.reduce((n, g) => n + g.stage - (g.done ? 0 : 1), 0)
  dialog(
    'Tu valle quedó listo',
    `<div class="big">${fmt(game.score)} puntos</div>
    <p>${game.turn} fichas colocadas · ${count} de 9 encargos</p>
    <p>Récord <strong>${fmt(Math.max(game.score, Number(read(recordKey))))}</strong></p>
    <button class="row" id="visit">${icon('fit')} Recorrer el valle</button>`,
    'Nueva partida',
    restart,
  )
  $('visit').onclick = () => {
    sheet.close()
    view.home(...limits)
  }
}
function menu() {
  sound.play('tap')
  dialog(
    'Valle Austral',
    `
    <button class="row" id="orbit">${icon('orbit')} Girar mapa</button>
    <button class="row" id="explain">${icon('help')} Cómo jugar</button>
    <button class="row" id="toggle"></button>
    <button class="row" id="again">${icon('turn')} Nueva partida</button>`,
    game.ended ? 'Ver resultado' : 'Seguir jugando',
    game.ended ? finish : undefined,
  )
  updateAudio()
  $('orbit').onclick = () => {
    sheet.close()
    view.rotate(...limits)
    fillHand()
    sound.play('rotate')
  }
  $('explain').onclick = help
  $('again').onclick = () =>
    game.turn && !game.ended
      ? dialog('¿Empezar de nuevo?', '<p>Vas a perder esta partida. El récord se conserva.</p>', 'Nueva partida', restart)
      : restart()
}
function resize() {
  carry?.cancel()
  fingers.cancel()
  canvas.classList.remove('drag')
  layout()
  backdrop.resize()
  view.resize(...limits)
}
function tap(point: Point) {
  if (view.rotating) return
  const choice = view.pick(point)
  if (!choice) {
    if (cursor) clearSelection()
    else {
      const cell = view.occupied(point)
      if (cell) inspect(cell)
      else view.hideRegion()
    }
    return
  }
  if (choice.count < 0) {
    if (cursor) clearSelection()
    sound.play('no')
    notify('Probá en un +')
    return
  }
  if (cursor && idOf(choice.cell) === idOf(cursor)) return
  sound.play('tap')
  select(choice.cell, choice.rot)
}

function gestures() {
  let previous: { id: number; cell: Axial | null; rot: number }
  carry = dragTiles($('hand'), $<HTMLCanvasElement>('held'), view, {
    canStart: () => !game.ended && !view.rotating && !fingers.active && !sheet.open,
    choose,
    limits: () => limits,
    take: (id) => {
      previous = { id: game.queue[0].id, cell: cursor, rot }
      if (cursor) clearSelection()
      choose(id)
      return game.queue[0]
    },
    cancel: () => {
      choose(previous.id)
      if (previous.cell) select(previous.cell, previous.rot)
    },
    offer: (site) => {
      sound.play('tap')
      select(site.cell, site.rot)
    },
  })
  view.onIdle = (now) => breeze.paint(now)
  controls(canvas, sheet, view, fingers, carry, tap, spin, (now) => backdrop.tick(now))
  addEventListener('keydown', (e) => {
    if (carry.active) {
      if (e.key === 'Escape') carry.cancel()
      return
    }
    if (sheet.open || e.altKey || e.metaKey || e.ctrlKey || fingers.active) return
    const k = e.key.toLowerCase()
    if (k === 'enter' && cursor && !e.repeat) {
      e.preventDefault()
      commit()
    }
    if (['1', '2', '3'].includes(k)) choose(slots[Number(k) - 1])
    if (k === 'q' || k === 'e') spin(k === 'q' ? 1 : -1)
    if (k === 'z') undo()
    if (k === 'escape') cursor ? clearSelection() : menu()
    if (k === 'f') view.home(...limits)
  })
}
function boot() {
  document.querySelectorAll<HTMLElement>('[data-icon]').forEach((e) => {
    e.innerHTML = icon(e.dataset.icon as Icon)
    if (e.ariaLabel) e.title = e.ariaLabel
  })
  try {
    backdrop = new Fondo($<HTMLImageElement>('andes'), $<HTMLCanvasElement>('topo'))
    breeze = new Brisa($<HTMLCanvasElement>('air'))
    view = new Vista(canvas, updateView)
    start()
  } catch (e) {
    console.error(e)
    $('loading').querySelector('span')!.textContent =
      'No se pudo iniciar el paisaje 3D. Probá recargar la página en un navegador con WebGL 2.'
    return
  }
  gestures()
  $('center').onclick = () => {
    view.home(...limits)
    sound.play('tap')
  }
  $('in').onclick = () => view.zoom(1.23)
  $('out').onclick = () => view.zoom(1 / 1.23)
  $('cancel').onclick = () => {
    sound.play('tap')
    clearSelection()
  }
  $('dice').onclick = () => {
    if (!cursor || fingers.active || view.rotating || !otra(game.queue[0])) return
    sound.play('rotate')
    select(cursor, rot)
  }
  $('rotate').onclick = () => spin()
  $('place').onclick = commit
  $('undo').onclick = undo
  $('menu').onclick = menu
  $('close').onclick = () => sheet.close()
  sheet.onclick = (e) => {
    if (e.target !== sheet) return
    const r = sheet.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sheet.close()
  }
  let resizing = false
  addEventListener('resize', () => {
    if (!resizing)
      requestAnimationFrame(() => {
        resizing = false
        resize()
      })
    resizing = true
  })
  updateAudio()
}
requestAnimationFrame(() => requestAnimationFrame(boot))
