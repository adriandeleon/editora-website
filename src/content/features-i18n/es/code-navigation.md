---
title: "Navegación por el código"
summary: "Ir a símbolo <strong>sin servidor de lenguaje</strong>, desplazamiento fijo, vistazo a la definición, pestañas de vista previa y saltos a archivos relacionados. Muévete por el código sin perder tu sitio."
description: "Ir a símbolo e Ir a la definición sin servidor de lenguaje, enlaces con Ctrl o Cmd, desplazamiento fijo, vistazo a la definición, pestañas de vista previa y archivos relacionados."
alt: "El selector Ir a símbolo del proyecto sobre un archivo Java, con una lista de clases con sus archivos y líneas"
source: "fe517bfb8aa8"
---

Navegar necesita dos cosas: un símbolo tiene que poder **encontrarse**, y tienes que poder saltar a él **sin perder tu sitio**.

## Encuéntralo

- **Ir a símbolo del proyecto** busca cada declaración del proyecto con el índice propio de Editora, así que funciona desde la primera ejecución y en 19 lenguajes sin ningún servidor instalado.
- **Ir a la definición** usa el mismo índice cuando no hay ningún servidor en marcha: busca el nombre del cursor en el archivo y después en el proyecto.
- **Un [servidor de lenguaje](/features/lsp/) en marcha** da mejores respuestas y toma el relevo cuando arranca.
- **Resultados fiables**: el índice omite lo que no tiene claro, así que nunca te lleva a un sitio que no existe.

## No pierdas tu sitio

- **El desplazamiento fijo** fija los encabezados de los ámbitos que contienen el código por encima de este, así que en lo más hondo de un método largo sigues viendo a qué pertenece.
- **Pasar el ratón con Ctrl** (Cmd en macOS) subraya el símbolo bajo el ratón cuando Ir a la definición puede seguirlo; haz clic para ir allí.
- **LSP: Vistazo a la definición** muestra una definición sobre el editor y deja tu posición, el desplazamiento y las pestañas como estaban. Intro hace el salto real; necesita un servidor de lenguaje.
- **Las pestañas de vista previa** reutilizan una sola pestaña mientras exploras en lugar de abrir una por archivo. Su título va en cursiva, y editar el archivo o abrirlo de verdad la convierte en una pestaña normal.
- **Ir: Ubicaciones recientes…** lista el recorrido de la sesión con la línea en la que estabas, y muestra una vista previa de cada una al recorrerlas con las flechas.
- **Ir: Archivo relacionado** (`C-c S-t` en el mapa de teclado de Emacs) salta entre una prueba y su código, una cabecera y su implementación, o un componente y su hoja de estilos.

Consulta la [guía de navegación por el código](/docs/code-navigation/#go-to-symbol-in-project).
