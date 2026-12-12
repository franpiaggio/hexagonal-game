# 09 · Dos Lagos

Cada Mapa arranca con el lago vacío. Elegí dónde crear la primera isla, cuántas costas querés y por dónde va a crecer el pueblo. Bariloche y San Martín de los Andes aportan referencias para los paisajes y las construcciones. Podés combinar ambos estilos en la misma partida.

## Cómo jugar

- Elegí Casas, Bosque, Cerro, Plaza o Muelle y tocá el agua. Los signos más sugieren posiciones. Podés colocar la primera ficha en cualquier Celda del área de juego y crear islas separadas. El límite es de 60 fichas sobre 217 Celdas posibles.
- Tocá una ficha para ver cómo quedaría al reemplazarla por la que elegiste. Confirmá con el tilde, cancelá con la cruz o usá el tacho para devolver esa Celda al agua. Podés quitar hasta la última ficha.
- Con Casas, tocá un techo para cambiar la altura entre uno y cuatro pisos. Tocá el suelo del barrio y usá el dado para variar el diseño. Cuando unís barrios, las construcciones se adaptan a las esquinas que comparten.
- Con Plaza, tocá la plaza y probá el dado para elegir entre una glorieta, una torre con reloj y una galería de troncos. Los muelles buscan un borde de agua libre. Un muelle que queda tierra adentro conserva su galpón y recupera la embarcación al volver a tener lugar.
- Girá e incliná la cámara con un dedo. Con dos dedos la desplazás o acercás. En la compu usá la rueda y Shift con arrastre. La casa acerca la vista a un barrio, las montañas vuelven a la costa y el Mapa encuadra las islas desde arriba. El ojo oculta los controles.
- Abrí las estrellas para crear una postal o ver tres desafíos opcionales. Cambiá la luz con el sol y alterná entre verano y otoño desde el menú.
- El navegador guarda la partida y su historial en el dispositivo. Menú → Nuevo mapa pide confirmación antes de borrar la partida actual. Los guardados de la versión con ciudades prearmadas quedan separados.

## Paisajes y arquitectura

El horizonte, las mallas y los colores se generan en código. Las casas mezclan piedra, madera y techos de chapa. La cordillera, los bosques de coihues y lengas, las playas y los barcos toman elementos del Nahuel Huapi y del Lácar. Las dos plazas con edificios se inspiran en el Centro Cívico y la antigua Intendencia del Parque Nacional Lanín.

Se usaron como referencias el [Centro Cívico en Turismo Bariloche](https://barilocheturismo.gob.ar/es/centro-civico), el [inventario de monumentos nacionales](https://www.argentina.gob.ar/capital-humano/cultura/monumentos/centro-civico-e-intendencia-de-parques-nacionales), el [circuito histórico municipal de San Martín](https://sanmartindelosandes.gob.ar/ciudad/) y el [folleto del Centro de Visitantes del Parque Nacional Lanín](https://www.pnlanin.com.ar/img/54_Folleto%20CENTRO%20DE%20VISITANTES.pdf).

## Código y verificación

- `partida.ts` y `encargos.ts` manejan las acciones y los desafíos sin Three.js. El guardado conserva la Semilla, las acciones y el cursor del historial. El ajuste de los toques usa coordenadas cúbicas sobre la grilla hexagonal.
- `arquitectura.ts` y `obras.ts` aprovechan las [reglas de WFC de la demo 08](../08-bahia/MANZANAS.md) con materiales y modelos locales. `civico.ts` y `lanin.ts` generan los dos edificios opcionales.
- `costa.ts` sigue los bordes del Terreno expuestos al agua. `amarres` reparte las Celdas libres entre los muelles. `muelle.ts` genera las mallas con su orientación final.
- `escena.ts` usa WebGL 2 con una alternativa por software. `horizonte.ts` genera los perfiles panorámicos. `lago.ts` refleja la escena y `postal.ts` encuadra la construcción y genera un JPEG local.
- Desde `game/`, ejecutá `pnpm test:lagos`, `pnpm test:wfc` y `pnpm build`. Para jugar en desarrollo usá `pnpm dev` y abrí `/demos/09-dos-lagos/`.
