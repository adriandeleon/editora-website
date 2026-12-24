---
title: "Mapas de teclado a tu gusto"
summary: "Elige <strong>Emacs</strong>, <strong>CUA</strong>, <strong>Sublime Text</strong>, <strong>VS Code</strong> o <strong>IntelliJ IDEA</strong>, añade el <strong>modo Vim</strong> sobre cualquiera de ellos y reasigna cualquier comando en el editor de atajos (admite combinaciones de varias teclas como <kbd>C-x C-s</kbd>)."
description: "Cinco mapas de teclado completos (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA) que se cambian al momento, modo Vim sobre cualquiera y un editor de atajos de varias teclas."
alt: "El selector Mapa de teclado: Seleccionar… con Emacs, CUA, Sublime Text, Visual Studio Code e IntelliJ IDEA"
source: "1ceae838cb2b"
---

Usa las teclas que tus manos ya conocen. Editora incluye cinco mapas de teclado completos, Emacs de forma predeterminada, además de CUA, Sublime Text, VS Code e IntelliJ IDEA, y todos llegan a todos los comandos.

## Elige un mapa de teclado

- **Cambia al momento**: elige uno en **Ajustes → Mapas de teclado** o con **Mapa de teclado: Seleccionar…**, sin reiniciar.
- **Nada se queda atrás**: cada mapa de teclado asigna los mismos comandos, así que al cambiar cambian las teclas, no lo que puedes hacer.
- **Teclas del depurador en todos**: todos los mapas de teclado asignan el depurador. CUA y Sublime Text usan las teclas de función de VS Code, donde `F11` entra en una función mientras un programa está en pausa y, si no, cambia a pantalla completa.
- **Atajos de código conocidos**: el mapa de teclado de VS Code conserva los de VS Code, como `Shift+Alt+O` para organizar las importaciones y `Ctrl+Shift+Space` para las sugerencias de parámetros.
- **macOS**: los mapas de teclado que no son Emacs usan ⌘ donde la [referencia de atajos de teclado](/keybindings/) muestra Ctrl.

## Hazlo tuyo

- **Graba cualquier combinación**: el editor de atajos graba combinaciones de varias teclas como `C-x C-s` en la notación del mapa de teclado activo.
- **Reasigna, elimina o restablece** cualquier comando, y encuentra un comando por su nombre o escribiendo una combinación en cualquier notación.
- **Tus teclas te acompañan**: los atajos de macros, herramientas externas y configuraciones de ejecución te siguen a otro mapa de teclado.
- **Solo lo que cambias**: tus cambios se guardan en `settings.json` encima del mapa de teclado activo.

En una instalación nueva, la página de bienvenida te pregunta qué teclas conocen tus dedos, con un botón para cada mapa de teclado.

## Modo Vim (alfa)

- **Los modos de Vim sobre tu mapa de teclado**: modos normal, inserción, reemplazo y visual, operadores con movimientos y objetos de texto, contadores, registros, `.`, macros, marcas y la línea de comandos `:`. Todo lo que Vim no ocupa conserva los atajos del mapa de teclado.
- **Comprobado frente a Neovim** en 345 casos grabados, con el deshacer, la sangría automática, los fragmentos y el autocompletado propios del editor en el modo inserción.
- **Tu vimrc**: `~/.editora/vimrc` acepta `set`, la familia `map` y una tecla líder, y una asignación puede ejecutar cualquier comando de Editora.
- **Integrados**: vim-surround, sneak y easymotion, varios cursores, `j` y `k` en las ventanas de herramientas, y los modos de Vim en áreas de texto como el mensaje de commit.

Actívalo en **Ajustes → Mapas de teclado → Vim** o con **Mapa de teclado: Alternar el modo Vim (Alfa)**. Es nuevo y aún tiene asperezas; la [guía del modo Vim](/docs/vim/) lista lo que cubre.

Consulta la [guía de mapas de teclado](/docs/keymaps/#the-five-keymaps).
