---
title: "Macros de teclado"
summary: "Graba una secuencia de ediciones y reprodúcela: en el mapa de teclado de Emacs, <kbd>F3</kbd> para empezar, <kbd>F4</kbd> para parar y <kbd>C-x e</kbd> para reproducir. Pon nombre a las macros, guárdalas y asígnales teclas."
description: "Graba macros de teclado con comandos y texto escrito, reprodúcelas como un único paso de deshacer y guarda macros con nombre que se convierten en comandos asignables."
alt: "La paleta de comandos filtrada por \"macro\", con los comandos de macros y F3, F4 y C-x e"
source: "4420260b2637"
---

Cuando la misma edición tiene que hacerse cuarenta veces, hazla una vez y deja que Editora la repita. Una macro graba los comandos que ejecutas y el texto que escribes, y los reproduce tal cual, con la indentación y el cierre automáticos incluidos.

## Grabar y reproducir

- **Grabar**: `F3` empieza a grabar y `F4` para en el mapa de teclado de Emacs; `Esc` cancela y conserva la macro anterior.
- **Reproducir**: `C-x e` reproduce la última macro, y **Macro: Reproducir última N veces** la repite tantas veces como pidas.
- **Todo lo que haces cuenta**: el texto escrito en la barra de búsqueda, en una petición o en un selector también se graba, así que una búsqueda se reproduce como búsqueda.
- **Un solo paso de deshacer**: una reproducción entera se deshace de una vez.

## Conserva las buenas

- **Macro: Nombrar y guardar última** conserva una macro entre sesiones.
- **Cada macro guardada es un comando** propio, así que aparece en la paleta y admite un atajo en **Ajustes → Atajos de teclado**.
- **Macro: Ejecutar guardada** y **Macro: Eliminar guardada** eligen entre tus macros guardadas.

En los mapas de teclado CUA y Sublime Text, `F3` es Buscar, así que CUA empieza y para la grabación con `Ctrl+Shift+R` (`Cmd+Shift+R` en macOS) y Sublime Text reproduce con `Ctrl+Shift+Q`. En todos los mapas de teclado, los comandos de macros están en la paleta.

Consulta la [guía de macros](/docs/macros/#record-and-replay).
