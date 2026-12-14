import { viajes as actuales, viajesAnteriores, porRuta, META } from './regiones.ts'
import { icon } from '../06-valle/iconos.ts'
import { camino, labels, paisajes, PREMIO, rutas, siguiente, TURNO_ESTRENO } from './encargos.ts'
import { tipoDe, vecinas, type Partida, type Pieza, type Zona } from './partida.ts'
import { giros } from './conexiones.ts'
import { formaTrio, PUNTOS_PEDIDO, VIGENCIA_PEDIDO } from './pedidos.ts'

// Un trío está al alcance si existe una jugada legal que lo completa en
// esta mano. Dos fichas iguales cuentan por separado (Casas, Casas, Plaza).
export function objetivosActuales(partida: Partida) {
  const { clasico, logros, mano, abiertos } = partida
  // Sólo probar giros en los huecos que ya tienen el par de vecinos
  // necesario. Las tres tarjetas comparten una sola lectura del borde.
  const borde = abiertos.map((c) => ({
    c,
    lados: vecinas(c).map((v) => tipoDe(partida.board.get(v)?.def)),
  }))
  return rutas.map((nombre, r) => {
    const indice = clasico ? r : siguiente(logros, r)
    const pasos = clasico ? [r] : camino(r)
    const progreso = pasos.filter((i) => logros[i]).length
    const completo = progreso === pasos.length
    const pedido = partida.pedidos.find((p) => p.ruta === r)
    const { trio, titulo } = pedido ?? paisajes[indice]
    const abre = pedido ? null : paisajes[indice].abre
    const posibles = mano.filter((k) => {
      if (completo && !pedido) return false
      if (!trio.some((t) => t === k)) return false
      const n = giros(partida.patron(k))
      return borde.some(({ c, lados }) => {
        if (!formaTrio(trio, k, lados)) return false
        for (let g = 0; g < n; g++) {
          const premio = partida.calcular(c, k, n === 1 ? undefined : g)
          if (pedido ? premio?.pedidos.includes(pedido) : premio?.esquinas.includes(indice)) return true
        }
        return false
      })
    })
    return { nombre, r, indice, titulo, trio, abre, pasos, progreso, completo, posibles, pedido }
  })
}

type Objetivo = ReturnType<typeof objetivosActuales>[number]

function pista(meta: Objetivo, actualizada: boolean) {
  const { completo, posibles, pasos, pedido, indice } = meta
  if (completo && !pedido) return pasos.length === 1 ? 'Trío completado' : 'Ruta completa'
  const accion = posibles.length
    ? 'Podés completarlo con ' + posibles.map((k) => labels[k]).join(' o ')
    : 'Juntá las tres fichas en una esquina'
  if (!actualizada) return accion
  const regla =
    !pedido && indice === 1
      ? 'Las dos calles de Casas deben llegar a la Plaza. Cerrá sin cortes.'
      : !pedido && indice === 2
        ? 'La calle de Casas debe llegar al Muelle. Cerrá sin cortes.'
        : 'Cerrá sin cortar caminos ni arroyos.'
  return accion + '. ' + regla
}

export function crearObjetivos(imagen: (k: Pieza) => string, detalle: (r: number) => void, localizar: (i: number) => void) {
  const el = (id: string) => document.getElementById(id)!
  const barra = el('objetivos')
  const fila = el('recetas')
  const panel = el('ampliado')
  let anterior: Partida | undefined
  let previo: Partida['board'] | undefined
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
    const { nombre, titulo, trio, abre, completo, posibles, progreso, pasos, r, pedido } = meta
    const clasico = pasos.length === 1
    b.setAttribute('aria-expanded', 'true')
    const ids = clasico ? [] : porRuta(r).filter((i) => anterior!.regiones[i].inicio)
    const viajes = anterior!.trazado ? actuales : viajesAnteriores
    const lista = el('viajesTrio')
    lista.replaceChildren(
      ...ids.map((i) => {
        const v = viajes[i],
          cantidad = anterior!.regiones[i].cantidad
        const b = document.createElement('button')
        b.className = 'verRegion'
        b.innerHTML =
          imagen(v.tipo) +
          '<span><b>' +
          v.titulo +
          ' · ' +
          cantidad +
          '/' +
          v.meta +
          (cantidad === v.meta ? ' ✓' : '') +
          '</b><small>' +
          v.texto +
          '</small></span>' +
          icon('fit')
        b.setAttribute('aria-label', 'Ver en el mapa · ' + v.titulo + ' · ' + cantidad + ' de ' + v.meta + '. ' + v.texto)
        b.onclick = () => {
          cerrar()
          localizar(i)
        }
        return b
      }),
    )
    panel.classList.toggle('conRegiones', ids.length > 0)
    const ampliar = completo && !pedido && ids.length > 0
    el('fichasTrio').hidden = ampliar
    el('pistaTrio').hidden = ampliar
    el('nombreTrio').textContent = ampliar ? nombre : titulo
    el('fichasTrio').innerHTML = trio.map((k) => '<div>' + imagen(k) + '<b>' + labels[k] + '</b></div>').join(icon('plus'))
    el('pistaTrio').textContent = pista(meta, anterior!.actualizada)
    el('pistaTrio').classList.toggle('posible', posibles.length > 0)
    if (pedido) {
      const p = anterior!
      const quedan = Math.min(p.restantes, VIGENCIA_PEDIDO - p.board.cells.size + pedido.desde)
      el('progresoTrio').textContent = 'Pedido · ' + (quedan === 1 ? 'Último turno' : quedan + ' turnos')
      el('premioTrio').textContent = '+' + PUNTOS_PEDIDO + ' pts · ✓ Sello de ' + nombre
    } else {
      el('progresoTrio').textContent = ampliar
        ? '✓ 3 tríos'
        : clasico
          ? 'Clásico'
          : nombre + ' · ' + progreso + ' de ' + pasos.length
      const turnos = anterior!.actualizada ? TURNO_ESTRENO : PREMIO
      const extra = '+' + turnos + (turnos === 1 ? ' turno' : ' turnos')
      el('premioTrio').textContent = ampliar
        ? '+' + META + ' por región'
        : completo
          ? '✓ ' + (clasico ? titulo : 'Sello de ' + nombre)
          : (clasico ? '' : (abre ? 'Abre ' + labels[abre] : 'Sello de ' + nombre) + ' · ') + extra
    }
    el('verRuta').textContent = clasico ? 'Ver tríos' : 'Ver ruta'
    el('verRuta').onclick = () => {
      cerrar(true)
      detalle(r)
    }
    panel.hidden = false
    panel.scrollTop = 0
  }

  function actualizar(partida: Partida, zona: Zona, mostrar: boolean) {
    cerrar()
    barra.hidden = !mostrar
    if (!mostrar || (previo === partida.board && zona === paleta)) return
    const viajes = partida.trazado ? actuales : viajesAnteriores
    anterior = partida
    previo = partida.board
    paleta = zona
    const botones = objetivosActuales(partida).map((meta) => {
      const { nombre, titulo, trio, posibles, progreso, pasos, r, pedido } = meta
      const completo = meta.completo && !pedido
      const b = document.createElement('button')
      b.classList.toggle('hecho', completo)
      b.classList.toggle('posible', posibles.length > 0)
      const quedan = pedido ? Math.min(partida.restantes, VIGENCIA_PEDIDO - partida.board.cells.size + pedido.desde) : 0
      if (pedido) {
        b.classList.add('pedido')
        if (quedan <= 2) b.classList.add('ultimo')
      }
      const estado = completo ? 'Completado' : posibles.length ? 'Disponible este turno' : 'Ampliar'
      const piezas = trio.map((k) => labels[k]).join(' + ')
      const ruta = pedido
        ? 'Sello de ' + nombre + ' ganado · ' + quedan + (quedan === 1 ? ' turno' : ' turnos')
        : nombre + ' · ' + progreso + ' de ' + pasos.length
      b.setAttribute('aria-label', [(pedido ? 'Pedido · ' : '') + titulo, piezas, ruta, estado].join(' · '))
      b.setAttribute('aria-expanded', 'false')
      b.setAttribute('aria-controls', panel.id)
      const avance = partida.clasico
        ? ''
        : '<em>' + pasos.map((i) => '<i class="' + (partida.logros[i] ? 'ganado' : '') + '"></i>').join('') + '</em>'
      const desplegar =
        '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>'
      const insignia = completo ? icon('check') : posibles.length ? icon('star') : desplegar
      const ids = partida.clasico ? [] : porRuta(r).filter((i) => partida.regiones[i].inicio)
      const pendiente = ids.find((i) => partida.regiones[i].cantidad < viajes[i].meta)
      if (completo && pendiente !== undefined) {
        const v = viajes[pendiente]
        b.classList.add('regional')
        const n = partida.regiones[pendiente].cantidad
        const barraRegional =
          '<em>' + Array.from({ length: v.meta }, (_, i) => '<i class="' + (i < n ? 'ganado' : '') + '"></i>').join('') + '</em>'
        b.innerHTML =
          '<b>' +
          v.titulo +
          desplegar +
          '</b><span>' +
          imagen(v.tipo) +
          '<strong>' +
          n +
          '/' +
          v.meta +
          '</strong></span>' +
          barraRegional
        b.setAttribute(
          'aria-label',
          nombre + ' · ' + v.titulo + ' · ' + partida.regiones[pendiente].cantidad + ' de ' + v.meta + ' · Ver regiones',
        )
      } else {
        const texto = pedido ? '<span class="nombrePedido">' + titulo + '</span>' : titulo
        const marca = pedido
          ? '<em aria-hidden="true">' +
            Array.from({ length: VIGENCIA_PEDIDO }, (_, i) => '<i class="' + (i < quedan ? 'ganado' : '') + '"></i>').join('') +
            '</em>'
          : avance
        b.innerHTML = '<b>' + texto + insignia + '</b><span>' + trio.map(imagen).join('') + '</span>' + marca
      }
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
