// Russian strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "Возможности — Editora",
    description:
      "Все возможности Editora ({total}), редактора, управляемого с клавиатуры: команды и раскладки, правка, языковые серверы, запуск и отладка, Git, предпросмотр и карта проекта.",
    heading: "Возможности",
    lead: 'Всё, что умеет Editora: {total, plural, one {# возможность} few {# возможности} many {# возможностей} other {# возможности}} в {groups, plural, one {# области} few {# областях} many {# областях} other {# области}}. Каждая карточка открывает страницу с подробностями и ссылками на <a href="{docs}">документацию</a>; все они собраны и в <a href="/screenshots">галерее скриншотов</a>.',
    jumpLabel: "Области возможностей",
    projectMap: "Карта проекта",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← Все возможности",
    openShot: "Открыть скриншот в полном размере",
    shotSoon: "Скриншот скоро появится",
    moreIn: "Ещё в разделе «{group}»",
  },
  shotAlt: "{title} в Editora",
  groups: {
    "Keyboard & commands": "Клавиатура и команды",
    Editing: "Правка",
    "Code intelligence": "Анализ кода",
    "Run & debug": "Запуск и отладка",
    "Git & diff": "Git и сравнение",
    "Docs & diagrams": "Документы и диаграммы",
    "Workspace & files": "Рабочая область и файлы",
    "Customization & extensibility": "Настройка и расширение",
  },
} satisfies Translation<"features">;
