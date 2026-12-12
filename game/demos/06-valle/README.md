# 06 · Valle Austral

Partís de un lago entre cumbres nevadas, dos bosques y tres pueblos conectados. Tenés **30 fichas** para ampliar el valle. Con buenos encajes y encargos cumplidos podés llegar a **60 turnos**.

El lago de fondo tiene tres encuadres ilustrados. El navegador elige la versión vertical, cuadrada o panorámica según la proporción de la pantalla. Mientras movés el Mapa, la cordillera queda fija y las hojas dibujan ondas al caer en el agua.

## Probar la demo

Desde la raíz del repo, con Node 22 y pnpm 10, ejecutá estos comandos.

```bash
cd game
pnpm install --frozen-lockfile
pnpm dev --host
```

Abrí `/demos/06-valle/` en el servidor de Vite o elegí **Valle Austral** en el [índice](../../index.html). Para probarla en un celular conectado a la misma red, usá la dirección de red que muestra Vite con esa misma ruta.

Para la primera jugada, arrastrá la ficha del medio, con un recodo de río, hasta el `+` dorado en la salida del río. Soltala para ver el resultado y confirmá con **✓**. Después elegí la ficha con una bahía y probala en el extremo nuevo. Al cerrar el curso hasta el lago completás la segunda etapa de Agua.

## Controles

En vertical, los encargos y la mano quedan abajo. En horizontal, los encargos quedan a la izquierda y la mano a la derecha. Cada ficha conserva su lugar mientras la tengas en la mano. Tocá un encargo para resaltar la zona y ver qué te falta. Si tocás un pueblo, aparece su pedido. Al tocar un bosque o un río, se marca su extensión. Desde el menú podés consultar **Cómo jugar**, silenciar el ambiente y los efectos o empezar otra partida.

| Acción | Celular | Escritorio |
| --- | --- | --- |
| Elegir ficha | Tocá una miniatura | Clic o `1`, `2`, `3` |
| Probar una posición | Arrastrá y soltá la ficha sobre el `+` o elegila y tocá el `+` | Arrastrá o hacé clic en el `+` |
| Siguiente giro posible | Tocá la flecha circular de la vista previa | `Q` y `E` para ambos sentidos, o clic derecho |
| Confirmar | **✓** | **✓** o `Enter` |
| Cancelar la vista previa | Botón de la cruz | `Esc` |
| Deshacer la última jugada | Flecha de deshacer | `Z` |
| Mover y acercar el mapa | Arrastrá con un dedo y separá o juntá dos dedos | Arrastrá y usá la rueda |
| Girar la cámara 60° | Menú → **Girar mapa** | Mismo menú |
| Volver a ver todo el mapa | Botón **Ver todo el mapa** | Mismo botón o `F` |

Cuando arrastrás una ficha, se levanta por encima del dedo y se acomoda al acercarla a una Celda disponible. Si la soltás lejos del borde o cancelás el gesto, recuperás la selección anterior. La partida solo avanza al confirmar.

El zoom sigue el punto entre los dedos. Al mover el Mapa, cambiar de ficha, colocar o deshacer, conservás el nivel de zoom. Si la vista previa queda fuera de pantalla, volvé a ella antes de confirmar. El botón de encuadre se ilumina cuando la vista previa o todas las posiciones posibles quedan fuera de la vista.

## Construcciones

Al previsualizar una ficha de pueblo, tocá el **dado** para probar otra variante sin gastar turnos. El giro, las conexiones y el premio se mantienen. Cuando confirmás se guarda el diseño. Al crecer, el pueblo incorpora lotes de ese mismo plano.

El [generador de barrios](../../src/shared/barrio.ts) busca espacio entre la plaza, el agua y las calles. Cada lote combina cinco decisiones ligadas entre sí. Son la forma del edificio, los pisos, el techo, el anexo y la paleta. Las casas vecinas comparten restricciones de altura, alas y fachadas. Solo una capilla admite campanario y solo una hostería llega a tres pisos.

[Wave Function Collapse](../../src/shared/wfc.ts) propaga las restricciones en ambos sentidos, resuelve la variable de menor entropía y retrocede ante una contradicción. La Semilla depende de la ficha y de la variante elegida. La costa se vuelve a comprobar después de fundir los bordes del Terreno con los vecinos.

## Cómo se juega

Cada `+` indica que la ficha elegida entra en esa Celda con al menos un giro. El dorado marca hasta dos Celdas con la mayor cantidad de coincidencias. En caso de empate se prefieren los encajes sin bordes naranjas. Al elegir una Celda, el juego propone el mejor giro por coincidencias y muestra los puntos y fichas que ganarías, incluidos los premios. Los giros repetidos o incompatibles se saltean. Si solo queda una orientación, la flecha se desactiva. Podés cambiar de posición, de giro o de ficha sin gastar un turno.

- **Verde** suma 10 puntos por borde coincidente. Un río también puede desembocar en un lago.
- **Naranja** permite apoyar la ficha sin sumar por ese borde. Pradera, bosque y montaña pueden tocarse.
- Las Celdas sin `+` quedan fuera de la selección. El agua y el camino tienen que continuar por bordes compatibles.

El agua se extiende desde otro borde de agua y los caminos desde otro camino. Una naciente puede empezar un río. Un pueblo o un mirador pueden abrir un camino. Para colocar un puente alcanza con conectar el camino o el río, siempre que todos los bordes en contacto sean compatibles.

Al confirmar gastás una ficha de la pila. La mano conserva las otras dos si todavía entran en algún lugar del mapa y se repone hasta tener tres, o menos si quedan pocas. El contador incluye las fichas de la mano.

### Encargos

Cada etapa cumplida suma **100 puntos y hasta 2 fichas**. Una misma jugada puede completar varias etapas.

| Encargo | Etapa 1 | Etapa 2 | Etapa 3 |
| --- | --- | --- | --- |
| Bosque | Unir 7 fichas por bordes de bosque | Llegar a 10 en un solo bosque | Llegar a 14 |
| Agua | Agregar una ficha de río o lago | Cerrar una cuenca | Cerrar dos cuencas en total |
| Pueblos | Tener 4 pueblos conectados | Llegar a 6 | Llegar a 8 |

Una cuenca se cierra cuando la naciente llega al lago y ningún brazo del río queda abierto. Un pueblo cuenta si está unido por camino a otro pueblo o a un mirador. Dos pueblos vecinos que comparten tierra o camino forman un barrio y cuentan como conectados.

### Otros premios

| Jugada | Puntos extra | Fichas extra |
| --- | ---: | ---: |
| Encaje perfecto de la ficha nueva con cuatro o más vecinas | 30 | 1 |
| Cerrar un anillo de seis coincidencias alrededor de una ficha anterior | 60 | 1 |
| Cada grupo de cuatro fichas que suma un bosque | 20 | 1 |
| Conectar por primera vez un pueblo o mirador con otro destino | 20 | 1 por destino nuevo |
| Hacer crecer un pueblo al cumplir su pedido de agua, leña, pasto o camino | 40 | 2 por crecimiento |
| Cerrar una cuenca | 40 | 2 |

Los premios se suman. Podés ganar hasta 30 fichas extra en toda la partida. Cuando alcanzás ese límite seguís sumando puntos. La partida continúa después de la novena etapa y termina al agotarse la pila. Elegí **Recorrer el valle** para ver cómo quedó el mapa.

## Guardado

El navegador guarda la partida al cambiar de ficha, colocar, deshacer o reiniciar. Al volver, recuperás la mano y el historial de jugadas. La posición de la cámara y las vistas previas sin confirmar son temporales. **Nueva partida** reemplaza la partida guardada y conserva el récord.

Se usa `localStorage` del mismo navegador y origen. Si está bloqueado, podés jugar durante la sesión. La partida se reconstruye con la Semilla, las jugadas válidas y el orden de la mano.

## Implementación y pruebas

La demo reutiliza el [tablero y las reglas de la 05](../05-juego/rules.ts) y la [generación de Terreno](../05-juego/terrain.ts). Los cambios de esta versión viven en `game/demos/06-valle/`.

| Archivo | Responsabilidad |
| --- | --- |
| [mapa.ts](mapa.ts) y [partida.ts](partida.ts) | Mapa inicial, reparto, encargos, puntaje, vista previa y guardado. La lógica de la partida funciona sin Three.js. |
| [arrastre.ts](arrastre.ts) y [encaje.ts](encaje.ts) | Arrastre desde la mano, sugerencias y próximos giros válidos. |
| [gestos.ts](gestos.ts) | Distingue toques, arrastres y pellizcos. Calcula el desplazamiento y el zoom una vez por cuadro. |
| [index.html](index.html) y [orillas/](orillas/) | Tres ilustraciones WebP de la cordillera. El elemento `picture` selecciona la que corresponde a la pantalla. |
| [cordillera.ts](cordillera.ts) y [fondo.ts](fondo.ts) | Ajustan el encuadre y ubican los destellos del lago, las hojas y sus ondas en una capa de Canvas 2D. Las animaciones se desactivan con movimiento reducido. |
| [brisa.ts](brisa.ts) | Humo de las chimeneas, luces del bosque y destellos al colocar fichas. Respeta la preferencia de movimiento reducido. |
| [main.ts](main.ts) y [style.css](style.css) | Teclado, mano, encargos y distribución de controles según la orientación. |
| [vista.ts](vista.ts) y [software.ts](software.ts) | Cámara ortográfica, selección y miniaturas. Si el navegador no ofrece WebGL 2, la CPU dibuja las mismas mallas en Canvas 2D y la imagen queda estática entre interacciones. |
| [paisaje.ts](paisaje.ts), [vegetacion.ts](vegetacion.ts) y [pueblos.ts](pueblos.ts) | Relieve, nieve, costas, pehuenes, lengas, lupinos, cabañas, muelles, puentes y miradores. En WebGL 2 el agua tiene reflejos animados. |
| [sonido.ts](sonido.ts) | Oleaje, trinos, madera y cuerdas generados con Web Audio a partir de la primera interacción. Al ocultar la pestaña se suspende el audio. |

Desde `game/`, ejecutá las [pruebas de Valle Austral](../../scripts/valle.test.ts), las reglas compartidas y la compilación de todas las demos.

```bash
pnpm test:valle
pnpm test:wfc
pnpm test:juego
pnpm build
```
