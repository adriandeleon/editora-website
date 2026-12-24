---
title: "ADE: sesiones de agente"
summary: "Un segundo tipo de ventana, organizado en torno a las sesiones de agente: varias a la vez en tus proyectos, cada una en su propio worktree de Git, con su plan, su diff, su terminal y sus pruebas junto a la transcripción."
description: "Una ventana para sesiones de agentes de código: varias a la vez, cada una en su worktree de Git, con plan, diff, terminal y pruebas junto a la transcripción."
alt: "La ventana ADE: una lista de sesiones de agente, la transcripción de la sesión abierta y su plan en un panel lateral"
source: "f657be100fde"
---

El **ADE** (entorno de desarrollo agéntico) es un segundo tipo de ventana de Editora, para cuando el agente hace el trabajo y tú miras, respondes y revisas. Ejecuta los mismos agentes que el [panel Agente de IA](/features/ai/), sobre las mismas sesiones, así que puedes pasar de uno a otro.

## Varias sesiones a la vez

- **Una sola lista para todos los proyectos.** La barra lateral muestra qué sesiones están trabajando, te esperan o han terminado.
- **Un worktree para cada una.** En un repositorio de Git, una sesión nueva trabaja por defecto en una rama propia, lejos de tus archivos y de las demás sesiones.
- **Empieza desde un issue.** Elige uno de GitHub o GitLab, y su texto va con el primer prompt.

## Todo junto a la transcripción

- **Los paneles laterales** muestran el plan, el diff, un terminal, los archivos, las ejecuciones y pruebas, los problemas, la pull request, una vista previa del navegador, Git y el depurador.
- **Comprobado o no.** Un turno que cambió código indica si el agente hizo alguna comprobación después de su última edición.

## Tú tienes el control

- **Pregunta antes.** Con Claude Code y el agente de Editora, publicar un paquete, desplegar o hacer push de una rama que no sea la de la sesión espera tu respuesta en todos los modos.
- **Deshazlo.** **Rebobinar hasta aquí…** deja los archivos como estaban antes de un prompt. En un repositorio de Git eso incluye los archivos que cambió un comando de shell.
- **Revisa antes de fusionar.** Con **Revisión IA**, un segundo agente de solo lectura comenta los cambios. **Auto-fix**, cuando lo activas, responde a las comprobaciones fallidas, los conflictos y los comentarios de revisión de la pull request.

**En alfa, e inactivo hasta que activas la IA.** Ábrelo con **Ventana: Abrir ADE** o `editora --ade`. Consulta la [guía del ADE](/docs/ade/#before-you-start).
