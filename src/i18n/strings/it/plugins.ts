// Italian strings for plugins; English source: src/i18n/strings/en/plugins.ts.
import type { Translation } from "../../ui";

export default {
  title: "Registro dei plugin — Editora",
  description:
    "Sfoglia i plugin di Editora, che estendono l’editor con comandi, finestre strumenti e integrazioni e si installano dal registro integrato.",
  heading: "Plugin",
  lead: "Editora è estensibile. I plugin aggiungono comandi, scorciatoie da tastiera, finestre strumenti, voci del menu dell’editor e segmenti della barra di stato. Si scrivono in Java o si dichiarano in un manifest. I {count} plugin qui sotto sono nel registro ufficiale; puoi anche installarne uno da un <code>.zip</code> su disco.",
  installing: "Installazione",
  steps: {
    enable:
      "Attiva i plugin in <strong>Impostazioni → Plugin</strong> (disattivati per impostazione predefinita, e anche in modalità UI semplice).",
    browse:
      "Fai clic su <strong>Sfoglia plugin…</strong> (o esegui {browse} dalla palette) per installare dal registro, oppure su <strong>Installa da file…</strong> per un <code>.zip</code> locale.",
    review:
      "Leggi la finestra <strong>Attivare <em>nome</em> <em>versione</em>?</strong>, che elenca cosa potrà fare il plugin, e scegli <strong>Attiva</strong>. Se annulli, non viene installato nulla.",
    restart: "Riavvia Editora per caricare i plugin appena installati.",
  },
  trust:
    'I plugin hanno accesso completo e non sono isolati in una sandbox: installa solo quelli di cui ti fidi. Consulta la <a href="{docs}">documentazione sui plugin</a> per scriverne di tuoi.',
  catalog: "Catalogo",
  viewSource: "Vedi il sorgente →",
  registry: "Il registro completo si trova su {link}.",
} satisfies Translation<"plugins">;
