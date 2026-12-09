// Line icons for the HUD, drawn for this game on a 24-unit grid.

import type { MapGoal, Need } from './rules.ts'

const svg = (body: string, cls = 'glyph') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`

export const NEED_ICON: Record<Need, string> = {
  agua: svg('<path d="M12 3.5c-3.2 4.6-5.6 7.6-5.6 10.8a5.6 5.6 0 0 0 11.2 0c0-3.2-2.4-6.2-5.6-10.8z"/><path d="M9.6 15.2a2.6 2.6 0 0 0 2.4 2.2"/>'),
  lena: svg('<circle cx="16.5" cy="12" r="4"/><circle cx="16.5" cy="12" r="1.4"/><path d="M16.5 8H7a4 4 0 0 0 0 8h9.5"/>'),
  pasto: svg('<path d="M4 20c.8-3.6 2-6 4-8"/><path d="M9.5 20c-.2-4.6.8-8.4 3-11.5"/><path d="M14.5 20c.2-4 1.6-7 4.5-9.5"/><path d="M3 20h18"/>'),
  camino: svg('<path d="M7 21c.5-4 3-5.5 5-7.5s3-4.5 2.5-10.5"/><path d="M17 21c-.4-3.2 1.2-5.2 2-6.5"/><path d="M5 8c1.6-1 2.4-2.6 2.5-5"/>'),
}

const BOSQUE = svg('<path d="M8 21v-4"/><path d="M8 3.5l-4.5 7h2L3 15h10l-2.5-4.5h2z"/><path d="M16.5 21v-3.5"/><path d="M16.5 7.5l-3 4.5h1.6l-2.1 3.5h7l-2.1-3.5h1.6z"/>')
const CUENCA = svg('<path d="M3.5 9.5l4-5.5 3 3.8 2-2.3 4.2 4.5"/><path d="M3 15.5c1.6-1.4 3.4-1.4 5 0s3.4 1.4 5 0 3.4-1.4 5 0 2.4 1 3 .8"/><path d="M5 19.5c1.4-1 2.6-1 4 0s2.6 1 4 0 2.6-1 4 0"/>')
const PUEBLO = svg('<path d="M3.5 20.5h17"/><path d="M5 20.5V11l5-4 5 4v9.5"/><path d="M15 13.5l3-2.4 3 2.4v7"/><path d="M8.5 20.5v-4h3v4"/>')
const CAMINO = svg('<path d="M6 21c.4-4.2 3.4-6.2 6-7.6 2.7-1.5 4.2-3.8 3.4-10.4"/><circle cx="6" cy="21" r=".5"/><path d="M3.5 6.5l3-3 3 3v4h-6z"/><path d="M15 17.5l3-3 3 3v3.5h-6z"/>')

export function goalIcon(g: MapGoal) {
  switch (g.type) {
    case 'cuenca':
      return CUENCA
    case 'pueblo':
      return PUEBLO
    case 'camino':
      return CAMINO
    case 'bosque':
      return BOSQUE
  }
}

export const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.7l-5.4 3 1.2-6-4.5-4.2 6.1-.7z"/></svg>'
export const STAR_ON = STAR.replace('<svg ', '<svg class="on" ')
export const HEX = svg('<path d="M12 3.5l7.4 4.25v8.5L12 20.5l-7.4-4.25v-8.5z"/>', '')
