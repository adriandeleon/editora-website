---
title: "Ejecutar archivos y clases principales"
summary: "Ejecuta el archivo que estás viendo desde un ▶ en el margen: un script, un programa o la clase <code>main</code> de un proyecto, en la mayoría de los lenguajes que admite Editora. La salida, la entrada y las trazas de pila clicables están en la consola Ejecutar."
description: "Ejecuta un archivo Java, Python, Node.js, shell, Kotlin, Ruby, PHP, Go o Rust, y muchos más, desde un botón en el margen, con entrada y trazas de pila clicables."
alt: "Un script Python con un ▶ en el margen y su salida en la ventana Ejecutar de abajo"
source: "676aadc310cb"
---

---
---
Un ▶ verde en el margen ejecuta el archivo que estás viendo, sin nada que configurar antes. Elige el entorno de ejecución que pide el proyecto, como su `.venv`, su `.nvmrc` o su JDK, y funciona con los servicios de lenguaje desactivados.

## Qué ejecuta el ▶

- **Scripts**: Python, Node.js y TypeScript, shell, Ruby, PHP, Deno, Elixir y PowerShell.
- **Archivos de la JVM**: un programa Java de un solo archivo o compacto, Groovy, Kotlin, Scala y Clojure, cada uno mediante su propia compilación cuando la tiene.
- **Programas compilados**: C, C++, Go, Rust y Dart, compilados como los compila Depurar y luego ejecutados.
- **Pruebas**: un archivo de pruebas se ejecuta con su propio runner, como pytest, Jest, Vitest, RSpec, PHPUnit o GoogleTest, con cada prueba listada en Resultados de pruebas.
- **Aplicaciones web**: Django, Flask, FastAPI, Rails, PHP y Electron arrancan su servidor.

La página de cada lenguaje en [Lenguajes](/docs/languages/) dice exactamente qué ejecuta su ▶.

**Archivo: Ejecutar** es `C-c r` en el mapa de teclado de Emacs y `Ctrl+Shift+B` en el de VS Code (`Cmd+Shift+B` en macOS). **Ejecutar: repetir última** vuelve a ejecutar el último archivo con los mismos argumentos.

## La clase principal de un proyecto

En un proyecto Maven o Gradle, hay un ▶ junto a cada `public static void main`, y **Ejecutar: Ejecutar clase principal…** elige cualquiera de ellos. El classpath viene del servidor de lenguaje de Java, o de la herramienta de compilación cuando el servidor no está configurado.

## La consola Ejecutar

- **Entrada**: la consola acepta `stdin`, así que funcionan los programas que leen entrada, y **Ejecutar: terminar la entrada del programa** la cierra.
- **Trazas de pila clicables**: los marcos de Java, Python y Node.js, los errores de shell y las ubicaciones de pytest abren el archivo en esa línea.
- **Los colores y las barras de progreso** se muestran tal como los imprime el programa.
- **Los argumentos del programa** se conservan por archivo entre ejecuciones.
- **El entorno de ejecución** con el que se ejecuta el programa aparece junto a la consola, como *Python 3.13.5*, leído del programa que se ejecutó.
- **Detener** da a un programa Python la oportunidad de ejecutar sus bloques `finally` en macOS y Linux.

## Ejecuciones con traza, remotas y guardadas

- **Ejecutar: ejecutar con traza** ejecuta un script de shell con `bash -x`, y cada línea trazada enlaza con su código fuente.
- Un archivo de una [carpeta remota](/features/remote-sftp/) se ejecuta en su host, con la misma salida, entrada y Detener.
- Para lo que ejecutes más de una vez, guarda una [configuración de ejecución](/features/run-configurations/).

Consulta la [guía de ejecución de programas](/docs/run-debug/#running-files).
