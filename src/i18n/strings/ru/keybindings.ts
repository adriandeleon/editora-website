// Russian strings for keybindings; English source: src/i18n/strings/en/keybindings.ts.
import type { Translation } from "../../ui";

export default {
  title: "Сочетания клавиш — Editora",
  description:
    "Пять раскладок Editora (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA): сочетания клавиш по умолчанию для каждой команды в Windows, Linux и macOS, сгруппированные по областям.",
  heading: "Сочетания клавиш",
  lead: 'В Editora пять раскладок клавиш; выберите одну ниже. По умолчанию используется <strong>Emacs</strong>; переключиться на любую другую (или переназначить любую команду) можно в разделе <strong>Настройки → Раскладки клавиш</strong>. Каждое сочетание вызывает <strong>команду</strong>, поэтому те же действия доступны и из палитры команд (см. полный <a href="/commands">список команд</a>).',
  legend: {
    emacs:
      "Сочетания записаны так, как их записывает Editora. Раскладка <strong>Emacs</strong> на всех платформах использует нотацию Emacs: <kbd>C-</kbd> — Control, <kbd>M-</kbd> — Alt / Option (Meta), <kbd>S-</kbd> — Shift, <kbd>Cmd-</kbd> — Command; клавиши через пробел нажимаются по очереди, например <kbd>C-x</kbd>, затем <kbd>C-s</kbd>.",
    others:
      "Остальные раскладки используют нотацию платформы: <kbd>Ctrl+Shift+P</kbd> в Windows и Linux, а в macOS — <kbd>⌃</kbd> Control, <kbd>⌥</kbd> Option, <kbd>⇧</kbd> Shift, <kbd>⌘</kbd> Command, как в <kbd>⇧⌘P</kbd>. Если у команды несколько сочетаний, первое — то, которое Editora показывает в меню и палитре.",
  },
  platform: "Платформа",
  pc: "Windows / Linux",
  mac: "macOS",
  pcCount: "Команд с сочетанием по умолчанию в Windows и Linux: {count}.",
  macCount: "Команд с сочетанием по умолчанию в macOS: {count}.",
  or: "или",
  note: "<strong>macOS:</strong> для CUA, Sublime Text, VS Code и IntelliJ Editora читает отдельную раскладку для macOS, поэтому некоторые сочетания отличаются не только заменой Ctrl на <kbd>⌘</kbd>; чтобы увидеть их, выберите <em>macOS</em> выше. Раскладка Emacs одинакова на всех платформах. В раскладке Emacs «мёртвые» клавиши Option (<kbd>Option</kbd>+<kbd>e</kbd>/<kbd>i</kbd>/<kbd>u</kbd>/<kbd>n</kbd>/<kbd>`</kbd>) перехватываются системой для ввода диакритики, поэтому некоторые сочетания <kbd>M-</kbd>, например <kbd>M-e</kbd>, там недоступны с клавиатуры. Палитра команд при этом работает.",
} satisfies Translation<"keybindings">;
