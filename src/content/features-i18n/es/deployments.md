---
title: "Despliegues"
summary: "Mantén el proyecto aquí y ejecútalo en un host SSH. Antes de cada ejecución, Editora copia lo que ha cambiado a una carpeta de ese host y luego ejecuta o depura el programa en esa copia."
description: "Edita un proyecto en local y ejecútalo o depúralo en un host SSH: antes de cada ejecución, Editora copia allí solo lo que ha cambiado."
alt: "La ventana Despliegues con un despliegue de staging: host, usuario, autenticación, carpeta en el host, Excluir y opciones"
source: "67107d548ac1"
---

---
---
Un **despliegue** te permite editar un proyecto en esta máquina y ejecutar sus programas en otra: un servidor con la base de datos, una máquina con GPU o una con el sistema operativo adecuado. El código fuente, los servidores de lenguaje, Git y el Historial local se quedan aquí. Es lo contrario de una [carpeta remota](/features/remote-sftp/), donde el propio proyecto vive en el host.

- **Ejecutar en.** En la ventana Configuraciones de ejecución, **Ejecutar en** elige **Esta máquina** o uno de los despliegues del proyecto. Al ejecutar, se guardan los archivos editados del proyecto, se copia lo que ha cambiado a la carpeta del despliegue y se ejecuta allí el programa, con los intérpretes y herramientas del host, y con la salida, la entrada y Detener por la misma conexión.
- **Java** se compila en el host con su propio Maven o Gradle. **Depurar** inicia allí el programa y se adjunta a través de la conexión SSH, así que los puntos de interrupción y el paso a paso funcionan sobre los archivos locales.
- **Solo se envía lo que ha cambiado**, como un único flujo comprimido hacia el `tar` del host. Carpetas como `.git/`, `target/` y `node_modules/` se quedan fuera, igual que los archivos que Git ignora (con las opciones predeterminadas), y **Excluir** añade patrones propios. **Subir al guardar** despliega tras cada guardado sin ejecutar nada.
- **Cuidado con los archivos del host.** Un despliegue solo elimina archivos que él mismo envió, pregunta antes de reemplazar un archivo modificado en el host, pregunta antes de un primer despliegue en una carpeta que ya tiene archivos, y rechaza `/`, las carpetas del sistema y la carpeta personal.

**Ejecutar ▸ Despliegue** tiene **Desplegar ahora**, **Comparar con lo desplegado** (el archivo activo junto a su copia, en el visor de diferencias), **Abrir terminal en el despliegue** y **Editar despliegues…**. Un despliegue usa los mismos inicios de sesión SSH y claves de host que una carpeta remota, y el mismo [permiso para ejecutar comandos](/docs/remote/#allowing-a-host-to-run-commands) en el host. No se instala nada en el host, y las contraseñas nunca se guardan.

Consulta la [guía de despliegues](/docs/deployments/#setting-one-up).
