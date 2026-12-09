// German strings for languages; English source: src/i18n/strings/en/languages.ts.
import type { Translation } from "../../ui";

export default {
  languages: "Sprachen",
  note: "Abgedeckt von {count} Sprachservern, dazu TextMate-Syntaxhervorhebung für viele weitere.",
  previews: {
    heading: "Live-Vorschauen",
    csv: "CSV-Tabelle",
    dataTree: "JSON-/YAML-/TOML-Baum",
    xmlTree: "XML-Baum",
    images: "Bilder",
    hex: "Hex",
  },
} satisfies Translation<"languages">;
