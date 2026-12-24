---
title: "Asistencia de IA"
summary: "Acciones de IA puntuales (explicar, reescribir, mensaje de commit, autocompletado en línea) y un agente de programación integrado mediante ACP. Anthropic, Codex o un modelo local. Desactivado de forma predeterminada."
description: "Acciones de IA opcionales (explicar, reescribir, mensajes de commit, autocompletado en línea) y un agente ACP, con Anthropic, Codex o un modelo local. Desactivado por defecto."
alt: "Ajustes → Agente de IA con el agente activado, Claude Code como cliente activo y el contexto del editor incluido en los prompts"
source: "0830f1befd47"
---

La IA de Editora no se interpone hasta que la pides: acciones rápidas sobre el código que tienes delante, o un agente de programación cuyos cambios esperan tu revisión.

## Acciones rápidas

- **IA: Generar mensaje de commit** escribe un mensaje a partir del diff preparado en la ventana Confirmar.
- **IA: Explicar selección** explica el código seleccionado en un búfer Markdown propio.
- **IA: Reescribir selección…** reescribe la selección según tus instrucciones, como una sola edición que puedes deshacer.
- **Autocompletado en línea** muestra una sugerencia atenuada de una línea en el cursor tras una pausa al escribir, y Tab la acepta. Tiene su propio interruptor y su propio modelo rápido.

## Un agente de programación junto a tu código

- **Tú eliges el agente.** Claude Code es el predeterminado, y también funcionan Gemini CLI, GitHub Copilot CLI, Codex, Qwen Code y OpenCode, mediante el [Agent Client Protocol](https://agentclientprotocol.com). Tú instalas el agente; Editora nunca incluye ninguno.
- **Ve lo que tú ves.** Las lecturas del agente incluyen tus cambios sin guardar.
- **Revisas cada edición.** Sus cambios en archivos abiertos llegan como ediciones del búfer que se pueden deshacer y que guardas tú, y cada acción te pide permiso antes.
- **Revisa y revierte un turno.** **Agente: Revisar cambios** muestra los archivos que escribió un turno, antes frente a ahora, y **Revertir turno** los restaura. El historial de archivos guarda un punto de restauración por turno.
- **Señálale el código.** **Añadir al prompt del agente** añade una selección, un cambio de un diff o un hilo de revisión al prompt, y **Corregir con el agente** le envía un hallazgo de revisión.
- **Usa las herramientas de Editora.** Mientras el [servidor MCP](/features/mcp/) está activo, el agente también puede leer diagnósticos y comentarios de revisión y proponer ediciones a través de él.
- **Se queda en el proyecto.** Sus lecturas y escrituras de archivos no salen de la carpeta del proyecto de su ventana, y te pide que confíes en una carpeta antes de su primer prompt en ella.
- **Una ventana propia.** Para ejecutar varios agentes a la vez, abre el [ADE](/features/ade/).

## Tu modelo, tus claves

- **API de Anthropic**, con la clave de `ANTHROPIC_API_KEY` o de Ajustes.
- **Un modelo local** mediante cualquier servidor compatible con OpenAI, o mediante LM Studio o Bionic, que también pueden ejecutar el agente a través de OpenCode.
- **Codex**, con tu sesión de Codex existente. Ejecuta las acciones rápidas, pero no el autocompletado en línea.
- **Las claves se quedan donde deben.** Cada proveedor guarda su propia clave, endpoint y modelo, así que cambiar de proveedor nunca envía una clave al servidor de otro. Las claves escritas en Ajustes van al llavero del sistema, nunca a `settings.json`.

**Desactivado de forma predeterminada.** Actívalo en **Ajustes → IA**. Consulta la [guía de IA](/docs/ai/#turning-it-on).
