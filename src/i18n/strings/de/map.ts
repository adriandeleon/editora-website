// German strings for map; English source: src/i18n/strings/en/map.ts.
import type { Translation } from "../../ui";

export default {
  eyebrow: "Projektkarte",
  heading: "Ihr Projekt als Karte",
  lead: "Ein Dateibaum zeigt einen Ordner nach dem anderen. Die Projektkarte legt den ganzen Pfad auf einer Arbeitsfläche in einem eigenen Fenster aus, hält den Code, den Sie lesen, daneben und zeigt, wie alles zusammenhängt: wer ihn aufruft, was sich zuletzt geändert hat und wem er gehört.",
  heroCaption: "Ordner öffnen sich als Spalten entlang des Flusses; die Struktur einer Datei öffnet sich dahinter.",
  viewFull: "In voller Größe ansehen",
  points: {
    canvas: {
      title: "Spalten auf einer Arbeitsfläche",
      body: "Ordner öffnen sich im Miller-Stil entlang eines Flusses, den Sie wählen. Verschieben, von 15 % bis 225 % zoomen, und der Weg, den Sie gekommen sind, bleibt auf dem Bildschirm.",
    },
    cards: {
      title: "Karten neben der Projektkarte",
      body: "Sehen Sie eine Datei oder nur eine Methode in einer Karte, die an ihre Zeile gebunden ist. Anheften, durchsuchen, durch Deklarationen springen.",
    },
    callers: {
      title: "Aufrufer als Karten",
      body: "„Aufrufer als Karten zeigen“ oder „Verweise als Karten zeigen“ öffnet jede Aufrufstelle rund um die Deklaration, verbunden durch beschriftete Kanten.",
    },
    search: {
      title: "Das ganze Projekt durchsuchen",
      body: "Namen, Pfadteile, # für Dateien und @ für Deklarationen, beim Tippen sortiert, mit Filtern für Git, Notizen und mehr.",
    },
    work: {
      title: "Wo die Arbeit passiert",
      body: "Eine Heatmap der Änderungen der letzten 90 Tage, Verantwortliche aus CODEOWNERS- oder OWNERS-Dateien und eine Karte mit dem Projektüberblick.",
    },
    trails: {
      title: "Arbeitsansichten und Rundgänge",
      body: "Speichern Sie eine Ansicht, um zu ihr zurückzukehren, oder zeichnen Sie einen geführten Rundgang durch den Code auf, den das Team committen kann.",
    },
  },
  explore: "Die Projektkarte erkunden",
  docs: "Die Doku zur Karte lesen",
} satisfies Translation<"map">;
