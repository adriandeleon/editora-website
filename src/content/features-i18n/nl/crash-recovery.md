---
title: "Crashherstel"
summary: "Niet-opgeslagen bewerkingen, ook in naamloze buffers, worden bewaard terwijl je werkt en bij de volgende start teruggeboden als Editora niet normaal werd afgesloten. Herstellen schrijft nooit naar je bestanden."
description: "Editora bewaart een herstelkopie van niet-opgeslagen bewerkingen, naamloze buffers inbegrepen, en biedt ze na een crash terug aan als niet-opgeslagen tabbladen."
alt: "Instellingen → Werkruimte met \"Een herstelkopie van niet-opgeslagen bewerkingen bewaren\" ingeschakeld"
source: "5febfd908b4e"
---

---
---
Editora bewaart een herstelkopie van elke buffer met niet-opgeslagen bewerkingen, naamloze inbegrepen, in elk venster. De kopieën staan in de configuratiemap en worden geschreven terwijl je werkt.

Als Editora niet normaal werd afgesloten (een crash, een kill, een uitlog, een stroomstoring), biedt de volgende start de bewerkingen terug aan.

- Herstellen opent de tekst als **niet-opgeslagen tabbladen**. Het schrijft nooit naar je bestanden, dus jij beslist wat je opslaat.
- Een bestand dat intussen op schijf is gewijzigd, wordt gemarkeerd.
- Een kopie wordt verwijderd als je de buffer opslaat, terugzet of sluit.
- Wordt een refactoring die bestanden verplaatst of verwijdert onderbroken, dan biedt Editora de volgende keer dat het project wordt geopend aan de bestanden terug te zetten.

Buffers van meer dan ongeveer 16,8 miljoen tekens vallen erbuiten. **Bestand: Niet-opgeslagen bewerkingen herstellen…** toont wat er bewaard is.

**Standaard aan.** Zet het uit in **Instellingen → Werkruimte** (**Een herstelkopie van niet-opgeslagen bewerkingen bewaren**) of met **Beeld: Crashherstel in-/uitschakelen**. Zie de [handleiding Crashherstel](/docs/undo-history/#crash-recovery).
