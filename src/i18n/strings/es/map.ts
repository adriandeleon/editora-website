// Spanish strings for map; English source: src/i18n/strings/en/map.ts.
import type { Translation } from "../../ui";

export default {
  eyebrow: "Mapa del proyecto",
  heading: "Tu proyecto, como un mapa",
  lead: "Un árbol de archivos muestra una carpeta cada vez. El Mapa del proyecto despliega toda la ruta en un lienzo, en una ventana propia, mantiene a su lado el código que estás leyendo y muestra cómo se conecta: quién lo llama, qué ha cambiado últimamente y quién es su responsable.",
  heroCaption: "Las carpetas se abren como columnas a lo largo del flujo; la Estructura de un archivo se abre a continuación.",
  viewFull: "Ver a tamaño completo",
  points: {
    canvas: {
      title: "Columnas en un lienzo",
      body: "Las carpetas se abren al estilo Miller a lo largo del flujo que elijas. Desplázate, haz zoom del 15 % al 225 %, y el camino que has seguido se queda en pantalla.",
    },
    cards: {
      title: "Tarjetas junto al mapa",
      body: "Previsualiza un archivo, o un solo método, en una tarjeta unida a su fila. Fíjala, busca en ella o recorre sus declaraciones.",
    },
    callers: {
      title: "Llamadores como tarjetas",
      body: "Mostrar llamadores como tarjetas o Mostrar referencias como tarjetas abre cada punto de llamada alrededor de la declaración, unidos por conexiones con etiqueta.",
    },
    search: {
      title: "Busca en todo el proyecto",
      body: "Nombres, fragmentos de ruta, # para archivos y @ para declaraciones, ordenados mientras escribes, con filtros para Git, notas y más.",
    },
    work: {
      title: "Dónde se trabaja",
      body: "Calor de los cambios recientes de los últimos 90 días, responsables según los archivos CODEOWNERS u OWNERS y una tarjeta de resumen del proyecto.",
    },
    trails: {
      title: "Vistas de trabajo y recorridos",
      body: "Guarda una vista para volver a ella, o graba un recorrido guiado por el código que el equipo puede confirmar en el repositorio.",
    },
  },
  explore: "Explora el Mapa del proyecto",
  docs: "Lee la documentación del Mapa",
} satisfies Translation<"map">;
