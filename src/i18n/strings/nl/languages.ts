// Dutch strings for languages; English source: src/i18n/strings/en/languages.ts.
import type { Translation } from "../../ui";

export default {
  languages: "Talen",
  note: "Gedekt door {count} taalservers, plus TextMate-syntaxiskleuring voor nog veel meer.",
  previews: {
    heading: "Live voorbeelden",
    csv: "CSV-raster",
    dataTree: "JSON- / YAML- / TOML-boom",
    xmlTree: "XML-boom",
    images: "Afbeeldingen",
    hex: "Hex",
  },
} satisfies Translation<"languages">;
