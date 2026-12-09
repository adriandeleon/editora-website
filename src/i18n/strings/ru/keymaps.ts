// Russian strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "Выделить раскладку",
  default: "(по умолчанию)",
  action: "Действие",
  notBound: "не назначено",
  actions: {
    palette: "Палитра команд",
    save: "Сохранить",
    goToFile: "Перейти к файлу",
    findInFile: "Поиск в файле",
    findInFiles: "Поиск в файлах",
    replace: "Заменить",
    toggleComment: "Переключить комментарий",
    duplicateLine: "Дублировать строку",
    moveLineUp: "Переместить строку вверх",
    undo: "Отменить",
    goToDefinition: "Перейти к определению",
    goToLine: "Перейти к строке",
  },
  note: "Показаны сочетания для Windows/Linux; в macOS обычно вместо Ctrl используется <kbd>&#8984;</kbd>. Emacs — раскладка по умолчанию со своей нотацией: <kbd>C-</kbd> — это Ctrl, а <kbd>M-</kbd> — Alt (Option в macOS). Любое сочетание можно изменить в настройках, а пустая ячейка лишь означает, что в этой раскладке действие вызывается из палитры.",
} satisfies Translation<"keymaps">;
