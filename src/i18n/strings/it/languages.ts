// Italian strings for languages; English source: src/i18n/strings/en/languages.ts.
import type { Translation } from "../../ui";

export default {
  languages: "Linguaggi",
  note: "Coperti da {count} language server, più l’evidenziazione della sintassi TextMate per molti altri.",
  previews: {
    heading: "Anteprime dal vivo",
    csv: "Griglia CSV",
    dataTree: "Albero JSON / YAML / TOML",
    xmlTree: "Albero XML",
    images: "Immagini",
    hex: "Esadecimale",
  },
} satisfies Translation<"languages">;
