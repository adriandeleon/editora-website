---
title: "Encodages de fichiers"
summary: "Rouvrez un fichier dans l’encodage qui est réellement le sien, ou enregistrez-le dans un autre : Shift_JIS, GBK, windows-1251 et tous les autres encodages que connaît le JDK. Le choix est mémorisé pour chaque fichier."
description: "Rouvrez un fichier dans son véritable encodage, ou enregistrez-le dans un autre, de Shift_JIS à windows-1251. Le choix est mémorisé pour chaque fichier."
alt: "Un fichier texte Shift_JIS ouvert en ISO-8859-1, son encodage affiché dans la couleur d’avertissement de la barre d’état, avec Rouvrir avec l'encodage filtré sur Shift_JIS"
source: "a393e3a79d54"
---

---
---
Ouvrez un fichier dans l’encodage dans lequel il a réellement été écrit, ou enregistrez-le dans celui qu’attend un autre outil, sans perdre un seul octet en route. Editora lit en UTF-8, sauf si une marque d’ordre des octets ou le [`.editorconfig`](/features/editorconfig/) indique autre chose, et un fichier qui n’est pas en UTF-8 valide s’ouvre quand même avec tous ses octets conservés, son encodage affiché dans la couleur d’avertissement de la barre d’état parce qu’il s’agit d’une supposition.

Cliquez sur l’encodage dans la barre d’état, ou utilisez la palette :

- **Tampon : Rouvrir avec l'encodage…** relit le fichier dans l’encodage choisi. Si les octets n’y sont pas valides, rien ne change et la barre d’état indique le premier endroit en échec.
- **Tampon : Enregistrer avec l'encodage…** écrit le fichier dans un autre encodage à partir de son prochain enregistrement. Le texte que cet encodage ne peut pas représenter est refusé, avec le caractère et sa ligne, au lieu d’être écrit sous forme de points d’interrogation.
- **Tous les encodages que connaît l’environnement d’exécution** : les plus courants viennent en premier, regroupés par écriture, de Shift_JIS et GBK à windows-1251, et la liste est la même sur tous les systèmes.
- **Mémorisé pour chaque fichier** : le choix est conservé après un redémarrage et un renommage, et fonctionne sur un [hôte distant](/features/remote-sftp/), où le `.editorconfig` n’est pas lu.
- **Sans risque** : les modifications non enregistrées sont confirmées avant une réouverture, et l’historique local en garde une copie.

Voir le [guide des encodages de fichiers](/docs/workspace/#file-encodings).
