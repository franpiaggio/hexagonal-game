# Qué cambia cuando llega un vecino

Una forma rápida de probarlo es abrir Bahía Austral, tocar el techo de la construcción larga a la izquierda del faro y usar la lupa. Alterná entre uno y dos pisos. Mirá tanto las dos mitades del edificio como el extremo de enfrente. Confirmá y deshacé para ver cómo se recupera la calle.

## La idea que tomamos de Townscaper

En [la conversación técnica con Oskar Stålberg en EPC 2021](https://www.youtube.com/watch?v=NOJYZYqY6_M) y en [el análisis de Tommy Thompson con el autor](https://www.gamedeveloper.com/game-platforms/how-townscaper-works-a-story-four-games-in-the-making) aparecen tres decisiones útiles para esta demo.

1. Separar los bloques que coloca el jugador de los módulos que se dibujan. La ocupación alrededor de un vértice determina qué piezas de esquina pueden encajar. En Townscaper intervienen una grilla irregular, Marching Cubes y Wave Function Collapse.
2. Al agregar o quitar un bloque, volver a evaluar la estructura que ya existía. Dos piezas que antes funcionaban separadas pueden admitir ahora una sola cubierta. Una unión que pierde su vecina necesita un remate nuevo.
3. Resolver primero la estructura y después agregar detalles que tengan sentido en ese lugar. Las configuraciones especiales deben poder repetirse para que el jugador las descubra.

La [descripción oficial](https://store.steampowered.com/app/1291340/Townscaper/) muestra el tipo de interacción que producen estas reglas. El [repositorio de Maxim Gumin](https://github.com/mxgmn/WaveFunctionCollapse) explica la observación y la propagación de restricciones. La adaptación de Bahía tiene su propia geometría, su propio catálogo de módulos y reglas para la grilla hexagonal del proyecto.

## Del plano de una plaza al frente de una calle

El solucionador previo en `src/shared/barrio.ts` ya generaba casas con restricciones de estilo. Se calculaban también los solares futuros. Al subir de nivel aparecían más viviendas y las anteriores mantenían su forma. Faltaba una decisión compartida entre solares de distintas Celdas.

En `manzana.ts`, cada plaza tiene seis sectores. Una esquina se identifica por las coordenadas enteras de las tres Celdas que podrían llegar a tocarla, ordenadas para que el resultado sea independiente del orden de inserción. La ocupación define las alternativas disponibles.

| Ocupación | Resolución |
| --- | --- |
| Un pueblo | Una casa mantiene su estilo individual. Un solar libre puede tener vegetación. |
| Dos pueblos | Las alas se orientan una hacia la otra y comparten altura, chapa y tipo de unión. Las dos mallas terminan en el mismo plano sin pared interior. |
| Tres pueblos | Las alas se orientan al vértice, a 120° entre sí. Comparten la altura y la cubierta. Una sola genera el cuerpo central octogonal. |
| Prado rodeado por seis pueblos | Al cerrarse el último lado aparece un jardín con glorieta. Es una regla de ocupación de la plaza. Al abrir un lado vuelve el prado. |

Cuando una calle tiene dos extremos de dos alas, el solucionador enlaza ambos. En automático deja una galería y una hilera, diferencia las chapas y limita el desnivel a dos plantas. Pedir un solo piso cierra la galería de ese extremo. Pedir dos o más la abre. El otro extremo puede cambiar para conservar el paso. Dos alturas elegidas explícitamente tienen prioridad sobre la alternancia automática. Una sola ala por esquina guarda el pedido, de modo que editar desde el otro lado transfiere el control de la unión.

`Wave` propaga los dominios en ambos sentidos, elige por entropía ponderada y retrocede si una elección deja un dominio vacío. Las variaciones de color se resuelven aparte para que cambiar la altura conserve la chapa. La escala de la simulación llega hasta el frente opuesto de la misma calle. La isla mantiene su grilla hexagonal y las alturas se expresan por edificio. No hay edición de vóxeles sueltos ni pisos suspendidos.

## Estabilidad y costo

- `isla.ts` conserva las decisiones del jugador. El crecimiento aportado por vecinos se retira al perderlos. Las ampliaciones manuales se mantienen. Una obra y sus consecuencias se deshacen juntas.
- Se recorren las plazas del Mapa para armar grupos independientes y se reutilizan los planos de estilo. Cada grupo vuelve a resolver sus restricciones con una Semilla local. Así, una decisión de otra calle no altera la secuencia aleatoria de esta.
- `obras.ts` conserva las mallas por Celda y sector. Si cambia su forma o altura se anima desde la altura visible y se actualiza la chimenea. La preferencia de movimiento reducido evita la transición. Confirmar una vista previa mantiene la malla y su animación.
- `hosteria.ts`, `edificar.ts` y `plaza.ts` generan la arquitectura y los detalles. La geometría de la cubierta se comprueba en los dos lados de la costura.
- `pnpm test:bahia` cubre la propagación entre alas, sus uniones geométricas, el cierre y la apertura de la manzana, la persistencia de partidas anteriores, la reversibilidad y la reutilización de mallas. `pnpm test:wfc` comprueba el solucionador y las restricciones de las casas.
