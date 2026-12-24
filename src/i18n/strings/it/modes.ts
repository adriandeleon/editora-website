// Italian strings for modes; English source: src/i18n/strings/en/modes.ts.
import type { Translation } from "../../ui";

export default {
  zen: {
    name: "Zen",
    tag: "Concentrazione",
    blurb:
      "Solo il testo. Tutte le barre, il margine e la minimappa sono nascosti. Ciò che hai attivato continua a funzionare dietro le quinte.",
    shows: ["Nient’altro che il tuo file"],
  },
  expert: {
    name: "Expert",
    tag: "Concentrazione",
    blurb:
      "La cornice della finestra sparisce, l’editor resta intero: numeri di riga, minimappa, barra di stato, evidenziazione della riga corrente.",
    shows: ["Numeri di riga", "Minimappa", "Barra di stato"],
  },
  simple: {
    name: "UI semplice",
    tag: "Essenziale",
    blurb:
      "Un semplice editor di testo. Barra degli strumenti e schede familiari, niente margine, e i meccanismi pesanti spenti del tutto.",
    shows: ["Barra degli strumenti + schede", "Niente LSP, git né debug"],
  },
  full: {
    name: "IDE completo",
    how: "Disposizione predefinita",
    tag: "Tutto",
    blurb:
      "L’interfaccia completa: git e GitHub, strumenti di build e anteprime dal vivo subito pronti, più {count} language server e debug passo passo una volta installati i relativi strumenti.",
    shows: ["Finestre strumenti", "Margine + minimappa", "Tutte le funzionalità disponibili"],
  },
  detail: "{name}: guarda la modalità nel dettaglio",
  note: "Zen ed Expert <em>nascondono</em> soltanto l’interfaccia; sotto, tutto continua a funzionare. La UI semplice è quella che spegne le funzionalità pesanti. Ognuna è a un comando di distanza nella palette (Zen ed Expert hanno anche una combinazione nella mappatura Emacs, mostrata sopra), ed Editora può avviarsi direttamente in una di esse (<code>--zen</code>, <code>--expert</code>, <code>--simple</code>).",
} satisfies Translation<"modes">;
