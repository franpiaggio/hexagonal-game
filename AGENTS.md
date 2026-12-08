# AGENTS.md

Reglas para trabajar en este repo. Contexto general: [README.md](README.md).

## Idioma y vocabulario

- Documentación, commits de docs y textos de UI en español rioplatense. El código y sus comentarios pueden estar en inglés.
- Usar los términos de [GLOSSARY.md](GLOSSARY.md): Celda, Mapa, Semilla, Nivel de altura, Terreno, Prop, Overlay de grilla. Respetar la columna *Avoid*. Si aparece un concepto nuevo, se agrega al glosario.

## Juego (`game/`)

- Comandos desde `game/`: `pnpm dev`, `pnpm build` (incluye `tsc`), `pnpm test:atlas`. Antes de dar por terminado un cambio en `game/`, correr `pnpm build`: el deploy a Pages falla si el build falla.
- Una carpeta por demo: `game/demos/NN-nombre/`, con `index.html` y `README.md`. **No se edita una demo vieja para hacer otra nueva:** se copia o se extrae lo común a `game/src/shared/`. Al crear una demo, agregarla a [DEMOS.md](DEMOS.md) y al índice `game/index.html`.
- La lógica de reglas va separada del render (como `03-pila-de-fichas/rules.ts`, que no importa Three.js).
- Three.js vanilla con TypeScript strict. Sin React Three Fiber.
- Los assets de `game/public/assets/` se generan con `game/scripts/build-*-assets.sh`. No se editan a mano.

## Modelos (`models/`)

- `models/` es la fuente de Blender. **Nunca se modifica desde `game/`**: los scripts solo la leen.
- Casi todo `models/` y `pruebas_de_concepto/` está en `.gitignore` (solo local, decenas de GB). En un clon limpio solo hay `models/glb/`, `models/manifest.json`, `models/source/` (generador del kit) y `models/textures/`. Si una tarea necesita archivos locales que no están, decirlo en vez de inventarlos.
- Archivos de más de 50 MB nunca van a git. Se agregan a la lista de `.gitignore`.

## Decisiones técnicas

- La spec del motor está en [.wayfinder/map.md](.wayfinder/map.md). El flujo de tickets está en [.wayfinder/README.md](.wayfinder/README.md): antes de trabajar se toma el ticket completando `assignee`, y al resolverlo se agrega `## Resolution`, se pone `status: closed` y se suma una línea a *Decisions so far*.
- Antes de contradecir una decisión cerrada, leer su ticket y su investigación.

## Pruebas visuales

Al exportar una prueba de concepto, un borrador, una comparativa o un render final, guardalo en la carpeta habitual del estudio. Antes de volver a escribir en la misma ruta, registrá esa versión en el histórico de imágenes (`pruebas_de_concepto/README.md`, solo local). Desde la raíz: `python3 pruebas_de_concepto/archivar.py --archivo RUTA`. Si el exportador ya lo registra, usá ese flujo. Si `pruebas_de_concepto/` no existe (clon limpio), avisá en vez de crearla.
