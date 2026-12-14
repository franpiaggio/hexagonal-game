# Parajes · Qué cambia al girar

[Travesía](https://dos-lagos-patagonia.fpiaggio.chatgpt.site/) · [Probá Dos calles](https://dos-lagos-patagonia.fpiaggio.chatgpt.site/?desafio=centro) · [Reglas y controles](README.md)

En la partida anterior, una estrategia que priorizaba los tríos alcanzaba tres estrellas en 484 de 500 partidas sin girar. Incluso evitando todas las conexiones de calle conseguía los tres sellos en 491 de 500. El problema se veía en la primera Plaza. Bastaba con colocar dos Casas al lado y la recompensa abría Mercado enseguida. Era posible terminar las tres rutas con más de media partida por delante.

## Qué se ajustó

Tomamos como referencia dos decisiones de [Dorfromantik](https://store.steampowered.com/app/1455840/). La orientación afecta a los grupos que se forman, y completar objetivos permite seguir jugando. La [variedad de objetivos](https://dorfromantik.fandom.com/wiki/Quests) también permite alternar entre ampliar una región y preparar su cierre. Parajes conserva la mano de tres fichas y las esquinas de tres piezas.

- **Preparar una esquina.** Para Centro, cada calle debe llegar a la misma Plaza. Para Puerto, Casas necesita una calle directa al Muelle. Podés aprovechar el extremo libre del camino más adelante. Un corte permite colocar la ficha y deja sin cobrar los tríos que intentabas cerrar.
- **Elegir qué red extender.** Un Cerro puede seguir la cordillera y conectar un barrio a la vez. Si lleva las calles de tres Casas aisladas hasta un destino, suma 75 puntos por esas Casas. Un enlace doble sin cortes recupera un turno hasta tres veces por partida.
- **Decidir qué dejar abierto.** Al ganar cada sello, un pedido de esa ruta aprovecha una pareja con una esquina libre. Quedan hasta seis turnos para resolverlo. Se puede cerrar en otro lugar. Si perdés la última esquina o se vence el plazo, llega una propuesta distinta. El sistema verifica la posibilidad geométrica, pero la pieza exacta puede tardar en salir. En la última mano se exige una solución disponible.
- **Separar el sello del puntaje máximo.** El primer objetivo es aprender las conexiones. Para tres estrellas hacen falta 1.950 puntos, los tres sellos y al menos un enlace doble sin cortes. El primer trío de cada tipo recupera un turno. El máximo baja de 42 a 36.

## Cómo se eligieron las reglas

En las Semillas 1 a 300 se compararon dos formas de armar Centro. Con una calle obligatoria, el perfil de tríos con giro lograba los tres sellos en el 84 % de las partidas y sin girar en el 84,7 %. Con dos calles las tasas fueron 80,3 % y 57 %. La mediana del primer trío con giro se desplazó del turno 3 al 4. Se eligieron dos calles para que preparar un acceso tuviera valor desde el comienzo.

## Validación en otras 500 Semillas

Se repitieron las Semillas 301 a 800 en ambas versiones con siete estrategias. Cada perfil jugó 500 partidas por versión. Las decisiones usan exclusivamente el tablero visible y la mano actual. El reparto puede divergir a partir de cada decisión. La combinación de puntaje y requisitos para las estrellas cambió, así que conviene mirar también los sellos y los turnos disponibles.

| Perfil | Mediana de puntos v6 → v7 | Dos o más estrellas v7 | Tres estrellas v6 → v7 | Tres sellos v6 → v7 |
| --- | ---: | ---: | ---: | ---: |
| Casual | 1.150 → 885 | 2,4 % | 0,2 → 0 % | 5 → 0 % |
| Máximo inmediato sin giro | 1.415 → 1.235 | 33,2 % | 7,2 → 0 % | 2,4 → 0,2 % |
| Máximo inmediato con giro | 1.460 → 1.535 | 87,4 % | 20,8 → 0 % | 3 → 0,6 % |
| Tríos sin calles | 1.665 → 740 | 0 % | 13,8 → 0 % | 98,2 → 0 % |
| Tríos sin girar | 1.975 → 1.555 | 82,2 % | 96,8 → 1,2 % | 96,4 → 51,2 % |
| Tríos girando | 2.080 → 1.905 | 99,2 % | 99,2 → 30,8 % | 97,8 → 75,6 % |
| Planificación de redes y regiones | 2.060 → 1.890 | 99,6 % | 91,8 → 24,8 % | 81,2 → 34,4 % |

El perfil casual maximiza los puntos en la mitad de los turnos y elige al azar en los demás, sin girar. Los dos perfiles de máximo inmediato sólo evalúan el puntaje del turno. Los perfiles de tríos anticipan esquinas abiertas y priorizan estrenos y pedidos. El de planificación pondera además las conexiones, los destinos y las regiones. El control sin calles descarta todo encaje vial cuando hay una alternativa. En las mil partidas de ese control se verificaron cero conexiones viales.

### Qué pasa después de los sellos

En el perfil de tríos con giro, la proporción de partidas con al menos 20 jugadas sobrantes al terminar las tres rutas bajó del 90,8 % al 0,8 %. Entre quienes lograron los tres sellos quedaron en promedio 9,85 jugadas frente a 24,65 anteriormente. Se cumplieron 11,01 pedidos por partida en promedio, contando los que aparecen desde el primer sello. En 499 de los 500 mapas, girar permitió cumplir al menos un objetivo que la misma ficha en la misma Celda no conseguía con su orientación inicial.

Al considerar todos los perfiles se registraron 43.110 turnos después del tercer sello sin nuevos tríos en v6. En 178 de esos turnos también se habían agotado las regiones. En v7 todos los turnos después del tercer sello tuvieron por lo menos un pedido activo. Tener un pedido activo no garantiza poder cumplirlo en ese turno.

### Verificación y límites

Los siete perfiles completaron 7.000 partidas y 237.393 manos. Todas las fichas de cada mano tuvieron una posición legal. El puntaje, los turnos y las regiones de la vista previa coincidieron con la colocación. En una prueba adicional de 600 partidas de Clásico y Travesía se comprobaron las pistas de giro, las ediciones, deshacer, rehacer y cargar el historial.

Son estrategias automáticas con desempates deterministas, sin una estimación de la tasa de victoria humana. El perfil casual todavía consigue la segunda estrella sólo el 2,4 % de las veces. En una prueba con personas conviene observar si se entiende la necesidad de dos calles antes de descartar las Casas con camino y si se descubre el enlace doble.

## Reproducción

Desde la carpeta `game/`, con Node 24 y las dependencias instaladas, ejecutá los cuatro comandos de simulación. El primero incluye seis perfiles y el segundo suma el control sin calles. Repetilos con las reglas de v6. Usá `--detalle` para obtener una fila JSON por partida además del resumen.

```sh
node scripts/parajes-sim.ts 500 301
node scripts/parajes-sim.ts 500 301 tríos --sin-calles
node scripts/parajes-sim.ts 500 301 --v6
node scripts/parajes-sim.ts 500 301 tríos --sin-calles --v6
pnpm test:jugabilidad 100
pnpm test:lagos
```
