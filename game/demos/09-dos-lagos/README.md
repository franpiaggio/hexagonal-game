# 09 · Dos Lagos

Armá un Mapa desde cero en la Patagonia andina. Empezás con 24 turnos y una mano de Casas, Lago y Bosque. Sobre el papel de la carta topográfica, vos elegís dónde empieza cada lago.

## Cómo jugar

1. Elegí una de las tres fichas. Tocá un hueco o arrastrala hasta él. Podés empezar en cualquier Celda del área jugable. Después, cada ficha debe compartir al menos un borde con el Mapa.
2. Compará otras fichas en el mismo hueco. Los números indican cuánto sumarías y el signo más indica una jugada básica de 10 puntos. Antes de confirmar, usá el dado para probar variantes del barrio, la Plaza, el Bosque, el Lago o el Cerro. Los vecinos se adaptan en la vista previa.
3. Confirmá con el tilde o volvé a tocar la ficha en el Mapa. Se descartan las otras dos y recibís tres opciones nuevas, todas con lugar para jugar.
4. Buscá que las tres fichas de un objetivo se toquen en **una misma esquina**. El orden y la orientación son libres. Pasá el mouse por el objetivo o tocalo para ver las fichas en grande, sus nombres y el premio. En dorado aparecen los tríos que podés completar este turno. Si terminaste la ruta, la tarjeta muestra el progreso de la región pendiente. Cuando terminás todo aparece un tilde. Tocá **Ver ruta** para ver todos sus pasos.

**Para guiar el paisaje**, apoyá una ficha básica en Travesía. La flecha recorre seis orientaciones y una opción sin borde mixto. Los puntos del borde marcan hacia dónde se orientan las cabañas, la ladera, la caleta o los dos brazos del arroyo. El juego sugiere una orientación según los vecinos. El tilde confirma la elección. Podés deshacer la jugada para volver a orientar la ficha.

**Para armar una cordillera**, poné un Cerro junto a otro. Se levanta un paso entre los dos. Probá doblar el cordón, unir dos tramos o abrir una bifurcación. Con el dado podés elegir entre seis perfiles, desde un cono volcánico hasta un filo dentado. Las barras alternan entre altura automática, baja, media y alta. La altura que elegiste se mantiene al cambiar de perfil. Cada borde entre Cerros suma los mismos 5 puntos que cualquier unión del mismo tipo.

La Plaza necesita un barrio vecino (Casas, Refugio, Mercado u Hostería). El Muelle requiere un Lago al lado con lugar para su barco. El Faro también necesita un Lago vecino, aunque ya tenga barco.

## Travesía y Clásico

**Travesía** es el modo inicial. Podés avanzar por Cordillera, Pueblo y Costa en paralelo. En cada ruta, los dos primeros tríos desbloquean fichas para esa partida. El tercero te da un sello permanente.

| Ruta | Paisaje | Fichas en una esquina | Desbloqueo |
| --- | --- | --- | --- |
| Cordillera | Parque | Bosque, Cerro y Lago | Refugio |
| Cordillera | Sendero | Bosque, Cerro y Refugio | Termas |
| Cordillera | Manantial | Refugio, Cerro y Termas | Sello de Cordillera |
| Pueblo | Centro | Casas, Casas y Plaza | Mercado |
| Pueblo | Feria | Casas, Plaza y Mercado | Chacra |
| Pueblo | Cosecha | Casas, Mercado y Chacra | Sello de Pueblo |
| Costa | Puerto | Casas, Muelle y Lago | Hostería |
| Costa | Costanera | Hostería, Muelle y Lago | Faro |
| Costa | Bahía | Hostería, Faro y Lago | Sello de Costa |

Las fichas recién desbloqueadas tienen prioridad en la próxima mano. Pueden aparecer hasta dos juntas, dejando lugar para un terreno básico. Si el Faro queda sin costa libre, espera hasta que haya un hueco junto al agua. Las fichas desbloqueadas pueden volver a salir aunque las descartes.

**Probá encadenar la ruta de Cordillera.** Armá un Parque y dejá libre el otro extremo del borde entre Bosque y Cerro. Poné ahí el Refugio para completar Sendero. Del otro lado del borde entre Refugio y Cerro, colocá las Termas para cerrar Manantial. Con cinco fichas podés ganar el primer sello.

**Reuní los tres sellos para habilitar Invierno** en el menú. Podés ganarlos en partidas distintas. El navegador los conserva en este dispositivo aunque deshagas una jugada o empieces de nuevo. Cambiar de estación solo modifica el paisaje.

En **Clásico** jugás con las seis fichas originales y tres objetivos, Parque, Centro y Puerto. Los tríos otorgan puntos y turnos sin abrir fichas ni sellos. Podés cambiar de modo en el menú. Cada uno guarda su partida y su récord por separado. Las partidas anteriores de tres fichas siguen en Clásico. Travesía reconstruye las regiones de guardados v4, conserva el puntaje previo y guarda los nuevos giros en v5. Las estrellas se calculan con los umbrales actuales.

## Regiones de Travesía

Al completar uno de estos tríos, las fichas que ya pusiste cuentan. Abrí la tarjeta de la ruta y tocá el nombre de la región para ver su contorno. Si una jugada estrena el mismo trío en dos esquinas, el juego elige la región más avanzada, después la más grande y, si siguen empatadas, la más antigua.

| Trío que la activa | Región | Qué cuenta |
| --- | --- | --- |
| Parque | Bosque | Llegá a 5 fichas de Bosque conectadas con el Parque. |
| Sendero | Cordillera | Extendé la cadena del Sendero hasta 4 Cerros. |
| Centro | Pueblo | Conectá 8 fichas de Casas con el Centro. Plaza, Muelle, Mercado, Hostería y Refugio conectan calles. Solo cuentan las fichas de Casas. |
| Puerto | Gran lago | Extendé el agua del Puerto hasta 6 Lagos. |
| Costanera | Dos orillas | Poné dos fichas de Casas en la costa del mismo lago de Costanera, a una distancia de al menos 3 pasos entre ellas. |

[Probá Dos orillas](https://dos-lagos-patagonia.fpiaggio.chatgpt.site/?desafio=dos-orillas) para jugar desde el turno 31. En desarrollo, agregá `?desafio=dos-orillas` al enlace de la demo. La partida temporal se reconstruye a partir de 30 jugadas de la Semilla 1. Podés deshacerlas, jugar hasta el final o volver a tu partida desde el menú. Recargar reinicia el desafío. Tu Mapa, los sellos y el récord se conservan por separado.

## Puntos y turnos

- Cada ficha suma **10 puntos** y cada borde con otra del mismo tipo suma **5**.
- Cada esquina que completa un trío suma **20 puntos**, incluso si ya hiciste ese paisaje.
- La primera vez que completás cada paisaje en la partida ganás **30 puntos más y 2 turnos**. Si cerrás dos Parques de una vez, cobrás las dos esquinas y un solo premio de estreno.

En Travesía también sumás por las conexiones.

- **+20** cuando crece tu mayor grupo de Bosques, Cerros o Lagos hasta alcanzar 5, 4 o 6 fichas, respectivamente. También cuando avanzás hacia una región activa sin completarla. Se cobra una vez por jugada.
- **+25** si unís dos o más grupos antes separados del mismo paisaje o dos redes con Casas. Tocar dos bordes de un mismo grupo cuenta como una sola conexión para este premio.
- **+5** por cada encaje de arroyos o de una caleta con un arroyo o cabañas. Una ladera orientada al bosque es una elección visual.
- **+50** por cada región completada. Los tríos siguen siendo la única fuente de turnos adicionales.

Un primer Parque sin bordes iguales ni encajes vale 10 + 20 + 30 = 60 puntos y da 2 turnos adicionales. La partida termina cuando agotás los turnos. Para llegar al máximo, completá todos los paisajes del modo al menos una vez.

| Modo | Paisajes | Turnos | 1 estrella | 2 estrellas | 3 estrellas |
| --- | ---: | ---: | ---: | ---: | ---: |
| Travesía | 9 | 24 a 42 | 450 | 1.000 | 1.750 |
| Clásico | 3 | 24 a 30 | 450 | 750 | 1.000 |

## Controles y guardado

- En la compu, pasá el mouse por las fichas de la mano para verlas girar. Sobre un hueco, ves cómo quedaría la ficha elegida, cuántos puntos sumarías y si ganarías turnos. Sobre una ficha colocada, ves su nombre. Si tiene árboles, una brisa mueve las copas.
- El primer clic deja la ficha apoyada para compararla con las otras dos. Confirmá con otro clic en el mismo lugar o con el tilde. Esc cancela la prueba. Si activaste la opción de reducir movimiento en tu dispositivo, podés consultar las mismas vistas sin el giro ni el rebote.
- En Travesía, G y Shift + G giran la ficha en ambos sentidos antes de colocarla. La orientación elegida se guarda. Cambiar el diseño con el dado conserva las conexiones.
- Tocá el suelo de una ficha colocada para probar otro diseño. El dado recorre las alternativas. En la compu, R avanza, Shift + R retrocede y H cambia la altura de los cerros. Aceptá con el tilde o cancelá con la cruz. Este cambio queda en el historial y conserva el puntaje, los turnos y las tres fichas de la mano.
- Tocá un techo para ajustar la altura entre uno y cuatro pisos sin gastar turnos ni alterar el puntaje. Deshacer recupera la mano y el Mapa anteriores. Rehacer está en el menú.
- Girá con un dedo y mové o acercá con dos. En la compu usá la rueda y Shift con arrastre. Las teclas 1, 2 y 3 eligen una ficha. F vuelve a encuadrar el Mapa. Z deshace y Shift + Z rehace.
- En las vistas de Mapa y Cordillera, girar e inclinar mantiene a la vista los lugares válidos. Si un cerro o un techo queda delante, tocá directamente el marcador. Cuando se juntan varios, una línea une cada marcador desplazado con su Celda.
- Si te acercás y quedan opciones fuera de vista, el botón de Mapa muestra cuántas. Tocá ese botón para volver a verlas todas.
- La casa acerca la cámara al barrio. Las montañas muestran la cordillera. El ojo oculta los controles. El sol cambia la luz. En el menú podés elegir Verano, Otoño o, con los tres sellos, Invierno.
- Tocá el puntaje para ver el récord local o crear una postal. El navegador guarda la Semilla, las acciones y el cursor del historial. Al terminar podés repetir la misma Semilla o pedir una partida nueva.

## Cómo se adapta el paisaje

Probá empezar con una **casa aislada** y acercale otra ficha de Casas. Las fachadas se alinean con la calle nueva. Acercá un Bosque a la costa y fijate cómo cambia la vegetación de esa orilla. Si alargás la cordillera hasta el Lago, los pasos cercanos al agua tienden a bajar.

Cada jugada define el tipo de ficha, su orientación y su ubicación. El dado elige una preferencia visual. A partir de ahí, [Wave](../../src/shared/wfc.ts) elimina opciones incompatibles, propaga las restricciones entre vecinos y usa la Semilla para elegir entre las que quedan. Cada borde se resuelve con el mismo orden de sus extremos, sin importar desde cuál de las dos Celdas se lo consulta. Para probar una jugada se usa una copia del Mapa. Cancelar restaura el anterior.

| Sistema | Lo que podés variar | Lo que resuelve el entorno |
| --- | --- | --- |
| [Viviendas](viviendas.ts) | De una a tres casas aisladas, la composición del barrio y los pisos | Nueve modelos, seis anexos y cinco pinturas con restricciones entre fachadas. Una cabaña junto al Bosque, una alpina hacia el Cerro o un almacén en la Plaza. Los pisos elegidos a mano conservan su solar. |
| [Calles](calles.ts) | El diseño de Casas, Mercado, Refugio y Hostería | La primera decisión compartida fija ancho y material de la calle. Otra combina centro, vereda y luces. Los tramos de ripio, adoquines o tablones continúan hasta la Plaza y el Muelle. |
| [Bosques](flora.ts) | Mixto, coihual, cipresal, lengal, ñirantal o pehuenal | Los rodales comparten especies en el borde. El arrayán aparece en las costas, el notro suma color y la caña colihue acompaña a los coihues. El porte baja cerca del límite del bosque. |
| [Cerros](alturas.ts) | Seis siluetas, tres alturas y una opción automática | Altura de la cumbre, nieve y lomas entre pasos compartidos. En una bifurcación se conservan valles de salida. |
| [Lagos](cuenca.ts) | Abierto, glaciar, peñascos o islotes | Ancho de los canales, cabos, vegetación y playas. El centro queda libre cerca de un Muelle. Ahí las últimas dos variantes se distinguen por el color del agua. Los canales siguen abiertos al sumar un tercer Lago. |

[Mixtas](mixtas.ts) sugiere la orientación sin cambiar los lugares válidos. [Arroyos](arroyos.ts) comparte las bocas de las fichas de Bosque y hace bajar el agua hasta el Lago. Un extremo seco termina en una vertiente. Los árboles se apartan del cauce. Entre dos Bosques, las especies y los claros se ajustan al conjunto de la región. En las Casas, el borde elegido reserva un patio que mira hacia el paisaje. Una ladera orientada acentúa el faldeo sin cortar el paso entre dos Cerros.

[Barrios](barrios.ts) coordina las medianeras y cubiertas con las reglas de la [demo 08](../08-bahia/MANZANAS.md). [Parajes](parajes.ts) mantiene los pasos y cercos de Termas, Chacras y Faros. [Maqueta](maqueta.ts) integra el relieve, los lotes ocupados y el agua. [Escena](escena.ts) actualiza la vista previa y [Movimiento](movimiento.ts) anima el asentamiento y las copas de los árboles.

Para las formas y hábitats se usaron el [catálogo de casas](../../../docs/07-casas-exportables.md), la [investigación de vegetación de San Martín y Bariloche](../../../docs/investigacion-vegetacion/00-contexto-sma-bariloche.md) y el [contraste de portes y hábitats](../../../docs/investigacion-vegetacion/14-contraste-portes-y-habitat.md). Para separar las reglas de juego de las restricciones locales se consultaron las [notas del repo](../../../.wayfinder/research/0004-algoritmos-generacion-mapas.md), la [implementación de Maxim Gumin](https://github.com/mxgmn/WaveFunctionCollapse) y los [ejemplos de Boris the Brave](https://www.boristhebrave.com/2020/02/08/wave-function-collapse-tips-and-tricks/).

Las plazas y las casas de piedra y madera se inspiran en Bariloche y San Martín de los Andes. Se usaron como referencias el [Centro Cívico en Turismo Bariloche](https://barilocheturismo.gob.ar/es/centro-civico), el [inventario de monumentos nacionales](https://www.argentina.gob.ar/capital-humano/cultura/monumentos/centro-civico-e-intendencia-de-parques-nacionales), el [circuito histórico municipal de San Martín](https://sanmartindelosandes.gob.ar/ciudad/) y el [folleto del Centro de Visitantes del Parque Nacional Lanín](https://www.pnlanin.com.ar/img/54_Folleto%20CENTRO%20DE%20VISITANTES.pdf).

## Pruebas y calibración

`partida.ts` se ocupa del reparto, el Mapa, la asignación de lagos a los muelles y el historial. `encargos.ts` define las rutas y calcula la vista previa y el puntaje final de cada jugada. [Regiones](regiones.ts) calcula los grupos conexos, las fusiones y los cinco objetivos a partir del Mapa de cada turno. Las reglas funcionan sin Three.js.

Desde `game/` ejecutá `pnpm test:lagos`, `pnpm test:wfc` y `pnpm build`. Para jugar en desarrollo usá `pnpm dev` y abrí `/demos/09-dos-lagos/`.

### Jugabilidad

Con `pnpm test:jugabilidad 500` se simularon 3.000 partidas. Se probaron las mismas 500 Semillas para tres perfiles en cada modo. Cada partida se repitió con cambios de diseño y sin ellos. En 101.746 turnos y 31.844 ediciones, ninguna mano quedó bloqueada y las ediciones conservaron los premios, el reparto y la progresión. Se comprobaron también las pistas de los objetivos, deshacer y rehacer.

| Perfil en Travesía | Mediana de puntos | Tríos distintos sobre 9 | Completó los 9 | Regiones sobre 5 | Completó las 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Casual | 1.170 | 6,03 | 7,4 % | 1,37 | 0 % |
| Constructor | 1.545 | 6,63 | 25,8 % | 3,33 | 19,8 % |
| Objetivos | 1.905 | 8,84 | 93,4 % | 3,15 | 5,2 % |

El casual elige la jugada que más suma la mitad de las veces. El constructor busca formar al menos una pareja contigua de cada tipo básico. El perfil de objetivos prioriza estrenar tríos y prepara esquinas. Los tres utilizan la orientación sugerida.

Con el perfil de objetivos, el porcentaje de partidas que terminó con al menos tres Cerros conectados pasó de 1,2 % en la versión `36631c3` a 74,2 %. Para Lagos pasó de 2,8 % a 80 % y para Bosques de 2,8 % a 80,4 %. El promedio de tríos distintos pasó de 8,85 a 8,84. Completar los nueve pasó de 95,4 % a 93,4 %. Estos resultados miden estrategias programadas. La dificultad percibida por personas queda por medir.

En [las pruebas de regiones](../../scripts/regiones.test.ts) hay dos recorridos reproducibles. Con la Semilla 146 se pueden completar los nueve tríos y las cinco regiones en 31 jugadas. En Dos orillas, el Lago central suma 175 puntos al fusionar dos grupos, recibir el arroyo y completar dos regiones a la vez.

### Continuidad del paisaje

Para comprobar las capas de WFC, ejecutá `node --experimental-strip-types scripts/lagos-entornos.mjs urbano 125` y repetí con `mixto`, `paisaje` y `montana`. Estas 500 partidas adicionales recorrieron 14.870 turnos. Se evaluaron las calles, los pasos de montaña, los canales y los rodales vecinos después de colocar o editar fichas. Aparecieron los nueve modelos de vivienda y las siete especies de árboles sin contradicciones.

Para revisar también la geometría, usá `node --experimental-strip-types scripts/lagos-entornos.mjs urbano 3 --geometria` con los cuatro perfiles. Se probaron 12 partidas de este modo. Este chequeo compara las mallas finales actualizadas jugada a jugada con las que se generan de cero en la vista previa. Verifica posiciones, normales, colores y los puntos de giro de los árboles. Las pruebas de reglas y de geometría funcionan sin abrir un navegador.
