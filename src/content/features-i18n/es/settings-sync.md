---
title: "Sincronización de ajustes"
summary: "Mantiene iguales tus fragmentos, abreviaturas, plantillas, diccionario personal y atajos en todos tus equipos, mediante un repositorio Git privado que es tuyo. Desactivada por defecto."
description: "Sincroniza fragmentos, abreviaturas, plantillas, tu diccionario y tus atajos entre equipos mediante un repositorio Git privado que es tuyo. Desactivada por defecto."
alt: "Ajustes → Sincronización con la URL de un repositorio, los botones Conectar y Crear en GitHub, y qué sincronizar"
source: "1931ab47d173"
---

Crea un fragmento en tu portátil y encuéntralo en tu equipo de sobremesa. No hay cuenta ni servidor de Editora: la sincronización pasa por un repositorio Git privado que es tuyo e inicia sesión con tus propias credenciales de Git.

## Configúrala

- **Conecta** en **Ajustes → Sincronización** pegando la URL del repositorio, o usa **Crear en GitHub…** cuando `gh` tenga la sesión iniciada. Conectar muestra primero lo que traería el repositorio.
- **Tus propias credenciales.** La sincronización usa tu asistente de credenciales de Git o tu clave SSH, y Editora nunca ve un token. Se rechaza una URL de repositorio que contenga una contraseña o un token.
- **Varias cuentas de GitHub.** La sincronización encuentra la cuenta de `gh` que puede leer el repositorio y la sigue usando tras un `gh auth switch`.

## Cuándo sincroniza

- **Por sí sola** tras el arranque, poco después de que cambies algo y cada 15 minutos. Las sincronizaciones automáticas nunca preguntan nada.
- **Cuando quieras** con **Sincronización de ajustes: Sincronizar ahora**. Puedes cancelar una sincronización en curso hasta que empieza a escribir archivos en este equipo.

## Cuando dos equipos no coinciden

- **Entrada por entrada.** Dos equipos que añadieron cada uno un fragmento conservan ambos. Si la misma entrada cambió en los dos, el que sincroniza conserva su versión y la otra queda en el historial del repositorio.
- **Primero, copias de seguridad.** Los archivos que sustituye una sincronización se copian a una carpeta de copias de seguridad en el directorio de configuración.
- **Los fallos, a la vista.** Una sincronización que falla muestra "Sinc. ⚠" en la barra de estado, y la página Sincronización muestra una etiqueta Conectado, No conectado o La sincronización falla, y explica por qué se rechazó Conectar.

## Lo que se queda en cada equipo

Los atajos que cambiaste se sincronizan para todos los mapas de teclado, pero qué mapa de teclado usa cada equipo no. Las demás preferencias de `settings.json`, las macros y los temas se quedan en local.

**Desactivada por defecto.** Actívala en **Ajustes → Sincronización** conectando un repositorio. Consulta la [guía de sincronización de ajustes](/docs/settings-sync/#setting-it-up).
