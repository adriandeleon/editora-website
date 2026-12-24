---
title: "Modalità Expert"
summary: "Una modalità di concentrazione più leggera di Zen: spariscono barra dei menu, barra degli strumenti, schede, breadcrumb e barre delle finestre strumenti, mentre restano numeri di riga, minimappa e barra di stato."
description: "Una modalità di concentrazione più leggera: spariscono menu, barra degli strumenti, schede, breadcrumb e barre laterali; restano numeri di riga, minimappa e barra di stato."
alt: "Modalità Expert: un file Java con attorno solo i numeri di riga, la minimappa e la barra di stato, e il pulsante E che esce dalla modalità"
source: "de3f0b061651"
---

La modalità Expert toglie la cornice della finestra attorno all’editor e lascia completo l’editor stesso. La [barra dei menu](/features/menu-bar/), la barra degli strumenti, la barra delle schede, il breadcrumb, le barre delle finestre strumenti e le guide degli spazi vengono nascosti; dove i menu condividono la barra del titolo, il titolo e i pulsanti della finestra restano. Restano numeri di riga, minimappa, righelli, guide di indentazione, evidenziazione della riga corrente e barra di stato.

È adatta a chi guida l’editor dalla tastiera e vuole recuperare spazio senza perdere l’orientamento nel file. Non viene disattivato nulla, quindi language server, Git e ogni comando continuano a funzionare.

- Attivala o disattivala con `C-c C-e` nella mappatura Emacs, con **Vista: attiva/disattiva modalità Expert** dalla palette, da **Impostazioni → Interfaccia → Modalità**, oppure avvia l’editor già in questa modalità con l’opzione `--expert`.
- Un piccolo pulsante flottante **E** nell’angolo la disattiva di nuovo.
- Vale per una sola finestra e non cambia mai le impostazioni salvate.
- La modalità Expert e la [modalità Zen](/features/zen-mode/) si escludono a vicenda: attivarne una disattiva l’altra.

Gli altri tre modi di usare l’editor sono la [modalità Zen](/features/zen-mode/), la [modalità UI semplice](/features/simple-ui-mode/) e l’[IDE completo](/features/full-ide/).

Consulta la [guida alle modalità di concentrazione](/docs/workspace-layout/#focus-modes).
