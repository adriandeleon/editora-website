// Spanish strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "Funciones — Editora",
    description:
      "Las {total} funciones de Editora, el editor controlado por teclado: comandos y mapas de teclado, edición, servidores de lenguaje, ejecución y depuración, Git, vistas previas y el Mapa del proyecto.",
    heading: "Funciones",
    lead: 'Todo lo que hace Editora, en {total} funciones repartidas en {groups} áreas. Cada tarjeta abre una página con los detalles y enlaces a la <a href="{docs}">documentación</a>, o puedes verlas todas en la <a href="/screenshots">galería de capturas</a>.',
    jumpLabel: "Áreas de funciones",
    projectMap: "Mapa del proyecto",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← Todas las funciones",
    openShot: "Abrir la captura a tamaño completo",
    shotSoon: "Captura disponible pronto",
    moreIn: "Más en {group}",
  },
  shotAlt: "{title} en Editora",
  groups: {
    "Keyboard & commands": "Teclado y comandos",
    Editing: "Edición",
    "Code intelligence": "Inteligencia de código",
    "Run & debug": "Ejecución y depuración",
    "Git & diff": "Git y diferencias",
    "Docs & diagrams": "Documentos y diagramas",
    "Workspace & files": "Espacio de trabajo y archivos",
    "Customization & extensibility": "Personalización y extensibilidad",
  },
} satisfies Translation<"features">;
