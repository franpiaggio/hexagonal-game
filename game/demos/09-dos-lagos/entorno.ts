import { variante } from '../../src/shared/variante.ts'
import type { Board, Placed } from '../05-juego/rules.ts'
import { nombreCerro } from './alturas.ts'
import { nombreBarrio, type Edificio } from './barrios.ts'
import { planCalles } from './calles.ts'
import { estilosLago, estilosPuerto } from './cuenca.ts'
import { labels } from './encargos.ts'
import { perfilBosque } from './flora.ts'
import { esBarrio, esSitio, id, tipoDe, vecinas, type Pieza } from './partida.ts'

const plazas = ['Glorieta', 'Centro cívico', 'Intendencia']
const perfiles = ['Volcán', 'Agujas', 'Dos cumbres', 'Glaciar', 'Filo', 'Pirámide']

export function describir(p: Placed, board: Board, casas: Edificio[], familia?: number) {
  const tipo = tipoDe(p.def)!
  const n = variante(p.def)
  if (tipo === 'bosque')
    return perfilBosque(p, board)
      .replace(/^Bosque (?:de )?/, '')
      .replace(/^./, (c) => c.toUpperCase())
  if (tipo === 'monte') return familia === undefined ? nombreCerro(p, board) : perfiles[familia]
  if (tipo === 'pueblo') return nombreBarrio(casas.filter((e) => id(e.cell) === id(p.cell)))
  if (tipo === 'lago') {
    const puerto = vecinas(p.cell).some((c) => board.get(c)?.def.kind === 'linde')
    return (puerto ? estilosPuerto : estilosLago)[n]
  }
  if (tipo === 'turbal') return ['Pozas', 'Hilos', 'Laguna'][n]
  if (tipo === 'soto') return plazas[n]
  return labels[tipo]
}

// Describir lo que se conecta sin convertir una decisión de diseño en
// una nueva regla del juego. El puntaje viene siempre de partida.calcular.
export function union(p: Placed, board: Board) {
  const tipo = tipoDe(p.def)!
  if (esBarrio(tipo)) {
    const { salidas, centro } = planCalles(p, board)
    const n = salidas.filter(Boolean).length
    if (!n) return ''
    if (n > 2) return 'Cruce'
    if (centro === 'adoquines') return 'Adoquines'
    return n === 2 ? 'Calle' : 'Acceso'
  }
  const n = vecinas(p.cell).filter((c) => board.get(c)?.def.kind === tipo).length
  if (!n) return ''
  if (tipo === 'monte') return 'Cordillera'
  if (tipo === 'lago') return n > 1 ? 'Cuenca' : 'Canal'
  return tipo === 'bosque' ? 'Arboleda' : ''
}

const urbano = (t: Pieza) => esBarrio(t) || esSitio(t) || t === 'soto' || t === 'linde'
// Acotar la previsualización a las uniones y hábitats que se ven afectados.
// La simulación de la jugada entera se hace al apoyar la ficha.
export function cambiaVecina(tipo: Pieza, otro: Pieza) {
  if (otro === 'lago' || otro === 'turbal' || otro === 'pradera' || tipo === 'pradera' || tipo === 'monte') return true
  if (otro === 'bosque' || otro === 'monte') return true
  if (esBarrio(otro)) return true
  return urbano(otro) && (urbano(tipo) || tipo === 'lago')
}
