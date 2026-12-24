// Russian strings for languages; English source: src/i18n/strings/en/languages.ts.
import type { Translation } from "../../ui";

export default {
  languages: "Языки",
  note: "Их поддерживают {count} языковых серверов, а подсветка синтаксиса TextMate охватывает ещё многие другие.",
  previews: {
    heading: "Живой предпросмотр",
    csv: "Таблица CSV",
    dataTree: "Дерево JSON / YAML / TOML",
    xmlTree: "Дерево XML",
    images: "Изображения",
    hex: "Hex",
  },
} satisfies Translation<"languages">;
