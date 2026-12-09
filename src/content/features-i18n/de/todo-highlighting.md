---
title: "TODO-Hervorhebung"
summary: "Konfigurierbare Regex-Muster (TODO, FIXME und eigene) werden im Editor hervorgehoben und in einem Werkzeugfenster TODO gesammelt, mit Markierungen auf Scrollleiste und Minimap."
description: "TODO, FIXME und eigene Regex-Muster werden im Editor hervorgehoben, im Fenster TODO aufgelistet und auf Scrollleiste und Minimap markiert."
alt: "Hervorgehobene TODO-Kommentare in einer Java-Datei, mit dem Fenster TODO, das 1.309 Treffer in 163 Dateien zählt"
source: "167ddd4b700a"
---

---
---
Jedes TODO, FIXME und jedes eigene Muster fällt dort auf, wo es geschrieben steht, und wird in einer Liste gesammelt, sodass die Notizen, die Sie im Code hinterlassen, auch wieder aufgegriffen werden.

## Sie sehen

- **Im Text hervorgehoben**, jedes Muster in seiner eigenen Farbe.
- **Markierungen** auf der Scrollleiste und am Rand der Minimap zeigen, wo sie stehen; ein Klick springt hin.
- **Das Fenster TODO** öffnet sich mit `M-g o` in der Emacs-Tastenbelegung oder mit **Werkzeugfenster: TODO** in der Palette und listet jeden Treffer im Projekt, nach Datei gruppiert.
- **Nächster und vorheriger** Treffer in der Datei mit `M-g ]` und `M-g [` in der Emacs-Tastenbelegung oder mit **TODO: Nächster Treffer** in der Palette.

## Sie ordnen

- **Tags und Prioritäten**: Schreiben Sie `TODO [auth] (high) fix token refresh`, und das Fenster TODO gruppiert die Treffer nach Datei, Priorität, Tag oder Schlüsselwort.
- **Aus der Liste bearbeiten**: Rechtsklicken Sie auf einen Treffer, um ihn als erledigt zu markieren, seine Priorität zu setzen oder seinen Text zu ändern, und der Quelltext ändert sich mit.

## Die Muster wählen

**Einstellungen → TODO → TODO-Hervorhebung** legt Name, Regex, Farbe und Groß-/Kleinschreibung jedes Musters fest. Sechs werden mit Editora ausgeliefert: TODO, FIXME, HACK, NOTE, XXX und DONE. Die Regex eines neuen Musters wird aus seinem Namen vorausgefüllt.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → TODO → TODO-Hervorhebung** (**TODO/FIXME-Muster hervorheben**) aus. Siehe den [Leitfaden zur TODO-Hervorhebung](/docs/todo/).
