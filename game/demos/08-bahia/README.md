# 08 · Bahía Austral

Construcción libre en una isla patagónica. La primera partida usa la Semilla 161 y empieza con 17 fichas. Podés ampliar la isla hasta 60 Celdas y seguir reformando los pueblos. El paso del velero queda libre y el faro marca la parte de la costa que siempre tiene que seguir conectada.

## Cómo jugar

- Arrastrá con un dedo para girar e inclinar la cámara. Mové dos dedos juntos para desplazarla o separalos para acercarte. En compu, usá la rueda para el zoom y Shift más arrastre para desplazarte.
- Los tres botones centrales te llevan al muelle, a la vista inicial de la bahía y al Mapa. Con el ojo ocultás los controles. El botón de luz alterna entre atardecer, noche y día.
- Elegí Pueblo, Bosque, Cumbre o Prado y tocá un **+** o una ficha existente. Revisá el resultado con la lupa. El tilde confirma y la cruz cancela. Si la isla queda conectada, el tacho permite quitar una ficha.
- Tocá un techo para previsualizar un piso nuevo. Usá **−** y **+** para elegir entre uno y cuatro pisos. La lupa busca un costado despejado desde donde ver cómo se acomodan las alas contiguas. El tilde confirma todo el conjunto y la cruz vuelve a la altura anterior.
- Elegí Pueblo y tocá la plaza para ampliar una aldea, hasta tres niveles de desarrollo. El dado cambia el diseño y libera las alturas fijadas en esa Celda.
- Poné dos pueblos juntos para unir las casas de la misma calle. Tres pueblos que se tocan en una esquina forman un mirador y seis alrededor de un prado cierran un jardín. Probá abrir la manzana y volver a cerrarla.
- La flecha deshace la última obra junto con sus efectos sobre los vecinos. El menú permite rehacer, silenciar el ambiente o empezar otra isla. El navegador guarda la Semilla y el historial en este dispositivo.

## Implementación

- `isla.ts` calcula las obras y las aplica a una copia del Mapa para la vista previa. El historial de cada obra incluye el crecimiento de los vecinos. El guardado usa la clave `bahia-austral:1`. Lee las partidas anteriores y conserva su historial al pasarlas al formato 2.
- `camara.ts` usa una cámara en perspectiva. El gesto de dos dedos mantiene el punto de la escena bajo el centro del gesto. Una órbita manual cancela el viaje al encuadre elegido.
- [Cómo se reacomodan las casas](MANZANAS.md) explica las reglas, las fuentes y la adaptación del algoritmo a hexágonos.
- `escena.ts` arma las mallas en Three.js. `terreno.ts`, `puerto.ts` y `rocas.ts` generan las cumbres, el puerto y las orillas. Los pueblos reutilizan el solucionador de Wave Function Collapse de `src/shared` y las construcciones de la demo 06.
- `horizonte.ts` proyecta la cordillera según la orientación de la cámara. `lago.ts` combina su reflejo con una segunda pasada de las mallas reflejadas y anima pequeñas ondas. Con la cámara quieta se reutilizan los reflejos y las sombras.
- Si WebGL 2 no está disponible, `software.ts` dibuja las mismas mallas con perspectiva y búfer de profundidad. Durante el arrastre reduce la resolución y suspende el reflejo de la isla. Al soltar vuelve al detalle completo.

## Verificación

Desde `game/`, ejecutá `pnpm dev` y abrí `/demos/08-bahia/`. Las pruebas de `pnpm test:bahia` cubren expansión, conectividad, calles, vistas previas, historial, guardado, encuadre y zoom. Usá `pnpm test:wfc` para las reglas de las construcciones y `pnpm build` para compilar el sitio.
