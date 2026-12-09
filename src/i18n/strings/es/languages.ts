// Spanish strings for languages; English source: src/i18n/strings/en/languages.ts.
import type { Translation } from "../../ui";

export default {
  languages: "Lenguajes",
  note: "Cubiertos por {count} servidores de lenguaje, además del resaltado de sintaxis TextMate para muchos más.",
  previews: {
    heading: "Vistas previas en vivo",
    csv: "Tabla CSV",
    dataTree: "Árbol JSON / YAML / TOML",
    xmlTree: "Árbol XML",
    images: "Imágenes",
    hex: "Hex",
  },
} satisfies Translation<"languages">;
