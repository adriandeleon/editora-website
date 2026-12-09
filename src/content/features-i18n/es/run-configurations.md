---
title: "Configuraciones de ejecución"
summary: "Guarda cómo se lanza una clase principal, un script, un programa, un objetivo de make o un script de npm, con sus argumentos, su entorno y un paso previo al lanzamiento, y luego ejecútalo o depúralo desde la barra de herramientas y compártelo con el proyecto."
description: "Guarda cómo se ejecuta una clase principal, un script, un objetivo de make o un script de npm, con argumentos, entorno y un paso previo, y compártelo en el proyecto."
alt: "Una configuración de ejecución de un script Python: script, intérprete, argumentos, carpeta de trabajo, consola y Ejecutar en"
source: "3f163e396522"
---

---
---
Una configuración de ejecución guarda cómo se lanza algo, así que la eliges en la barra de herramientas y pulsas **Ejecutar** o **Depurar** en lugar de volver a escribir los argumentos. La elección se recuerda entre reinicios, y una configuración puede compartirse con el proyecto.

## Qué contiene una configuración

- **Qué lanzar**: una clase principal, un script, un programa, un objetivo de make o un script de npm.
- **Argumentos y entorno**: argumentos del programa y de la VM, y variables de entorno, donde `$NAME` se expande y `@.env` carga un archivo `.env`.
- **Entorno de ejecución**: un JDK para esta configuración, o el intérprete de un script y sus opciones.
- **Carpeta de trabajo**, relativa a la raíz del proyecto.
- **Ejecutar en**: esta máquina, o uno de los [despliegues](/features/deployments/) del proyecto.

## Tipos

Elige un **Tipo** en **Ejecutar: Editar configuraciones de ejecución…**:

- una **clase principal de Java**, encontrada mediante el servidor de lenguaje o tu compilación Maven o Gradle
- un **script de Python** o un **módulo de Python** (`python -m`)
- un **script de Node.js**, o un **script de npm** con nombre ejecutado con el gestor de paquetes del proyecto
- un **script de shell**, ejecutado según su shebang
- un script o programa **Groovy**, **Kotlin**, **Clojure** o **Scala**, con el JDK de la configuración
- un programa **C**, **C++**, **Go**, **Rust** o **Dart**, compilado como lo compila Depurar
- un **objetivo de make**

Todos los tipos salvo shell y make se pueden depurar, y un [compuesto](/docs/debugging-sessions/#compounds) arranca varias configuraciones a la vez. Un script Bash, en cambio, se depura desde su propia pestaña.

## Ejecuta antes un paso

Una configuración puede indicar un comando que se ejecute primero, como una compilación o un generador de código. **Un código de salida distinto de cero detiene el lanzamiento**, así que nunca se ejecuta por accidente un binario desactualizado. En Java, Depurar usa ese paso como su compilación.

## Comparte con el equipo

**Ejecutar: exportar configuraciones al proyecto** las escribe en `.editora/run-configurations.json`, para confirmarlas junto a los [ajustes del proyecto](/features/projects/). **Ejecutar: importar configuraciones del proyecto** las vuelve a combinar **por nombre**, así que importar dos veces nunca duplica y la edición de un compañero actualiza la que ya tienes.

## Comodidades

- **Cada configuración es un comando** de la paleta, así que puede tener su propio atajo de teclado.
- **Ejecutar: añadir una configuración de ejecución** rellena el formulario a partir del archivo abierto: su script, su clase principal y un nombre.
- **El formulario muestra solo los campos** que usa el tipo elegido, y **Examinar…** elige el script, la clase o el script de npm.
- **Una configuración incompleta abre su formulario** en el campo que aún te falta rellenar.
- **El selector de la barra de herramientas** aparece solo en un proyecto que tenga algo que lanzar.

Las configuraciones de ejecución pertenecen a un [proyecto](/features/projects/). Fuera de uno, ejecuta un archivo desde el ▶ del margen (consulta [Ejecutar archivos](/features/run-files/)).

Consulta la [guía de ejecución de programas](/docs/run-debug/#run-configurations).
