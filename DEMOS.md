# Demos

Bitácora de experimentos visuales. Cada demo vive en `game/demos/NN-nombre/`, tiene su propio
`README.md`, y queda marcada en git con el tag `demo-NN` para volver a ese estado exacto.

```bash
cd game
pnpm install
pnpm dev            # http://localhost:5173 → índice de demos
pnpm test:wfc       # construcciones, lotes, propagación y retroceso
pnpm test:lagos     # reparto, puntaje, agua y barrios de la 09
pnpm test:bahia     # expansión de la isla, aldeas y guardado de la 08
pnpm test:patagonia # tres Mapas, reparto, objetivos y guardado de la 07
pnpm test:valle     # encargos, gestos y guardado de la 06
pnpm build          # dist/ con todas las demos (sitio estático)
```

| # | Demo | Fecha | Tag | Qué prueba |
|---|------|-------|-----|------------|
| 09 | [Parajes](game/demos/09-dos-lagos/README.md) | 2026-12-12 | — | Mapa vacío, mano de tres fichas y barrios con WFC. Clásico ofrece 3 tríos y hasta 30 turnos. Travesía suma caminos y arroyos orientables, 9 tríos, 5 regiones y pedidos adaptados al Mapa. Hasta 36 turnos. Los tres sellos habilitan Invierno. |
| 08 | [Bahía Austral](game/demos/08-bahia/README.md) | 2026-12-12 | — | Construcción libre en una isla con aldeas generadas por WFC. Cámara orbital en perspectiva, panorámica de 360°, vista del puerto y vista cenital. Iluminación de día, tarde y noche. |
| 07 | [Patagonia en miniatura](game/demos/07-patagonia/README.md) | 2026-12-12 | — | Maqueta 3D con los tres Mapas y las reglas de la 05. Mano nueva por turno, controles táctiles, guardado por Mapa y modo automático independiente. |
| 06 | [Valle Austral](game/demos/06-valle/README.md) | 2026-12-12 | — | Valle con encargos por etapas. Conservás las fichas que todavía entran. Tres encuadres ilustrados de la cordillera, destellos en el lago y hojas que caen. |
| 05 | [Juego de fichas](game/demos/05-juego/README.md) | 2026-12-09 | — | Juego: elegir 1 ficha de 3, terreno procedural continuo con la estética de la 01, ríos de la naciente al lago, pueblos que crecen, bosques que se unen, caminos y tres mapas con objetivos. |
| 04 | [Inspector de piezas](game/demos/04-inspector/README.md) | 2026-11-25 | — | Debugger: cada ficha y casa por separado, objetos por material, aislar, wireframe, tipos de borde y giro. |
| 03 | [Pila de fichas](game/demos/03-pila-de-fichas/README.md) | 2026-11-25 | — | Prototipo de mecánica: pila de fichas del kit, giro, bordes que coinciden, agua solo con agua, bonus de fichas y zonas. |
| 02 | [Atlas patagónico · pequeños mundos](game/demos/02-atlas-patagonico/README.md) | 2026-11-03 | — | Generador independiente con seis familias, caseríos pequeños, bosque de ramas texturizadas, relieve y suelo por capas, fundido óptico, cámara orbital, tilt-shift y calidad adaptativa. |
| 01 | [Patagonia · generador](game/demos/01-patagonia-generador/README.md) | 2026-11-03 | `demo-01`, `demo-01.2` | Paisajes procedurales hex con tilt-shift, agua y macizos continuos, 5 climas (incl. invierno), animación de armado para redes. v2: montañas en cordón, agua realista, AO+bloom, instancing. |
| 00 | [Hex grid base](game/demos/00-hex-grid-base/main.ts) | 2026-11-03 | — | Escena inicial del scaffold (grilla flat-top de prueba). |

## Convenciones

- Una carpeta por demo, numerada. No se edita una demo vieja para hacer la nueva: se copia o se extrae a `game/src/shared/`.
- Código reutilizable entre demos: `game/src/shared/` (hex, random, …).
- Assets web optimizados: `game/public/assets/<kit>/`, generados desde `models/` con scripts en `game/scripts/`.
- `models/` es la fuente de Blender (se trabaja en paralelo); nunca se edita desde las demos.
