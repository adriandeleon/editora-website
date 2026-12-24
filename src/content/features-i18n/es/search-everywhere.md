---
title: "Buscar en todas partes"
summary: "Un solo selector para <strong>comandos, archivos y símbolos</strong>. Escribe el nombre de lo que buscas en lugar de elegir antes en qué buscador está. Un prefijo <code>&gt;</code>, <code>#</code> o <code>@</code> lo acota cuando ya lo sabes."
description: "Un solo selector para comandos, archivos del proyecto y símbolos, agrupados por origen. Un prefijo > (comandos), # (archivos) o @ (símbolos) lo acota a un solo tipo."
alt: "Buscar en todas partes con \"theme\", con los archivos y símbolos que coinciden en grupos separados"
source: "ef9ed9d1cad6"
---

Todos los demás selectores te piden decidir qué tipo de cosa quieres antes de poder escribir su nombre. Buscar en todas partes se salta ese paso: escribe el nombre, y se buscan a la vez comandos, archivos del proyecto y símbolos.

- **Ábrelo**: `M-S-x` en el mapa de teclado de Emacs, `Ctrl+Shift+E` en los demás (`Cmd+Shift+E` en macOS).
- **Acota cuando lo sepas**: empieza con `>` para buscar solo comandos, `#` solo archivos o `@` solo símbolos.
- **Resultados agrupados**: comandos, archivos y símbolos conservan cada uno su propio grupo y una parte justa de las filas, así que miles de símbolos nunca dejan fuera de la lista el comando que querías.
- **El mejor grupo primero**: los grupos se ordenan por su mejor coincidencia, no por cuántas coincidencias tienen.
- **Enseña como la paleta**: una búsqueda vacía lista todos los comandos, el comando de una función desactivada aparece en gris con el ajuste que la activa, y la descripción de la fila resaltada aparece bajo la lista.
- **No hace falta un servidor**: los símbolos vienen del propio [índice de símbolos del proyecto](/features/code-navigation/) de Editora, así que funcionan sin ningún servidor de lenguaje instalado.
- **Un solo atajo para todo**: **El atajo de la paleta abre Buscar en todas partes** en **Ajustes → Interfaz → Selectores** da el atajo de la paleta a Buscar en todas partes.

En un [proyecto remoto](/features/remote-sftp/) lista los archivos del host y no tiene símbolos.

Consulta la [guía de navegación](/docs/navigation/#search-everywhere).
