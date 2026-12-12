import type { Open } from './encaje.ts'
import type { Point } from './gestos.ts'
import type { Vista } from './vista.ts'
import type { TileDef } from '../05-juego/rules.ts'

type Hand = {
  canStart: () => boolean
  choose: (id: number) => void
  take: (id: number) => TileDef
  cancel: () => void
  offer: (site: Open) => void
  limits: () => [number, number]
}
type Grab = {
  finger: number
  piece: number
  origin: Point
  touch: boolean
  tile?: TileDef
  target?: Open
  pending?: Point
  rot?: number
}

// Capture on the permanent tray. Its children can be replaced as the active
// tile changes. A release offers a preview only, never a committed move.
export function dragTiles(tray: HTMLElement, held: HTMLCanvasElement, view: Vista, hand: Hand) {
  let grab: Grab | undefined
  const pos = (e: PointerEvent) => ({ x: e.clientX, y: e.clientY })
  function flush() {
    if (!grab?.tile || !grab.pending) return
    const point = grab.pending
    grab.pending = undefined
    const [top, bottom] = hand.limits()
    // Let the player see the tile above their fingertip even near the top.
    const lead = grab.touch ? Math.min(52, Math.max(0, (point.y - top) * 0.56)) : 0
    const at = { x: point.x, y: point.y - lead }
    // A lone slot (for example at a river mouth) also accepts a direct
    // drop. Keep the elevated tile as the primary target on crowded rims.
    const found = view.snap(at, grab.target, top, bottom) ?? (grab.touch ? view.snap(point, grab.target, top, bottom) : undefined)
    if (found !== grab.target) {
      grab.target = found
      view.highlight(found ? view.point(found.cell) : undefined)
    }
    const rot = found?.rot ?? 0
    if (grab.rot !== rot) {
      view.card(grab.tile, rot, held)
      grab.rot = rot
    }
    const size = found ? Math.min(154, Math.max(46, view.radius * 2.42)) : 74
    const p = found ? view.point(found.cell) : at
    held.classList.toggle('snapped', !!found)
    held.style.transform = 'translate3d(' + (p.x - 50) + 'px,' + (p.y - 54) + 'px,0) scale(' + size / 100 + ')'
    held.hidden = false
  }
  function stop(cancelled = true) {
    if (!grab) return
    const g = grab
    grab = undefined
    held.hidden = true
    tray.classList.remove('carrying')
    if (g.tile) {
      view.highlight()
      if (!cancelled && g.target) hand.offer(g.target)
      else hand.cancel()
    } else if (!cancelled) hand.choose(g.piece)
  }
  tray.onpointerdown = (e) => {
    if (grab || e.button !== 0 || !hand.canStart() || !(e.target instanceof Element)) return
    const button = e.target.closest<HTMLElement>('button[data-piece]')
    if (!button) return
    tray.setPointerCapture(e.pointerId)
    grab = { finger: e.pointerId, piece: Number(button.dataset.piece), origin: pos(e), touch: e.pointerType !== 'mouse' }
  }
  function move(e: PointerEvent) {
    if (!grab || e.pointerId !== grab.finger) return
    const p = pos(e)
    if (!grab.tile) {
      const d = Math.hypot(p.x - grab.origin.x, p.y - grab.origin.y)
      if (d < (grab.touch ? 12 : 6)) return
      grab.tile = hand.take(grab.piece)
      tray.classList.add('carrying')
    }
    grab.pending = p
  }
  tray.onpointermove = move
  tray.onpointerup = (e) => {
    if (e.pointerId !== grab?.finger) return
    move(e)
    flush()
    stop(false)
  }
  tray.onpointercancel = tray.onlostpointercapture = (e) => {
    if (e.target === tray && grab?.finger === e.pointerId) stop()
  }
  // A second contact ends the drag. It cannot become a tap on the map.
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!grab || e.pointerId === grab.finger) return
      stop()
      e.preventDefault()
      e.stopPropagation()
    },
    true,
  )
  addEventListener('blur', () => stop())
  return {
    flush,
    cancel: () => stop(),
    get active() {
      return !!grab
    },
  }
}
