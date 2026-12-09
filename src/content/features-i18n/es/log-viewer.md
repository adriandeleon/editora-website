---
title: "Visor de registros de servidor"
summary: "Abre un archivo de registro, un registro <code>.gz</code> o un flujo en directo de Docker, Kubernetes, journald o SSH con resaltado por gravedad, Seguir, filtros por nivel, patrón y hora, un resumen y registros combinados por hora."
description: "Un modo para registros con colores por gravedad, Seguir, filtros por nivel, patrón y hora, resúmenes, registros combinados y flujos en directo de Docker, Kubernetes o SSH."
alt: "Un archivo .log en modo Visualización con los niveles coloreados, un cuadro de filtro y la traza de pila de un error resaltada"
source: "7fa64aafbb58"
---

---
---
Editora lee los registros de servidor como entradas, no como líneas: cada nivel en su propio color, las líneas nuevas llegando a medida que se escriben y filtros que reducen un registro largo a la parte que importa. Los archivos `.log` se abren así, igual que los registros rotados, `catalina.out`, `syslog` y los archivos cuyo contenido parece un registro.

## Léelo

- **Colores por gravedad** marcan FATAL, ERROR, WARN, INFO, DEBUG y TRACE en la línea y en una barra a lo largo del borde izquierdo, para los formatos habituales de Java, syslog, servidores web, .NET y JSON.
- **Avisos y errores en la barra de desplazamiento**, en ámbar y rojo; pasa el ratón por encima para leer uno y haz clic para ir allí.
- **Los registros comprimidos** como `app.log.2.gz` se abren directamente.

## Síguelo en directo

- **Seguir** muestra las líneas nuevas a medida que crece el archivo, como `tail -f`, y continúa cuando el registro se rota. Actívalo o desactívalo con `C-c C-l t` en el mapa de teclado de Emacs, `Ctrl+Alt+Shift+L` en los demás (`Cmd+Option+Shift+L` en macOS).
- **Los registros muy grandes** se abren por el final, así que las líneas más recientes están ahí al instante.
- **Registro: abrir flujo de registro…** sigue `docker logs -f`, `kubectl logs -f`, `journalctl -f`, un archivo por SSH o cualquier comando, con los mismos filtros.

## Acótalo

- **Los filtros de nivel y patrón** dejan solo lo que quieres mientras escribes. `C-c C-l f` en el mapa de teclado de Emacs les da el foco, `Ctrl+Alt+Shift+F` en los demás (`Cmd+Option+Shift+F` en macOS).
- **Ocultar** descarta las entradas que nunca quieres ver, como las comprobaciones de estado.
- **Entradas completas**: una línea que coincide trae su traza de pila, las líneas conservan sus números reales y la barra cuenta lo que se muestra.
- **Horas**: **Registro: ir a la hora…** salta a un momento, y **Registro: filtrar por hora…** conserva las entradas entre dos horas.
- **Filtros recordados**: un registro se abre con los filtros que le dejaste.

## Entiéndelo

- **Registro: resumir** informa de los niveles, las entradas a lo largo del tiempo, los mensajes más frecuentes y los silencios más largos.
- **Registro: combinar registros…** abre varios registros como uno solo, en el orden en que se escribieron sus entradas.

Los registros se abren en modo Visualización, de solo lectura con un aviso **Activar edición**, y Seguir sigue recibiendo líneas.

**Activado por defecto.** Desactívalo en **Ajustes → Editor → Registros**. Consulta la [guía del visor de registros de servidor](/docs/log-viewer/).
