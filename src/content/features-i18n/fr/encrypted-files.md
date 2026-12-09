---
title: "Fichiers chiffrés"
summary: "Ouvrez, modifiez et enregistrez des fichiers <code>.gpg</code>, <code>.pgp</code> et <code>.asc</code> chiffrés avec GnuPG sous la forme du texte qu’ils contiennent, avec votre propre <code>gpg</code> et votre trousseau. Le texte en clair n’atteint jamais le disque."
description: "Modifiez des fichiers .gpg, .pgp et .asc chiffrés avec GnuPG sous forme de texte en clair, avec votre propre gpg et votre trousseau. Le texte en clair n’atteint jamais le disque."
alt: "Chiffrement de README.md : le sélecteur de destinataires avec deux personnes choisies, un menu Format et un bouton Chiffrer pour 2 personnes"
source: "98d217b4901c"
---

---
---
Ouvrez `notes.md.gpg` et vous modifiez un fichier Markdown, avec la coloration syntaxique et l’aperçu Markdown. L’enregistrement le chiffre de nouveau, pour les mêmes personnes et dans le même format, avant que quoi que ce soit n’atteigne le disque ; un enregistrement qui ne peut pas être chiffré n’écrit rien et explique pourquoi. Editora utilise le `gpg` que vous avez déjà, avec votre trousseau, vos paramètres de confiance, vos cartes à puce et votre cache de phrases secrètes, et ne vous demande jamais d’exporter une clé.

- **Chiffrer le fichier…** écrit une version chiffrée du fichier actif à côté de l’original (`notes.md` → `notes.md.gpg`, ou `.asc` pour l’armure ASCII), et Enregistrer sous avec un nom en `.gpg` ou `.asc` fait de même. L’original en clair reste en place jusqu’à ce que vous choisissiez **Mettre l’original à la corbeille** ou **Le garder**.
- Le **sélecteur de destinataires** choisit qui peut ouvrir le fichier : les clés publiques de personnes de votre trousseau, la vôtre incluse par défaut, ou une phrase secrète. Une clé que vous n’avez pas vérifiée affiche son empreinte, et le fichier `.gpg-id` d’un dossier, tel que l’écrit le gestionnaire de mots de passe `pass`, définit les destinataires par défaut.
- L’onglet porte un cadenas, et la barre d’état indique pour qui le fichier est chiffré. **Verrouiller le fichier** retire le texte de la mémoire jusqu’à ce que vous le déchiffriez de nouveau, et les onglets restaurés au démarrage restent verrouillés jusqu’à ce que vous appuyiez sur Entrée : le démarrage ne réclame donc jamais une série de phrases secrètes.
- **Chiffrer la sélection…** et **Déchiffrer le bloc sous le curseur** traitent un message armuré au sein d’un texte par ailleurs en clair, et **Signer le texte en clair**, **Signer le fichier (signature détachée)** et **Vérifier la signature** signent et vérifient du texte et des fichiers.

Tant qu’un fichier chiffré est ouvert, Editora tient son texte à l’écart de la récupération après plantage, de l’historique local, des notes personnelles, des barres de modification et du blame Git, de l’aperçu HTML en direct, des agents et des actions IA, et des serveurs de langage, sauf si vous les y autorisez. L’export, l’impression et les outils externes demandent d’abord. Les fichiers d’un [projet distant](/features/remote-sftp/) sont déchiffrés sur votre ordinateur, là où se trouvent vos clés.

Voir le [guide des fichiers chiffrés](/docs/encrypted-files/).
