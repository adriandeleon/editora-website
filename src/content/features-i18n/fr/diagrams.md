---
title: "Diagrammes en code"
summary: "Un aperçu à 3 modes pour les fichiers Graphviz DOT (<code>.dot</code>/<code>.gv</code>) et PlantUML (<code>.puml</code>) via les outils en ligne de commande <code>dot</code> / <code>plantuml</code>, avec export en SVG / PNG / PDF."
description: "Les fichiers Graphviz DOT et PlantUML ont les vues Éditeur, Scindé et Aperçu, rendues par dot et plantuml, avec export en SVG, PNG et PDF."
alt: "Un fichier Graphviz DOT en vue Scindé, avec le graphe rendu à côté de sa source"
source: "1259d8e59451"
---

Conservez vos diagrammes d’architecture et UML en texte brut dans le dépôt, et voyez-les dessinés à côté de la source pendant que vous les modifiez.

- **Graphviz et PlantUML.** Les fichiers `.dot` et `.gv` et les fichiers `.puml` et `.plantuml` ont les vues Éditeur, Scindé et Aperçu, dessinées par les outils `dot` et `plantuml`.
- **Rapides à redessiner.** Un diagramme inchangé n’est pas redessiné, et le zoom redimensionne l’image.
- **Exportez** un diagramme en SVG, PNG ou PDF avec **Diagramme : Exporter (SVG/PNG/PDF)**, ou imprimez-le.
- **Sûrs à ouvrir.** PlantUML s’exécute en bac à sable : un diagramme ne peut donc pas charger de fichiers locaux ni d’URL.

Rien ne s’affiche tant que les outils ne sont pas trouvés. Installez-les avec votre gestionnaire de paquets, par exemple `brew install graphviz plantuml` ; **Paramètres → Diagrammes** indique si chacun est trouvé.

**Activé par défaut.** Désactivez-les dans **Paramètres → Diagrammes**. Consultez le [guide des diagrammes](/docs/diagrams/).
