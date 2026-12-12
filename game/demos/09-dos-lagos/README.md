# 09 · Dos Lagos

Dos Mapas 3D para armar una postal propia. Cada uno tiene 18 Celdas, un edificio histórico protegido, un muelle y 17 lugares donde construir. Las vistas son composiciones en miniatura. Se acercaron las plazas al agua y se condensaron los perfiles de las montañas para que se lean en el teléfono.

## Cómo jugar

- Tocá el nombre de la ciudad para viajar. Los enlaces con `?lago=bariloche` o `?lago=lacar` abren directamente una de las dos partidas.
- Elegí Casas, Bosque, Plaza o Cerro. Tocá un signo más y confirmá con el tilde. Un signo dorado indica que esa jugada mejora el primer encargo pendiente y conserva las estrellas que ya tenés. La lupa acerca la obra y el tacho recupera el prado.
- Tocá un techo para cambiarlo entre uno y cuatro pisos. El dado cambia el diseño del barrio antes de confirmarlo. Las casas de barrios vecinos se reacomodan cuando cambian los lotes que comparten.
- Abrí las estrellas para ver los tres encargos. Cumplilos a la vez para poder guardar la postal. Podés seguir jugando o reiniciar ese pueblo para mejorar tu marca. No hay límite de tiempo.
- Con un dedo girás e inclinás la cámara. Con dos la desplazás o acercás. En la computadora usá la rueda y Shift con arrastre. La casa muestra el edificio histórico, las montañas vuelven a la costa y el mapa muestra el Terreno desde arriba. El ojo oculta los controles.
- Tocá el sol para alternar entre tarde, noche y día. La postal conserva esa luz. La partida se guarda en el navegador, con un historial y un récord por ciudad.

## Paisajes y arquitectura

**Bariloche** reúne una interpretación del Centro Cívico, la torre con sus cuatro relojes, los arcos, la costanera, un catamarán y bosques de verano junto al Nahuel Huapi. El perfil incluye el Catedral, el López y el teleférico del Otto. Los encargos piden unir dos barrios, lograr dos miradores de tres alas y rodear una plaza con cuatro barrios.

**San Martín de los Andes** combina la antigua Intendencia del Parque Nacional Lanín, su galería de troncos y jardín con la playa del Lácar, una lancha, kayaks y laderas de otoño. Conectá cinco bosques, armá una plaza costera junto a dos bosques y fijá tres o cuatro pisos en una casa de un barrio que toque un bosque y un cerro.

Las mallas, los colores y el horizonte se generan en código. Se usaron como referencias el [Centro Cívico en Turismo Bariloche](https://barilocheturismo.gob.ar/es/centro-civico), el [inventario de monumentos nacionales](https://www.argentina.gob.ar/capital-humano/cultura/monumentos/centro-civico-e-intendencia-de-parques-nacionales), el [circuito histórico municipal de San Martín](https://sanmartindelosandes.gob.ar/ciudad/) y el [folleto del Centro de Visitantes del Parque Nacional Lanín](https://www.pnlanin.com.ar/img/54_Folleto%20CENTRO%20DE%20VISITANTES.pdf).

## Código y verificación

- `partida.ts` y `encargos.ts` manejan las acciones, el progreso y la persistencia sin Three.js. El guardado registra las acciones, el cursor del historial y la ciudad. Las Semillas de los dos Mapas iniciales son fijas.
- `arquitectura.ts` y `obras.ts` aprovechan las [reglas de WFC de la demo 08](../08-bahia/MANZANAS.md) con materiales y modelos locales. La plaza de la mano usa la definición interna `soto` sin bordes de bosque.
- `civico.ts`, `lanin.ts`, `muelle.ts` y `costa.ts` modelan el frente de cada ciudad. `horizonte.ts` genera los perfiles panorámicos. `lago.ts` recibe el reflejo de la escena.
- `escena.ts` usa WebGL 2 con un renderizador por software como alternativa. `postal.ts` toma una segunda vista de las mallas construidas y genera un JPEG en el dispositivo.
- Desde `game/`, ejecutá `pnpm test:lagos`, `pnpm test:wfc` y `pnpm build`. Las pruebas de la demo incluyen soluciones de cinco obras en Bariloche y cuatro en San Martín. Para jugar en desarrollo, usá `pnpm dev` y abrí `/demos/09-dos-lagos/`.
