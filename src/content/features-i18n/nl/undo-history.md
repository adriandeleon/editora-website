---
title: "Geschiedenis ongedaan maken"
summary: "Een tijdlijn van het bestand terwijl je het bewerkt, één checkpoint per reeks toetsaanslagen. Spring terug naar elke recente toestand vanuit een filterbare popup, zonder veertig keer op ongedaan maken te drukken."
description: "Een tijdlijn van checkpoints in de sessie, één per reeks toetsaanslagen. Spring terug naar elke eerdere toestand van de buffer vanuit een popup of een toolvenster."
alt: "Het venster Geschiedenis ongedaan maken naast een Python-bestand, met elke bewerking en de tijd ervan"
source: "534a7379d336"
---

Ga terug naar hoe het bestand er een paar minuten geleden uitzag zonder steeds weer op ongedaan maken te drukken. Editora bewaart een checkpoint voor elke reeks toetsaanslagen, zodat je de gewenste toestand uit een lijst kunt kiezen.

- **Kies een checkpoint** met **Geschiedenis ongedaan maken: Checkpoint kiezen…** (`M-g v` in het Emacs-sneltoetsenschema). Elk item toont de cursorregel en de tijd, en de lijst filtert terwijl je typt.
- **Maak de sprong ongedaan** als je de verkeerde koos: een checkpoint herstellen is één stap die je ongedaan kunt maken.
- **Houd het vastgezet** in het toolvenster **Geschiedenis ongedaan maken** (`M-g u` in het Emacs-sneltoetsenschema), waar dubbelklikken of Enter terugspringt. De knop in de zijbalk staat uit tot je hem aanzet in **Instellingen → Toolvensters**.
- **Tot 50 checkpoints** per bestand, binnen een gedeeld geheugenbudget, bewaard voor de sessie.

Geschiedenis ongedaan maken is fijnmaziger dan [Lokale geschiedenis](/features/local-file-history/), die opgeslagen versies over sessies heen bewaart. Voor zeer grote bestanden staat het uit. De andere sneltoetsenschema's voeren beide opdrachten uit via het palet.

Zie de [handleiding Geschiedenis ongedaan maken](/docs/undo-history/#the-popup-recommended).
