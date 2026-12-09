// Russian strings for languages; English source: src/i18n/strings/en/languages.ts.
import type { Translation } from "../../ui";

export default {
  languages: "Языки",
  note: "Поддерживаются через {count, plural, one {# языковой сервер} few {# языковых сервера} many {# языковых серверов} other {# языкового сервера}}, а подсветка синтаксиса TextMate охватывает ещё многие другие.",
  previews: {
    heading: "Живой предпросмотр",
    csv: "Таблица CSV",
    dataTree: "Дерево JSON / YAML / TOML",
    xmlTree: "Дерево XML",
    images: "Изображения",
    hex: "Hex",
  },
} satisfies Translation<"languages">;
