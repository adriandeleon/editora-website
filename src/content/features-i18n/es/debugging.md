---
title: "Depuración (DAP)"
summary: "Depuración completa para Java, Python, JavaScript, TypeScript, Groovy, Kotlin, Clojure, Scala, Go, Rust, C, C++, C#, Ruby, PHP, Bash, PowerShell, Elixir, Dart y Lua: puntos de interrupción, entrar/saltar/salir, inspecciones, cambio de valores, ejecutar hasta el cursor, valores en línea, Historial de depuración y una consola interactiva."
description: "Depura 20 lenguajes mediante el Debug Adapter Protocol: puntos de interrupción de todo tipo, paso a paso, inspecciones, valores en línea, historial de depuración y vistas de memoria."
alt: "Un programa Java detenido en un punto de interrupción, con valores en línea y la pila de llamadas y las variables de la ventana de herramientas Depurar"
source: "776cb181886f"
---

Detén un programa donde falla, lee sus valores y avanza paso a paso, en una única ventana de herramientas Depurar que funciona igual en todos los lenguajes.

## Inicia una sesión

**Depurar: Iniciar / Continuar** es `C-c C-d d` en el mapa de teclado de Emacs y `F5` en los mapas de teclado de CUA, Sublime Text y VS Code (consulta los [atajos de teclado](/keybindings/) para IntelliJ IDEA). Primero compila y se detiene si hay errores de compilación.

- **Depurar archivo** en el menú contextual del editor depura el archivo en el que estás.
- **Depurar prueba en el cursor** depura una sola prueba, en JUnit, pytest, Go, Rust, Jest, RSpec, PHPUnit y la mayoría de los demás frameworks.
- **Las aplicaciones web** se depuran tal como se sirven: Django, Flask, FastAPI, Rails, PHP y Electron.
- **Depurar en el navegador…** abre una página en Chrome, Edge o Firefox bajo el depurador.
- **El `launch.json` de VS Code** se inicia como en VS Code, incluidos los compuestos y `preLaunchTask`.
- **Varias sesiones** se ejecutan a la vez, cada una en su propia pestaña.
- **Adjuntar a un proceso…** lista los programas de este equipo que puedes depurar, y Detener deja en marcha el que elijas.
- **Adjuntar a un programa remoto…** depura un programa en C, C++ o Rust bajo gdbserver o lldb-server en otra máquina, y **Adjuntar a Delve remoto…** un programa en Go bajo Delve.
- **Abrir volcado de memoria…** abre lo que dejó un programa en Go, C, C++ o Rust que falló.

## Pon puntos de interrupción

**Depurar: Alternar punto de interrupción** es `C-c C-b` en el mapa de teclado de Emacs y `F9` en los mapas de teclado de CUA, Sublime Text y VS Code.

- **Las condiciones y los recuentos de aciertos** deciden cuándo se detiene un punto de interrupción, y uno **temporal** se elimina solo en cuanto se alcanza.
- **Los logpoints** imprimen un mensaje sin detenerse; Mayús+clic en el margen añade uno.
- **Los puntos de interrupción activados por otro** esperan a que se alcance otro, y los **de registro** anotan la parada y dejan que el programa siga.
- **Los puntos de interrupción en línea** se detienen en la posición del cursor dentro de una línea, no donde empieza la línea.
- **Los puntos de interrupción de lambda, de método y de campo** se detienen dentro de una lambda, al entrar en un método Java o cuando cambia un campo.
- **Los puntos de interrupción de excepciones** se detienen en las excepciones que indiques, como `java.io.*`, y una tarjeta bajo la línea que la lanzó muestra qué se lanzó.
- **Los filtros** limitan un punto de interrupción a ciertos hilos, llamadores o un objeto marcado.
- **Los grupos** activan o desactivan juntos un conjunto de puntos de interrupción, y **exportar e importar** permite compartirlos.

## Avanza por el código

- **Entrar, Saltar y Salir**, con el tiempo que tardó cada paso mostrado tras la línea.
- **Ejecutar hasta el cursor**, o **Forzar ejecución hasta el cursor** pasando por encima de todos los puntos de interrupción.
- **No entrar aquí…** hace que Entrar pase por encima de una clase, un paquete, un módulo o un archivo.
- **Entrar de forma selectiva…** elige la llamada en la que entrar, y **Reiniciar marco** vuelve a ejecutar una función.
- **El reemplazo de código en caliente** carga un cambio guardado de Java en el programa en ejecución.
- **Paso atrás** ejecuta C y C++ hacia atrás en GDB cuando **Depurar: Grabar la ejecución** está activado.
- **Pausa o reanuda un solo hilo** mientras los demás siguen.

## Examina los valores

- **Los valores en línea** acompañan a cada línea mientras está en pausa, y al pasar el ratón un valor se despliega como árbol.
- **El árbol Variables** resalta lo que cambió el último paso y edita un valor en el sitio.
- **Evaluar expresión** ejecuta código en el marco detenido, en su propia ventana o con Alt+clic.
- **La consola de depuración** abre los campos de un objeto en el sitio y pliega `console.group`.
- **Las inspecciones y los valores fijados** se actualizan en cada parada; un valor fijado aparece al final de su línea.
- **Automáticas** lista los valores que usa la línea detenida, y al salir de una función se muestra el valor devuelto allí donde lo indica el depurador.
- **Mostrar valor como** muestra un número en hexadecimal, binario, octal o como carácter.
- **Los renderizadores de tipos** muestran un tipo a tu manera, como un `Money` como `12.50 EUR`.
- **Ver como tabla** abre una lista o un mapa como una tabla ordenable, y un DataFrame de pandas o un array de numpy como sus filas.
- **Marcar objeto** etiqueta un objeto, y **Ver como JSON o XML** da formato a una cadena.

## Mira atrás y profundiza

- **Historial de depuración** muestra una parada anterior tal como era, con su pila, sus valores y sus inspecciones.
- **Volcado de hilos** muestra la pila de cada hilo, incluso en un programa que se ha colgado, y **Pilas en paralelo** las dibuja como un solo árbol.
- **Las vistas Desensamblado y Memoria** avanzan instrucción a instrucción y editan bytes en C, C++, Rust y Go.
- **Fuentes cargadas** abre código sin archivo, como el de `eval`, donde se detiene.

## Lenguajes y adaptadores

El depurador de cada lenguaje se instala por separado: su tarjeta en **Ajustes → Depuración** indica si se ha encontrado y ofrece **Instalar…**. **Depurar: Editar los adaptadores de depuración** añade cualquier otro depurador que hable el Debug Adapter Protocol. Cada página en [Lenguajes](/docs/languages/) indica qué admite su depurador.

**Activado de forma predeterminada.** Desactívalo en **Ajustes → Depuración**. Consulta la [guía de depuración](/docs/debugging/#start-debugging).
