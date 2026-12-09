// Polish strings for modes; English source: src/i18n/strings/en/modes.ts.
import type { Translation } from "../../ui";

export default {
  zen: {
    name: "Zen",
    tag: "Skupienie",
    blurb:
      "Tylko tekst. Wszystkie paski, margines i minimapa są ukryte. Wszystko, co masz włączone, nadal działa w tle.",
    shows: ["Nic poza twoim plikiem"],
  },
  expert: {
    name: "Ekspert",
    tag: "Skupienie",
    blurb:
      "Elementy okna znikają, a edytor zostaje w całości: numery wierszy, minimapa, pasek stanu, podświetlenie bieżącego wiersza.",
    shows: ["Numery wierszy", "Minimapa", "Pasek stanu"],
  },
  simple: {
    name: "Prosty interfejs",
    tag: "Prostota",
    blurb:
      "Zwykły edytor tekstu. Znajomy pasek narzędzi i karty, bez marginesu, a ciężka maszyneria całkowicie wyłączona.",
    shows: ["Pasek narzędzi + karty", "Bez LSP, gita i debugowania"],
  },
  full: {
    name: "Pełne IDE",
    how: "Układ domyślny",
    tag: "Wszystko",
    blurb:
      "Cały interfejs: git i GitHub, narzędzia budowania i podglądy na żywo od razu, a do tego {count, plural, one {# serwer języka} few {# serwery języka} many {# serwerów języka} other {# serwera języka}} i debugowanie krokowe, gdy tylko zainstalujesz ich narzędzia.",
    shows: ["Okna narzędzi", "Margines + minimapa", "Wszystkie funkcje dostępne"],
  },
  detail: "{name}: zobacz szczegóły trybu",
  note: "Zen i Ekspert tylko <em>ukrywają</em> interfejs; wszystko dalej działa pod spodem. To Prosty interfejs wyłącza ciężkie funkcje. Każdy tryb jest o jedno polecenie z palety (Zen i Ekspert mają też skrót w mapie klawiszy Emacs, pokazany powyżej), a Editora może uruchomić się od razu w dowolnym z nich (<code>--zen</code>, <code>--expert</code>, <code>--simple</code>).",
} satisfies Translation<"modes">;
