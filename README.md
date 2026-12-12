# Hexagonal Game · Patagonia en miniatura

Armá un paisaje patagónico con fichas hexagonales. Podés jugar desde el celular o la compu. [Levantá el servidor de desarrollo](#el-juego-game) y elegí una partida en el índice.

- **[08 · Bahía Austral](game/demos/08-bahia/README.md)** · `/demos/08-bahia/`. Construí una isla a tu ritmo. Ampliá las aldeas, bajá al puerto o pasá a la vista cenital. Arrastrá con un dedo para girar alrededor de la isla y con dos para desplazar la cámara. Separalos o juntalos para cambiar el zoom.
- **[07 · Patagonia en miniatura](game/demos/07-patagonia/README.md)** · `/demos/07-patagonia/`. Elegí uno de tres Mapas y conseguí las tres estrellas. Cada turno recibís tres fichas nuevas.
- **[06 · Valle Austral](game/demos/06-valle/README.md)** · `/demos/06-valle/`. Extendé el bosque, llevá el río hasta un lago y uní pueblos. Conservás las fichas que todavía entran en el valle.

El juego usa Three.js, TypeScript y Vite. El proyecto combina estudios de arte en Blender con Terreno y Props generados en el navegador.

[Ver las demos publicadas en GitHub Pages](https://franpiaggio.github.io/hexagonal-game/)

![Atlas patagónico, demo web](docs/previews/atlas-web-refinado.jpg)

## Empezar

| Si querés… | Leé |
| --- | --- |
| Correr o modificar el juego | [El juego](#el-juego-game) y después [DEMOS.md](DEMOS.md) |
| Entender las decisiones técnicas tomadas y pendientes | [.wayfinder/map.md](.wayfinder/map.md) |
| Usar los mismos nombres que el resto del proyecto | [GLOSSARY.md](GLOSSARY.md) |
| Trabajar como agente en este repo | [AGENTS.md](AGENTS.md) |
| Ver de dónde sale el look y qué falta llevar a la web | [docs/06-threejs.md](docs/06-threejs.md) |
| Producir o revisar arte en Blender | [Arte y modelos](#arte-y-modelos-models) |

## El juego (`game/`)

Requiere Node 22 y pnpm 10.

```bash
cd game
pnpm install --frozen-lockfile
pnpm dev             # http://localhost:5173/ abre el índice de demos
pnpm build           # tsc + vite build en game/dist
pnpm test:wfc        # construcciones, lotes, propagación y retroceso
pnpm test:bahia      # expansión de la isla, aldeas, deshacer y rehacer en la 08
pnpm test:patagonia  # reparto, objetivos, deshacer y guardado de la 07
pnpm test:valle      # partida, encargos, gestos y guardado de la 06
pnpm test:juego      # reglas compartidas con la 05
pnpm test:atlas      # tests del generador del atlas (node --test)
```

Por ahora el juego es una serie de **demos independientes**. Cada una es una página de Vite: cualquier carpeta de `game/demos/` que tenga `index.html` entra sola en el build.

| Demo | Para qué sirve hoy |
| --- | --- |
| [08 · Bahía Austral](game/demos/08-bahia/README.md) | Construcción libre de hasta 60 fichas. Wave Function Collapse (WFC) combina formas, pisos, techos y anexos de las casas. La cámara orbital en perspectiva recorre una panorámica de 360° de día, tarde o noche. |
| [07 · Patagonia en miniatura](game/demos/07-patagonia/README.md) | Maqueta 3D con los tres Mapas y las reglas de la 05. Cámara táctil, vista previa, deshacer, guardado por Mapa y modo automático independiente. |
| [06 · Valle Austral](game/demos/06-valle/README.md) | Nueve etapas de encargos y guardado local. El fondo ilustrado se adapta a tres proporciones de pantalla, con destellos en el lago y hojas que caen. |
| [05 · Juego de fichas](game/demos/05-juego/README.md) | Tres mapas con objetivos, pueblos que crecen, ríos y caminos. En cada turno elegís una ficha de tres y descartás las otras dos. Incluye un modo automático. |
| [04 · Inspector de piezas](game/demos/04-inspector/README.md) | Herramienta de debug para el kit: mallas, materiales, texturas, tipos de borde y giro. |
| [03 · Pila de fichas](game/demos/03-pila-de-fichas/README.md) | Primer prototipo de colocación. Girás una ficha del kit de Blender y sumás puntos por los bordes que coinciden. |
| [02 · Atlas patagónico](game/demos/02-atlas-patagonico/README.md) | **Referencia visual vigente.** Generador procedural de mundos pequeños con tilt-shift, cámara orbital, terreno en un worker y calidad adaptativa. |
| [01 · Patagonia · generador](game/demos/01-patagonia-generador/README.md) | Primer generador de dioramas para redes, con 5 climas. Panel de debug con `?debug`. |
| 00 · Hex grid base | Scaffold inicial. |

Estructura:

```text
game/
├── index.html            Home: índice de demos
├── demos/NN-nombre/      Una demo por carpeta, con su README
├── src/shared/           Código común: hex.ts (coordenadas), random.ts (semillas), base.css
├── public/assets/        GLB optimizados (fichas/, patagonia/, atlas/) generados por scripts
├── scripts/              Exportación de assets y pruebas de WFC y de las demos 02, 05, 06, 07 y 08
└── vite.config.ts        Multipágina automática, base relativa
```

**Deploy:** cada push a `main` que toque `game/` dispara `.github/workflows/pages.yml`, que hace el build y publica en GitHub Pages. No hay otro CI: no corren lint ni tests.

## Arte y modelos (`models/`)

`models/` es la fuente de Blender y **casi todo vive solo en local**: unos 41 GB que quedan fuera de git por `.gitignore`. En el repo hay solo lo que el juego necesita para regenerar sus assets:

| Versionado en git | Solo local |
| --- | --- |
| `models/glb/`: las 7 fichas del kit y un paisaje de demo | Escenas `.blend` de estudios y colecciones |
| `models/manifest.json`: radio, orientación y `waterEdges` de cada ficha | Renders, galerías, videos y ZIP de entrega |
| `models/patagonia_miniatura.blend` y `models/source/` (generador del kit) | Vegetación patagónica, casas, superficies escaneadas |
| `models/textures/`: texturas del kit | `pruebas_de_concepto/`: histórico de imágenes (2,5 GB) |

Los assets llegan al juego así: `models/` pasa por `game/scripts/build-*-assets.sh` (gltf-transform: dequantize, meshopt y WebP) y termina en `game/public/assets/`.

| Comando (desde `game/`) | Necesita |
| --- | --- |
| `bash scripts/build-fichas-assets.sh` | Solo `models/glb/` (está en git) |
| `pnpm assets:patagonia` | `models/glb/` y `models/casas_5/` (local) |
| `pnpm assets:atlas` | Blender y `models/source/`, `models/textures/cycles_detail/` (local) |

Las entregas de Blender (colección *Patagonia · diez mundos pequeños*, bosques, vegetación nativa, casas exportables, videos) están indexadas en [docs/00-entregas-blender.md](docs/00-entregas-blender.md). Sus links solo funcionan en la copia local.

## Documentación

| Dónde | Qué hay |
| --- | --- |
| [.wayfinder/](.wayfinder/README.md) | Spec técnica del motor: [mapa de decisiones](.wayfinder/map.md), 12 tickets (7 cerrados, 5 abiertos) y 6 investigaciones (grilla, renderer, tilt-shift, generación, optimización, assets). |
| [GLOSSARY.md](GLOSSARY.md) | Términos del dominio: Celda, Mapa, Semilla, Nivel de altura, Terreno, Prop, Overlay de grilla. |
| [DEMOS.md](DEMOS.md) | Bitácora de demos y convenciones de `game/`. |
| [docs/00–07](docs/00-entregas-blender.md) | Recorrido del arte en Blender: entregas, evolución, resultado, archivos, reproducción, [relación con Three.js](docs/06-threejs.md) y casas. |
| [docs/investigacion-vegetacion/](docs/investigacion-vegetacion/README.md) | 12 especies nativas (coihue, lenga, ñire, araucaria…) con fichas, paletas y fotos con créditos. Base para los futuros tipos de ficha. |
| [docs/investigacion-superficies/](docs/investigacion-superficies/README.md), [docs/investigacion-video/](docs/investigacion-video/01-tecnica-y-recursos.md) | Diagnóstico de suelo y piedras; técnica de video y estabilidad temporal. |
| [docs/plans/](docs/plans/) | Diseños por fecha (noviembre de 2026). |
| [docs/referencias/](docs/referencias/dorfromantik-estilo-visual.md) | Análisis de referencias visuales. |

## Mapa del repo

```text
hexagonal-game/
├── README.md        Este archivo
├── AGENTS.md        Reglas para agentes (y personas)
├── DEMOS.md         Bitácora de demos
├── GLOSSARY.md      Vocabulario del dominio
├── .wayfinder/      Spec técnica: mapa, tickets e investigaciones
├── .github/         Deploy a GitHub Pages
├── docs/            Arte, investigación y planes
├── game/            El juego (Vite + TS + Three.js)
└── models/          Fuente de Blender (mayormente local, ver arriba)
```
