// Dutch strings for modes; English source: src/i18n/strings/en/modes.ts.
import type { Translation } from "../../ui";

export default {
  zen: {
    name: "Zen",
    tag: "Focus",
    blurb:
      "Alleen de tekst. Elke balk, de marge en de minimap zijn verborgen. Wat je hebt aangezet, blijft erachter gewoon draaien.",
    shows: ["Niets dan je bestand"],
  },
  expert: {
    name: "Expert",
    tag: "Focus",
    blurb:
      "Het vensterkader verdwijnt, de editor blijft compleet: regelnummers, minimap, statusbalk, markering van de huidige regel.",
    shows: ["Regelnummers", "Minimap", "Statusbalk"],
  },
  simple: {
    name: "Eenvoudige UI",
    tag: "Eenvoudig",
    blurb:
      "Een gewone teksteditor. Vertrouwde werkbalk en tabbladen, geen marge, en de zware machinerie helemaal uitgeschakeld.",
    shows: ["Werkbalk + tabbladen", "Geen LSP, git of debuggen"],
  },
  full: {
    name: "Volledige IDE",
    how: "Standaardindeling",
    tag: "Alles",
    blurb:
      "De hele interface: git en GitHub, build-tools en live voorbeelden direct uit de doos, plus {count} taalservers en stapsgewijs debuggen zodra hun tools zijn geïnstalleerd.",
    shows: ["Toolvensters", "Marge + minimap", "Elke functie beschikbaar"],
  },
  detail: "{name}: bekijk de modus in detail",
  note: "Zen en Expert <em>verbergen</em> de interface alleen; alles blijft eronder draaien. Eenvoudige UI is de modus die de zware functies uitschakelt. Elke modus is één paletopdracht verwijderd (Zen en Expert hebben ook een toetscombinatie in het Emacs-sneltoetsenschema, hierboven getoond), en Editora kan direct in elk ervan opstarten (<code>--zen</code>, <code>--expert</code>, <code>--simple</code>).",
} satisfies Translation<"modes">;
