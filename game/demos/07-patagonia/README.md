# 07 · Patagonia en miniatura

Elegí uno de los tres Mapas y conseguí **tres estrellas** antes de quedarte sin turnos. Cada estrella corresponde a un objetivo. En cada turno elegís una ficha de tres. Al confirmar, se descartan las otras dos y recibís una mano nueva.

La maqueta 3D muestra el Terreno, las cabañas y los bosques de cerca, sin fondo pintado. Acercate a las orillas para ver los muelles y las embarcaciones. En los faldeos crecen coníferas, coihues y lengas.

## Probar la demo

Desde la raíz del repo, con Node 22 y pnpm 10, ejecutá estos comandos.

```bash
cd game
pnpm install --frozen-lockfile
pnpm dev --host
```

Elegí **Patagonia en miniatura** en el [índice](../../index.html) o abrí `/demos/07-patagonia/`. Para jugar desde un celular en la misma red, usá la dirección de red que muestra Vite seguida de esa ruta.

## Tu primer turno

1. En el Mapa 1, elegí una ficha con bosque. Tocá una Celda disponible o arrastrá la ficha hasta ella.
2. Revisá la vista previa. Si hay varios giros posibles, buscá uno que deje libre un borde de bosque para poder ampliarlo.
3. Confirmá para colocarla. Si querés volver a probar con las mismas tres fichas, deshacé la jugada.

Arrastrá el Mapa con un dedo para mover la cámara. Separá dos dedos para acercarte y juntalos para alejarte.

## Construcciones

Al previsualizar una ficha de pueblo, tocá el **dado** para probar otra variante sin gastar turnos. El giro, las conexiones y el premio se mantienen. Cuando confirmás se guarda el diseño. Al crecer, el pueblo incorpora lotes de ese mismo plano.

El [generador de barrios](../../src/shared/barrio.ts) busca espacio entre la plaza, el agua y las calles. Cada lote combina cinco decisiones ligadas entre sí. Son la forma del edificio, los pisos, el techo, el anexo y la paleta. Las casas vecinas comparten restricciones de altura, alas y fachadas. Solo una capilla admite campanario y solo una hostería llega a tres pisos.

[Wave Function Collapse](../../src/shared/wfc.ts) propaga las restricciones en ambos sentidos, resuelve la variable de menor entropía y retrocede ante una contradicción. La Semilla depende de la ficha y de la variante elegida. La costa se vuelve a comprobar después de fundir los bordes del Terreno con los vecinos.

## Mapas y objetivos

| Mapa | Semilla | Turnos iniciales | Objetivos |
| --- | ---: | ---: | --- |
| 1 · Día | 110 | 22 | Llevá un pueblo al nivel 2, uní 5 fichas de bosque y cerrá una cuenca. |
| 2 · Otoño | 208 | 20 | Uní 8 fichas de bosque, conectá 2 pueblos y cerrá una cuenca. |
| 3 · Atardecer | 66 | 20 | Uní 6 fichas de bosque, llevá un pueblo al nivel 3 y conectá un pueblo con otro destino, como el mirador. |

Para formar un solo bosque, enfrentá bordes de bosque. Para cerrar una cuenca, conectá la naciente con un lago y completá todos los brazos del río. Los pueblos crecen cuando cumplís sus pedidos de agua, leña, pasto o camino.

Cada ficha colocada consume un turno. Ganás dos al cerrar una cuenca o hacer crecer un pueblo. Ganás uno por cada encaje perfecto, por cada grupo nuevo de cuatro fichas en un bosque y por cada destino que conectás por primera vez. La partida termina cuando conseguís las tres estrellas o se agotan los turnos.

## Guardado y modo automático

El navegador guarda cada Mapa por separado. Podés cambiar de Mapa y retomar la partida anterior. El **modo automático** juega una partida independiente y conserva tu avance.

## Implementación y pruebas

- [Mapas](../05-juego/maps.ts) y [reglas de la demo 05](../05-juego/rules.ts) definen el reparto, los objetivos, las conexiones y los premios.
- [partida.ts](partida.ts) reconstruye la mano y los pedidos de los pueblos a partir de la Semilla y las jugadas confirmadas. Las vistas previas y las sugerencias conservan el orden del reparto.
- [bosque.ts](bosque.ts) y [caserio.ts](caserio.ts) generan la vegetación, las rocas, las casas, los muelles y los puentes sobre el [Terreno](../05-juego/terrain.ts).

Desde `game/`, ejecutá las [pruebas de partida](../../scripts/patagonia.test.ts), las reglas compartidas y la compilación de todas las demos.

```bash
pnpm test:patagonia
pnpm test:wfc
pnpm test:juego
pnpm build
```
