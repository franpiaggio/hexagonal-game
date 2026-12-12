# 09 · Dos Lagos

Armá un Mapa desde cero en la Patagonia andina. Empezás con 24 turnos y la primera mano de Casas, Lago y Bosque. El fondo es una carta topográfica seca. Cada lago ocupa una Celda que elegís vos.

## Cómo jugar

- Elegí una de las tres fichas de la mano. Tocá un hueco o arrastrala hasta él. Los círculos con números muestran los puntos de esa jugada. El signo más indica una colocación básica de 10 puntos.
- Podés comparar otras fichas en el mismo hueco. El dado cambia el diseño de Casas y Plaza. Confirmá con el tilde o volvé a tocar la ficha en el Mapa. Se descartan las otras dos y recibís una mano nueva.
- Podés arrancar en cualquier Celda del área jugable. Después, cada ficha debe compartir al menos un borde con el Mapa. Plaza requiere Casas al lado y Muelle necesita un Lago vecino con lugar para su barco. La mano solo ofrece opciones que entran.
- Los barrios se reacomodan al compartir esquinas. Tocá un techo para ajustar la altura entre uno y cuatro pisos sin gastar turnos ni alterar el puntaje. Deshacer recupera el estado anterior completo, incluida la mano. Rehacer está en el menú.
- Girá con un dedo y mové o acercá con dos. En la compu usá la rueda y Shift con arrastre. Las teclas 1, 2 y 3 eligen una ficha. F vuelve a encuadrar el Mapa. Z deshace y Shift + Z rehace.
- La casa acerca la cámara al barrio. Las montañas muestran la cordillera. El ojo oculta los controles. El sol cambia la luz y el menú permite alternar verano y otoño.
- Tocá el puntaje para ver las reglas, el récord local o crear una postal. El navegador guarda la Semilla, las acciones y el cursor del historial en este dispositivo. El guardado del modo libre anterior queda separado.

## Puntos y turnos

Cada ficha da 10 puntos y cada borde con otra del mismo tipo suma 5 más. Si al colocarla se juntan tres fichas en un vértice, cada una de las siguientes combinaciones suma 20 puntos. La orientación y el orden son libres.

| Paisaje | Fichas |
| --- | --- |
| Parque | Bosque, Cerro y Lago |
| Centro | Casas, Casas y Plaza |
| Puerto | Casas, Muelle y Lago |

La primera vez que lográs cada clase de paisaje sumás otros 30 puntos y recuperás 2 turnos. Si completás dos Parques en una sola jugada, cobrás las dos esquinas y una sola bonificación de estreno. Por ejemplo, un primer Parque sin otros bordes iguales vale 10 + 20 + 30 = 60 puntos y da 2 turnos adicionales.

La partida termina al agotar los turnos. Si lográs los tres paisajes, llegás a colocar 30 fichas. Las estrellas se consiguen a los **450, 750 y 1.000 puntos**. Podés repetir la misma Semilla o pedir una partida nueva. En una revancha se repite el reparto de terrenos básicos y se adaptan las opciones de Plaza y Muelle a lo que construís.

## Implementación y pruebas

- `partida.ts` se ocupa del reparto, el Mapa, la asignación de lagos a los muelles y el historial. Cada par de manos cubre los cuatro terrenos básicos. `encargos.ts` calcula tanto la vista previa como el puntaje final de cada jugada. Ambos módulos funcionan sin Three.js.
- `agua.ts` une las superficies de las Celdas de lago. `costa.ts` genera la ribera entre el agua y la tierra. `muelle.ts` orienta cada barco hacia su lago. `lago.ts` compone el papel, las curvas de nivel y el fondo cordillerano.
- `arquitectura.ts` y `obras.ts` aprovechan las [reglas de WFC de la demo 08](../08-bahia/MANZANAS.md). Los modelos de plazas y las casas de piedra y madera se inspiran en Bariloche y San Martín de los Andes. Se usaron como referencias el [Centro Cívico en Turismo Bariloche](https://barilocheturismo.gob.ar/es/centro-civico), el [inventario de monumentos nacionales](https://www.argentina.gob.ar/capital-humano/cultura/monumentos/centro-civico-e-intendencia-de-parques-nacionales), el [circuito histórico municipal de San Martín](https://sanmartindelosandes.gob.ar/ciudad/) y el [folleto del Centro de Visitantes del Parque Nacional Lanín](https://www.pnlanin.com.ar/img/54_Folleto%20CENTRO%20DE%20VISITANTES.pdf).
- Desde `game/` ejecutá `pnpm test:lagos`, `pnpm test:wfc` y `pnpm build`. Para jugar en desarrollo usá `pnpm dev` y abrí `/demos/09-dos-lagos/`.

### Calibración

`node --experimental-strip-types scripts/lagos-balance.ts 500` simula 500 Semillas por perfil. El perfil casual optimiza la mitad de sus jugadas. El inmediato elige el mayor premio disponible. El estratégico también valora los turnos adicionales y las esquinas que puede completar después.

| Perfil simulado | Mediana de puntos | Tres estrellas |
| --- | ---: | ---: |
| Azar | 380 | 0 % |
| Casual | 745 | 0,2 % |
| Inmediato | 910 | 12,6 % |
| Estratégico | 1.020 | 64,2 % |

Son resultados de agentes de prueba. La dificultad para jugadores reales queda por medir.
