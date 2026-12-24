---
title: "Una barra de menús sobre los mismos comandos"
summary: "Menús <strong>Archivo / Editar / Buscar / Ver / Navegar / Código / Ejecutar / Git / Herramientas / Ventana / Ayuda</strong>, construidos sobre el registro de comandos, así que cada elemento muestra su atajo actual. Ocúltala con una sola pulsación."
description: "Menús de Archivo a Ayuda construidos sobre el registro de comandos, cada elemento con su atajo actual. En Windows y Linux la barra de menús comparte la barra de título por defecto."
alt: "El menú Git abierto, con sus comandos y atajos y submenús como Ramas y Stash"
source: "91a3a1831655"
---

La paleta de comandos encuentra cualquier cosa que sepas nombrar, pero cuesta explorarla. La barra de menús sirve para ver lo que puede hacer el editor: once menús, de **Archivo** a **Ayuda**, cada elemento un [comando](/features/command-driven-core/) registrado, así que un menú nunca nombra una acción que no existe.

## Explora lo que puede hacer Editora

- **Atajos actuales**: cada elemento muestra su atajo de teclado actual y se actualiza cuando [cambias de mapa de teclado](/features/keymaps/).
- **Un mapa estable**: un comando cuya función está desactivada aparece en gris en lugar de desaparecer, así que los menús nunca se reorganizan solos.
- **Los mismos iconos en todas partes**: un elemento lleva el icono que esa acción tiene en los menús contextuales, así que Guardar se ve igual llegues desde donde llegues.
- **Menús cortos**: los elementos de uso diario quedan arriba y el resto un nivel más abajo. Git agrupa sus comandos según aquello sobre lo que actúan, Ejecutar reparte el depurador en cuatro submenús y **Archivo ▸ Exportar** contiene los formatos de exportación.
- **Una selección cuidada**: Editora tiene más de 1.600 comandos, así que los menús contienen los útiles y la paleta sigue siendo el índice completo.

## Que no estorbe

- **Desde el teclado**: **Vista: enfocar la barra de menús** (`F10` en el mapa de teclado de Emacs, `Ctrl+Shift+F10` en CUA, VS Code y Sublime Text) abre el primer menú.
- **Una sola fila de elementos de ventana**: en Linux y Windows los menús comparten la barra de título de la ventana, lo que devuelve una fila entera al editor. Desactiva **Combinar la barra de menús con la barra de título** en **Ajustes → Interfaz** para usar la barra de título del sistema; se aplica tras reiniciar.
- **En macOS** los menús están en la barra de menús del sistema.
- **Ocúltala** con **Vista: mostrar u ocultar la barra de menús**. Se oculta sola en los modos Zen y Experto, y el [modo Simple](/features/simple-ui-mode/) conserva una barra de menús reducida, porque quien usa el editor por primera vez es quien más probablemente la explore.

**Activada por defecto.** Desactívala en **Ajustes → Interfaz → Elementos de la ventana**. Consulta la [guía del espacio de trabajo](/docs/workspace-layout/#window-chrome).
