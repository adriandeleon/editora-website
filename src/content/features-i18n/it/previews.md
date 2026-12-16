---
title: "Anteprime intelligenti dei file"
summary: "Apri un file di dati o di configurazione e leggilo a colpo d’occhio: JSON, YAML, TOML e XML come alberi, i pom di Maven come riepiloghi, OpenAPI come documentazione API, Markwhen come linee temporali, e crontab, systemd o Dockerfile in linguaggio semplice."
description: "Anteprime leggibili di alberi JSON, YAML, TOML e XML, pom di Maven, documentazione OpenAPI, linee temporali Markwhen, e crontab, systemd o Dockerfile in parole semplici."
alt: "Un file di configurazione YAML in vista Diviso: il sorgente a sinistra e il suo albero di dati a destra, con le chiavi name, version, features e authors e i loro valori tipizzati"
source: "1fcf5bd519ea"
---

I file di dati e di configurazione grezzi sono difficili da leggere. Editora dà a ciascuno un’anteprima che mostra cosa significa il file, nelle stesse viste Editor, Diviso e Anteprima del Markdown.

## Dati e specifiche

- **Alberi di dati** per JSON, YAML e TOML, comprimibili e colorati per tipo, e un albero degli elementi per XML.
- **I pom di Maven come riepilogo**: coordinate, dipendenze, plugin, proprietà e profili in colonne allineate, invece del generico albero XML. **Maven: alterna riepilogo POM / vista XML** torna indietro.
- **Documentazione API** per un file OpenAPI 3 o Swagger 2: endpoint, badge dei metodi, parametri, risposte e schemi, con un interruttore per tornare all’albero.
- **Linee temporali Markwhen** per i file `.mw` e `.markwhen`, con una vista calendario mensile ed esportazione JSON.

## File di configurazione in parole semplici

- **crontab**: `30 2 * * 1-5` si legge "Alle 02:30, dal lunedì al venerdì", con i prossimi orari di esecuzione.
- **Unità systemd**, con i prossimi scatti di un timer `OnCalendar=`.
- **Configurazione SSH**, un riepilogo della connessione per ogni host, e i mount di **fstab**.
- **Dockerfile**, un riassunto per ogni fase di build, e i workflow di **GitHub Actions**, con i loro trigger e job.
- **Le righe malformate vengono segnalate**, così l’anteprima intercetta anche gli errori.

## Visualizzatori

- **I file PDF** si aprono in un visualizzatore di pagine in sola lettura.
- **I file SVG** restano modificabili e guadagnano un’anteprima resa in tempo reale.
- **I file binari** si aprono come dump esadecimale.

**Attive per impostazione predefinita.** Disattiva una per una le anteprime di dati, pom, SVG e configurazione in **Impostazioni → Editor → Anteprime dei file**. Consulta la [guida alle anteprime](/docs/previews/).
