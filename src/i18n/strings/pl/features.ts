// Polish strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "Funkcje — Editora",
    description:
      "Wszystkie funkcje Editory, sterowanego klawiaturą edytora ({total}): polecenia i mapy klawiszy, edycja, serwery języka, uruchamianie i debugowanie, Git, podglądy i Mapa projektu.",
    heading: "Funkcje",
    lead: 'Wszystko, co potrafi Editora: {total, plural, one {# funkcja} few {# funkcje} many {# funkcji} other {# funkcji}} w {groups, plural, one {# obszarze} few {# obszarach} many {# obszarach} other {# obszaru}}. Każda karta otwiera stronę ze szczegółami i linkami do <a href="{docs}">dokumentacji</a>; możesz też obejrzeć je wszystkie w <a href="/screenshots">galerii zrzutów ekranu</a>.',
    jumpLabel: "Obszary funkcji",
    projectMap: "Mapa projektu",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← Wszystkie funkcje",
    openShot: "Otwórz zrzut ekranu w pełnym rozmiarze",
    shotSoon: "Zrzut ekranu wkrótce",
    moreIn: "Więcej: {group}",
  },
  shotAlt: "{title} w Editorze",
  groups: {
    "Keyboard & commands": "Klawiatura i polecenia",
    Editing: "Edycja",
    "Code intelligence": "Analiza kodu",
    "Run & debug": "Uruchamianie i debugowanie",
    "Git & diff": "Git i diff",
    "Docs & diagrams": "Dokumenty i diagramy",
    "Workspace & files": "Obszar roboczy i pliki",
    "Customization & extensibility": "Personalizacja i rozszerzalność",
  },
} satisfies Translation<"features">;
