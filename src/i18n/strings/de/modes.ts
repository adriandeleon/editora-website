// German strings for modes; English source: src/i18n/strings/en/modes.ts.
import type { Translation } from "../../ui";

export default {
  zen: {
    name: "Zen",
    tag: "Fokus",
    blurb:
      "Nur der Text. Alle Leisten, die Randleiste und die Minimap sind ausgeblendet. Was Sie eingeschaltet haben, läuft dahinter weiter.",
    shows: ["Nichts als Ihre Datei"],
  },
  expert: {
    name: "Experte",
    tag: "Fokus",
    blurb:
      "Das Fenster-Drumherum verschwindet, der Editor bleibt vollständig: Zeilennummern, Minimap, Statusleiste, Hervorhebung der aktuellen Zeile.",
    shows: ["Zeilennummern", "Minimap", "Statusleiste"],
  },
  simple: {
    name: "Einfache UI",
    tag: "Schlicht",
    blurb:
      "Ein schlichter Texteditor. Vertraute Symbolleiste und Tabs, keine Randleiste, und die schweren Funktionen ganz abgeschaltet.",
    shows: ["Symbolleiste + Tabs", "Kein LSP, Git oder Debugging"],
  },
  full: {
    name: "Vollständige IDE",
    how: "Standardlayout",
    tag: "Alles",
    blurb:
      "Die ganze Oberfläche: Git und GitHub, Build-Werkzeuge und Live-Vorschauen von Anfang an, dazu {count} Sprachserver und schrittweises Debugging, sobald ihre Werkzeuge installiert sind.",
    shows: ["Werkzeugfenster", "Randleiste + Minimap", "Alle Funktionen verfügbar"],
  },
  detail: "{name}: den Modus im Detail ansehen",
  note: "Zen und Experte <em>verbergen</em> die Oberfläche nur; alles läuft darunter weiter. Die einfache UI ist der Modus, der die schweren Funktionen abschaltet. Jeder ist einen Palettenbefehl entfernt (Zen und Experte haben in der Emacs-Tastenbelegung auch ein Tastenkürzel, oben gezeigt), und Editora kann direkt in jedem davon starten (<code>--zen</code>, <code>--expert</code>, <code>--simple</code>).",
} satisfies Translation<"modes">;
