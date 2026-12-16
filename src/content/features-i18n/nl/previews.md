---
title: "Slimme bestandsvoorbeelden"
summary: "Open een data- of configuratiebestand en lees het in één oogopslag: JSON, YAML, TOML en XML als bomen, Maven-poms als overzichten, OpenAPI als API-documentatie, Markwhen als tijdlijnen, en crontab, systemd of Dockerfile in gewone taal."
description: "Leesbare voorbeelden: JSON-, YAML-, TOML- en XML-bomen, Maven-poms, OpenAPI-documentatie, Markwhen-tijdlijnen, en crontab, systemd of Dockerfile in gewone taal."
alt: "Een YAML-configuratiebestand in gesplitste weergave: de bron links en de databoom rechts, met de sleutels name, version, features en authors en hun getypeerde waarden"
source: "1fcf5bd519ea"
---

Ruwe data- en configuratiebestanden zijn lastig te lezen. Editora geeft elk ervan een voorbeeld dat laat zien wat het bestand betekent, in dezelfde weergaven Editor, Gesplitst en Voorbeeld als bij Markdown.

## Data en specificaties

- **Databomen** voor JSON, YAML en TOML, inklapbaar en gekleurd per type, en een elementenboom voor XML.
- **Maven-poms als overzicht**: coördinaten, dependencies, plug-ins, properties en profielen in uitgelijnde kolommen, in plaats van de generieke XML-boom. **Maven: POM-overzicht/XML-weergave wisselen** schakelt terug.
- **API-documentatie** voor een OpenAPI 3- of Swagger 2-bestand: endpoints, methodebadges, parameters, responses en schema's, met een schakelaar terug naar de boom.
- **Markwhen-tijdlijnen** voor `.mw`- en `.markwhen`-bestanden, met een maandkalenderweergave en JSON-export.

## Configuratiebestanden in gewone taal

- **crontab**: `30 2 * * 1-5` leest als "Om 02:30, maandag tot en met vrijdag", met de volgende uitvoertijden.
- **systemd-units**, met de volgende triggers van een `OnCalendar=`-timer.
- **SSH-configuratie**, één verbindingsoverzicht per host, en **fstab**-mounts.
- **Dockerfile**, een samenvatting per buildfase, en **GitHub Actions**-workflows, hun triggers en jobs.
- **Foutieve regels worden gemarkeerd**, dus het voorbeeld vangt ook fouten op.

## Viewers

- **PDF-bestanden** openen in een alleen-lezen paginaviewer.
- **SVG-bestanden** blijven bewerkbaar en krijgen een live weergegeven voorbeeld.
- **Binaire bestanden** openen als hexdump.

**Standaard aan.** Zet de voorbeelden voor data, poms, SVG en configuratie een voor een uit in **Instellingen → Editor → Bestandsvoorbeelden**. Zie de [handleiding Voorbeelden](/docs/previews/).
