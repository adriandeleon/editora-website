// French strings for languages; English source: src/i18n/strings/en/languages.ts.
import type { Translation } from "../../ui";

export default {
  languages: "Langages",
  note: "Pris en charge par {count} serveurs de langage, avec la coloration syntaxique TextMate pour bien d’autres.",
  previews: {
    heading: "Aperçus en direct",
    csv: "Grille CSV",
    dataTree: "Arbre JSON / YAML / TOML",
    xmlTree: "Arbre XML",
    images: "Images",
    hex: "Hexadécimal",
  },
} satisfies Translation<"languages">;
