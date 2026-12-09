---
title: "Cliente HTTP"
summary: "Ejecuta peticiones <code>.http</code> / <code>.rest</code> desde un ▶ del margen o una tecla, con entornos, variables, encadenamiento de peticiones y una vista de respuesta que muestra exactamente lo que se envió. Basado en el cliente HTTP del JDK."
description: "Ejecuta peticiones .http y .rest desde el editor o con editora http en la línea de comandos, con entornos, variables, encadenamiento y pruebas."
alt: "Un archivo .http con dos peticiones y un script de pruebas, junto a la respuesta JSON de un 200 OK"
source: "a5d70c7cdf38"
---

---
---
Prueba una API sin salir del editor. Escribe peticiones en un archivo `.http` o `.rest`, envía una con el ▶ verde que tiene al lado y lee la respuesta junto a la petición que la produjo. No hay nada más que instalar.

**HTTP: Ejecutar la petición en el cursor** es `C-c C-c` en el mapa de teclado de Emacs y `Ctrl+Alt+R` en los demás mapas de teclado (consulta los [atajos de teclado](/keybindings/) para macOS). **HTTP: Ejecutar todas las peticiones del archivo** es `C-c C-r` en el mapa de teclado de Emacs.

## Escribe peticiones

- **El formato de peticiones HTTP de JetBrains**, con las peticiones separadas por `###`, y también parte de la sintaxis de VS Code REST Client.
- **Variables y entornos**: `{{name}}` sale del archivo, de un entorno de `http-client.env.json` elegido en la píldora Entorno, de un archivo `.env` o de un valor dinámico como `{{$uuid}}`.
- **Encadenamiento**: una petición lee un valor de una respuesta anterior, así que un inicio de sesión pasa el token a la siguiente llamada.
- **Cuerpos y autenticación**: cuerpos multipart y de archivo, y abreviaturas para Basic y Digest.
- **Ayuda mientras escribes**: `{{` ofrece las variables disponibles, y una variable desconocida se subraya, con una corrección que cambia a un entorno que la define.

## Prueba la respuesta

- **Las líneas `# @assert`** comprueban el estado, una cabecera o un valor JSON sin escribir código.
- **Los manejadores de respuesta en JavaScript** ejecutan scripts `client.test(…)` al estilo de JetBrains en tu propio Node.js.
- **Los scripts previos a la petición** firman una petición o establecen sus variables antes de enviarla.
- **Carpetas de confianza**: los scripts se ejecutan, y las peticiones leen tu entorno, solo en carpetas en las que confías, o después de que des tu conformidad.

## Lee la respuesta

- **Junto a la petición**: la respuesta se abre como vista previa del archivo `.http`, con el estado, el tiempo y el tamaño en su cabecera.
- **Las pestañas** contienen el cuerpo, formateado y resaltado, las cabeceras, los resultados de las pruebas, la petición exactamente como se envió y las advertencias.
- **Resultados en cada línea de petición**, como `200 OK · 83 ms · ✗ 1 of 3 tests`, y un mensaje claro cuando no hubo respuesta.
- **Historial**: se guardan las últimas 10 respuestas de cada archivo, con las cabeceras de credenciales enmascaradas.
- **cURL**: **HTTP: Copiar la petición como cURL** da un comando seguro de pegar, y **HTTP: Importar cURL del portapapeles** toma la copia de un navegador.

## Ejecuta desde la línea de comandos

`editora http` (`editora-cli http` en Windows) ejecuta todas las peticiones de un archivo en orden, con el mismo encadenamiento, comprobaciones y manejadores, para CI y scripts. Acepta un entorno y variables, escribe un informe JUnit XML con `--report` y termina con 1 cuando falla una petición o una prueba. `editora http --help` lista todas las opciones.

**Activado de forma predeterminada.** Desactívalo en **Ajustes → Web**. Consulta la [guía del cliente HTTP](/docs/http-client/#writing-requests).
