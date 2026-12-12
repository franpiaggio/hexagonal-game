import type { Vista } from './vista.ts'
import type { Gestos, Point } from './gestos.ts'
import type { dragTiles } from './arrastre.ts'

export function controls(
  canvas: HTMLCanvasElement,
  sheet: HTMLDialogElement,
  view: Vista,
  fingers: Gestos,
  carry: ReturnType<typeof dragTiles>,
  tap: (p: Point) => void,
  spin: () => void,
  effect?: (now: number) => void,
  orbiting?: () => boolean,
) {
  const pos = (e: PointerEvent) => ({ x: e.clientX, y: e.clientY })
  let pending = false
  function flush() {
    pending = false
    const step = fingers.sample()
    if (step) {
      canvas.classList.add('drag')
      if (orbiting?.() && fingers.count === 1) view.orbit((step.to.x - step.from.x) * 0.009)
      else view.transform(step.from, step.to, step.factor)
    }
  }
  view.beforeFrame = (now) => {
    effect?.(now)
    if (pending) flush()
    carry.flush()
  }
  // Capture a second finger that lands over a control as part of the pinch.
  // Neither lifting order should trigger that control.
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType !== 'touch' || !fingers.active || e.target === canvas) return
      e.preventDefault()
      e.stopPropagation()
      canvas.setPointerCapture(e.pointerId)
      if (pending) flush()
      fingers.down(e.pointerId, pos(e), true)
    },
    true,
  )
  canvas.onpointerdown = (e) => {
    if (e.button !== 0 || sheet.open || view.rotating || carry.active) return
    canvas.setPointerCapture(e.pointerId)
    if (pending) flush()
    fingers.down(e.pointerId, pos(e), e.pointerType !== 'mouse')
    view.highlight()
  }
  canvas.onpointermove = (e) => {
    const pt = pos(e)
    if (fingers.move(e.pointerId, pt)) {
      pending = true
    } else if (e.pointerType === 'mouse' && !fingers.active) {
      const ok = view.pick(pt)
      canvas.style.cursor = ok && ok.count >= 0 ? 'pointer' : 'grab'
      view.highlight(pt)
    }
  }
  function end(e: PointerEvent) {
    if (pending) flush()
    const tapped = fingers.up(e.pointerId, pos(e), e.type !== 'pointerup')
    if (!fingers.active) canvas.classList.remove('drag')
    if (tapped) tap(pos(e))
  }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = end
  canvas.onpointerleave = () => view.highlight()
  canvas.oncontextmenu = (e) => {
    e.preventDefault()
    if (e.button === 2 && !fingers.active) spin()
  }
  canvas.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false })
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      if (fingers.active || carry.active || sheet.open) return
      const delta = e.deltaY * (e.deltaMode === 1 ? 15 : e.deltaMode === 2 ? innerHeight : 1)
      view.zoom(Math.exp(Math.min(0.18, Math.max(-0.18, -delta * 0.00135))), { x: e.clientX, y: e.clientY })
    },
    { passive: false },
  )
  addEventListener('blur', () => {
    fingers.cancel()
    canvas.classList.remove('drag')
  })
  document.addEventListener(
    'click',
    (e) => {
      if (fingers.active || carry.active) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
    },
    true,
  )
}
