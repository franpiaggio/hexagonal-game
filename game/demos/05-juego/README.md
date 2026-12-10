# 05 · Juego de fichas

Juego de colocación de fichas. Cada turno se ofrecen tres fichas: elegís una, la girás y la apoyás. Las otras dos se descartan. El número de abajo a la derecha son las fichas que te quedan por apoyar: cada ficha apoyada resta una y las recompensas suman. La partida termina cuando llega a cero o cuando cumplís los tres objetivos del mapa.

El paisaje usa la estética de la [demo 01](../01-patagonia-generador/README.md), sin tilt-shift: terreno continuo entre fichas, agua con orilla y reflejos, bloque de tierra estratificado, AO y la luz de sus climas.

```bash
cd game
pnpm dev            # abrir /demos/05-juego/
pnpm test:juego     # reglas
```

## Controles

| Acción | Efecto |
| --- | --- |
| Click en una ficha de la mano, `1` `2` `3` | Elegirla (otro click la suelta) |
| `Q` / `E`, click derecho | Girar la ficha elegida |
| Click en un hueco | Apoyarla |
| Arrastrar / arrastrar con botón derecho | Mover / girar la vista |
| Rueda | Zoom |

## Reglas

**Bordes.** Cada borde es pradera, bosque, montaña, lago, río o camino.

- Pradera, bosque y montaña pueden quedar enfrentados con cualquier tierra; no coincidir no da nada.
- El agua sigue en agua: un borde de lago o de río solo puede dar a lago o río (el río desemboca en el lago). El camino solo sigue en camino. Así no quedan lagunas cortadas por una pradera ni caminos que terminan en el campo.
- El agua y los caminos crecen desde lo que ya hay: una ficha con agua tiene que tocar agua (solo una naciente empieza un río nuevo) y una ficha con camino tiene que tocar un camino (solo un pueblo o un mirador empiezan uno).
- **Encaje perfecto:** al menos cuatro vecinos y todos coinciden: +1 ficha.

**La mano.** Las tres fichas siempre entran en algún lado. Si hay agua o un camino que sale del tablero sin terminar, la primera ficha puede seguirlo. Si un lago queda abierto, la segunda puede cerrarlo: recibe el lago sin abrir más lago (un río sí puede salir). Para eso están las fichas con un solo borde de lago. Primero van los huecos rodeados de fichas: si la mezcla del mapa no tiene nada que entre, se ofrece la ficha de lago que lo llena (`lago`, `lago5`, `lago4`…), aunque el mapa no la reparta.

**Ríos.** Un río nace en una ficha de naciente y tiene que llegar a un lago sin dejar extremos abiertos. Al cerrarse el recorrido: +2 fichas.

**Pueblos.** Cada pueblo pide algo con un ícono sobre el mapa: agua cerca, leña (dos fichas de bosque vecinas), pasto (tres bordes de pradera mirándolo) o un camino a otro pueblo o mirador. Cuando lo consigue crece un nivel (aparecen casas), da +2 fichas y pide otra cosa. Llega a nivel 3. Las casas se paran al costado de los caminos y alrededor de la plaza, de frente a la calle.

**Barrios.** Dos pueblos pegados forman un barrio: una calle une sus plazas por el borde que comparten (si es tierra o camino; el agua los separa). Cuentan como unidos por camino, para el pedido de camino de cada pueblo y para los objetivos de unir pueblos.

**Bosques.** Las fichas de bosque se unen cuando dos bordes de bosque quedan enfrentados, y el bosque sigue de una ficha a la otra. Cada vez que un bosque suma cuatro fichas más: +1 ficha.

**Caminos.** Unir pueblos y miradores: cada destino que queda unido a otro da +1 ficha. Donde un camino cruza un río hay una ficha de puente.

**Automático.** La cuarta opción del menú juega sola, mapa tras mapa, para mostrar cómo se arma uno: elige la ficha que sigue lo que hay (más bordes que coinciden) y, entre las mejores, la que avanza los objetivos o gana fichas. Mientras juega no se puede tocar la mano; la vista sí se mueve.

**Mapas.** Cada mapa trae fichas iniciales, su mezcla de fichas, la cantidad de turnos y tres objetivos. La mezcla y los turnos están medidos con una simulación de partidas: jugando hacia los objetivos se consiguen dos o tres estrellas, y jugando al azar, menos de una en promedio. Cada objetivo cumplido es una estrella; la mejor marca se guarda en el navegador.

| Mapa | Luz | Objetivos |
| --- | --- | --- |
| Mapa 1 | Día | Pueblo a nivel 2 · un bosque de 5 fichas · cerrar un río de la naciente al lago |
| Mapa 2 | Otoño | Un bosque de 8 fichas · unir 2 pueblos · cerrar un río de la naciente al lago |
| Mapa 3 | Atardecer | Un bosque de 6 fichas · pueblo a nivel 3 · unir el pueblo al mirador |

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `rules.ts` | Catálogo de fichas, bordes, tablero, ríos, bosques, caminos, pueblos y objetivos. Sin three.js. |
| `maps.ts` | Los tres mapas. |
| `terrain.ts` | Cada ficha se convierte en formas (costas, ríos, caminos, picos, sectores de bosque) en su propio marco, con ruido propio: la ficha se ve igual en la mano, en la vista previa y en el tablero. Solo una franja fina del borde se funde con las vecinas para que el paisaje siga. El lago es un campo suave: cada borde vale agua o tierra, cada esquina el promedio de sus dos bordes y el centro se inclina hacia el lado que domina, con un empujón propio de cada ficha; la costa es donde el campo cruza cero. Así dos fichas coinciden a lo largo del borde que comparten y no quedan cuellos ni globitos; un solo borde de lago abre una bahía. Las costas se funden en una franja más ancha que el resto, para que la orilla de una ficha doble hacia la de la siguiente. Los ríos toman el cauce más cercano y, al llegar a un lago, se abren hacia él. Ríos y caminos serpentean con el ruido de la ficha (quietos en los bordes, donde los retoma la vecina) y las plazas tienen borde irregular. La orilla alterna playas largas y barrancas cortas con piedras. |
| `kit.ts` | Separa la ficha de bosque del kit (`assets/patagonia/bosque.glb`) en árboles sueltos: coníferas y lengas. |
| `flora.ts` | Rocas, mirador y puente procedurales. |
| `village.ts` | Las cinco casas de `models/casas_5`, fusionadas por color (adaptado de la demo 01). |
| `world.ts` | Mallas de cada ficha y sus props, ubicados desde la ficha misma. Al apoyar una ficha se reconstruyen sus vecinas para fundir los bordes. |
| `materials.ts`, `moods.ts` | Materiales TSL y climas, adaptados de la demo 01. |
| `main.ts` | Render, cámara, mano de tres fichas, vista previa, recompensas e interfaz. |
| `icons.ts` | Íconos de la interfaz. |

Pruebas: [`scripts/juego-rules.test.ts`](../../scripts/juego-rules.test.ts).
