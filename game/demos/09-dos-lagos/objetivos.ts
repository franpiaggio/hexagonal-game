import { icon } from '../06-valle/iconos.ts'
import { camino, labels, paisajes, PREMIO, rutas, siguiente } from './encargos.ts'
import type { Partida, Pieza, Zona } from './partida.ts'

// Un trío está al alcance si existe una jugada legal que lo completa en
// esta mano. Dos fichas iguales cuentan por separado (Casas, Casas, Plaza).
export function objetivosActuales(partida: Partida) {
  const { clasico, logros, mano, abiertos } = partida
  return rutas.map((nombre, r) => {
    const indice = clasico ? r : siguiente(logros, r)
    const { trio, titulo, abre } = paisajes[indice]
    const pasos = clasico ? [r] : camino(r)
    const progreso = pasos.filter((i) => logros[i]).length
    const completo = progreso === pasos.length
    const posibles = completo
      ? []
      : mano.filter((k) => trio.some((t) => t === k) && abiertos.some((c) => partida.calcular(c, k)?.esquinas.includes(indice)))
    return { nombre, r, titulo, trio, abre, pasos, progreso, completo, posibles }
  })
}

type Objetivo = ReturnType<typeof objetivosActuales>[number]

export function crearObjetivos(imagen: (k: Pieza) => string, detalle: (r: number) => void) {
  const el = (id: string) => document.getElementById(id)!
  const barra = el('objetivos')
  const fila = el('recetas')
  const panel = el('ampliado')
  let anterior: Partida['board'] | undefined
  let paleta: Zona | undefined
  let actual: HTMLButtonElement | undefined
  let fijo = false
  let demora = 0
  function cerrar(devolverFoco = false) {
    clearTimeout(demora)
    actual?.setAttribute('aria-expanded', 'false')
    if (devolverFoco) actual?.focus({ preventScroll: true })
    panel.hidden = true
    actual = undefined
    fijo = false
  }

  function abrir(b: HTMLButtonElement, meta: Objetivo, fijar: boolean) {
    clearTimeout(demora)
    if (actual === b) {
      fijo = fijar
      return
    }
    actual?.setAttribute('aria-expanded', 'false')
    actual = b
    fijo = fijar
    const { nombre, titulo, trio, abre, completo, posibles, progreso, pasos, r } = meta
    const clasico = pasos.length === 1
    b.setAttribute('aria-expanded', 'true')
    el('nombreTrio').textContent = titulo
    el('progresoTrio').textContent = clasico ? 'Clásico' : nombre + ' · ' + progreso + ' de ' + pasos.length
    el('fichasTrio').innerHTML = trio.map((k) => '<div>' + imagen(k) + '<b>' + labels[k] + '</b></div>').join(icon('plus'))
    el('pistaTrio').textContent = completo
      ? clasico
        ? 'Trío completado'
        : 'Ruta completa'
      : posibles.length
        ? 'Podés completarlo con ' + posibles.map((k) => labels[k]).join(' o ')
        : 'Juntá las tres fichas en una esquina'
    el('pistaTrio').classList.toggle('posible', posibles.length > 0)
    el('premioTrio').textContent = completo
      ? '✓ ' + (clasico ? titulo : 'Sello de ' + nombre)
      : (clasico ? '' : (abre ? 'Abre ' + labels[abre] : 'Sello de ' + nombre) + ' · ') + '+' + PREMIO + ' turnos'
    el('verRuta').textContent = clasico ? 'Ver tríos' : 'Ver ruta'
    el('verRuta').onclick = () => {
      cerrar(true)
      detalle(r)
    }
    panel.hidden = false
  }

  function actualizar(partida: Partida, zona: Zona, mostrar: boolean) {
    cerrar()
    barra.hidden = !mostrar
    if (!mostrar || (anterior === partida.board && zona === paleta)) return
    anterior = partida.board
    paleta = zona
    const botones = objetivosActuales(partida).map((meta) => {
      const { nombre, titulo, trio, completo, posibles, progreso, pasos } = meta
      const b = document.createElement('button')
      b.classList.toggle('hecho', completo)
      b.classList.toggle('posible', posibles.length > 0)
      const estado = completo ? 'Completado' : posibles.length ? 'Disponible este turno' : 'Ampliar'
      const piezas = trio.map((k) => labels[k]).join(' + ')
      b.setAttribute('aria-label', [titulo, piezas, nombre, progreso + ' de ' + pasos.length, estado].join(' · '))
      b.setAttribute('aria-expanded', 'false')
      b.setAttribute('aria-controls', panel.id)
      const avance = partida.clasico
        ? ''
        : '<em>' + pasos.map((i) => '<i class="' + (partida.logros[i] ? 'ganado' : '') + '"></i>').join('') + '</em>'
      const insignia = completo
        ? icon('check')
        : posibles.length
          ? icon('star')
          : '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>'
      b.innerHTML = '<b>' + titulo + insignia + '</b><span>' + trio.map(imagen).join('') + '</span>' + avance
      b.onpointerenter = (e) => {
        if (e.pointerType !== 'mouse' || e.buttons || fijo) return
        clearTimeout(demora)
        demora = window.setTimeout(() => abrir(b, meta, false), actual ? 45 : 115)
      }
      b.onclick = () => {
        if (actual === b && fijo) cerrar()
        else abrir(b, meta, true)
      }
      return b
    })
    fila.replaceChildren(...botones)
  }

  el('cerrarTrio').innerHTML = icon('close')
  el('cerrarTrio').onclick = () => cerrar(true)
  barra.onpointerenter = () => clearTimeout(demora)
  barra.onpointerleave = () => {
    clearTimeout(demora)
    if (!fijo && actual) demora = window.setTimeout(() => cerrar(), 95)
  }
  // Un toque que cierra la ampliación no puede colocar ni confirmar la
  // ficha que queda debajo. Los demás controles siguen respondiendo.
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (barra.contains(e.target as Node)) return
      if (fijo && e.target === el('game')) e.stopPropagation()
      cerrar()
    },
    true,
  )
  document.addEventListener('focusin', (e) => {
    if (!barra.contains(e.target as Node)) cerrar()
  })
  window.addEventListener('blur', () => cerrar())
  return {
    actualizar,
    cerrar,
    get abierto() {
      return !!actual
    },
  }
}
