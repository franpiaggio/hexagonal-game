// Gestures are classified before touching game state. A drag, a cancelled touch
// and every finger involved in a pinch are ineligible for a tap until all lift.
export type Point = { x: number; y: number }
const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
const vector = (a: Point, b: Point) => ({ x: b.x - a.x, y: b.y - a.y })
const mid = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })

export class Gestos {
  private fingers = new Map<number, Point>()
  private origin: Point | null = null
  private tapAllowed = false
  private dragging = false
  private tolerance = 9
  private previous: { center: Point; span: number; axis: Point } | null = null
  private zooming = false

  get count() {
    return this.fingers.size
  }

  get active() {
    return this.fingers.size > 0
  }

  private reset() {
    const [a, b] = this.fingers.values()
    this.origin = a ?? null
    this.dragging = false
    this.zooming = false
    this.previous = this.fingers.size === 2 ? { center: mid(a, b), span: dist(a, b), axis: vector(a, b) } : null
  }

  down(id: number, p: Point, touch: boolean) {
    this.tapAllowed = !this.active
    this.tolerance = touch ? 9 : 5
    this.fingers.set(id, p)
    this.reset()
  }

  move(id: number, p: Point) {
    if (!this.fingers.has(id)) return false
    this.fingers.set(id, p)
    if (this.origin && dist(this.origin, p) >= this.tolerance) this.tapAllowed = false
    return true
  }

  // Read all active fingers at the same time, at most once per rendered frame.
  // Reading them independently makes a two-finger pan oscillate in and out.
  sample() {
    if (this.fingers.size === 1 && this.origin) {
      const now = this.fingers.values().next().value!
      if (!this.dragging && dist(now, this.origin) < this.tolerance) return
      if (dist(now, this.origin) < 0.1) return
      const from = this.origin
      this.origin = now
      this.dragging = true
      this.tapAllowed = false
      return { from, to: now, factor: 1 }
    }
    if (this.fingers.size !== 2 || !this.previous) return
    const [a, b] = this.fingers.values()
    const span = dist(a, b),
      to = mid(a, b)
    const { span: last, center: from, axis: prior } = this.previous
    const axis = vector(a, b)
    const crossed = axis.x * prior.x + axis.y * prior.y < 0
    // Rebase after crossing fingertips instead of dividing by a tiny distance.
    if (span < 24 || last < 24 || crossed) {
      this.previous = { center: to, span, axis }
      this.zooming = false
      return
    }
    if (!this.zooming && Math.abs(span - last) >= 3) this.zooming = true
    const factor = this.zooming ? span / last : 1
    if (Math.abs(factor - 1) < 0.0001 && dist(to, from) < 0.35) return
    this.previous = { center: to, span: this.zooming ? span : last, axis }
    return { from, to, factor }
  }

  up(id: number, p: Point, cancelled = false) {
    if (!this.fingers.delete(id)) return false
    const tapped = !!this.origin && this.tapAllowed && !cancelled && !this.active && dist(p, this.origin) < this.tolerance
    this.tapAllowed = false
    this.reset()
    return tapped
  }
  cancel() {
    this.fingers.clear()
    this.tapAllowed = false
    this.reset()
  }
}
