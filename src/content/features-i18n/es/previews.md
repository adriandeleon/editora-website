---
title: "Vistas previas inteligentes de archivos"
summary: "Abre un archivo de datos o de configuración y entiéndelo de un vistazo: JSON, YAML, TOML y XML como árboles, los pom de Maven como resúmenes, OpenAPI como documentación de API, Markwhen como líneas de tiempo, y crontab, systemd o Dockerfile en lenguaje llano."
description: "Vistas previas legibles de árboles JSON, YAML, TOML y XML, pom de Maven, documentación OpenAPI, líneas de tiempo Markwhen, y crontab, systemd o Dockerfile en lenguaje llano."
alt: "Un archivo de configuración YAML en vista Dividido: el código fuente a la izquierda y su árbol de datos a la derecha, con las claves name, version, features y authors y sus valores tipados"
source: "1fcf5bd519ea"
---

Los archivos de datos y de configuración en bruto son difíciles de leer. Editora da a cada uno una vista previa que muestra lo que significa el archivo, en las mismas vistas Editor, Dividido y Vista previa que Markdown.

## Datos y especificaciones

- **Árboles de datos** para JSON, YAML y TOML, plegables y coloreados por tipo, y un árbol de elementos para XML.
- **Los pom de Maven como resumen**: coordenadas, dependencias, plugins, propiedades y perfiles en columnas alineadas, en lugar del árbol XML genérico. **Maven: alternar resumen POM / vista XML** vuelve atrás.
- **Documentación de API** para un archivo OpenAPI 3 o Swagger 2: endpoints, etiquetas de método, parámetros, respuestas y esquemas, con un interruptor para volver al árbol.
- **Líneas de tiempo Markwhen** para archivos `.mw` y `.markwhen`, con una vista de calendario mensual y exportación a JSON.

## Archivos de configuración en lenguaje llano

- **crontab**: `30 2 * * 1-5` se lee "A las 02:30, de lunes a viernes", con las próximas ejecuciones.
- **Unidades systemd**, con los próximos disparos de un temporizador `OnCalendar=`.
- **Configuración SSH**, un resumen de conexión por host, y los montajes de **fstab**.
- **Dockerfile**, un resumen por etapa de compilación, y los flujos de trabajo de **GitHub Actions**, con sus disparadores y trabajos.
- **Las líneas mal formadas se marcan**, así que la vista previa también detecta errores.

## Visores

- **Los archivos PDF** se abren en un visor de páginas de solo lectura.
- **Los archivos SVG** siguen siendo editables y ganan una vista previa renderizada en directo.
- **Los archivos binarios** se abren como volcado hexadecimal.

**Activado por defecto.** Desactiva las vistas previas de datos, pom, SVG y configuración una a una en **Ajustes → Editor → Vistas previas de archivos**. Consulta la [guía de vistas previas](/docs/previews/).
