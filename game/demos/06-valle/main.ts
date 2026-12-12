import '@fontsource/fraunces/latin-600.css'
import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-800.css'
import './style.css'
import fraunces from '@fontsource/fraunces/LICENSE?raw'
import nunito from '@fontsource/nunito/LICENSE?raw'
import { mod6, neighbor, type Axial } from '../../src/shared/hex.ts'
import { type Kind } from '../05-juego/rules.ts'
import { Partida, MAX_TURNS, START_TILES, type Goal } from './partida.ts'
import { fondo } from './fondo.ts'
import { icon, type Icon } from './iconos.ts'
import { Vista, idOf } from './vista.ts'
import { Sonido } from './sonido.ts'

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const button = (id: string) => $<HTMLButtonElement>(id)
const canvas = $<HTMLCanvasElement>('game')
const sheet = $<HTMLDialogElement>('sheet')
const sound = new Sonido()
const names: Record<Kind, string> = {
  pradera: 'Pradera',
  bosque: 'Bosque',
  linde: 'Arboleda',
  soto: 'Soto',
  monte: 'Macizo',
  cumbre: 'Cumbre',
  pie: 'Cerro',
  faldeo: 'Faldeo',
  lago: 'Lago',
  lago5: 'Lago',
  lago4: 'Lago',
  lago1: 'Bahía',
  orilla: 'Orilla',
  costa: 'Costa',
  ribera: 'Ribera',
  rio: 'Río',
  recodo: 'Recodo',
  galeria: 'Ribera',
  confluencia: 'Dos ríos',
  desembocadura: 'Delta',
  naciente: 'Naciente',
  puente: 'Puente',
  camino: 'Camino',
  curva: 'Curva',
  senda: 'Sendero',
  pueblo: 'Pueblo',
  cruce: 'Cruce',
  caleta: 'Caleta',
  mirador: 'Mirador',
}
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
  }, 2050)
}

function bounds(): [number, number] {
  const portrait = innerWidth <= 720 && innerHeight >= innerWidth
  const short = innerHeight <= 600 && innerWidth >= innerHeight
  const top = portrait ? $('goals').getBoundingClientRect().bottom + 4 : short ? 3 : $('menu').getBoundingClientRect().bottom + 7
  const bottom = short ? 52 : innerHeight - $('dock').getBoundingClientRect().top + (portrait ? 47 : 3)
  return [top, bottom]
}

function bubble() {
  if (!cursor) return
  const p = view.point(cursor)
  const el = $('bubble')
  const w = el.offsetWidth
  const x = Math.min(innerWidth - w - 6, Math.max(6, p.x - w / 2))
  const above = p.y - Math.max(41, view.radius * 1.32) - el.offsetHeight
  const y = above < (innerHeight <= 600 && innerWidth > innerHeight ? 2 : innerWidth <= 720 ? 120 : 74) ? p.y + view.radius * 1.12 : above
  el.style.transform = 'translate(' + x + 'px,' + Math.max(5, y) + 'px)'
  el.style.visibility = p.x < 0 || p.x > innerWidth || p.y < 0 || p.y > innerHeight ? 'hidden' : 'visible'
}

function fillHand() {
  const hand = $('hand')
  hand.replaceChildren()
  game.queue.forEach((def, i) => {
    const b = document.createElement('button')
    b.className = 'piece'
    b.setAttribute('aria-pressed', String(i === 0))
    b.innerHTML = '<canvas aria-hidden="true"></canvas><span>' + names[def.kind] + '</span>'
    b.onclick = () => choose(i)
    hand.append(b)
    view.card(def, i === 0 ? rot : 0, b.querySelector('canvas')!)
  })
}
function renderGoals() {
  const goals = $('goals')
  goals.replaceChildren()
  for (const g of game.goals) {
    const b = document.createElement('button')
    b.className = 'goal glass'
    b.dataset.id = g.id
    b.style.setProperty('--progress', (g.value / g.target) * 100 + '%')
    b.setAttribute('aria-label', g.label + ' ' + g.value + ' de ' + g.target + '. Ver encargo')
    b.innerHTML = `<i>${icon(g.id)}</i><span><em>${g.label}</em><b>${g.done ? '✓' : g.value + '<small> / ' + g.target + '</small>'}</b></span><div class="meter"></div>`
    b.onclick = () => showGoal(g)
    goals.append(b)
  }
}
function hud() {
  $('score').textContent = fmt(game.score)
  $('stack').textContent = String(game.remaining)
  button('undo').disabled = !game.canUndo
  $('dock').hidden = false
  $('prompt').innerHTML = game.ended
    ? 'Partida terminada'
    : game.turn === 0
      ? 'Tocá un espacio con ' + icon('plus')
      : 'Elegí una ficha y tocá el mapa'
  renderGoals()
}

function start() {
  cursor = null
  rot = 0
  view.aim(null)
  view.setBoard(game.board)
  view.optionsFor(game.queue[0])
  hud()
  fondo($<HTMLCanvasElement>('topo'))
  view.resize(...bounds())
  fillHand()
  clearSelection()
  view.home(...bounds())
  $('loading').hidden = true
  if (game.ended) finish()
}

function clearSelection() {
  cursor = null
  rot = 0
  $('bubble').hidden = true
  $('actions').hidden = true
  $('prompt').hidden = false
  view.aim(null)
  if (!game.ended) view.card(game.queue[0], rot, $('hand').querySelector('canvas')!)
}

function choose(index: number) {
  if (!game.queue[index]) return
  if (index === 0) {
    if (cursor) spin()
    else {
      sound.play('tap')
      view.home(...bounds())
      notify('Tocá un + para probar la ficha')
    }
    return
  }
  sound.play('tap')
  game.cycle(index)
  save()
  const prev = cursor
  rot = 0
  view.optionsFor(game.queue[0])
  fillHand()
  if (prev) {
    const choice = view.pick(view.point(prev))
    if (choice && choice.count >= 0) {
      select(prev, choice.rot)
      return
    }
  }
  clearSelection()
  view.refit(...bounds())
}

function select(cell: Axial, r: number) {
  $('toast').hidden = true
  const preview = game.preview(cell, r)
  cursor = cell
  rot = mod6(r)
  view.aim(cell, game.queue[0], rot, preview)
  $('actions').hidden = false
  $('prompt').hidden = true
  button('place').disabled = !preview.valid
  $('place').innerHTML = preview.valid ? icon('check') + 'Colocar' : 'No encaja'
  $('bubble').hidden = false
  $('bubble').innerHTML = preview.valid
    ? `${icon('star')} +${preview.points}${preview.tiles ? `<span>${icon('tiles')}+${preview.tiles}</span>` : ''}`
    : 'Girá la ficha'
  view.card(game.queue[0], rot, $('hand').querySelector('canvas')!)
  view.reveal(cell, ...bounds())
  bubble()
}
function spin(d = -1) {
  if (!cursor) return
  sound.play('rotate')
  select(cursor, mod6(rot + d))
}

function commit() {
  if (!cursor || game.ended) return
  const cell = cursor
  const prize = game.place(cell, rot)
  if (!prize) {
    sound.play('no')
    notify('Girá la ficha para conectar los bordes')
    return
  }
  save()
  cursor = null
  rot = 0
  sound.play('place')
  if (prize.tiles || prize.goals.length) sound.play('reward')
  view.setBoard(game.board, cell)
  view.optionsFor(game.queue[0])
  hud()
  fillHand()
  clearSelection()
  view.refit(...bounds())
  const reason = prize.goals.length
    ? prize.goals.map((g) => g.label + ' ' + g.stage).join(' y ') + ' ✓'
    : prize.rings.length
      ? 'Anillo cerrado'
      : prize.perfect
        ? 'Encaje perfecto'
        : prize.basins.length
          ? 'Cuenca cerrada'
          : prize.linked.length
            ? 'Nueva conexión'
            : prize.grown.length
              ? 'Creció el pueblo'
              : prize.forests.length
                ? 'Creció el bosque'
                : ''
  const earned = prize.tiles ? ' · +' + prize.tiles + (prize.tiles === 1 ? ' ficha' : ' fichas') : ''
  notify((reason ? reason + ' · ' : '') + '+' + prize.points + ' pts' + earned)
  if (game.ended) {
    sound.play('finish')
    finish()
  }
}
function undo() {
  if (game.undo()) {
    save()
    sound.play('undo')
    view.setBoard(game.board)
    hud()
    rot = 0
    fillHand()
    clearSelection()
    view.optionsFor(game.queue[0])
    view.refit(...bounds())
    notify('Jugada deshecha')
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
    const request = {
      agua: 'Acercá un río o un lago.',
      lena: 'Colocá dos fichas con bosque junto al pueblo.',
      pasto: 'Juntá tres bordes de pradera hacia el pueblo.',
      camino: 'Unilo con otro pueblo o un mirador.',
    }
    const free = [0, 1, 2, 3, 4, 5].some((k) => !b.get(neighbor(cell, k)))
    const info = v.need
      ? free || v.need === 'camino'
        ? request[v.need]
        : 'Ya no queda espacio alrededor del pueblo.'
      : 'El pueblo alcanzó su tamaño máximo.'
    sound.play('tap')
    dialog(names[p.def.kind], `<p class="feature">${icon('pueblo')} Nivel ${v.level} de 3</p><p>${info}</p>`, 'Volver al valle')
  } else if (forest) {
    view.markRegion(forest.map((k) => b.cells.get(k)!.cell))
    notify('Bosque de ' + forest.length + (forest.length === 1 ? ' ficha' : ' fichas'))
  } else if (p.def.edges.some((e) => e === 'rio' || e === 'lago')) {
    const basin = b.basins().find((a) => a.cells.some((c) => idOf(c) === id))
    view.markRegion(basin?.cells ?? [cell])
    notify(basin?.closed ? 'Cuenca cerrada' : basin?.open ? 'El río todavía tiene extremos abiertos' : names[p.def.kind])
  } else {
    view.markRegion([cell])
    const fit = b.fit(p.def, p.rot, cell)
    notify(names[p.def.kind] + ' · ' + fit.edges.filter((e) => e === 'match').length + ' de 6 bordes unidos')
  }
}
function showGoal(g: Goal) {
  sound.play('tap')
  const stage = g.done ? '¡Completaste las tres etapas!' : 'Etapa ' + g.stage + ' de 3'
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
  dialog(
    g.label,
    `<p class="feature">${icon(g.id)} ${stage}<b>${g.value} / ${g.target}</b></p>
    <p>${g.detail}</p><p>Cada etapa suma <strong>100 puntos</strong> y hasta <strong>2 fichas</strong>.</p>`,
    'Ver en el mapa',
    () => {
      sheet.close()
      if (cursor) clearSelection()
      view.home(...bounds())
      view.markRegion(cells)
    },
  )
}
function help() {
  dialog(
    'Cómo jugar',
    `
    <p><strong>Armá el valle.</strong> Elegí una de las tres fichas. Las otras dos quedan para después si todavía entran. Tocá un + para probar la jugada, girá con el botón circular y confirmá con Colocar.</p>
    <p><strong>Uní los bordes.</strong> El verde suma 10 puntos. El naranja se permite. En rojo, buscá otro giro o lugar. El agua sigue en agua y un camino sigue en camino.</p>
    <p><strong>Ganate más fichas.</strong> Tocá los encargos para ubicarlos en el mapa. Tocá un pueblo para saber qué necesita. Si coinciden todos los bordes con cuatro vecinos o más, ganás 30 puntos extra y una ficha. Rodear otra ficha con seis coincidencias suma 60 y una ficha.</p>
    <p>También ganás fichas al unir pueblos, extender bosques o cerrar cuencas. Arrancás con ${START_TILES} fichas y podés jugar hasta ${MAX_TURNS} turnos.</p>
    <p><strong>Explorá.</strong> Arrastrá para mover y usá dos dedos o la rueda para acercarte. Con teclado, 1–3 para elegir, Q/E para girar y Enter para colocar.</p>
    <details><summary>Licencias de las tipografías</summary><pre id="licenses"></pre></details>`,
    '¡A jugar!',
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
    <p>Mejor puntaje en este dispositivo <strong>${fmt(Math.max(game.score, Number(read(recordKey))))}</strong></p>
    <button class="row" id="visit">${icon('fit')} Recorrer el valle</button>`,
    'Nueva partida',
    restart,
  )
  $('visit').onclick = () => {
    sheet.close()
    view.home(...bounds())
  }
}
function menu() {
  sound.play('tap')
  dialog(
    'Valle Austral',
    `
    <p>Turno ${Math.min(game.turn + 1, MAX_TURNS)} · Récord ${fmt(Number(read(recordKey)))} pts</p>
    <button class="row" id="explain">${icon('help')} Cómo jugar</button>
    <button class="row" id="toggle"></button>
    <button class="row" id="again">${icon('turn')} Nueva partida</button>`,
    game.ended ? 'Ver resultado' : 'Seguir jugando',
    game.ended ? finish : undefined,
  )
  updateAudio()
  $('explain').onclick = help
  $('again').onclick = () =>
    game.turn && !game.ended
      ? dialog('¿Empezar de nuevo?', '<p>Vas a perder esta partida. El récord se conserva.</p>', 'Nueva partida', restart)
      : restart()
}
function resize() {
  fondo($<HTMLCanvasElement>('topo'))
  view.resize(...bounds())
  if (cursor) view.reveal(cursor, ...bounds())
}
type Point = { x: number; y: number }
function tap(point: Point) {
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
    sound.play('no')
    notify('Ahí no encaja. Probá en un + o cambiá de ficha.')
    return
  }
  if (cursor && idOf(choice.cell) === idOf(cursor)) {
    spin()
    return
  }
  sound.play('tap')
  select(choice.cell, choice.rot)
}

function gestures() {
  const pointers = new Map<number, Point>()
  let start: Point = { x: 0, y: 0 }
  let moved = false
  const pos = (e: PointerEvent) => ({ x: e.clientX, y: e.clientY })
  const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
  const midpoint = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, pos(e))
    if (pointers.size === 1) {
      start = pos(e)
      moved = false
    } else moved = true
    view.highlight()
  }
  canvas.onpointermove = (e) => {
    const prev = pointers.get(e.pointerId)
    const now = pos(e)
    if (!prev) {
      if (e.pointerType === 'mouse' && !pointers.size) {
        const ok = view.pick(now)
        canvas.style.cursor = ok && ok.count >= 0 ? 'pointer' : 'grab'
        view.highlight(now)
      }
      return
    }
    if (!moved && dist(start, now) < 7) return
    moved = true
    canvas.classList.add('drag')
    pointers.set(e.pointerId, now)
    if (pointers.size === 1) view.move(now.x - prev.x, now.y - prev.y)
    if (pointers.size === 2) {
      const other = [...pointers.entries()].find(([id]) => id !== e.pointerId)![1]
      const before = midpoint(other, prev),
        after = midpoint(other, now)
      view.zoom(dist(other, now) / Math.max(1, dist(other, prev)), before)
      view.move(after.x - before.x, after.y - before.y)
    }
  }
  function end(e: PointerEvent) {
    if (!pointers.delete(e.pointerId)) return
    if (pointers.size === 0) {
      canvas.classList.remove('drag')
      if (!moved && e.type === 'pointerup' && dist(start, pos(e)) < 8) tap(pos(e))
    }
  }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = end
  canvas.onpointerleave = () => view.highlight()
  canvas.oncontextmenu = (e) => {
    e.preventDefault()
    spin()
  }
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      view.zoom(Math.exp(Math.min(0.38, Math.max(-0.38, -e.deltaY * 0.00165))), { x: e.clientX, y: e.clientY })
    },
    { passive: false },
  )
  addEventListener('keydown', (e) => {
    if (sheet.open || e.altKey || e.metaKey || e.ctrlKey) return
    const k = e.key.toLowerCase()
    if (k === 'enter' && cursor && !e.repeat) {
      e.preventDefault()
      commit()
    }
    if (['1', '2', '3'].includes(k)) choose(Number(k) - 1)
    if (k === 'q' || k === 'e') spin(k === 'q' ? 1 : -1)
    if (k === 'z') undo()
    if (k === 'escape') cursor ? clearSelection() : menu()
    if (k === 'f') view.home(...bounds())
  })
}
function boot() {
  document.querySelectorAll<HTMLElement>('[data-icon]').forEach((e) => {
    e.innerHTML = icon(e.dataset.icon as Icon)
    if (e.ariaLabel) e.title = e.ariaLabel
  })
  try {
    view = new Vista(canvas, bubble)
    start()
  } catch (e) {
    console.error(e)
    $('loading').querySelector('span')!.textContent =
      'No se pudo iniciar el paisaje 3D. Probá recargar la página en un navegador con WebGL 2.'
    return
  }
  gestures()
  $('orbit').onclick = () => {
    view.rotate(...bounds())
    fillHand()
    sound.play('rotate')
  }
  $('center').onclick = () => {
    view.home(...bounds())
    sound.play('tap')
  }
  $('in').onclick = () => view.zoom(1.23)
  $('out').onclick = () => view.zoom(1 / 1.23)
  $('cancel').onclick = () => {
    sound.play('tap')
    clearSelection()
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
  addEventListener('resize', resize)
  updateAudio()
}
requestAnimationFrame(() => requestAnimationFrame(boot))
