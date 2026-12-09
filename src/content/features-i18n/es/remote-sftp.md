---
title: "Archivos remotos (SFTP)"
summary: "Edita archivos en un host remoto por SSH/SFTP, cada carpeta remota como un proyecto en su propia ventana, y ejecuta Git, compilaciones, pruebas, servidores de lenguaje y depuradores en el host, en un contenedor o en una distribución de WSL."
description: "Edita una carpeta remota por SSH y SFTP como un proyecto, y ejecuta Git, compilaciones, pruebas, servidores de lenguaje y depuradores en el host, en un contenedor o en WSL."
alt: "El formulario Conectar a SFTP con los campos de host, puerto, usuario, autenticación, archivo de clave y ruta"
source: "9136fd8daebf"
---

---
---
Abre una carpeta en un servidor y trabaja en ella como si estuviera en tu máquina: Editora edita los archivos por SSH y ejecuta tus herramientas en el host, así que no hay que copiar nada de un lado a otro.

## Conéctate

- **Remoto: Conectar a SFTP…** abre la carpeta remota como un [proyecto](/features/projects/) en su propia ventana. Al reabrirla, pide conectarse y tus pestañas vuelven.
- **Los sitios guardados** están en la ventana de herramientas **Sitios remotos** (`M-g r` en el mapa de teclado de Emacs), en **Ajustes → Remoto** y en la página de bienvenida.
- **Inicia sesión como `ssh`**: primero las claves de tu agente SSH, así que funcionan las llaves de seguridad y las tarjetas inteligentes, luego las claves que nombra `~/.ssh/config` y después tus claves predeterminadas. También sirve un archivo de clave o una contraseña.
- **Lee `~/.ssh/config`**: sus hosts se ofrecen en el formulario, y se siguen ProxyJump e Include.
- **Pregunta durante el inicio de sesión** por una contraseña, una frase de contraseña o un código 2FA, y nunca guarda secretos.

## Trabaja en el host

La edición, el resaltado, la búsqueda, los marcadores, las notas y la vista previa funcionan con archivos remotos, y Guardar escribe directamente en el servidor. En un host al que permites ejecutar comandos, algo que Editora pregunta una vez por host, las herramientas se ejecutan allí por la misma conexión:

- **Git y `gh`**, con el repositorio propio del host.
- **Buscar en archivos** con el ripgrep del host, en un solo comando en lugar de leer cada archivo.
- **Ejecución, compilaciones y pruebas**, con salida y Detener como en una compilación local.
- **Servidores de lenguaje y depuradores** para Python, JavaScript y Java.
- **Un [terminal](/features/terminal/)** en el host, en la carpeta del proyecto.
- **Los cambios externos**, como un `git pull` en el host, actualizan el árbol, Git y los archivos abiertos.

## Herramientas en un contenedor o en WSL

Un proyecto de esta máquina puede ejecutar sus herramientas en otro lugar mientras editas sus archivos aquí:

- **Un contenedor**: el contenedor Docker o Podman en el que está montada la carpeta, encontrado a partir de su dev container o elegido con **Contenedores: Ejecutar las herramientas de este proyecto en un contenedor…**.
- **WSL**: en Windows, la distribución en la que está una carpeta `\\wsl.localhost\…`.

Git, la ejecución, las compilaciones, las pruebas, los servidores de lenguaje y los depuradores se ejecutan entonces allí, con su propio PATH, su entorno y su usuario. Editora pregunta una vez por contenedor o distribución, y **Contenedores: Ejecutar las herramientas de este proyecto aquí** vuelve atrás.

Consulta la [guía de archivos remotos](/docs/remote/).
