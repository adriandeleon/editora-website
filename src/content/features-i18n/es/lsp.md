---
title: "Servidores de lenguaje (LSP)"
summary: "Ir a la definición, acciones de código, renombrado, sugerencias en línea, inlay hints, un selector de color, jerarquías, diagnósticos y autocompletado mediante 29 servidores de lenguaje (Java, Astro, TypeScript, Python, Go, Rust, C/C++ y más), detectados automáticamente, nunca incluidos."
description: "Definiciones, referencias, renombrado, acciones de código, información al pasar el ratón, inlay hints y diagnósticos de 29 servidores de lenguaje que Editora encuentra en tu PATH o instala."
alt: "Correcciones rápidas para un ArrayList sin resolver en un archivo Java, encima de la ventana Problemas con dos errores"
source: "8cd97907273a"
---

Un servidor de lenguaje es el motor de análisis propio de un lenguaje, el que mantiene su comunidad. Editora funciona con 29 de ellos, así que las definiciones, las correcciones, las refactorizaciones y los errores vienen de las mismas herramientas que ejecutarías en la línea de comandos, en cada lenguaje que uses.

## Leer código

- **Ir a la definición** (`M-.` en el mapa de teclado de Emacs, o Ctrl+clic, Cmd+clic en macOS) salta a la definición de un símbolo, también desde una pestaña con código fuente del JDK o de una biblioteca.
- **Buscar referencias** (`M-S-/`) lista cada uso en la ventana de herramientas **Referencias**, cada línea con su resaltado de sintaxis.
- **Ir a la implementación, a la definición del tipo y a la declaración** aparecen allí donde el servidor los admite.
- **La jerarquía de llamadas y de tipos** se abre como un árbol en la ventana de herramientas **Jerarquía**, y cada nivel se obtiene al expandirlo.
- **Ir al símbolo en el espacio de trabajo** (`M-g s`) busca entre todos los símbolos del proyecto y salta al elegido.
- **La documentación al pasar el ratón** (`C-c h`), **la ayuda de firmas** al escribir `(` o `,`, el resaltado de apariciones y los inlay hints explican el código que tienes delante. Pasa el ratón por un inlay hint para ver más, o haz doble clic en uno que el servidor ofrezca como código para escribirlo.
- **El código fuente de las bibliotecas** se abre con su fuente real cuando un repositorio Maven lo tiene, o descompilado, con **Descargar fuentes** en la pestaña.

## Cambiar código

- **Las acciones de código y correcciones rápidas** (`C-c l a`, o `Ctrl+.` en los demás mapas de teclado, `Cmd+.` en macOS) se abren en el cursor con la corrección preferida del servidor en primer lugar.
- **Organizar importaciones, extraer e integrar** salen del mismo menú. Para Python, Editora añade correcciones que Pyright no tiene: importar un nombre que falta, quitar una importación sin usar, ignorar en esta línea.
- **Renombrar símbolo** (`C-c l r`, `F2` en la mayoría de los demás mapas de teclado) renombra en todo el espacio de trabajo y antes lista cada archivo afectado, para que puedas desmarcar cualquiera.
- **Formatear documento** reformatea el archivo a través del servidor y respeta la indentación propia del archivo. Los archivos Python usan Ruff o Black, también con los servidores de lenguaje desactivados.
- **La generación de código Java** rellena toString, equals y hashCode, constructores, getters y setters, delegados y sobrescrituras, cada uno desde un selector con casillas.
- **Las refactorizaciones Java** que necesitan una respuesta te la piden: mover, extraer interfaz y cambiar firma.
- **El código Java pegado se importa solo**, y un `;` escrito en mitad de una expresión se mueve al final de la sentencia.
- **Sugerencias en línea** de un servidor que ofrece texto fantasma, como el servidor de lenguaje de Copilot: Tab acepta, Escape descarta.
- **Las etiquetas emparejadas se renombran juntas** según la respuesta del servidor en HTML, XML, Astro, JSX y TSX, y un **selector de color** sobre las muestras de color CSS escribe el color en cualquier formato que ofrezca el servidor.

## Ver problemas

- **Los diagnósticos en línea** subrayan los errores, atenúan el código sin usar y tachan las llamadas obsoletas, con marcas en la barra de desplazamiento y en el minimapa.
- **La ventana de herramientas Problemas** muestra el código de regla de cada problema, como `[SC2086]`, y abre la documentación de esa regla. **LSP: compilar proyecto (actualizar todos los problemas)** revisa todo el proyecto.
- **Las code lenses** muestran el número de referencias e implementaciones tras una declaración; haz clic en una para abrir lo que cuenta.
- **Las herramientas del proyecto se suman**: en un proyecto JavaScript o TypeScript de confianza, su propio ESLint, Prettier o Biome revisa y formatea sus archivos, y los scripts de shell tienen ShellCheck y shfmt.

## Servidores

Editora admite servidores para Java, Astro, TypeScript y JavaScript, Python, Go, Rust, C y C++, C#, Ruby, PHP, Kotlin, Groovy, Clojure, Scala, HTML, CSS, XML, YAML, JSON, Bash, Lua, SQL, Terraform, TOML, Dockerfile, Typst, PowerShell, Elixir y Dart.

- **Detectados, nunca incluidos**: Editora usa el servidor de tu PATH, y la tarjeta de cada servidor en **Ajustes → LSP** indica si se encuentra su programa.
- **Instalación con un clic**: un botón **Instalar…** por servidor, un aviso cuando falta el servidor de un archivo, o **Instalar: servidor de lenguaje…** lo descarga, y arranca sin reiniciar.
- **Python** usa Pyright con el intérprete propio del proyecto, que se muestra en la barra de estado y se cambia con **Python: Seleccionar intérprete**.
- **Las carpetas remotas** ejecutan el servidor en el host, encontrado en el PATH del host o configurado por host.
- **Por proyecto**: un [proyecto](/features/projects/) puede confirmar en el repositorio qué servidor usa y si se ejecuta.
- **Seguro en una carpeta en la que no confías**: un servidor que ejecutaría la compilación del proyecto espera hasta que eliges **Confiar en la carpeta**.
- **Un servidor para varias raíces**: Pyright, gopls, rust-analyzer y yaml-language-server atienden una segunda raíz de la ventana, como un subproyecto con su propio `.venv`, sin volver a arrancar.
- **Se cuida solo**: un servidor que falla se reinicia, y uno inactivo se apaga unos minutos después de que se cierre su último archivo.

**Activado por defecto.** Desactívalo en **Ajustes → LSP**; cada servidor arranca en cuanto está instalado. Consulta la [guía de servidores de lenguaje](/docs/lsp/#servers-are-auto-detected-never-bundled).
