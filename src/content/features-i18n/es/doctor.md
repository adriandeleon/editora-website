---
title: "Doctor"
summary: "Una pantalla de estado para cada herramienta externa que usa Editora: qué encontró, qué versión y dónde. Los problemas van primero, con un botón <strong>Instalar…</strong> o <strong>Activar</strong> cuando Editora puede arreglarlo."
description: "Doctor comprueba cada herramienta externa que Editora puede usar, muestra lo que encontró, su versión y su ruta, e instala o activa lo que necesitas."
alt: "Doctor con Git, GitHub CLI, ripgrep y las herramientas de diagramas como encontrados, con sus versiones"
source: "c635359f6222"
---

Editora usa las herramientas instaladas en tu máquina en lugar de incluir sus propias copias. Doctor muestra en una pestaña qué encontró, qué versión es y dónde está, y te ayuda a arreglar lo que falta.

Ábrelo con **Ver: Doctor** desde el menú **Herramientas** o la paleta, desde la página de bienvenida o desde el botón **Abrir Doctor** del registro de mensajes.

## Qué comprueba

Doctor comprueba Git y GitHub CLI, ripgrep, GnuPG, las herramientas de vista previa y de diagramas, cada servidor de lenguaje que hayas activado, los formateadores y linters, cada adaptador de depuración, los intérpretes que usa Ejecutar, las herramientas de compilación, el proveedor y el agente de IA, el motor de contenedores y WSL, y cualquier complemento que no se haya podido cargar. Las filas se agrupan por área, y un área en la que todo está bien se pliega en una línea.

## Solo cuenta lo que usas

- **Primero los problemas.** **Requiere atención**, arriba del todo, reúne lo que falta y lo que se encontró pero aún no se puede usar, como un `gh` sin sesión iniciada o un JDK demasiado antiguo para ejecutar un archivo.
- **Sin falsas alarmas.** Una herramienta que falta solo cuenta cuando la ventana la necesita: hay abierto un archivo de ese lenguaje, el proyecto tiene el archivo indicador de la herramienta, como `pom.xml` o `go.mod`, o has configurado su comando. Si no, la fila dice **Sin instalar**.
- **Siempre al día.** Cada comprobación vuelve a examinar la máquina, y el encabezado indica cuándo se hizo. En un proyecto en un host SSH, en WSL o en un contenedor, el encabezado indica que las filas describen este equipo.

## Arréglalo desde la fila

- **Instalar…** descarga la herramienta, **Activar** enciende una función que está desactivada, **Cómo instalar** explica los pasos cuando Editora no puede hacerlo, y **Ajustes…** abre la página que la configura.
- **Actualizar…** aparece cuando un servidor que Editora instala en una versión probada es más antiguo que esa versión.
- **Buscar versiones más recientes** consulta las últimas versiones de las demás herramientas, solo cuando haces clic, y las lista en **Actualizaciones disponibles**.
- **Copiar el informe** pone el informe completo, con la versión de Editora, el sistema operativo y Java, en el portapapeles para un informe de error.

Consulta la [guía de Doctor](/docs/doctor/#reading-the-report).
