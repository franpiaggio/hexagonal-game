# 00 · Entregas de Blender

[Inicio](../README.md) · [Evolución y decisiones →](01-evolucion-y-decisiones.md)

> **Solo en la copia local.** Casi todo lo que enlaza esta página está en `models/` y `pruebas_de_concepto/`. Esas carpetas están en `.gitignore`: hoy ocupan unos 41 GB y 2,5 GB. En un clon de GitHub los links aparecen rotos. Para trabajar con estas entregas hace falta copiar esas carpetas aparte. Qué conservar según la tarea: [Archivos y dependencias](03-archivos-y-dependencias.md).

El resultado visual aprobado en Blender es **Patagonia · diez mundos pequeños**: diez composiciones de verano con lagos amplios, ríos, bosques detallados y caseríos de 5 a 12 construcciones. La cámara elevada y la profundidad de campo dan la sensación de una maqueta fotografiada. Es la referencia visual del juego, no un asset del juego: la web todavía no reproduce el agua volumétrica, la vegetación ni la óptica de Cycles. Ver [Relación con Three.js](06-threejs.md).

## Índice de entregas

| Quiero… | Archivo |
| --- | --- |
| Seguir el video de las cinco escenas elegidas: producción nativa y controles temporales | [Bosques en movimiento · estado, archivos y reproducción](../models/video/bosques_en_movimiento/README.md) |
| Comparar veinte paisajes con bosques densos, claros y lagos | [Bosques y aguas · galería](../models/previews/bosques_y_aguas_20/galeria.html) · [Escenas y reproducción](../models/previews/bosques_y_aguas_20/README.md) |
| Ver lenga postrada, coihues gigantes y cipreses entre rocas | [Portes y hábitat · tres renders](../models/previews/portes_y_habitat_03/galeria.html) · [Escenas y reproducción](../models/previews/portes_y_habitat_03/README.md) |
| Recorrer todas las pruebas de concepto, incluidas revisiones y borradores | [Histórico de imágenes](../pruebas_de_concepto/index.html) · [Cómo se actualiza](../pruebas_de_concepto/README.md) |
| Ver las escenas con vegetación patagónica y la biblioteca de nueve árboles | [Vegetación patagónica · Blender](../models/vegetacion_patagonica/README.md) |
| Comparar las hojas y copas revisadas de arrayán y coihue | [Antes y después](../models/vegetacion_patagonica/revision_follaje_03/previews/comparacion_copas.png) · [Maestros y escena](../models/vegetacion_patagonica/revision_follaje_03/README.md) |
| Ver los nuevos ñires, arrayanes y colihues | [Ciclo 2 · nueve variantes](../models/vegetacion_patagonica/ciclo_02/README.md) |
| Revisar el diagnóstico de piedras y suelo, pruebas y próximos ajustes | [Investigación de superficies](../docs/investigacion-superficies/README.md) |
| Comparar la primera revisión de piedras y suelo con el render anterior | [Ladera · antes y después](../models/superficies_patagonicas/01_ladera/comparacion.html) · [Proyecto y reproducción](../models/superficies_patagonicas/01_ladera/README.md) |
| Ver el ajuste intermedio con menos trama y cobertura de pasto | [Suelo equilibrado · v02](../models/superficies_patagonicas/02_suelo_equilibrado/README.md) |
| Generar y recorrer mapas animados en la web | [Atlas patagónico · demo 02](../game/demos/02-atlas-patagonico/README.md) |
| Ver pueblos con iglesias, caminos y suelo natural | [Cuatro miniaturas · revisión del terreno](../models/casas_5/iteraciones_pueblos/suelo_natural/README.md) |
| Importar cinco tipos de casas en otro proyecto | [Casas exportables · GLB y Blender](../models/casas_5/README.md) |
| Recorrer las diez imágenes | [Galería](../models/previews/coleccion_ondas_10/galeria.html) |
| Compararlas juntas | [Vista conjunta](../models/previews/coleccion_ondas_10/coleccion_completa.jpg) |
| Llevarme imágenes y escenas editables | [ZIP completo · aproximadamente 352 MB](../models/previews/patagonia_coleccion_ondas_10.zip) |
| Editar las diez escenas en Blender | [Colección editable](../models/estudios/patagonia_coleccion_ondas_10.blend) |
| Ver la referencia elegida durante el proceso | [estudio_ondas.png](../models/previews/pueblo_lago/estudio_ondas.png) |
| Ver la presentación animada corregida | [Video de 12 segundos](../models/video/pueblo_miniatura/ver_video.html) |

Las galerías se abren directamente en un navegador. En Blender, abrir el archivo, elegir una escena de `01_…` a `10_…` y pulsar **F12**. La vista sólida del editor no muestra el desenfoque final.

## Bitácora

La documentación de la colección original corresponde al **3 de noviembre de 2026**. El **4 de noviembre** se añadieron los pueblos con iglesias y su revisión de suelo natural; cada entrega tiene sus escenas, renders e instrucciones de reproducción en su carpeta.

El primer ciclo de vegetación patagónica se completó exclusivamente en Blender: nueve árboles exportables, biblioteca conjunta y dos escenas con cuatro renders finales. Su [registro de seis pasos](../models/vegetacion_patagonica/PROGRESO.md) conserva el cierre. El [ciclo 2](../models/vegetacion_patagonica/ciclo_02/README.md) suma nueve variantes de ñire, arrayán y colihue, con retratos identificados, biblioteca a escala común, GLB individuales verificados y una escena de bahía con 44 instancias nuevas. La [lámina de dirección](../models/vegetacion_patagonica/ciclo_02/previews/nueve_variantes.png) permite pedir ajustes por código; el [registro activo](../models/vegetacion_patagonica/ciclo_02/PROGRESO.md) mantiene los seis pasos.
