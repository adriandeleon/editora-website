---
title: "Servidor MCP"
summary: "Permite que un agente de IA como Claude Code lea lo que tienes abierto en Editora, proponga ediciones que aceptas o rechazas y participe en la revisión de código. Solo en loopback, pregunta antes de actuar y está desactivado por defecto."
description: "Un servidor MCP solo en loopback dentro de Editora: agentes como Claude Code leen el estado del editor, proponen ediciones, ejecutan comandos que apruebas y dejan comentarios de revisión."
alt: "Ajustes → Servidor MCP con el servidor MCP en loopback activado"
source: "029d5cc9d37d"
---

El servidor MCP permite que un agente de IA como Claude Code trabaje con el editor que tienes abierto. El agente ve tus archivos, problemas y estado de Git, y actúa mediante los propios comandos de Editora, donde puedes ver y deshacer lo que hace.

## Configúralo una vez

- **Un comando para Claude Code**: `claude mcp add --scope user editora -- editora mcp`. Encuentra el editor en ejecución por sí solo y sigue funcionando después de que Editora se reinicie. **Copiar comando de conexión** en **Ajustes → Servidor MCP** copia la línea.
- **Claude Desktop** instala las herramientas de Editora desde una extensión, y un plugin de Claude Code añade skills de revisión y comandos de barra.

## Lo que puede hacer un agente

- **Leer el estado en directo**: archivos abiertos con texto sin guardar, la selección, diagnósticos, símbolos, definiciones, referencias e información al pasar el ratón, estado de Git, Historial local, resultados de pruebas y el depurador en pausa.
- **Vigilar recursos**: se le avisa cuando un archivo se abre o se cierra y cuando uno vigilado cambia.
- **Proponer ediciones**: una edición se abre como un diff con el motivo del agente, y tú la aceptas, la cambias o la rechazas.
- **Ejecutar comandos que apruebas**: se te pregunta antes por cada comando que ejecuta, con **Permitir siempre** para uno en el que confías.
- **Participar en la revisión de código**: listar hilos de revisión, dejar hallazgos en líneas, responder y resolver lo que ha corregido.
- **Refactorizar y depurar**: renombrar un símbolo, aplicar una corrección rápida o formatear mediante el servidor de lenguaje, y ejecutar una prueba fallida en el depurador.

## Sigue en tus manos

- **Preguntar es lo predeterminado.** Las ediciones se proponen y los comandos se consultan antes, también en instalaciones anteriores a este cambio. Un agente no puede desactivar ninguna de las dos cosas.
- **Deshaz lo que hizo.** **Agente: Revisar cambios** muestra lo que cambió una tanda de ediciones del agente, y **Revertir turno** lo deshace.
- **Solo en este equipo.** El servidor escucha en loopback, necesita un token y rechaza las peticiones de páginas web.
- **Fuera de los lugares privados.** Las ediciones no se permiten en la carpeta de configuración de Editora, en la carpeta `.editora/` de un proyecto ni en carpetas de control de versiones como `.git/`, y ninguna herramienta lee un archivo cifrado.

**Desactivado por defecto.** Actívalo en **Ajustes → Servidor MCP** o con **Ver: Alternar el servidor MCP**, y acepta el aviso de seguridad. Consulta la [guía del servidor MCP](/docs/mcp/#enabling-and-connecting).
