// Spanish strings for plugins; English source: src/i18n/strings/en/plugins.ts.
import type { Translation } from "../../ui";

export default {
  title: "Registro de complementos — Editora",
  description:
    "Explora los complementos de Editora, que amplían el editor con comandos, ventanas de herramientas e integraciones y se instalan desde el registro integrado.",
  heading: "Complementos",
  lead: "Editora es extensible. Los complementos añaden comandos, atajos de teclado, ventanas de herramientas, elementos del menú del editor y segmentos de la barra de estado. Se escriben en Java o se declaran en un manifiesto. Los {count} complementos de abajo están en el registro oficial; también puedes instalar uno desde un <code>.zip</code> en disco.",
  installing: "Instalación",
  steps: {
    enable:
      "Activa los complementos en <strong>Ajustes → Complementos</strong> (están desactivados por defecto, y también en el modo de interfaz simple).",
    browse:
      "Haz clic en <strong>Explorar complementos…</strong> (o ejecuta {browse} desde la paleta) para instalar desde el registro, o en <strong>Instalar desde archivo…</strong> para un <code>.zip</code> local.",
    review:
      "Lee el diálogo <strong>¿Activar <em>nombre</em> <em>versión</em>?</strong>, que enumera lo que podrá hacer el complemento, y elige <strong>Activar</strong>. Si cancelas, no se instala nada.",
    restart: "Reinicia Editora para cargar los complementos recién instalados.",
  },
  trust:
    'Los complementos se ejecutan con acceso completo y sin aislamiento, así que instala solo aquellos en los que confíes. Consulta la <a href="{docs}">documentación de complementos</a> para escribir los tuyos.',
  catalog: "Catálogo",
  viewSource: "Ver el código fuente →",
  registry: "El registro completo está en {link}.",
} satisfies Translation<"plugins">;
