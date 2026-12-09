---
title: "Recuperación tras fallos"
summary: "Los cambios sin guardar, incluidos los búferes sin título, se conservan mientras trabajas y se te ofrecen de nuevo en el siguiente inicio si Editora no se cerró con normalidad. Restaurar nunca escribe en tus archivos."
description: "Editora guarda una copia de recuperación de los cambios sin guardar, incluidos los búferes sin título, y te los devuelve como pestañas sin guardar tras un fallo."
alt: "Ajustes → Espacio de trabajo con \"Conservar una copia de recuperación de los cambios sin guardar\" activado"
source: "5febfd908b4e"
---

---
---
Editora guarda una copia de recuperación de cada búfer con cambios sin guardar, incluidos los que no tienen título, en todas las ventanas. Las copias se guardan en la carpeta de configuración y se escriben mientras trabajas.

Si Editora no se cerró con normalidad (un fallo, un kill, un cierre de sesión, un corte de luz), el siguiente inicio te ofrece recuperar los cambios.

- Al restaurar, el texto se abre en **pestañas sin guardar**. Nunca escribe en tus archivos, así que tú decides qué guardar.
- Se marca cualquier archivo que haya cambiado en disco mientras tanto.
- La copia se elimina cuando guardas, reviertes o cierras el búfer.
- Si se interrumpe una refactorización que mueve o elimina archivos, la próxima vez que se abra el proyecto Editora ofrece devolver los archivos a su sitio.

Los búferes de más de unos 16,8 millones de caracteres no están cubiertos. **Archivo: Recuperar cambios sin guardar…** muestra lo que se conserva.

**Activado de forma predeterminada.** Desactívalo en **Ajustes → Espacio de trabajo** (**Conservar una copia de recuperación de los cambios sin guardar**) o con **Ver: Alternar recuperación tras fallos**. Consulta la [guía de recuperación tras fallos](/docs/undo-history/#crash-recovery).
