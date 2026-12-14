# Glossary

**Celda**
Una posición de la grilla hexagonal del mundo, identificada por sus coordenadas axiales (q, r). Es la unidad de lógica del juego; no es un objeto visible.
_Avoid_: tile (cuando se habla de lógica), casilla, hex suelto

**Mapa**
El conjunto de Celdas de un mundo. Puede ser rectangular en los generadores o crecer de a una ficha en las demos jugables.
_Avoid_: nivel (choca con Nivel de altura), escenario

**Semilla**
El valor que permite repetir la generación de un Mapa. En Valle Austral determina el reparto y los pedidos de los pueblos para una misma secuencia de jugadas.
_Avoid_: seed (en prosa en español)

**Nivel de altura**
La altura entera y discreta de una Celda. Celdas vecinas con niveles distintos se conectan con una terraza, una rampa o un acantilado.
_Avoid_: elevación continua, altura (sin calificar)

**Terreno**
La superficie continua que se ve, derivada de las Celdas y sus Niveles de altura. Oculta la grilla.
_Avoid_: tiles, piso

**Prop**
Un objeto visual ubicado sobre el Terreno (árbol, roca, casa) y asociado a una Celda.
_Avoid_: decoración, asset (en sentido de objeto del mundo)

**Overlay de grilla**
Los contornos de Celdas que aparecen al señalar o seleccionar una posición, en modo de depuración o para mostrar dónde puede entrar una ficha.
_Avoid_: wireframe, grid helper

**Ficha**
Una pieza de paisaje con seis bordes que se puede girar y colocar en una Celda.

**Pila**
La reserva de fichas disponibles para jugar. En Valle Austral, el contador incluye las fichas que se ven en la mano.

**Mano**
Las fichas que se pueden elegir en el turno actual. En la demo 05 se renuevan las tres. En la 06 se conservan las que todavía entran en el Mapa.

**Encargo**
Un objetivo de Bosque, Agua o Pueblos que avanza en tres etapas. Cada etapa paga una recompensa una sola vez.

**Cuenca cerrada**
Un curso de agua que conecta una naciente con un lago y tiene todos sus brazos de río conectados.

**Encaje perfecto**
En las demos 05 y 06, una jugada en la que la ficha nueva toca al menos cuatro vecinas y coinciden todos los bordes en contacto.

**Anillo cerrado**
En Valle Austral, el resultado de completar los seis bordes de una ficha que ya estaba en el Mapa con seis coincidencias.

**Región**
En Parajes, un conjunto de Celdas conectadas por sus bordes. Para los objetivos de Travesía se sigue la región que contiene la ficha del trío que inició el objetivo.

**Fusión**
Una jugada que conecta dos o más grupos separados de Bosque, Cerro o Lago del mismo tipo, o dos redes de calles con Casas.

**Encaje**
En Parajes, la unión de dos salidas de agua o de camino en el borde común de dos fichas. También cuenta un camino que llega a Plaza, Muelle, Mercado, Hostería o Refugio.

**Trazado**
La forma que tienen las salidas de una ficha de Travesía cuando llega a la mano. Se puede girar antes de colocarla. Una ficha libre viene sin salidas.

**Corte**
Un borde ocupado donde una salida de camino o de agua queda sin continuación ni destino compatible. En Travesía resta 5 puntos a la jugada.

**Turbal**
Ficha de humedal de Parajes. Puede traer un arroyo y suma puntos extra junto a Lagos y Bosques.

**Enlace doble**
Una jugada de Travesía con dos o más encajes de camino o de agua y ningún corte. Los tres primeros dan un turno cada uno.

**Pedido**
En Travesía, un trío adicional de una ruta que ya ganó su sello. Se elige a partir de una pareja del Mapa en una esquina libre. Se renueva al completarlo, si pierde su última oportunidad o al pasar seis jugadas.
