import { otra } from '../../src/shared/variante.ts'
import './style.css'
import type { Axial } from '../../src/shared/hex.ts'
import { MAPS } from '../05-juego/maps.ts'
import { MOODS } from '../05-juego/moods.ts'
import { goalIcon, HEX, NEED_ICON, STAR, STAR_ON } from '../05-juego/icons.ts'
import type { MapGoal, Need } from '../05-juego/rules.ts'
import { dragTiles } from '../06-valle/arrastre.ts'
import { controls } from '../06-valle/controles.ts'
import { Gestos, type Point } from '../06-valle/gestos.ts'
import { icon, type Icon } from '../06-valle/iconos.ts'
import { names } from '../06-valle/nombres.ts'
import { Sonido } from '../06-valle/sonido.ts'
import { Vista, idOf } from '../06-valle/vista.ts'
import { arte } from './arte.ts'
import { maqueta } from './maqueta.ts'
import { Partida } from './partida.ts'

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const btn = (id: string) => $<HTMLButtonElement>(id)
const sheet = $<HTMLDialogElement>('sheet')
const canvas = $<HTMLCanvasElement>('game')
const fingers = new Gestos()
const sound = new Sonido()
const view = new Vista(canvas, afterCamera)
const seeds = [110, 208, 66]
const landscapes = ['Lago Escondido', 'Paso del Bosque', 'Cerro Mirador']
const skies = ['Día', 'Otoño', 'Atardecer']
const needs: Record<Need, string> = {
  agua: 'Agua cerca del pueblo',
  pasto: 'Tres praderas de frente',
  lena: 'Dos bosques vecinos',
  camino: 'Un camino a otro pueblo o mirador',
}
const prefix = 'patagonia-07:'
function read(k: string) {
  try {
    return localStorage.getItem(prefix + k) ?? ''
  } catch {
    return ''
  }
}
function save(k: string, v: string) {
  try {
    localStorage.setItem(prefix + k, v)
  } catch {
    /* La partida sigue en memoria. */
  }
}
const saves = MAPS.map((_, i) => {
  const loaded = Partida.load(read('map' + i))
  return loaded?.mapIndex === i ? loaded : null
})
const scores = MAPS.map((_, i) => Number(read('stars' + i)) || 0)
let index = seeds[Number(read('last'))] ? Number(read('last')) : 0
let game: Partida
let screen: 'cover' | 'game' | 'look' = 'cover'
let slot = 0
let cursor: Axial | null = null
let rot = 0
let automatic = false
let paused = false
let ready = false
let timer = 0
let toast = 0
let limits: [number, number] = [0, 0]
const marks: { tag: HTMLElement; cell: Axial }[] = []
let previous: { index: number; cell: Axial | null; rot: number }
const carry = dragTiles($('hand'), $<HTMLCanvasElement>('held'), view, {
  canStart: () => screen === 'game' && !game.ended && !automatic && !view.rotating && !fingers.active && !sheet.open,
  limits: () => limits,
  choose: (i) => choose(i, true),
  take(i) {
    previous = { index: slot, cell: cursor, rot }
    choose(i)
    return game.hand[i]
  },
  cancel() {
    choose(previous.index)
    if (previous.cell) select(previous.cell, previous.rot)
  },
  offer(site) {
    select(site.cell, site.rot)
    sound.play('tap')
  },
})

function say(text = '') {
  clearTimeout(toast)
  $('toast').textContent = text
  $('toast').hidden = !text
  if (text)
    toast = window.setTimeout(() => {
      $('toast').hidden = true
    }, 2400)
}
const stars = (n: number) => [0, 1, 2].map((i) => (i < n ? STAR_ON : STAR)).join('')
function goal(g: MapGoal) {
  switch (g.type) {
    case 'bosque':
      return 'Uní ' + g.n + ' fichas de bosque'
    case 'camino':
      return g.n === 2 ? 'Uní dos pueblos por camino' : 'Conectá un pueblo con otro o con el mirador'
    case 'pueblo':
      return 'Llevá un pueblo al nivel ' + g.level
    case 'cuenca':
      return 'Completá un río de la naciente al lago'
  }
}
function progress(g: MapGoal) {
  return Math.min(g.n, game.board.progress(g)) + '/' + g.n
}
function framing() {
  const narrow = innerHeight <= 600 && innerWidth > innerHeight
  if (screen === 'cover')
    return [$('title').getBoundingClientRect().bottom + 4, innerHeight - $('selector').getBoundingClientRect().top + 4] as [
      number,
      number,
    ]
  if (screen === 'look' || narrow) return [8, 8] as [number, number]
  return [$('bar').getBoundingClientRect().bottom + 12, innerHeight - $('dock').getBoundingClientRect().top + 10] as [number, number]
}
function layout(reset = false) {
  carry.cancel()
  fingers.cancel()
  canvas.classList.remove('drag')
  limits = framing()
  view.resize(...limits)
  if (reset) view.home(...limits)
  if (screen === 'cover' && reset) {
    view.zoom(Math.min(1.25, innerHeight > innerWidth ? 1.24 : 1.19))
    view.orbit(-0.15)
  }
}
function afterCamera() {
  if (screen !== 'game') return
  const visible = view.onScreen(...limits, cursor)
  btn('place').disabled = !cursor || !visible || view.rotating
  btn('fit').classList.toggle('guide', !visible)
  ready = !!cursor
  for (const { tag, cell } of marks) {
    const p = view.point(cell)
    const y = p.y - view.radius * 0.28
    tag.hidden = p.x < 10 || p.x > innerWidth - 10 || y < limits[0] + 24 || y > innerHeight - limits[1] || view.radius < 17
    if (!tag.hidden) {
      tag.style.left = p.x + 'px'
      tag.style.top = y + 'px'
    }
  }
}
function clean() {
  clearTimeout(timer)
  if (sheet.open) sheet.close()
  say()
  carry.cancel()
  fingers.cancel()
  ready = false
  cursor = null
  marks.length = 0
  $('labels').replaceChildren()
  view.aim(null)
  view.optionsFor(undefined)
  view.resetHeading()
}
function show(s: typeof screen) {
  screen = s
  $('cover').hidden = s !== 'cover'
  $('playfield').hidden = s !== 'game'
  $('audio').hidden = $('help').hidden = s !== 'cover'
  $('return').hidden = s !== 'look'
  $('labels').hidden = s !== 'game'
}
function cover(i: number) {
  clean()
  show('cover')
  automatic = false
  index = (i + MAPS.length) % MAPS.length
  const id = MAPS[index].mood
  const mood = MOODS[id]
  $('sky').style.setProperty('--center', '#' + mood.bgCenter.getHexString())
  $('sky').style.setProperty('--edge', '#' + mood.bgEdge.getHexString())
  view.setArt(arte(id))
  view.setBoard(maqueta(index))
  $('climate').textContent = '0' + (index + 1) + ' · ' + skies[index]
  $('name').textContent = landscapes[index]
  $('record').innerHTML = stars(scores[index])
  $('record').setAttribute('aria-label', scores[index] + ' de 3 estrellas')
  $('play').textContent = saves[index]?.canUndo && !saves[index]?.ended ? 'Continuar' : 'Jugar'
  layout(true)
}
function persist() {
  if (automatic) return
  saves[index] = game
  scores[index] = Math.max(scores[index], game.stars)
  save('map' + index, game.save())
  save('stars' + index, String(scores[index]))
  save('last', String(index))
}
function start(auto = false, restart = false) {
  clean()
  show('game')
  automatic = auto
  paused = false
  const prior = saves[index]
  game = !auto && !restart && prior && !prior.ended ? prior : new Partida(index, seeds[index])
  $('pause').textContent = 'Pausar'
  update()
  layout(true)
  persist()
  if (auto) schedule(850)
  else if (game.turn === 0) say('Elegí una ficha y tocá un +')
}
function pins() {
  marks.length = 0
  $('labels').replaceChildren()
  for (const [id, v] of game.board.villages) {
    if (!v.need) continue
    const tag = document.createElement('div')
    tag.className = 'need'
    tag.innerHTML = NEED_ICON[v.need]
    tag.setAttribute('aria-label', needs[v.need])
    $('labels').append(tag)
    marks.push({ tag, cell: game.board.cells.get(id)!.cell })
  }
}
function hud() {
  $('goals').replaceChildren()
  for (const g of game.map.goals) {
    const c = document.createElement('button')
    c.className = 'goal' + (game.board.done(g) ? ' done' : '')
    c.style.setProperty('--progress', Math.min(100, (100 * game.board.progress(g)) / g.n) + '%')
    c.innerHTML = goalIcon(g) + '<small>' + progress(g) + '</small>'
    c.setAttribute('aria-label', goal(g) + ' · ' + progress(g))
    c.onclick = () => say(goal(g))
    $('goals').append(c)
  }
  $('remaining').innerHTML = HEX + game.remaining
  $('remaining').setAttribute('aria-label', game.remaining + ' turnos disponibles')
  $('hand').hidden = automatic || game.ended
  $('auto').hidden = !automatic || game.ended
  $('result').hidden = !game.ended
  $('undo').hidden = $('hint').hidden = automatic || game.ended
  btn('undo').disabled = !game.canUndo
  pins()
}
function cards() {
  const tray = $('hand')
  tray.replaceChildren()
  if (automatic || game.ended) return
  game.hand.forEach((def, i) => {
    const c = document.createElement('button')
    c.className = 'piece'
    c.dataset.piece = String(i)
    const label = document.createElement('span')
    label.textContent = names[def.kind]
    const snap = document.createElement('canvas')
    view.card(def, slot === i ? rot : 0, snap)
    c.append(snap, label)
    c.setAttribute('aria-pressed', String(i === slot))
    c.onclick = (e) => {
      if (!e.detail) choose(i, true)
    }
    tray.append(c)
  })
}
function update(added?: Axial) {
  view.aim(null)
  cursor = null
  rot = slot = 0
  $('actions').hidden = true
  view.setBoard(game.board, added)
  hud()
  if (game.ended) {
    view.optionsFor(undefined)
    cards()
    return
  }
  // La oferta puede contener piezas sin encaje. Empezá con una jugable.
  const first = game.hand.findIndex((def) => game.board.fitsAnywhere(def))
  choose(first < 0 ? 0 : first)
}
function choose(i: number, feedback = false) {
  if (fingers.active || view.rotating || !game.hand[i]) return
  cursor = null
  ready = false
  rot = 0
  slot = i
  $('actions').hidden = true
  view.aim(null)
  view.optionsFor(game.hand[slot])
  cards()
  if (feedback) {
    say()
    sound.play('tap')
    if (!game.board.fitsAnywhere(game.hand[i])) say('Probá otra ficha')
  }
}
function select(cell: Axial, r: number) {
  const check = game.preview(slot, cell, r)
  if (!check.valid) return
  cursor = cell
  ready = false
  rot = r
  btn('place').disabled = true
  $('dice').hidden = game.hand[slot].center !== 'pueblo'
  $('actions').hidden = automatic
  btn('turn').disabled = (view.option(cell)?.rotations.length ?? 0) < 2
  $('reward').textContent = check.tiles ? '+' + check.tiles : ''
  view.aim(cell, game.hand[slot], r, check)
  cards()
  say()
}
function spin(step = -1) {
  if (!cursor || view.rotating || automatic || fingers.active || screen !== 'game') return
  const turns = view.option(cursor)?.rotations
  if (!turns || turns.length < 2) return
  select(cursor, turns[(turns.indexOf(rot) + turns.length + step) % turns.length])
  sound.play('rotate')
}
function move() {
  if (!cursor || game.ended || screen !== 'game') return
  if (!automatic && (!ready || fingers.active || view.rotating || !view.onScreen(...limits, cursor))) return
  const cell = cursor
  const before = game.stars
  const result = game.place(slot, cell, rot)
  if (!result) return
  persist()
  update(cell)
  view.refreshLimits(...limits)
  if (automatic && !game.ended) view.home(...limits)
  if (result.tiles || game.stars > before) {
    const region = result.basins[0] ?? [...result.grown, ...result.linked, ...result.forests]
    if (region.length) view.markRegion(region)
    say(game.stars > before ? '★ Objetivo cumplido' : '+' + result.tiles + (result.tiles === 1 ? ' turno' : ' turnos'))
  }
  sound.play(game.ended ? 'finish' : result.tiles ? 'reward' : 'place')
  if (game.ended) {
    layout(true)
    timer = window.setTimeout(() => {
      if (!sheet.open && screen === 'game') menu('end')
    }, 700)
  }
}
function undo() {
  if (automatic || view.rotating || fingers.active || !game.undo()) return
  persist()
  say()
  update()
  layout()
  view.refreshLimits(...limits)
  sound.play('undo')
}
function suggest() {
  if (view.rotating || fingers.active) return false
  const h = game.hint()
  if (!h) return false
  choose(h.slot)
  select(h.cell, h.rot)
  if (!view.onScreen(...limits, h.cell)) view.home(...limits)
  return true
}
function schedule(delay: number) {
  clearTimeout(timer)
  if (!automatic || game.ended || paused || screen !== 'game') return
  timer = window.setTimeout(() => {
    if (sheet.open || document.hidden || fingers.active || view.rotating) {
      schedule(350)
      return
    }
    if (cursor) move()
    else if (!suggest()) {
      pause()
      return
    }
    if (!game.ended) schedule(cursor ? 1100 : 1450)
  }, delay)
}
function pause() {
  paused = !paused
  $('pause').textContent = paused ? 'Seguir' : 'Pausar'
  schedule(500)
}
function tap(pt: Point) {
  if (screen === 'cover') {
    layout(true)
    return
  }
  if (screen !== 'game' || automatic || game.ended || view.rotating) return
  const target = view.pick(pt)
  if (target && target.count >= 0) {
    if (cursor && idOf(cursor) === idOf(target.cell)) {
      spin()
      return
    }
    sound.play('tap')
    select(target.cell, target.rot)
    return
  }
  const hit = view.occupied(pt)
  if (cursor) choose(slot)
  const village = hit && game.board.villages.get(idOf(hit))
  if (village) {
    say('Nivel ' + village.level + ' · ' + (village.need ? needs[village.need] : 'Pueblo completo'))
  } else if (target) say('Probá en un +')
  else say()
}
function menu(page: 'help' | 'pause' | 'restart' | 'end') {
  const content = $('content')
  content.replaceChildren()
  say()
  const action = (text: string, run: () => void, main = false) => {
    const b = document.createElement('button')
    b.className = main ? 'major' : 'plain'
    b.textContent = text
    b.onclick = () => {
      sheet.close()
      run()
    }
    content.append(b)
  }
  const title = $('sheetTitle')
  if (page === 'help') {
    title.textContent = 'Cómo jugar'
    content.innerHTML =
      '<p>Elegí una de las tres fichas y tocá un <b>+</b>. Girala si hay otro encaje y confirmá con <b>✓</b>. Las otras dos se descartan.</p><p>Seguí los caminos y los cursos de agua. Tocá cada pueblo para ver su pedido. Cumplí los tres objetivos para ganar.</p><p>Mové el mapa con un dedo y acercate con dos. La lamparita sugiere una jugada. El dado cambia el diseño del pueblo.</p>'
    action('Listo', () => {}, true)
  } else if (page === 'restart') {
    title.textContent = '¿Volver a empezar?'
    const p = document.createElement('p')
    p.textContent = 'Se reemplazará tu partida de ' + landscapes[index] + '. Conservás las estrellas.'
    content.append(p)
    action('Empezar de nuevo', () => start(false, true), true)
    action('Cancelar', () => {})
  } else {
    title.textContent = page === 'end' ? (game.stars === 3 ? 'Paisaje completo' : 'Fin de la partida') : landscapes[index]
    content.innerHTML =
      '<div class="stars">' +
      stars(game.stars) +
      '</div>' +
      game.map.goals
        .map((g) => '<div class="objective">' + goalIcon(g) + '<span>' + goal(g) + '</span><b>' + progress(g) + '</b></div>')
        .join('')
    if (page === 'end') {
      if (!automatic && game.stars === 3 && index < 2) action('Siguiente mapa', () => cover(index + 1), true)
      else action('Volver a jugar', () => start(automatic, true), true)
      if (!automatic && game.canUndo) action('Deshacer última ficha', undo)
    } else action('Continuar', () => {}, true)
    action('Ver maqueta', inspect)
    action('Elegir mapa', () => cover(index))
    if (page !== 'end' && !automatic && game.canUndo) action('Reiniciar', () => menu('restart'))
    if (page !== 'end') action(sound.active ? 'Silenciar' : 'Activar sonido', toggleSound)
    if (page !== 'end') action('Cómo jugar', () => menu('help'))
  }
  if (!sheet.open) sheet.showModal()
}
function inspect() {
  clearTimeout(timer)
  if (automatic && !paused) pause()
  if (cursor) choose(slot)
  view.aim(null)
  view.optionsFor(undefined)
  show('look')
  layout(true)
  view.zoom(1.2)
}
function back() {
  show('game')
  view.resetHeading()
  view.optionsFor(game.hand[slot])
  cards()
  layout(true)
}
function toggleSound() {
  sound.toggle()
  audioButton()
}
function audioButton() {
  $('audio').innerHTML = icon(sound.active ? 'audio' : 'mute')
  $('audio').setAttribute('aria-label', sound.active ? 'Silenciar' : 'Activar sonido')
}
function rotate() {
  if (view.rotating || fingers.active) return
  view.rotate(...limits)
  cards()
}
document.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => {
  el.innerHTML = icon(el.dataset.icon as Icon)
})
audioButton()
$('prev').onclick = () => {
  sound.play('tap')
  cover(index - 1)
}
$('next').onclick = () => {
  sound.play('tap')
  cover(index + 1)
}
$('play').onclick = () => {
  sound.play('tap')
  start()
}
$('demo').onclick = () => {
  sound.play('tap')
  start(true)
}
$('help').onclick = () => menu('help')
$('audio').onclick = toggleSound
$('maps').onclick = () => menu(game.ended ? 'end' : 'pause')
$('close').onclick = () => sheet.close()
$('return').onclick = back
$('cancel').onclick = () => choose(slot)
$('dice').onclick = () => {
  if (!cursor || automatic || fingers.active || view.rotating || !otra(game.hand[slot])) return
  sound.play('rotate')
  select(cursor, rot)
}
$('turn').onclick = () => spin()
$('place').onclick = move
$('undo').onclick = undo
$('hint').onclick = () => {
  if (suggest()) sound.play('tap')
}
$('fit').onclick = () => view.home(...limits)
$('rotate').onclick = rotate
$('remaining').onclick = () => say(game.remaining + (game.remaining === 1 ? ' turno disponible' : ' turnos disponibles'))
$('pause').onclick = pause
$('stop').onclick = () => cover(index)
$('result').onclick = () => menu('end')
sheet.onclick = (e) => {
  if (e.target !== sheet) return
  const r = sheet.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sheet.close()
}
addEventListener('keydown', (e) => {
  if (sheet.open || e.altKey || e.metaKey || e.ctrlKey || fingers.active || carry.active || e.repeat) return
  const k = e.key.toLowerCase()
  if (screen === 'cover') {
    if (k === 'arrowright' || k === 'arrowleft') cover(index + (k === 'arrowright' ? 1 : -1))
    return
  }
  if (screen === 'look') {
    if (k === 'escape') back()
    return
  }
  if (k === 'escape') {
    if (cursor && !automatic) choose(slot)
    else menu(game.ended ? 'end' : 'pause')
  }
  if (k === 'f') view.home(...limits)
  if (game.ended || automatic) return
  if (k === 'enter' && cursor) {
    e.preventDefault()
    move()
  }
  if (['1', '2', '3'].includes(k)) choose(Number(k) - 1, true)
  if (k === 'q' || k === 'e') spin(k === 'q' ? 1 : -1)
  if (k === 'z') undo()
})
let resizing = false
addEventListener('resize', () => {
  if (!resizing)
    requestAnimationFrame(() => {
      resizing = false
      layout(screen === 'cover')
    })
  resizing = true
})
controls(canvas, sheet, view, fingers, carry, tap, spin, undefined, () => screen !== 'game')
cover(index)
