---
title: "Herencia de Emacs"
summary: "El <em>modelo</em> de edición de Emacs, no solo sus atajos: un kill ring y un anillo de marcas, registros, rectángulos <code>C-x r</code>, restricción, reemplazo interactivo, argumentos de prefijo <kbd>C-u</kbd> y movimiento estructural por sexps. Emacs es el mapa de teclado predeterminado."
description: "El modelo de edición de Emacs en Editora: kill ring, anillo de marcas, registros, rectángulos C-x r, restricción, reemplazo interactivo, argumentos C-u y movimiento por sexps."
alt: "La paleta de comandos filtrada por \"kill\", con la lista de comandos de corte de Emacs y sus atajos"
source: "36c90b904d2c"
---

Muchos editores traen un "mapa de teclado de Emacs" que asigna un puñado de atajos a sus propios comandos. Editora construye el modelo que hay debajo, así que los conceptos que un usuario de Emacs busca sin pensar son funciones reales, no alias de atajos. Todos los atajos de abajo están en el mapa de teclado de Emacs, el predeterminado; los mismos comandos están en la paleta y se pueden asignar en los otros cuatro mapas de teclado.

## Cortar y pegar

El kill ring guarda los últimos 120 cortes, los cortes consecutivos se unen en una sola entrada, y el anillo se comparte con el portapapeles del sistema en ambos sentidos.

- **Cortar**: `C-k` línea, `M-d` palabra, `M-backspace` palabra hacia atrás, `C-S-backspace` línea entera, `M-z` hasta un carácter, `C-M-k` sexp.
- **Pegar**: `C-y` pega, y `M-y` recorre hacia atrás el anillo.

## Marca, rectángulos y registros

- **La marca**: `C-space` la establece, `C-x C-space` retrocede por el anillo, `C-x h` marca todo el búfer. El anillo es por búfer, y las marcas se quedan en su texto mientras editas.
- **Rectángulos**: toda la familia `C-x r` funciona sobre las columnas entre punto y marca: cortar, copiar, pegar, eliminar, vaciar, abrir, cadena en el rectángulo y numerar líneas, cada uno como un solo paso de deshacer.
- **Registros de texto**: `C-x r s` copia la región en un registro de un carácter, y `C-x r i` lo inserta.
- **Registros de posición**: `C-x r space` guarda el punto, y `C-x r j` vuelve a él, abriendo el archivo si está cerrado. La posición sigue a las ediciones de su archivo.
- **Editar: Listar registros** los muestra todos. Los registros duran lo que la sesión, un conjunto por ventana.

## Restringir, buscar y moverse

- **Restricción**: `C-x n n`, `C-x n d` y `C-x n f` restringen a la región, a la función o a un bloque plegable, y `C-x n w` amplía. La búsqueda, el reemplazo y las macros solo ven la parte restringida; al guardar se escribe el archivo completo. Consulta [Restricción por estructura](/features/structure-narrowing/).
- **Búsqueda incremental**: `C-s` y `C-r`, repitiendo el atajo para recorrer las coincidencias.
- **Reemplazo interactivo**: `M-S-5` (el `M-%` de Emacs) y `C-M-S-5` para la variante con regex, con las respuestas habituales `y`, `n`, `!`, `.` y `q`.
- **Ocurrencias**: `M-s o` lista cada línea del búfer que coincide.
- **Sexps y funciones**: `C-M-f` y `C-M-b` se mueven por sexps, `C-M-space` marca una, `C-M-a` y `C-M-e` saltan al inicio y al final de una función.
- **Saltar por etiqueta**: `M-g j` y `M-g S-l` saltan a cualquier carácter o línea visible escribiendo su etiqueta, al estilo de avy.

## Repetir y grabar

- **Argumentos de prefijo**: `C-u` repite el siguiente comando, como en `C-u 5 C-n`, o `C-u 40 -` para una fila de guiones.
- **Macros de teclado**: `F3` graba, `F4` detiene, `C-x e` reproduce, y una macro guardada se convierte en un comando que puedes asignar a una tecla. Consulta [Macros de teclado](/features/macros/).
- **M-x** encuentra cualquier comando por su nombre, con su descripción y su tecla, y una fila atenuada explica por qué un comando no se puede ejecutar. Consulta el [núcleo basado en comandos](/features/command-driven-core/).

## El resto de la memoria muscular

- **Transponer**: `C-t`, `M-t` y `C-x C-t`.
- **Rellenar**: `M-q` rellena un párrafo hasta la columna de relleno, con autorelleno opcional.
- **Mayúsculas y minúsculas**: `M-u`, `M-l` y `M-c`.
- **Espacios en blanco y líneas**: `M-\`, `M-space`, `C-x C-o`, `C-o` y `M-S-6` (el `M-^` de Emacs).
- **Comentarios y abreviaturas**: `M-;` comenta, `C-x a g` define una abreviatura y `C-x a e` la expande.
- **Echarse atrás**: `C-g` cancela cualquier cosa.

## Lo que Editora hace de otra manera

- **Sin Elisp.** Editora responde a "¿puede hacer X?" [ejecutando las herramientas que tienes instaladas](/features/doctor/): tu `git`, tu `ripgrep`, tus servidores de lenguaje. Lo amplías con [complementos](/features/plugins/) y el sistema de comandos, así que no sustituye a una configuración de Emacs afinada.
- **Fácil de descubrir de serie.** Cada acción tiene un título y una descripción, Ajustes es una ventana de verdad con casillas, y no deberías necesitar el manual para encontrar una función.
- **Un valor predeterminado, no un requisito.** Se incluyen otros cuatro [mapas de teclado](/features/keymaps/) completos, y cualquier comando se puede reasignar.
- **Ventanas modernas.** Pestañas, ventanas de herramientas, un árbol de proyecto, arrastrar y soltar y un ratón que funciona sustituyen al modelo de búferes y ventanas de Emacs.

## Límites de la adaptación

- `C-u` repite en lugar de pasar un argumento numérico real, así que un argumento negativo no invierte un movimiento.
- Los rectángulos cuentan columnas de caracteres, así que una tabulación cuenta como una.
- No se admiten los registros de números, de rectángulos ni de configuración de ventanas, un anillo de marcas global entre búferes ni dabbrev; `M-/` abre el autocompletado en su lugar.

Consulta la [lista de comandos](/commands/) o los [atajos de teclado](/keybindings/). Consulta la [guía del modelo de edición de Emacs](/docs/editing/#the-emacs-editing-model).
