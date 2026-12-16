// Italian strings for map; English source: src/i18n/strings/en/map.ts.
import type { Translation } from "../../ui";

export default {
  eyebrow: "Mappa del progetto",
  heading: "Il tuo progetto, come una mappa",
  lead: "Un albero dei file mostra una cartella alla volta. La Mappa del progetto stende l’intero percorso su una tela, in una finestra a sé, tiene accanto il codice che stai leggendo e mostra come si collega: chi lo chiama, cosa è cambiato di recente e chi ne è responsabile.",
  heroCaption: "Le cartelle si aprono come colonne lungo il flusso; la Struttura di un file si apre subito dopo.",
  viewFull: "Visualizza a grandezza intera",
  points: {
    canvas: {
      title: "Colonne su una tela",
      body: "Le cartelle si aprono in stile Miller lungo un flusso che scegli tu. Sposta la vista, ingrandisci dal 15% al 225%, e il percorso che hai seguito resta sullo schermo.",
    },
    cards: {
      title: "Schede accanto alla mappa",
      body: "Visualizza in anteprima un file, o un solo metodo, in una scheda legata alla sua riga. Fissala, cercaci dentro, scorri le dichiarazioni.",
    },
    callers: {
      title: "I chiamanti come schede",
      body: "Mostra i chiamanti, o i riferimenti, come schede apre ogni punto di chiamata attorno alla dichiarazione, unito da collegamenti con etichetta.",
    },
    search: {
      title: "Cerca in tutto il progetto",
      body: "Nomi, parti di percorso, # per i file e @ per le dichiarazioni, ordinati mentre digiti, con filtri per Git, note e altro.",
    },
    work: {
      title: "Dove si concentra il lavoro",
      body: "I punti caldi delle modifiche degli ultimi 90 giorni, i responsabili dai file CODEOWNERS o OWNERS e una scheda di panoramica del progetto.",
    },
    trails: {
      title: "Viste di lavoro e percorsi",
      body: "Salva una vista a cui tornare, o registra una visita guidata del codice che il team può committare.",
    },
  },
  explore: "Esplora la Mappa del progetto",
  docs: "Leggi la documentazione della Mappa",
} satisfies Translation<"map">;
