---
title: "Archivos cifrados"
summary: "Abre, edita y guarda archivos <code>.gpg</code>, <code>.pgp</code> y <code>.asc</code> cifrados con GnuPG como el texto que contienen, con tu propio <code>gpg</code> y tu anillo de claves. El texto en claro nunca llega al disco."
description: "Edita archivos .gpg, .pgp y .asc cifrados con GnuPG como texto en claro, con tu propio gpg y tu anillo de claves. El texto en claro nunca llega al disco."
alt: "Cifrando README.md: el selector de destinatarios con dos personas elegidas, un menú de formato y un botón Cifrar para 2 personas"
source: "98d217b4901c"
---

---
---
Abre `notes.md.gpg` y editas un archivo Markdown, con resaltado y vista previa de Markdown. Guardar lo vuelve a cifrar, para las mismas personas y en el mismo formato, antes de que nada llegue al disco; un guardado que no se puede cifrar no escribe nada y explica por qué. Editora usa el `gpg` que ya tienes, con tu anillo de claves, tus ajustes de confianza, tus tarjetas inteligentes y tu caché de frases de contraseña, y nunca te pide exportar una clave.

- **Cifrar archivo…** escribe el archivo activo cifrado junto al original (`notes.md` → `notes.md.gpg`, o `.asc` para ASCII armor), y Guardar como con un nombre `.gpg` o `.asc` hace lo mismo. El original en claro se queda hasta que eliges **Mover el original a la papelera** o **Conservarlo**.
- El **selector de destinatarios** elige quién puede abrir el archivo: las claves públicas de personas de tu anillo de claves, la tuya incluida de forma predeterminada, o una frase de contraseña. Una clave que no has verificado muestra su huella, y el archivo `.gpg-id` de una carpeta, tal como lo escribe el gestor de contraseñas `pass`, establece los destinatarios predeterminados.
- La pestaña lleva un candado, y la barra de estado indica para quién está cifrado el archivo. **Bloquear archivo** saca el texto de la memoria hasta que lo vuelvas a descifrar, y las pestañas restauradas al iniciar siguen bloqueadas hasta que pulsas Intro, así que el inicio nunca te pide una serie de frases de contraseña.
- **Cifrar la selección…** y **Descifrar el bloque del cursor** gestionan un mensaje con armadura dentro de un texto por lo demás en claro, y **Firmar texto en claro**, **Firmar archivo (firma separada)** y **Verificar la firma** firman y comprueban texto y archivos.

Mientras un archivo cifrado está abierto, Editora mantiene su texto fuera de la recuperación tras fallos, el Historial local, las notas personales, las barras de cambios y el blame de Git, la vista previa HTML en vivo, los agentes y las acciones de IA, y los servidores de lenguaje salvo que lo permitas. Exportar, imprimir y las herramientas externas preguntan antes. Los archivos de un [proyecto remoto](/features/remote-sftp/) se descifran en tu equipo, donde están tus claves.

Consulta la [guía de archivos cifrados](/docs/encrypted-files/).
