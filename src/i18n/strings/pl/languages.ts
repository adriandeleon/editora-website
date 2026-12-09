// Polish strings for languages; English source: src/i18n/strings/en/languages.ts.
import type { Translation } from "../../ui";

export default {
  languages: "Języki",
  note: "Obsługiwane przez {count, plural, one {# serwer języka} few {# serwery języka} many {# serwerów języka} other {# serwera języka}}, a do tego podświetlanie składni TextMate dla wielu innych.",
  previews: {
    heading: "Podglądy na żywo",
    csv: "Siatka CSV",
    dataTree: "Drzewo JSON / YAML / TOML",
    xmlTree: "Drzewo XML",
    images: "Obrazy",
    hex: "Hex",
  },
} satisfies Translation<"languages">;
