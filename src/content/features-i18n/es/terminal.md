---
title: "Terminal"
summary: "Shells en una ventana de herramientas Terminal, en esta máquina o donde se ejecuta el proyecto: un host SSH, un contenedor o WSL. Integración con el shell, búsqueda y rutas clicables."
description: "Shells en una ventana de herramientas Terminal, en esta máquina, un host SSH, un contenedor o WSL, con integración con el shell, búsqueda y rutas clicables."
alt: "La ventana de herramientas Terminal bajo un archivo Java, con una pestaña de shell local que muestra un gráfico de git log en la carpeta del proyecto"
source: "30d2eea6d125"
---

---
---
La ventana de herramientas **Terminal** ejecuta shells dentro de Editora, uno por pestaña, debajo del editor. Se abre con `M-0` en el mapa de teclado de Emacs, ``Ctrl+` `` en los de CUA, Sublime Text y VS Code, y `Alt+F12` en el de IntelliJ IDEA (`Option+F12` en macOS), y **Abrir terminal aquí** en una pestaña, en una carpeta del árbol Proyecto o en la ruta de navegación inicia un shell en esa carpeta. Un terminal con el foco se queda con el teclado, así que `Ctrl+C`, `Escape` y los atajos propios de tu shell funcionan como en cualquier terminal, y `Shift+Escape` vuelve al editor.

- **Donde se ejecuta el proyecto.** El terminal de un [proyecto remoto](/features/remote-sftp/) es un shell en su host SSH, y una carpeta cuyas herramientas se ejecutan en un dev container o en una distribución de WSL tiene un shell dentro de ellos. La etiqueta de cada pestaña indica dónde se ejecuta su shell. Cuando se cae una conexión, la salida se queda bajo un aviso **Reconectar**.
- **Integración con el shell** para bash y zsh: la pestaña sigue la carpeta del shell, `Ctrl+Shift+Up` y `Ctrl+Shift+Down` saltan entre prompts, y **Copiar la salida del último comando** copia lo que imprimió el último comando. Tus propios archivos de inicio se ejecutan como siempre y nunca se modifican.
- **Abre lo que nombra la salida.** Haz clic con `Ctrl` (con `Cmd` en macOS) en un nombre de archivo, un `path:line:column` de un compilador o de una traza de pila, una carpeta o una URL. Los hipervínculos que imprimen los programas (OSC 8) funcionan igual.
- **Busca** en el historial de desplazamiento con `Ctrl+Shift+F` (`Cmd+F` en macOS).
- Los programas a pantalla completa como vim, htop y less funcionan, y los programas que hablan el **protocolo de teclado de kitty**, como Neovim y Helix, reciben teclas sin ambigüedad.
- **La escritura anticipada** muestra al instante lo que escribes en una conexión lenta, antes de que el host lo devuelva.
- Los programas pueden publicar **notificaciones de escritorio** (OSC 9 y OSC 777) y copiar al portapapeles (OSC 52), pero nunca pueden leerlo.
- Una [configuración de ejecución](/features/run-configurations/) puede ejecutar su programa en una pestaña de terminal, para programas que dibujan en la pantalla o leen teclas sueltas.

Los colores siguen el tema del editor, o un esquema de terminal fijo como Solarized, Dracula o Nord. La fuente es la del editor, y los iconos de `eza` y de los prompts powerline se ven sin instalar una Nerd Font. **Ajustes → Terminal** contiene el shell, el historial de desplazamiento y lo demás.

Consulta la [guía del terminal](/docs/terminal/).
