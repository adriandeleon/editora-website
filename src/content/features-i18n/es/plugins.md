---
title: "Complementos"
summary: "Amplía el editor con comandos, ventanas de herramientas e integraciones. Instala desde el registro firmado integrado o escribe los tuyos (en Java o con un manifiesto sencillo)."
description: "Añade comandos, atajos y ventanas de herramientas con complementos escritos en Java o declarados en un manifiesto, instalados desde un registro firmado con tu consentimiento."
alt: "El selector Explorar complementos con los complementos del registro, sus versiones y descripciones"
source: "98988844078a"
---

Los complementos amplían Editora sin necesidad de hacer un fork. Un complemento añade comandos, atajos de teclado, ventanas de herramientas, elementos del menú del editor y segmentos de la barra de estado.

- **Escribe uno en Java** sobre una API pequeña, o **declara uno** en un manifiesto `plugin.json` con carpetas de fragmentos y plantillas.
- **Instala desde el registro** con **Complementos: explorar complementos**. El índice del registro está firmado y cada descarga se comprueba con su hash SHA-256. Explóralo en la web en el [catálogo de complementos](/plugins/).
- **Instala desde un archivo** con **Complementos: instalar desde archivo…** para un `.zip` local.

## Tú mantienes el control

Los complementos no se ejecutan en un sandbox, así que instala solo aquellos en los que confíes. Editora te ayuda a decidir:

- **Pregunta primero.** El diálogo de consentimiento muestra el código de un complemento, los comandos externos que ejecuta y los atajos que sustituye. No se instala nada hasta que aceptas.
- **Vuelve a preguntar** cuando una actualización cambia el código, los comandos o los atajos que aceptaste.
- **Los comandos integrados están a salvo.** Los comandos de un complemento viven en su propio espacio de nombres, así que no puede sustituir un comando integrado.
- **Es fácil descartar problemas.** Arranca con `--disable-plugins` para una sesión sin ninguno, y [Doctor](/features/doctor/) muestra un complemento que no pudo cargarse o arrancar, o que arrancó despacio.

**Desactivado por defecto.** Actívalo en **Ajustes → Complementos**. Consulta la [guía de complementos](/docs/plugins/#installing).
