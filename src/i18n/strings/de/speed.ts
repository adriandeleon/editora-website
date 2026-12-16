// German strings for speed; English source: src/i18n/strings/en/speed.ts.
import type { Translation } from "../../ui";

export default {
  asOf: "Gemessen im {month} mit Editora {measured} auf einem MacBook Pro mit M5.",
  asOfStale: "Gemessen im {month} mit Editora {measured} auf einem MacBook Pro mit M5; mit {version} noch nicht wiederholt.",
  caption: "Zeit vom Start, bis das Editorfenster mit Ihrer Datei erscheint.",
  methodology:
    "Median aus fünf gemessenen Durchläufen pro Editor (vorab ein verworfener Aufwärmlauf), alle auf einem 14-Zoll-MacBook-Pro (Mac17,2): Apple M5, 10 Kerne (4 Leistungs-, 6 Effizienzkerne), 16 GB Arbeitsspeicher, Apples interne 1-TB-SSD, macOS 27.0 (Build 26A428), am Netzteil, mit Ausgabe auf einem externen 5120×2880-Display. Jeder Durchlauf öffnete dieselbe Markdown-Datei mit 710 Zeilen, ohne geladenes Projekt oder Arbeitsbereich. Jeder Editor wurde zwischen den Durchläufen vollständig beendet und auf dieselbe Weise gestartet. Die Uhr stoppt, wenn ein Fenster dieses Editors den Namen der Datei im Titel trägt, nicht wenn ein Startbildschirm erscheint: IntelliJ zeigt einen Startbildschirm und ein Willkommensfenster, lange bevor sein Editor existiert. Dieser Moment ist das Erscheinen des Fensters, das vor dem Zeichnen des Dateitexts liegt — laut Editoras eigener Instrumentierung liegt das erste Bild mit der Datei bei {firstPaint} gegenüber den {window} hier, und die anderen beiden haben eine eigene Lücke, die wir von außen nicht messen können. Es sind Neustarts mit warmem Seiten-Cache statt eines ersten Starts, und keiner misst die Hintergrundarbeit, die danach weiterläuft.",
  more: '<a href="/compare">Vollständige Methode und ein Vergleich mit Projektordnern</a>.',
} satisfies Translation<"speed">;
