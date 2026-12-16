# Translation terms to switch at the next Editora release

Between v0.31.0 and the next release, Editora's catalogs changed their wording. Each PR made one language use one term per concept, and Portuguese became consistent Brazilian Portuguese:

| Language | Editora PR | State when this list was made |
| --- | --- | --- |
| pt | adriandeleon/Editora#2214 | merged |
| es | adriandeleon/Editora#2213 | merged |
| fr | adriandeleon/Editora#2227 | merged |
| de | adriandeleon/Editora#2230 | merged |
| it | adriandeleon/Editora#2231 | merged |
| pl | adriandeleon/Editora#2233 | merged |
| nl | adriandeleon/Editora#2224 | open; skip the Dutch section if it is not in the release |

The site's translated pages (PR adriandeleon/editora-website#174) copy app UI names from the catalogs as v0.31.0 ships them. Those copies stay on the v0.31.0 wording until the site documents the release that carries the new catalogs. Switching them earlier would make the site disagree with `/commands` and with the app people are running.

## At the release

1. Regenerate as usual. `java scripts/GenCommands.java` rewrites `src/lib/commands-i18n/<lang>.ts` from the release's catalogs, so `/commands`, `/keybindings` and the command names in page text pick up the new wording with no hand edits. The same release also brings the first `ru`, `zh` and `hi` catalogs (Editora PR 2195). Those three languages get localized command tables at this point, and the localized-ui feature page should list them.
2. Work through the checklists below, one language at a time. Each item is one line of a hand-written translation in `src/i18n/strings/<lang>/` or `src/content/features-i18n/<lang>/`. It gives the old text, the new text, and the catalog key or term behind the change.
   - Line numbers are as of commit 0943777 on #174 and will drift. Search for the old excerpt.
   - Before changing an item, check the release catalog (`messages_<lang>.properties` at the tag). The wording may have moved again after these PRs.
3. Each language also has a table of general terms. After working through its items, search that language's files once more for the old terms. Pages translated after this list was made may have picked up the old wording.
4. Screenshot titles, captions and alt text in `src/i18n/strings/<lang>/screenshots.ts` are on the lists where they name app UI. If the screenshots are not retaken for the release, change only the alt text that names UI the reader will see in the app.
5. Feature pages under `src/content/features-i18n/` keep their `source:` hash: the English pages did not change. Run `npm run check:i18n`, `npm run build` and `npm run check:links` afterwards.
6. Delete this file once every box is ticked.

The lists were made by matching each catalog PR's changed values against the site's translations, and then judging each match by reading the line. They are machine-made like the translations, and a native speaker's review applies to them too.

## Brazilian Portuguese (`pt`)

Terms to switch in prose and UI names (from the catalog PR's table, only those that occur on the site):

| Old | New | Notes |
| --- | --- | --- |
| Ficheiro / ficheiro(s) | Arquivo / arquivo(s) | Also the File menu (`menubar.file`) |
| Definições (settings) | Configurações | Keep "definições" for code definitions (LSP, Ir para a definição) |
| guardar (save) | salvar | Only the Save sense in UI names; keep "guardar" in prose where it means keep/store/hold ("o Editora guarda uma cópia") |
| Eliminar | Excluir | |
| registo | registro | |
| detetado | detectado | |
| Espreitar definição | Espiar definição | |
| Procurar em todo o lado | Pesquisar em todos os lugares | The Find menu stays "Procurar"; "Procurar…" (browse) buttons stay |
| paragem | parada | |
| consola | console | Masculine: "no console" |
| Transferir (download) | Baixar | Keep "área de transferência" (clipboard) |
| Ver: (prefix), menu Ver | Exibir: / menu Exibir | |
| Localizar nos arquivos | Localizar em arquivos | |
| branch(es) | ramo(s) | Masculine in both, so articles stay |
| Estado (sync status) | Status | Keep "estado" where it means state (estado do editor, da gramática, do buffer, de uma pull request) |
| Atalhos de teclado (Keymaps settings page) | Mapas de teclas | Keep "Atalhos de teclado" for Keyboard Shortcuts and the /keybindings page |
| Ferramentas de build / ferramenta de build | Ferramentas de compilação / ferramenta de compilação | Keep "build" on its own (um build, arquivo de build, wrapper de build) |
| Procurar versões novas | Procurar versões mais recentes | |
| Deslocamento fixo | Rolagem fixa | Feminine: "a rolagem fixa" |
| A gravar (progressive) | Gravando | |

Strings to change:

- [ ] `src/content/features-i18n/pt/build-tools.md:2`: “title: "Ferramentas de build"” → “title: "Ferramentas de compilação"” (doctor.section.build; Ferramentas de build)
- [ ] `src/content/features-i18n/pt/build-tools.md:9`: “Cada ferramenta de build que o Editora encontra” → “Cada ferramenta de compilação que o Editora encontra” (Ferramentas de build)
- [ ] `src/content/features-i18n/pt/build-tools.md:35`: “guia de ferramentas de build” → “guia de ferramentas de compilação” (Ferramentas de build)
- [ ] `src/content/features-i18n/pt/code-navigation.md:3`: “deslocamento fixo, Espreitar definição” → “rolagem fixa, Espiar definição” (settings.stickyScroll; command.lsp.peekDefinition)
- [ ] `src/content/features-i18n/pt/code-navigation.md:4`: “deslocamento fixo, Espreitar definição” → “rolagem fixa, Espiar definição” (settings.stickyScroll; command.lsp.peekDefinition)
- [ ] `src/content/features-i18n/pt/code-navigation.md:20`: “O deslocamento fixo prende” → “A rolagem fixa prende” (settings.stickyScroll)
- [ ] `src/content/features-i18n/pt/code-navigation.md:22`: “LSP: Espreitar definição” → “LSP: Espiar definição” (command.lsp.peekDefinition)
- [ ] `src/content/features-i18n/pt/code-navigation.md:25`: “Ir: Ficheiro relacionado” → “Ir: Arquivo relacionado” (command.nav.relatedFile)
- [ ] `src/content/features-i18n/pt/diff-merge.md:13`: “com um commit, branch ou tag” → “com um commit, ramo ou tag” (branch)
- [ ] `src/content/features-i18n/pt/doctor.md:15`: “as ferramentas de build” → “as ferramentas de compilação” (doctor.section.build)
- [ ] `src/content/features-i18n/pt/doctor.md:27`: “Procurar versões novas” → “Procurar versões mais recentes” (doctor.action.checkNewer)
- [ ] `src/content/features-i18n/pt/editor-groups.md:11`: “Ver: dividir o grupo do editor à direita … Ver: dividir o grupo do editor abaixo” → “Exibir: dividir o grupo do editor à direita … Exibir: dividir o grupo do editor abaixo” (command.view.splitEditorRight, command.view.splitEditorDown)
- [ ] `src/content/features-i18n/pt/editor-groups.md:14`: “Ver: mover o ficheiro para o grupo do editor seguinte … Ver: focar o grupo do editor seguinte … Ver: juntar os grupos do editor” → “Exibir: mover o arquivo para o grupo do editor seguinte … Exibir: focar o grupo do editor seguinte … Exibir: juntar os grupos do editor” (command.view.moveToNextGroup, command.view.focusNextGroup, command.view.unsplitEditorGroups)
- [ ] `src/content/features-i18n/pt/export-pdf-print.md:29`: “menu **Ficheiro**, … **Ficheiro ▸ Exportar**” → “menu **Arquivo**, … **Arquivo ▸ Exportar**” (menubar.file)
- [ ] `src/content/features-i18n/pt/find-in-files.md:2`: “title: "Localizar nos arquivos"” → “title: "Localizar em arquivos"” (toolwindow.search)
- [ ] `src/content/features-i18n/pt/find-in-files.md:5`: “Localizar nos arquivos pesquisando” → “Localizar em arquivos pesquisando” (toolwindow.search)
- [ ] `src/content/features-i18n/pt/find-in-files.md:13`: “**Localizar nos arquivos** abre com” → “**Localizar em arquivos** abre com” (toolwindow.search)
- [ ] `src/content/features-i18n/pt/find-in-files.md:29`: “guia de localizar nos arquivos” → “guia de localizar em arquivos” (toolwindow.search)
- [ ] `src/content/features-i18n/pt/full-ide.md:13`: “[ferramentas de build]” → “[ferramentas de compilação]” (Ferramentas de build)
- [ ] `src/content/features-i18n/pt/git.md:3`: “branch na barra de status … branches, remotos” → “ramo na barra de status … ramos, remotos” (branch)
- [ ] `src/content/features-i18n/pt/git.md:4`: “branch na barra de status” → “ramo na barra de status” (branch)
- [ ] `src/content/features-i18n/pt/git.md:13`: “O branch na barra de status … criar branches” → “O ramo na barra de status … criar ramos” (branch)
- [ ] `src/content/features-i18n/pt/git.md:27`: “Gerencie branches” → “Gerencie ramos” (branch)
- [ ] `src/content/features-i18n/pt/github.md:21`: “commits do branch … seletor de branch base … push do branch” → “commits do ramo … seletor de ramo base … push do ramo” (branch; dialog.createPr.baseLabel)
- [ ] `src/content/features-i18n/pt/github.md:31`: “pull request do branch atual” → “pull request do ramo atual” (branch)
- [ ] `src/content/features-i18n/pt/jump-to-popups.md:20`: “[Procurar em todo o lado]” → “[Pesquisar em todos os lugares]” (command.search.everywhere)
- [ ] `src/content/features-i18n/pt/keymaps.md:13`: “Configurações → Atalhos de teclado” → “Configurações → Mapas de teclas” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/pt/keymaps.md:35`: “Configurações → Atalhos de teclado → Vim” → “Configurações → Mapas de teclas → Vim” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/pt/lsp.md:19`: “**Transferir fontes**” → “**Baixar fontes**” (librarySources.download)
- [ ] `src/content/features-i18n/pt/macros.md:20`: “Macro: Nomear e guardar última” → “Macro: Nomear e salvar última” (command.macro.nameAndSave)
- [ ] `src/content/features-i18n/pt/macros.md:21`: “Configurações → Atalhos de teclado” → “Configurações → Mapas de teclas” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/pt/macros.md:22`: “Macro: Executar guardada … Macro: Eliminar guardada” → “Macro: Executar salva … Macro: Excluir salva” (command.macro.runSaved, command.macro.deleteSaved)
- [ ] `src/content/features-i18n/pt/menu-bar.md:3`: “Ficheiro / Editar / Procurar / Ver / Navegar” → “Arquivo / Editar / Procurar / Exibir / Navegar” (menubar.file, menubar.view)
- [ ] `src/content/features-i18n/pt/menu-bar.md:4`: “Menus de Ficheiro a Ajuda” → “Menus de Arquivo a Ajuda” (menubar.file)
- [ ] `src/content/features-i18n/pt/menu-bar.md:9`: “de **Ficheiro** a **Ajuda**” → “de **Arquivo** a **Ajuda**” (menubar.file)
- [ ] `src/content/features-i18n/pt/menu-bar.md:16`: “**Ficheiro ▸ Exportar**” → “**Arquivo ▸ Exportar**” (menubar.file)
- [ ] `src/content/features-i18n/pt/menu-bar.md:21`: “Ver: focar a barra de menus” → “Exibir: focar a barra de menus” (command.view.focusMenuBar)
- [ ] `src/content/features-i18n/pt/menu-bar.md:24`: “Ver: mostrar ou ocultar a barra de menus” → “Exibir: mostrar ou ocultar a barra de menus” (command.view.toggleMenuBar)
- [ ] `src/content/features-i18n/pt/previews.md:32`: “Configurações → Editor → Pré-visualizações de ficheiros” → “Configurações → Editor → Pré-visualizações de arquivos” (settings.section.previews)
- [ ] `src/content/features-i18n/pt/project-map.md:3`: “revisão de branch” → “revisão de ramo” (branch)
- [ ] `src/content/features-i18n/pt/project-map.md:9`: “revisar um branch” → “revisar um ramo” (branch)
- [ ] `src/content/features-i18n/pt/project-map.md:41`: “tudo o que o seu branch altera” → “tudo o que o seu ramo altera” (branch)
- [ ] `src/content/features-i18n/pt/projects.md:30`: “cada ferramenta de build … as ferramentas de build” → “cada ferramenta de compilação … as ferramentas de compilação” (Ferramentas de build)
- [ ] `src/content/features-i18n/pt/projects.md:33`: “Projeto: editar as definições do projeto…” → “Projeto: editar as configurações do projeto…” (command.project.editSettings)
- [ ] `src/content/features-i18n/pt/remote-sftp.md:24`: “**Localizar nos arquivos** com o ripgrep” → “**Localizar em arquivos** com o ripgrep” (toolwindow.search)
- [ ] `src/content/features-i18n/pt/run-files.md:25`: “da ferramenta de build” → “da ferramenta de compilação” (Ferramentas de build)
- [ ] `src/content/features-i18n/pt/search-everywhere.md:2`: “title: "Procurar em todo o lado"” → “title: "Pesquisar em todos os lugares"” (command.search.everywhere)
- [ ] `src/content/features-i18n/pt/search-everywhere.md:5`: “Procurar em todo o lado por” → “Pesquisar em todos os lugares por” (command.search.everywhere)
- [ ] `src/content/features-i18n/pt/search-everywhere.md:9`: “O Procurar em todo o lado pula” → “O Pesquisar em todos os lugares pula” (command.search.everywhere)
- [ ] `src/content/features-i18n/pt/search-everywhere.md:17`: “O atalho da paleta abre Procurar em todo o lado … para o Procurar em todo o lado” → “O atalho da paleta abre Pesquisar em todos os lugares … para o Pesquisar em todos os lugares” (settings.paletteSearchEverywhere, command.search.everywhere)
- [ ] `src/content/features-i18n/pt/simple-ui-mode.md:13`: “mantém Ficheiro, Editar, Procurar, Ver e Ajuda” → “mantém Arquivo, Editar, Procurar, Exibir e Ajuda” (menubar.file, menubar.view)
- [ ] `src/content/features-i18n/pt/simple-ui-mode.md:15`: “O menu Ver reduzido” → “O menu Exibir reduzido” (menubar.view)
- [ ] `src/content/features-i18n/pt/starting-a-project.md:13`: “no menu Ficheiro” → “no menu Arquivo” (menubar.file)
- [ ] `src/i18n/strings/pt/commands.ts:35`: “"Build tools": "Ferramentas de build"” → “"Build tools": "Ferramentas de compilação"” (Ferramentas de build)
- [ ] `src/i18n/strings/pt/keybindings.ts:9`: “<strong>Configurações → Atalhos de teclado</strong>” → “<strong>Configurações → Mapas de teclas</strong>” (settings.cat.keymaps)
- [ ] `src/i18n/strings/pt/keymaps.ts:14`: “findInFiles: "Localizar nos arquivos"” → “findInFiles: "Localizar em arquivos"” (toolwindow.search)
- [ ] `src/i18n/strings/pt/modes.ts:31`: “ferramentas de build e visualizações” → “ferramentas de compilação e visualizações” (Ferramentas de build)
- [ ] `src/i18n/strings/pt/screenshots.ts:54`: “rótulos de branch e de tag” → “rótulos de ramo e de tag” (branch)
- [ ] `src/i18n/strings/pt/screenshots.ts:149`: “uma linha Estado” → “uma linha Status” (settings.sync.status)
- [ ] `src/i18n/strings/pt/screenshots.ts:207`: “title: "Atalhos de teclado"” → “title: "Mapas de teclas"” (settings.cat.keymaps)
- [ ] `src/i18n/strings/pt/screenshots.ts:208`: “Configurações → Atalhos de teclado:” → “Configurações → Mapas de teclas:” (settings.cat.keymaps)
- [ ] `src/i18n/strings/pt/screenshots.ts:209`: “na página Atalhos de teclado” → “na página Mapas de teclas” (settings.cat.keymaps)
- [ ] `src/i18n/strings/pt/screenshots.ts:224`: “Saída Mostrar na consola” → “Saída Mostrar no console” (externalTool.output.CONSOLE)
- [ ] `src/i18n/strings/pt/screenshots.ts:247`: “title: "Localizar nos arquivos"” → “title: "Localizar em arquivos"” (toolwindow.search)
- [ ] `src/i18n/strings/pt/screenshots.ts:248`: “Localizar nos arquivos: as correspondências” → “Localizar em arquivos: as correspondências” (toolwindow.search)
- [ ] `src/i18n/strings/pt/screenshots.ts:249`: “A janela de ferramentas Localizar nos arquivos” → “A janela de ferramentas Localizar em arquivos” (toolwindow.search)
- [ ] `src/i18n/strings/pt/screenshots.ts:252`: “title: "Branches"” → “title: "Ramos"” (branchpopup.title; branch)
- [ ] `src/i18n/strings/pt/screenshots.ts:253`: “O popup de branches: … os branches locais” → “O popup de ramos: … os ramos locais” (branch)
- [ ] `src/i18n/strings/pt/screenshots.ts:254`: “Guardar alterações (stash)” → “Salvar alterações (stash)” (branch.stash)
- [ ] `src/i18n/strings/pt/screenshots.ts:264`: “A gravar macro…” → “Gravando macro…” (status.macro.recording)
- [ ] `src/i18n/strings/pt/screenshots.ts:323`: “uma mensagem de registo” → “uma mensagem de registro” (dialog.debug.logMessageLabel; registo)
- [ ] `src/i18n/strings/pt/screenshots.ts:324`: “uma Mensagem de registo vazia” → “uma Mensagem de registro vazia” (dialog.debug.logMessageLabel)
- [ ] `src/i18n/strings/pt/screenshots.ts:359`: “dlv detetado: encontrado” → “dlv detectado: encontrado” (detetado)
- [ ] `src/i18n/strings/pt/screenshots.ts:364`: “um link Voltar à paragem atual” → “um link Voltar à parada atual” (debugpanel.history.live)
- [ ] `src/i18n/strings/pt/screenshots.ts:379`: “codelldb detetado: encontrado” → “codelldb detectado: encontrado” (detetado)
- [ ] `src/i18n/strings/pt/screenshots.ts:414`: “um campo Mensagem de registo com” → “um campo Mensagem de registro com” (dialog.debug.logMessageLabel)
- [ ] `src/i18n/strings/pt/screenshots.ts:467`: “Mais sobre as ferramentas de build” → “Mais sobre as ferramentas de compilação” (Ferramentas de build)
- [ ] `src/i18n/strings/pt/screenshots.ts:496`: “Leia a documentação de ferramentas de build” → “Leia a documentação de ferramentas de compilação” (Ferramentas de build)
- [ ] `src/i18n/strings/pt/toolbelt.ts:8`: “Localizar nos arquivos mais rápido” → “Localizar em arquivos mais rápido” (toolwindow.search)
- [ ] `src/i18n/strings/pt/toolbelt.ts:39`: “na seção Ferramentas de build” → “na seção Ferramentas de compilação” (doctor.section.build)

## Spanish (`es`)

Terms to switch in prose and UI names (from the catalog PR's table, only those that occur on the site):

| Old | New | Notes |
| --- | --- | --- |
| Vista: (command prefix) | Ver: | Prefix only; keep "vista" in prose ("vista previa", "modo Vista", "vista unificada") |
| Diferencias: (command prefix) / diferencias (feature name) | Diff: / diff | Keep "diferencias" when it is the plain word "differences" (e.g. "No hay diferencias", "la diferencia ronda…") |
| lower case after a command prefix | sentence case (`Ver: Alternar …`) | Only in command titles quoted on the site; not in prose that merely uses the same words |
| Activar o desactivar / mostrar u ocultar (Toggle titles) | Alternar | Keep "Activar o desactivar" for "Turn … on or off" / Enable-Disable commands, and "mostrar u ocultar" in plain prose |
| Paneles (Tool Windows prefix and Settings page) / panel(es) (tool windows) | Ventanas de herramientas / ventana(s) de herramientas | Keep "panel" for the AI Agent panel, the HTTP response panel and editor panes |
| Atajos de teclado (Settings page) | Mapas de teclado | Keep "atajos de teclado" for keyboard shortcuts and the /keybindings reference page (Help: Keyboard Shortcuts stays "Atajos de teclado") |
| la terminal | el terminal | |
| Buscar versiones nuevas | Buscar versiones más recientes | Doctor button |
| Copiar informe | Copiar el informe | Doctor button |

Strings to change:

- [ ] `src/content/features-i18n/es/ai.md:23`: “**Agente: revisar cambios**” → “**Agente: Revisar cambios**” (command.agent.reviewChanges)
- [ ] `src/content/features-i18n/es/build-tools.md:3`: “tienen cada uno un panel de tareas y una consola en directo” → “tienen cada uno una ventana de herramientas de tareas y una consola en directo” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/build-tools.md:4`: “Paneles de tareas y consolas con salida en directo” → “Ventanas de herramientas de tareas y consolas con salida en directo” (paneles → ventanas de herramientas)
- [ ] `src/content/features-i18n/es/build-tools.md:5`: “Un pom.xml junto al panel Maven” → “Un pom.xml junto a la ventana de herramientas Maven” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/build-tools.md:9`: “tiene un **panel de tareas**” … “La franja del panel aparece” → “tiene una **ventana de herramientas de tareas**” … “La franja de la ventana de herramientas aparece” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/build-tools.md:11`: “**Maven: mostrar acciones**” → “**Maven: Mostrar acciones**” (command.maven.showActions)
- [ ] `src/content/features-i18n/es/build-tools.md:17`: “el panel **Scripts del paquete**” → “la ventana de herramientas **Scripts del paquete**” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/debugging.md:5`: “las variables del panel Depurar” → “las variables de la ventana de herramientas Depurar” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/debugging.md:9`: “en un único panel Depurar que funciona” → “en una única ventana de herramientas Depurar que funciona” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/deployments.md:16`: “en el visor de diferencias” → “en el visor de diff” (menu.openInDiffViewer)
- [ ] `src/content/features-i18n/es/diff-merge.md:2`: “Diferencias y fusión” → “Diff y fusión” (diferencias → diff)
- [ ] `src/content/features-i18n/es/diff-merge.md:4`: “Diferencias lado a lado y unificadas de archivos” → “Diffs lado a lado y unificados de archivos” (diferencias → diff; diff.accessibleUnified)
- [ ] `src/content/features-i18n/es/diff-merge.md:13`: “**Diferencias: Comparar con HEAD**” → “**Diff: Comparar con HEAD**” (command.diff.vsHead)
- [ ] `src/content/features-i18n/es/diff-merge.md:36`: “guía de diferencias y fusión” → “guía de diff y fusión” (diferencias → diff)
- [ ] `src/content/features-i18n/es/doctor.md:27`: “**Buscar versiones nuevas**” → “**Buscar versiones más recientes**” (doctor.action.checkNewer)
- [ ] `src/content/features-i18n/es/doctor.md:28`: “**Copiar informe**” → “**Copiar el informe**” (doctor.action.copyReport)
- [ ] `src/content/features-i18n/es/editor-groups.md:11`: “**Vista: dividir el grupo del editor a la derecha**” o “**Vista: dividir el grupo del editor abajo**” → “**Ver: Dividir el grupo del editor a la derecha**” o “**Ver: Dividir el grupo del editor abajo**” (command.view.splitEditorRight, command.view.splitEditorDown)
- [ ] `src/content/features-i18n/es/editor-groups.md:14`: “**Vista: mover el archivo al siguiente grupo del editor**”, “**Vista: enfocar el siguiente grupo del editor**”, “**Vista: unir los grupos del editor**” → “**Ver: Mover el archivo al siguiente grupo del editor**”, “**Ver: Enfocar el siguiente grupo del editor**”, “**Ver: Unir los grupos del editor**” (command.view.moveToNextGroup, command.view.focusNextGroup, command.view.unsplitEditorGroups)
- [ ] `src/content/features-i18n/es/emacs-heritage.md:55`: “Pestañas, paneles, un árbol de proyecto” → “Pestañas, ventanas de herramientas, un árbol de proyecto” (paneles → ventanas de herramientas)
- [ ] `src/content/features-i18n/es/expert-mode.md:9`: “las franjas de los paneles” → “las franjas de las ventanas de herramientas” (paneles → ventanas de herramientas)
- [ ] `src/content/features-i18n/es/expert-mode.md:13`: “**Ver: alternar modo Experto**” → “**Ver: Alternar modo Experto**” (command.view.toggleExpert)
- [ ] `src/content/features-i18n/es/find-in-files.md:18`: “cuando no quieres el panel” → “cuando no quieres la ventana de herramientas” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/full-ide.md:3`: “barra de herramientas, pestañas, paneles, margen” → “barra de herramientas, pestañas, ventanas de herramientas, margen” (paneles → ventanas de herramientas)
- [ ] `src/content/features-i18n/es/full-ide.md:4`: “barra de herramientas, pestañas, paneles, margen” → “barra de herramientas, pestañas, ventanas de herramientas, margen” (paneles → ventanas de herramientas)
- [ ] `src/content/features-i18n/es/full-ide.md:5`: “el panel Historial de Git debajo” → “la ventana de herramientas Historial de Git debajo” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/full-ide.md:9`: “y paneles como Proyecto, Historial de Git, TODO y Salida se acoplan” → “y ventanas de herramientas como Proyecto, Historial de Git, TODO y Salida se acoplan” (paneles → ventanas de herramientas)
- [ ] `src/content/features-i18n/es/git.md:3`: “un panel Confirmar” → “una ventana de herramientas Confirmar” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/github.md:5`: “El panel GitHub con las pull requests” → “La ventana de herramientas GitHub con las pull requests” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/github.md:26`: “**Un solo panel** para pull requests” → “**Una sola ventana de herramientas** para pull requests” (panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/jump-to-popups.md:3`: “pestañas abiertas y paneles” → “pestañas abiertas y ventanas de herramientas” (paneles → ventanas de herramientas)
- [ ] `src/content/features-i18n/es/jump-to-popups.md:4`: “pestañas abiertas, paneles, marcadores” → “pestañas abiertas, ventanas de herramientas, marcadores” (paneles → ventanas de herramientas)
- [ ] `src/content/features-i18n/es/jump-to-popups.md:14`: “**Paneles: Ir a…** (`M-g t`) abre cualquier panel por su nombre” → “**Ventanas de herramientas: Ir a…** (`M-g t`) abre cualquier ventana de herramientas por su nombre” (command.tool.jump; panel → ventana de herramientas)
- [ ] `src/content/features-i18n/es/keymaps.md:13`: “**Ajustes → Atajos de teclado**” → “**Ajustes → Mapas de teclado**” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/es/keymaps.md:33`: “`j` y `k` en los paneles” → “`j` y `k` en las ventanas de herramientas” (paneles → ventanas de herramientas)
- [ ] `src/content/features-i18n/es/keymaps.md:35`: “**Ajustes → Atajos de teclado → Vim**” o “**Mapa de teclado: Activar o desactivar el modo Vim (Alfa)**” → “**Ajustes → Mapas de teclado → Vim**” o “**Mapa de teclado: Alternar el modo Vim (Alfa)**” (settings.cat.keymaps, command.vim.toggleVimMode)
- [ ] `src/content/features-i18n/es/local-file-history.md:22`: “**Historial local: poner etiqueta…**” → “**Historial local: Poner etiqueta…**” (command.history.putLabel)
- [ ] `src/content/features-i18n/es/local-file-history.md:23`: “**Historial local: cambios recientes…**” → “**Historial local: Cambios recientes…**” (command.history.recentChanges)
- [ ] `src/content/features-i18n/es/log-viewer.md:21`: “**Registro: abrir flujo de registro…**” → “**Registro: Abrir flujo de registro…**” (command.log.openStream)
- [ ] `src/content/features-i18n/es/log-viewer.md:28`: “**Registro: ir a la hora…**” y “**Registro: filtrar por hora…**” → “**Registro: Ir a la hora…**” y “**Registro: Filtrar por hora…**” (command.log.goToTime, command.log.setTimeRange)
- [ ] `src/content/features-i18n/es/log-viewer.md:33`: “**Registro: resumir**” → “**Registro: Resumir**” (command.log.summarize)
- [ ] `src/content/features-i18n/es/log-viewer.md:34`: “**Registro: combinar registros…**” → “**Registro: Combinar registros…**” (command.log.mergeLogs)
- [ ] `src/content/features-i18n/es/lsp.md:36`: “**LSP: compilar proyecto (actualizar todos los problemas)**” → “**LSP: Compilar proyecto (actualizar todos los problemas)**” (command.lsp.buildWorkspace)
- [ ] `src/content/features-i18n/es/lsp.md:45`: “**Instalar: servidor de lenguaje…**” → “**Instalar: Servidor de lenguaje…**” (command.install.languageServer)
- [ ] `src/content/features-i18n/es/macros.md:21`: “**Ajustes → Atajos de teclado**” → “**Ajustes → Mapas de teclado**” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/es/mcp.md:27`: “**Agente: revisar cambios**” → “**Agente: Revisar cambios**” (command.agent.reviewChanges)
- [ ] `src/content/features-i18n/es/mcp.md:31`: “**Ver: Activar o desactivar el servidor MCP**” → “**Ver: Alternar el servidor MCP**” (command.view.toggleMcp)
- [ ] `src/content/features-i18n/es/menu-bar.md:21`: “**Vista: enfocar la barra de menús**” → “**Ver: Enfocar la barra de menús**” (command.view.focusMenuBar)
- [ ] `src/content/features-i18n/es/menu-bar.md:24`: “**Vista: mostrar u ocultar la barra de menús**” → “**Ver: Alternar la barra de menús**” (command.view.toggleMenuBar)
- [ ] `src/content/features-i18n/es/multiple-cursors.md:14`: “**Editar: añadir cursor en la siguiente coincidencia**” → “**Editar: Añadir cursor en la siguiente coincidencia**” (command.edit.addCaretNextOccurrence)
- [ ] `src/content/features-i18n/es/multiple-cursors.md:15`: “**Editar: añadir cursor arriba**” y “**Editar: añadir cursor abajo**” → “**Editar: Añadir cursor arriba**” y “**Editar: Añadir cursor abajo**” (command.edit.addCaretAbove, command.edit.addCaretBelow)
- [ ] `src/content/features-i18n/es/multiple-cursors.md:18`: “**Editar: añadir cursores al final de las líneas**” → “**Editar: Añadir cursores al final de las líneas**” (command.edit.addCaretsToLineEnds)
- [ ] `src/content/features-i18n/es/multiple-cursors.md:19`: “**Editar: dividir la selección en líneas**” → “**Editar: Dividir la selección en líneas**” (command.edit.splitSelectionIntoLines)
- [ ] `src/content/features-i18n/es/multiple-cursors.md:23`: “**Editar: omitir coincidencia**” → “**Editar: Omitir coincidencia**” (command.edit.skipOccurrence)
- [ ] `src/content/features-i18n/es/multiple-cursors.md:24`: “**Editar: quitar el último cursor añadido**” → “**Editar: Quitar el último cursor añadido**” (command.edit.undoLastCaret)
- [ ] `src/content/features-i18n/es/plugins.md:12`: “**Complementos: explorar complementos**” → “**Complementos: Explorar complementos**” (command.plugins.browse)
- [ ] `src/content/features-i18n/es/plugins.md:13`: “**Complementos: instalar desde archivo…**” → “**Complementos: Instalar desde archivo…**” (command.plugins.installFromDisk)
- [ ] `src/content/features-i18n/es/previews.md:14`: “**Maven: alternar resumen POM / vista XML**” → “**Maven: Alternar resumen POM / vista XML**” (command.pom.toggleView)
- [ ] `src/content/features-i18n/es/projects.md:33`: “**Proyecto: editar los ajustes del proyecto…**” → “**Proyecto: Editar los ajustes del proyecto…**” (command.project.editSettings)
- [ ] `src/content/features-i18n/es/run-configurations.md:39`: “**Ejecutar: exportar configuraciones al proyecto**” … “**Ejecutar: importar configuraciones del proyecto**” → “**Ejecutar: Exportar configuraciones al proyecto**” … “**Ejecutar: Importar configuraciones del proyecto**” (command.run.exportConfigs, command.run.importConfigs)
- [ ] `src/content/features-i18n/es/run-configurations.md:44`: “**Ejecutar: añadir una configuración de ejecución**” → “**Ejecutar: Añadir una configuración de ejecución**” (command.run.addConfig)
- [ ] `src/content/features-i18n/es/run-files.md:21`: “**Ejecutar: repetir última**” → “**Ejecutar: Repetir última**” (command.run.rerun)
- [ ] `src/content/features-i18n/es/run-files.md:29`: “**Ejecutar: terminar la entrada del programa**” → “**Ejecutar: Terminar la entrada del programa**” (command.run.endInput)
- [ ] `src/content/features-i18n/es/run-files.md:38`: “**Ejecutar: ejecutar con traza**” → “**Ejecutar: Ejecutar con traza**” (command.run.trace)
- [ ] `src/content/features-i18n/es/starting-a-project.md:13`: “**Maven: nuevo proyecto Maven…**” → “**Maven: Nuevo proyecto Maven…**” (command.maven.newProject)
- [ ] `src/content/features-i18n/es/starting-a-project.md:22`: “**Proyecto: nuevo proyecto desde plantilla…**” → “**Proyecto: Nuevo proyecto desde plantilla…**” (command.project.newFromTemplate)
- [ ] `src/content/features-i18n/es/starting-a-project.md:28`: “## Git: inicializar repositorio” → “## Git: Inicializar repositorio” (command.git.init)
- [ ] `src/content/features-i18n/es/starting-a-project.md:30`: “**Git: inicializar repositorio…**” → “**Git: Inicializar repositorio…**” (command.git.init)
- [ ] `src/content/features-i18n/es/todo-highlighting.md:16`: “**TODO: coincidencia siguiente**” → “**TODO: Coincidencia siguiente**” (command.todo.next)
- [ ] `src/content/features-i18n/es/undo-history.md:11`: “**Historial de deshacer: elegir punto…**” → “**Historial de deshacer: Elegir punto…**” (command.undoHistory.jump)
- [ ] `src/content/features-i18n/es/undo-history.md:13`: “**Ajustes → Paneles**” → “**Ajustes → Ventanas de herramientas**” (settings.cat.toolWindows)
- [ ] `src/i18n/strings/es/commands.ts:37`: “"Git y diferencias"” → “"Git y diff"” (diferencias → diff)
- [ ] `src/i18n/strings/es/features.ts:27`: “"Git y diferencias"” → “"Git y diff"” (diferencias → diff)
- [ ] `src/i18n/strings/es/keybindings.ts:9`: “<strong>Ajustes → Atajos de teclado</strong>” → “<strong>Ajustes → Mapas de teclado</strong>” (settings.cat.keymaps)
- [ ] `src/i18n/strings/es/screenshots.ts:58`: “La terminal integrada, abierta en la carpeta del proyecto” → “El terminal integrado, abierto en la carpeta del proyecto” (la terminal → el terminal)
- [ ] `src/i18n/strings/es/screenshots.ts:207`: “title: "Atajos de teclado"” → “title: "Mapas de teclado"” (settings.cat.keymaps)
- [ ] `src/i18n/strings/es/screenshots.ts:208`: “Ajustes → Atajos de teclado: elige un mapa de teclado” → “Ajustes → Mapas de teclado: elige un mapa de teclado” (settings.cat.keymaps)
- [ ] `src/i18n/strings/es/screenshots.ts:209`: “Ajustes en la página Atajos de teclado” → “Ajustes en la página Mapas de teclado” (settings.cat.keymaps)
- [ ] `src/i18n/strings/es/screenshots.ts:292`: “Buscar en la terminal” → “Buscar en el terminal” (la terminal → el terminal)
- [ ] `src/i18n/strings/es/screenshots.ts:293`: “Buscar en la terminal resalta cada coincidencia” → “Buscar en el terminal resalta cada coincidencia” (la terminal → el terminal)
- [ ] `src/i18n/strings/es/screenshots.ts:457`: “Ajustes de Paneles” → “Ajustes de Ventanas de herramientas” (settings.cat.toolWindows)
- [ ] `src/i18n/strings/es/screenshots.ts:458`: “Ajustes → Paneles: muestra u oculta el botón” → “Ajustes → Ventanas de herramientas: muestra u oculta el botón” (settings.cat.toolWindows)
- [ ] `src/i18n/strings/es/screenshots.ts:459`: “Ajustes en la página Paneles” → “Ajustes en la página Ventanas de herramientas” (settings.cat.toolWindows)
- [ ] `src/i18n/strings/es/screenshots.ts:495`: “Lee la documentación de la terminal” → “Lee la documentación del terminal” (la terminal → el terminal)
- [ ] `src/i18n/strings/es/toolbelt.ts:6`: “Control de versiones, blame, diferencias” → “Control de versiones, blame, diffs” (diferencias → diff)

## French (`fr`)

Terms to switch in prose and UI names (from the catalog PR's table, only those that occur on the site):

| Old | New | Notes |
| --- | --- | --- |
| Déboguer : | Débogage : | Command prefix only; keep the verb "Déboguer" for buttons and prose ("Déboguer le fichier", "Déboguer les deux") |
| réglages / réglage | paramètres / paramètre | Settings, the window and a setting |
| Panneaux (tool windows) | Fenêtres d’outils | Keep "panneau" for real panels: the HTTP response panel, the Agent IA panel, editor split panes |
| barre(s) (tool stripe) | bande des fenêtres d’outils | Keep "barre d’outils" for the toolbar and "barre latérale" for the Settings page list |
| Pas dans / Pas par-dessus / Pas hors | Entrer / Passer par-dessus / Sortir | Quote as « Entrer » in running text; "Pas en arrière" (step back) stays |
| Faire confiance au dossier | Approuver le dossier | "de confiance" stays for gpg trust, keys, registries and extensions |
| dossiers de confiance | dossiers approuvés | The .http engine messages still say "dossier auquel faire confiance" until editora-http is fixed |
| Mettre en forme (code) | Formater | Keep "mise en forme" for rich text, the Markdown/Typst format bar and bodies laid out as JSON |
| Rechercher de nouvelles versions | Rechercher des versions plus récentes | Doctor button |
| ' (apostrophe) | ’ | Only in copied UI names; code such as `don't` keeps the straight quote |
| lowercase after "X : " | Capital after "X : " | Command titles such as "Exécuter : exécuter avec trace" |

Strings to change:

- [ ] `src/content/features-i18n/fr/ai.md:26`: “il vous demande de faire confiance à un dossier” → “il vous demande d’approuver un dossier” (Trust a folder; dialog.agentTrust.body)
- [ ] `src/content/features-i18n/fr/debugging.md:27`: “Débogage : Activer/désactiver le point d'arrêt” → “Débogage : Activer/désactiver le point d’arrêt” (command.debug.toggleBreakpoint)
- [ ] `src/content/features-i18n/fr/debugging.md:40`: “Pas dans, Pas par-dessus et Pas hors” → “Entrer, Passer par-dessus et Sortir” (command.debug.stepInto, command.debug.stepOver, command.debug.stepOut, menutitle.debug.*)
- [ ] `src/content/features-i18n/fr/debugging.md:41`: “Exécuter jusqu'au curseur” → “Exécuter jusqu’au curseur” (command.debug.runToCursor)
- [ ] `src/content/features-i18n/fr/debugging.md:42`: “fait passer Pas dans par-dessus une classe” → “fait passer « Entrer » par-dessus une classe” (command.debug.stepInto; quoted as in status.debug.stepFilterAdded)
- [ ] `src/content/features-i18n/fr/debugging.md:70`: “Déboguer : Modifier les adaptateurs de débogage” → “Débogage : Modifier les adaptateurs de débogage” (command.debug.editCustomAdapters)
- [ ] `src/content/features-i18n/fr/deployments.md:11`: “la fenêtre Configurations d'exécution” → “la fenêtre Configurations d’exécution” (run.config.title)
- [ ] `src/content/features-i18n/fr/doctor.md:27`: “Rechercher de nouvelles versions” → “Rechercher des versions plus récentes” (doctor.action.checkNewer)
- [ ] `src/content/features-i18n/fr/editor-groups.md:11`: “Diviser le groupe d'éditeurs à droite” / “Diviser le groupe d'éditeurs en bas” → “Diviser le groupe d’éditeurs à droite” / “Diviser le groupe d’éditeurs en bas” (command.view.splitEditorRight, command.view.splitEditorDown)
- [ ] `src/content/features-i18n/fr/editor-groups.md:14`: “vers le groupe d'éditeurs suivant” / “Activer le groupe d'éditeurs suivant” / “Fusionner les groupes d'éditeurs” → “vers le groupe d’éditeurs suivant” / “Activer le groupe d’éditeurs suivant” / “Fusionner les groupes d’éditeurs” (command.view.moveToNextGroup, command.view.focusNextGroup, command.view.unsplitEditorGroups)
- [ ] `src/content/features-i18n/fr/editor-groups.md:18`: “Affichage : Diviser l'éditeur — côte à côte” → “Affichage : Diviser l’éditeur — côte à côte” (command.view.splitVertical)
- [ ] `src/content/features-i18n/fr/editorconfig.md:20`: “Style d'indentation” / “la prise en charge d'EditorConfig” → “Style d’indentation” / “la prise en charge d’EditorConfig” (settings.scope.indentStyle, command.view.toggleEditorConfig)
- [ ] `src/content/features-i18n/fr/expert-mode.md:3`: “les barres latérales des fenêtres d’outils disparaissent” → “la bande des fenêtres d’outils disparaissent” (tool stripe; settings.expert.note)
- [ ] `src/content/features-i18n/fr/expert-mode.md:4`: “fil d’Ariane et barres latérales disparaissent” → “fil d’Ariane et bande des fenêtres d’outils disparaissent” (tool stripe; settings.expert.note)
- [ ] `src/content/features-i18n/fr/expert-mode.md:9`: “les barres latérales des fenêtres d’outils” → “la bande des fenêtres d’outils” (tool stripe; settings.expert.note)
- [ ] `src/content/features-i18n/fr/file-encodings.md:5`: “Rouvrir avec l'encodage filtré sur Shift_JIS” → “Rouvrir avec l’encodage filtré sur Shift_JIS” (command.buffer.reopenWithEncoding)
- [ ] `src/content/features-i18n/fr/file-encodings.md:13`: “Tampon : Rouvrir avec l'encodage…” → “Tampon : Rouvrir avec l’encodage…” (command.buffer.reopenWithEncoding)
- [ ] `src/content/features-i18n/fr/file-encodings.md:14`: “Tampon : Enregistrer avec l'encodage…” → “Tampon : Enregistrer avec l’encodage…” (command.buffer.saveWithEncoding)
- [ ] `src/content/features-i18n/fr/full-ide.md:11`: “ou que vous fassiez confiance au dossier” → “ou que vous approuviez le dossier” (Trust a folder)
- [ ] `src/content/features-i18n/fr/full-ide.md:14`: “attendent que vous fassiez confiance au dossier” → “attendent que vous approuviez le dossier” (Trust a folder)
- [ ] `src/content/features-i18n/fr/github.md:16`: “GitHub : soumettre l’examen…” → “GitHub : Soumettre l’examen…” (command.github.submitReviewedPr)
- [ ] `src/content/features-i18n/fr/http-client.md:26`: “Dossiers de confiance … dans les dossiers auxquels vous faites confiance” → “Dossiers approuvés … dans les dossiers approuvés” (Trusted folders; settings.section.trustedFolders, dialog.httpTrust.accept)
- [ ] `src/content/features-i18n/fr/jump-to-popups.md:14`: “Panneaux : Aller à…” → “Fenêtres d’outils : Aller à…” (command.tool.jump)
- [ ] `src/content/features-i18n/fr/log-viewer.md:36`: “Activer l'édition” → “Activer l’édition” (viewmode.enableEditing)
- [ ] `src/content/features-i18n/fr/lsp.md:17`: “Aller au symbole dans l'espace de travail” → “Aller au symbole dans l’espace de travail” (command.lsp.gotoSymbol)
- [ ] `src/content/features-i18n/fr/lsp.md:46`: “Python : choisir l'interpréteur” → “Python : Choisir l’interpréteur” (command.python.selectInterpreter)
- [ ] `src/content/features-i18n/fr/markdown-preview.md:25`: “Markdown : Mettre en forme le document” → “Markdown : Formater le document” (command.markdown.formatDocument)
- [ ] `src/content/features-i18n/fr/multiple-cursors.md:14`: “Édition : Ajouter un curseur à l'occurrence suivante” → “Édition : Ajouter un curseur à l’occurrence suivante” (command.edit.addCaretNextOccurrence)
- [ ] `src/content/features-i18n/fr/multiple-cursors.md:23`: “Édition : Ignorer l'occurrence” → “Édition : Ignorer l’occurrence” (command.edit.skipOccurrence)
- [ ] `src/content/features-i18n/fr/read-only-view-mode.md:5`: “un bouton Activer l'édition” → “un bouton Activer l’édition” (viewmode.enableEditing)
- [ ] `src/content/features-i18n/fr/read-only-view-mode.md:12`: “Activer l'édition” → “Activer l’édition” (viewmode.enableEditing)
- [ ] `src/content/features-i18n/fr/rulers-indent-guides.md:23`: “Affichage : Basculer les guides d'indentation” → “Affichage : Basculer les guides d’indentation” (command.view.toggleIndentGuides)
- [ ] `src/content/features-i18n/fr/run-files.md:29`: “Exécuter : terminer l’entrée du programme” → “Exécuter : Terminer l’entrée du programme” (command.run.endInput)
- [ ] `src/content/features-i18n/fr/run-files.md:38`: “Exécuter : exécuter avec trace” → “Exécuter : Exécuter avec trace” (command.run.trace)
- [ ] `src/content/features-i18n/fr/starting-a-project.md:5`: “Nouveau projet à partir d'un modèle” → “Nouveau projet à partir d’un modèle” (template.project.title)
- [ ] `src/content/features-i18n/fr/starting-a-project.md:22`: “Projet : Nouveau projet à partir d'un modèle…” → “Projet : Nouveau projet à partir d’un modèle…” (command.project.newFromTemplate)
- [ ] `src/content/features-i18n/fr/todo-highlighting.md:15`: “Fenêtre d'outils : TODO” → “Fenêtre d’outils : TODO” (command.tool.todo)
- [ ] `src/content/features-i18n/fr/undo-history.md:2`: “Historique d'annulation” → “Historique d’annulation” (toolwindow.undoHistory)
- [ ] `src/content/features-i18n/fr/undo-history.md:5`: “La fenêtre Historique d'annulation” → “La fenêtre Historique d’annulation” (toolwindow.undoHistory)
- [ ] `src/content/features-i18n/fr/undo-history.md:11`: “Historique d'annulation : Choisir un point…” → “Historique d’annulation : Choisir un point…” (command.undoHistory.jump)
- [ ] `src/content/features-i18n/fr/undo-history.md:13`: “Historique d'annulation” / “Paramètres → Panneaux” → “Historique d’annulation” / “Paramètres → Fenêtres d’outils” (toolwindow.undoHistory, settings.cat.toolWindows)
- [ ] `src/content/features-i18n/fr/undo-history.md:16`: “L’Historique d'annulation” → “L’Historique d’annulation” (toolwindow.undoHistory)
- [ ] `src/content/features-i18n/fr/undo-history.md:18`: “guide de l’historique d'annulation” → “guide de l’historique d’annulation” (toolwindow.undoHistory)
- [ ] `src/i18n/strings/fr/commands.ts:54`: “"Tool windows": "Panneaux"” → “"Tool windows": "Fenêtres d’outils"” (settings.cat.toolWindows)
- [ ] `src/i18n/strings/fr/screenshots.ts:144`: “les réglages de langue, de police, de thème” → “les paramètres de langue, de police, de thème” (réglages → paramètres)
- [ ] `src/i18n/strings/fr/screenshots.ts:368`: “Déboguer : Afficher l’historique…” → “Débogage : Afficher l’historique…” (command.debug.showHistory)
- [ ] `src/i18n/strings/fr/screenshots.ts:398`: “Déboguer : Modifier les ensembles…” → “Débogage : Modifier les ensembles…” (command.debug.editCompounds)
- [ ] `src/i18n/strings/fr/screenshots.ts:403`: “Déboguer : Ajouter un point d’arrêt déclenché…” → “Débogage : Ajouter un point d’arrêt déclenché…” (command.debug.addTriggeredBreakpoint)
- [ ] `src/i18n/strings/fr/screenshots.ts:404`: “Déboguer : Ajouter un point d’arrêt déclenché…” → “Débogage : Ajouter un point d’arrêt déclenché…” (command.debug.addTriggeredBreakpoint)
- [ ] `src/i18n/strings/fr/screenshots.ts:424`: “Déboguer : Sources chargées…” → “Débogage : Sources chargées…” (command.debug.loadedSources)
- [ ] `src/i18n/strings/fr/screenshots.ts:429`: “Déboguer : Modules…” → “Débogage : Modules…” (command.debug.modules)
- [ ] `src/i18n/strings/fr/screenshots.ts:449`: “Faire confiance au dossier et exécuter” → “Approuver le dossier et exécuter” (dialog.trust.accept)
- [ ] `src/i18n/strings/fr/screenshots.ts:457`: “Paramètres des panneaux” → “Paramètres des fenêtres d’outils” (settings.cat.toolWindows)
- [ ] `src/i18n/strings/fr/screenshots.ts:458`: “Paramètres → Panneaux : … ordonnez les barres” → “Paramètres → Fenêtres d’outils : … ordonnez les bandes” (settings.cat.toolWindows; tool stripe, settings.toolWindows.hint)
- [ ] `src/i18n/strings/fr/screenshots.ts:459`: “Les Paramètres à la page Panneaux” → “Les Paramètres à la page Fenêtres d’outils” (settings.cat.toolWindows)

## German (`de`)

Terms to switch in prose and UI names (from the catalog PR's table, only those that occur on the site):

| Old | New | Notes |
| --- | --- | --- |
| Tastenkürzel (the Keymaps settings page) | Tastenbelegungen | keep "Tastenkürzel" when it means a single shortcut, and for the site's own /keybindings/ page |
| Debugging (noun) | Debuggen | compounds "Debugging-…" become "Debug-…"; existing "Debug-" compounds (Debug-Konsole, Debug-Verlauf, Debug Adapter Protocol) stay |
| Einfügemarke | Cursor | "an der Einfügemarke" → "am Cursor" |
| falten (verb) | einklappen | the nouns "Faltung" and "Faltbereich" stay |
| Thema / Benutzerthemen | Design / Eigene Designs | |
| Klartext (plain text) | reiner Text | keep "Klartext" for cleartext (decrypted PGP text) and where the site means plain language ("in Klartext" for crontab/systemd previews) |
| Hinweise (HTTP notes tab) | Notizen | keep "Hinweise" for hints (Inlay-Hinweise, Parameterhinweise) |
| auffüllen (Fill Paragraph) | umbrechen | keep "auffüllen" / "Auffüllung" for padding (CSV: Spalten ausrichten) |
| du / dein (address in UI text) | Sie / Ihr | only quoted app UI; the site's own prose already uses "Sie" |

Strings to change:

- [ ] `src/content/features-i18n/de/debugging.md:2`: “Debugging (DAP)” → “Debuggen (DAP)” (Debugging)
- [ ] `src/content/features-i18n/de/debugging.md:3`: “Vollständiges Debugging für Java, …” → “Vollständiges Debuggen für Java, …” (Debugging)
- [ ] `src/content/features-i18n/de/debugging.md:53`: “klappt die Felder eines Objekts an Ort und Stelle auf und faltet `console.group`” → “klappt die Felder eines Objekts an Ort und Stelle auf und klappt `console.group` ein” (falten)
- [ ] `src/content/features-i18n/de/debugging.md:72`: “[Debugging-Leitfaden](/docs/debugging/#start-debugging)” → “[Debug-Leitfaden](/docs/debugging/#start-debugging)” (Debugging)
- [ ] `src/content/features-i18n/de/emacs-heritage.md:44`: “**Auffüllen**: `M-q` füllt einen Absatz bis zur Füllspalte auf, optional mit automatischem Auffüllen.” → “**Umbrechen**: `M-q` bricht einen Absatz an der Füllspalte um, optional mit Auto-Umbruch.” (command.edit.fillParagraph; auffüllen)
- [ ] `src/content/features-i18n/de/encrypted-files.md:14`: “**Block an der Einfügemarke entschlüsseln**” → “**Block am Cursor entschlüsseln**” (command.crypto.decryptBlock)
- [ ] `src/content/features-i18n/de/full-ide.md:14`: “[Debugging](/features/debugging/)” → “[Debuggen](/features/debugging/)” (Debugging)
- [ ] `src/content/features-i18n/de/github.md:14`: “**Änderungen seit deinem letzten Review**” → “**Änderungen seit Ihrem letzten Review**” (github.review.sinceReview)
- [ ] `src/content/features-i18n/de/keymaps.md:13`: “**Einstellungen → Tastenkürzel**” → “**Einstellungen → Tastenbelegungen**” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/de/keymaps.md:35`: “**Einstellungen → Tastenkürzel → Vim**” → “**Einstellungen → Tastenbelegungen → Vim**” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/de/macros.md:21`: “unter **Einstellungen → Tastenkürzel** ein Tastenkürzel” → “unter **Einstellungen → Tastenbelegungen** ein Tastenkürzel” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/de/simple-ui-mode.md:3`: “Sprachserver, Debugging, Git und KI sind aus” → “Sprachserver, Debuggen, Git und KI sind aus” (Debugging)
- [ ] `src/content/features-i18n/de/simple-ui-mode.md:4`: “schaltet Sprachserver, Debugging, Git und KI ab” → “schaltet Sprachserver, Debuggen, Git und KI ab” (Debugging)
- [ ] `src/content/features-i18n/de/simple-ui-mode.md:12`: “Sprachserver, Debugging, Git, KI, mehrere Cursor” → “Sprachserver, Debuggen, Git, KI, mehrere Cursor” (Debugging)
- [ ] `src/content/features-i18n/de/snippets.md:21`: “In Markdown und Klartext erweitert sich” → “In Markdown und reinem Text erweitert sich” (Klartext; settings.scope.wordWrapProse)
- [ ] `src/content/features-i18n/de/spell-checking.md:13`: “**Prosa** in Klartext, Markdown, HTML und Typst” → “**Prosa** in reinem Text, Markdown, HTML und Typst” (Klartext)
- [ ] `src/content/features-i18n/de/themes-fonts.md:29`: “**Thema: Benutzerthemen neu laden**” → “**Design: Eigene Designs neu laden**” (command.theme.reloadUserThemes)
- [ ] `src/i18n/strings/de/compare.ts:94`: “what: "Debugging"” → “what: "Debuggen"” (Debugging)
- [ ] `src/i18n/strings/de/compare.ts:96`: “Schrittweises Debugging für Java, …” → “Schrittweises Debuggen für Java, …” (Debugging)
- [ ] `src/i18n/strings/de/home.ts:37`: “Sprachserver und schrittweises Debugging” → “Sprachserver und schrittweises Debuggen” (Debugging)
- [ ] `src/i18n/strings/de/keybindings.ts:9`: “<strong>Einstellungen → Tastenkürzel</strong>” → “<strong>Einstellungen → Tastenbelegungen</strong>” (settings.cat.keymaps)
- [ ] `src/i18n/strings/de/modes.ts:24`: “Kein LSP, Git oder Debugging” → “Kein LSP, Git oder Debuggen” (Debugging)
- [ ] `src/i18n/strings/de/modes.ts:31`: “Sprachserver und schrittweises Debugging” → “Sprachserver und schrittweises Debuggen” (Debugging)
- [ ] `src/i18n/strings/de/screenshots.ts:44`: “die Tabs Body, Header, Anfrage und Hinweise” → “die Tabs Body, Header, Anfrage und Notizen” (httppanel.tab.notes)
- [ ] `src/i18n/strings/de/screenshots.ts:208`: “Einstellungen → Tastenkürzel: Wählen Sie eine Tastenbelegung” → “Einstellungen → Tastenbelegungen: Wählen Sie eine Tastenbelegung” (settings.cat.keymaps)
- [ ] `src/i18n/strings/de/screenshots.ts:209`: “Die Einstellungen auf der Seite Tastenkürzel” → “Die Einstellungen auf der Seite Tastenbelegungen” (settings.cat.keymaps)
- [ ] `src/i18n/strings/de/screenshots.ts:328`: “dann die ohne Debugging gestarteten” → “dann die ohne Debuggen gestarteten” (Debugging)

## Italian (`it`)

Terms to switch in prose and UI names (from the catalog PR's table, only those that occur on the site):

| Old | New | Notes |
| --- | --- | --- |
| Visualizza (View menu) | Vista | Only the menu name; keep "Visualizza come…" (debugger actions, unchanged) and the verb "visualizza" |
| Prefix: lowercase title (e.g. "Modifica: aggiungi…") | Prefix: Capitalized title ("Modifica: Aggiungi…") | Only where the site quotes the prefixed title; unprefixed titles on the site are already capitalized. `sbt:` keeps its lowercase tool name |
| Markdown Lint | Lint Markdown | Tool window name |
| branch / branch (pl.) | ramo / rami | Git branch, in prose too; "il branch" → "il ramo", "i/dei branch" → "i/dei rami" |
| pannello / pannelli (tool windows); Pannelli (Settings page, `Pannelli:` prefix) | finestra / finestre strumenti; Finestre strumenti; `Finestra strumenti:` | Gender changes: "il pannello X" → "la finestra X", "nel pannello" → "nella finestra", "aperto" → "aperta". Keep "pannello" only for the HTTP panel (not on the site) |
| Scorciatoie (Settings page) | Mappature tasti | Keep "scorciatoie" for shortcuts themselves and for the site's "Scorciatoie da tastiera" reference page |
| considera attendibile | rendi attendibile | All forms: "consideri" → "renda/rendi", "considerata" → "resa", "considerarla" → "renderla". Two .http engine keys still say "considerare attendibile", but the HTTP trust dialogs use "Rendi attendibile" |
| Aggiorna… (Doctor update button) | Installa aggiornamento… | Keep "Aggiorna" for refresh (e.g. the PR review "Aggiorna" link) and "Aggiorna progetto (Pull)" |

Strings to change:

- [ ] `src/content/features-i18n/it/ai.md:23`: “**Agente: rivedi le modifiche**” → “**Agente: Rivedi le modifiche**” (command.agent.reviewChanges)
- [ ] `src/content/features-i18n/it/ai.md:26`: “ti chiede di considerarla attendibile” → “ti chiede di renderla attendibile” (considera attendibile)
- [ ] `src/content/features-i18n/it/build-tools.md:11`: “**Maven: mostra azioni**” → “**Maven: Mostra azioni**” (command.maven.showActions)
- [ ] `src/content/features-i18n/it/diff-merge.md:13`: “un commit, un branch o un tag” → “un commit, un ramo o un tag” (branch)
- [ ] `src/content/features-i18n/it/doctor.md:26`: “**Aggiorna…** compare quando” → “**Installa aggiornamento…** compare quando” (doctor.action.update)
- [ ] `src/content/features-i18n/it/editor-groups.md:11`: “**Vista: dividi il gruppo editor a destra** o **Vista: dividi il gruppo editor in basso**” → “**Vista: Dividi il gruppo editor a destra** o **Vista: Dividi il gruppo editor in basso**” (command.view.splitEditorRight, command.view.splitEditorDown)
- [ ] `src/content/features-i18n/it/editor-groups.md:14`: “**Vista: sposta il file nel gruppo editor successivo** e **Vista: attiva il gruppo editor successivo**, e **Vista: unisci i gruppi editor**” → “**Vista: Sposta il file nel gruppo editor successivo** e **Vista: Attiva il gruppo editor successivo**, e **Vista: Unisci i gruppi editor**” (command.view.moveToNextGroup, command.view.focusNextGroup, command.view.unsplitEditorGroups)
- [ ] `src/content/features-i18n/it/expert-mode.md:13`: “**Vista: attiva/disattiva modalità Expert**” → “**Vista: Attiva/disattiva modalità Expert**” (command.view.toggleExpert)
- [ ] `src/content/features-i18n/it/full-ide.md:11`: “che tu consideri attendibile la cartella” → “che tu renda attendibile la cartella” (considera attendibile)
- [ ] `src/content/features-i18n/it/full-ide.md:14`: “aspettano che tu consideri attendibile la cartella” → “aspettano che tu renda attendibile la cartella” (considera attendibile)
- [ ] `src/content/features-i18n/it/full-ide.md:16`: “dal menu **Visualizza**” → “dal menu **Vista**” (menubar.view)
- [ ] `src/content/features-i18n/it/git.md:3`: “Git nativo: branch nella barra di stato, … risolutore di conflitti, branch, remote” → “Git nativo: ramo nella barra di stato, … risolutore di conflitti, rami, remote” (branch)
- [ ] `src/content/features-i18n/it/git.md:4`: “branch nella barra di stato” → “ramo nella barra di stato” (branch)
- [ ] `src/content/features-i18n/it/git.md:13`: “**Il branch nella barra di stato** … cambiare o creare branch” → “**Il ramo nella barra di stato** … cambiare o creare rami” (branch)
- [ ] `src/content/features-i18n/it/git.md:27`: “**Gestisci i branch**” → “**Gestisci i rami**” (branch)
- [ ] `src/content/features-i18n/it/github.md:21`: “dai commit del branch … un selettore del branch di base e la proposta di fare prima il push del branch” → “dai commit del ramo … un selettore del ramo di base e la proposta di fare prima il push del ramo” (branch; dialog.createPr.baseLabel)
- [ ] `src/content/features-i18n/it/github.md:31`: “per la pull request del branch corrente” → “per la pull request del ramo corrente” (branch)
- [ ] `src/content/features-i18n/it/http-client.md:26`: “solo nelle cartelle che consideri attendibili” → “solo nelle cartelle che rendi attendibili” (considera attendibile; dialog.httpTrust.accept, dialog.httpScripts.accept)
- [ ] `src/content/features-i18n/it/jump-to-popups.md:14`: “**Pannelli: Vai a…**” → “**Finestra strumenti: Vai a…**” (command.tool.jump)
- [ ] `src/content/features-i18n/it/keymaps.md:13`: “**Impostazioni → Scorciatoie**” → “**Impostazioni → Mappature tasti**” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/it/keymaps.md:35`: “**Impostazioni → Scorciatoie → Vim**” → “**Impostazioni → Mappature tasti → Vim**” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/it/local-file-history.md:22`: “**Cronologia locale: assegna etichetta…**” → “**Cronologia locale: Assegna etichetta…**” (command.history.putLabel)
- [ ] `src/content/features-i18n/it/local-file-history.md:23`: “**Cronologia locale: modifiche recenti…**” → “**Cronologia locale: Modifiche recenti…**” (command.history.recentChanges)
- [ ] `src/content/features-i18n/it/localized-ui.md:9`: “i pannelli, le Impostazioni” → “le finestre strumenti, le Impostazioni” (pannelli)
- [ ] `src/content/features-i18n/it/log-viewer.md:21`: “**Log: apri flusso di log…**” → “**Log: Apri flusso di log…**” (command.log.openStream)
- [ ] `src/content/features-i18n/it/log-viewer.md:28`: “**Log: vai all’ora…** … **Log: filtra per ora…**” → “**Log: Vai all’ora…** … **Log: Filtra per ora…**” (command.log.goToTime, command.log.setTimeRange)
- [ ] `src/content/features-i18n/it/log-viewer.md:33`: “**Log: riepiloga**” → “**Log: Riepiloga**” (command.log.summarize)
- [ ] `src/content/features-i18n/it/log-viewer.md:34`: “**Log: unisci log…**” → “**Log: Unisci log…**” (command.log.mergeLogs)
- [ ] `src/content/features-i18n/it/lsp.md:14`: “nel pannello **Riferimenti**” → “nella finestra **Riferimenti**” (pannello)
- [ ] `src/content/features-i18n/it/lsp.md:16`: “nel pannello **Gerarchia**” → “nella finestra **Gerarchia**” (pannello)
- [ ] `src/content/features-i18n/it/lsp.md:36`: “**Il pannello Problemi** … **LSP: compila progetto (aggiorna tutti i problemi)**” → “**La finestra Problemi** … **LSP: Compila progetto (aggiorna tutti i problemi)**” (pannello; command.lsp.buildWorkspace)
- [ ] `src/content/features-i18n/it/lsp.md:45`: “**Installa: language server…**” → “**Installa: Language server…**” (command.install.languageServer)
- [ ] `src/content/features-i18n/it/lsp.md:49`: “in una cartella che non hai considerato attendibile” → “in una cartella che non hai reso attendibile” (considera attendibile)
- [ ] `src/content/features-i18n/it/macros.md:21`: “**Impostazioni → Scorciatoie**” → “**Impostazioni → Mappature tasti**” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/it/markdown-preview.md:24`: “consulta il pannello **Collegamenti in entrata**” → “consulta la finestra **Collegamenti in entrata**” (pannello)
- [ ] `src/content/features-i18n/it/markdown-preview.md:30`: “nel pannello **Markdown Lint**” → “nella finestra **Lint Markdown**” (toolwindow.markdownLint; pannello)
- [ ] `src/content/features-i18n/it/mcp.md:27`: “**Agente: rivedi le modifiche**” → “**Agente: Rivedi le modifiche**” (command.agent.reviewChanges)
- [ ] `src/content/features-i18n/it/menu-bar.md:3`: “File / Modifica / Trova / Visualizza / Naviga” → “File / Modifica / Trova / Vista / Naviga” (menubar.view)
- [ ] `src/content/features-i18n/it/menu-bar.md:21`: “**Vista: attiva la barra dei menu**” → “**Vista: Attiva la barra dei menu**” (command.view.focusMenuBar)
- [ ] `src/content/features-i18n/it/menu-bar.md:24`: “**Vista: mostra/nascondi la barra dei menu**” → “**Vista: Mostra/nascondi la barra dei menu**” (command.view.toggleMenuBar)
- [ ] `src/content/features-i18n/it/multiple-cursors.md:14`: “**Modifica: aggiungi cursore all'occorrenza successiva**” → “**Modifica: Aggiungi cursore all'occorrenza successiva**” (command.edit.addCaretNextOccurrence)
- [ ] `src/content/features-i18n/it/multiple-cursors.md:15`: “**Modifica: aggiungi cursore sopra** e **Modifica: aggiungi cursore sotto**” → “**Modifica: Aggiungi cursore sopra** e **Modifica: Aggiungi cursore sotto**” (command.edit.addCaretAbove, command.edit.addCaretBelow)
- [ ] `src/content/features-i18n/it/multiple-cursors.md:18`: “**Modifica: aggiungi cursori a fine riga**” → “**Modifica: Aggiungi cursori a fine riga**” (command.edit.addCaretsToLineEnds)
- [ ] `src/content/features-i18n/it/multiple-cursors.md:19`: “**Modifica: dividi la selezione in righe**” → “**Modifica: Dividi la selezione in righe**” (command.edit.splitSelectionIntoLines)
- [ ] `src/content/features-i18n/it/multiple-cursors.md:23`: “**Modifica: salta occorrenza**” → “**Modifica: Salta occorrenza**” (command.edit.skipOccurrence)
- [ ] `src/content/features-i18n/it/multiple-cursors.md:24`: “**Modifica: rimuovi l'ultimo cursore aggiunto**” → “**Modifica: Rimuovi l'ultimo cursore aggiunto**” (command.edit.undoLastCaret)
- [ ] `src/content/features-i18n/it/plugins.md:3`: “con comandi, pannelli e integrazioni” → “con comandi, finestre strumenti e integrazioni” (pannelli)
- [ ] `src/content/features-i18n/it/plugins.md:4`: “comandi, scorciatoie e pannelli” → “comandi, scorciatoie e finestre strumenti” (pannelli)
- [ ] `src/content/features-i18n/it/plugins.md:9`: “comandi, scorciatoie, pannelli, voci del menu” → “comandi, scorciatoie, finestre strumenti, voci del menu” (pannelli; plugins.cap.codeAlso)
- [ ] `src/content/features-i18n/it/plugins.md:12`: “**Plugin: sfoglia plugin**” → “**Plugin: Sfoglia plugin**” (command.plugins.browse)
- [ ] `src/content/features-i18n/it/plugins.md:13`: “**Plugin: installa da file…**” → “**Plugin: Installa da file…**” (command.plugins.installFromDisk)
- [ ] `src/content/features-i18n/it/previews.md:14`: “**Maven: alterna riepilogo POM / vista XML**” → “**Maven: Alterna riepilogo POM / vista XML**” (command.pom.toggleView)
- [ ] `src/content/features-i18n/it/project-map.md:3`: “revisione dei branch” → “revisione dei rami” (branch)
- [ ] `src/content/features-i18n/it/project-map.md:9`: “rivedere un branch … il pulsante **Mappa** nel pannello Progetto” → “rivedere un ramo … il pulsante **Mappa** nella finestra Progetto” (branch; pannello)
- [ ] `src/content/features-i18n/it/project-map.md:41`: “tutto ciò che cambia il tuo branch” → “tutto ciò che cambia il tuo ramo” (branch)
- [ ] `src/content/features-i18n/it/projects.md:14`: “e i pannelli tornano tutti” → “e le finestre strumenti tornano tutte” (pannelli)
- [ ] `src/content/features-i18n/it/projects.md:21`: “Il pannello Progetto mostra” → “La finestra Progetto mostra” (pannello)
- [ ] `src/content/features-i18n/it/projects.md:33`: “la cartella è considerata attendibile … **Progetto: modifica le impostazioni del progetto…**” → “la cartella è resa attendibile … **Progetto: Modifica le impostazioni del progetto…**” (considera attendibile; command.project.editSettings)
- [ ] `src/content/features-i18n/it/remote-sftp.md:14`: “nel pannello **Siti remoti**” → “nella finestra **Siti remoti**” (pannello)
- [ ] `src/content/features-i18n/it/rulers-indent-guides.md:13`: “**Editor: imposta righelli…**” → “**Editor: Imposta righelli…**” (command.editor.setRulers)
- [ ] `src/content/features-i18n/it/rulers-indent-guides.md:14`: “**Editor: imposta righelli per questo linguaggio…**” → “**Editor: Imposta righelli per questo linguaggio…**” (command.editor.setLanguageRulers)
- [ ] `src/content/features-i18n/it/run-configurations.md:39`: “**Esegui: esporta le configurazioni nel progetto** … **Esegui: importa le configurazioni dal progetto**” → “**Esegui: Esporta le configurazioni nel progetto** … **Esegui: Importa le configurazioni dal progetto**” (command.run.exportConfigs, command.run.importConfigs)
- [ ] `src/content/features-i18n/it/run-configurations.md:44`: “**Esegui: aggiungi una configurazione di esecuzione**” → “**Esegui: Aggiungi una configurazione di esecuzione**” (command.run.addConfig)
- [ ] `src/content/features-i18n/it/run-files.md:21`: “**Esegui: ripeti ultima**” → “**Esegui: Ripeti ultima**” (command.run.rerun)
- [ ] `src/content/features-i18n/it/run-files.md:29`: “**Esegui: termina l’input del programma**” → “**Esegui: Termina l’input del programma**” (command.run.endInput)
- [ ] `src/content/features-i18n/it/run-files.md:38`: “**Esegui: esegui con traccia**” → “**Esegui: Esegui con traccia**” (command.run.trace)
- [ ] `src/content/features-i18n/it/settings-sync.md:26`: “mostra "Sync ⚠" nella barra di stato” → “mostra "Sinc. ⚠" nella barra di stato” (statusbar.syncProblem)
- [ ] `src/content/features-i18n/it/simple-ui-mode.md:5`: “niente margine né pannelli” → “niente margine né finestre strumenti” (pannelli)
- [ ] `src/content/features-i18n/it/simple-ui-mode.md:11`: “la striscia dei pannelli” → “la striscia delle finestre strumenti” (pannelli; settings.simpleMode.note)
- [ ] `src/content/features-i18n/it/simple-ui-mode.md:13`: “File, Modifica, Trova, Visualizza e Aiuto” → “File, Modifica, Trova, Vista e Aiuto” (menubar.view)
- [ ] `src/content/features-i18n/it/simple-ui-mode.md:15`: “Il menu Visualizza ridotto” → “Il menu Vista ridotto” (menubar.view)
- [ ] `src/content/features-i18n/it/starting-a-project.md:13`: “**Maven: nuovo progetto Maven…**” → “**Maven: Nuovo progetto Maven…**” (command.maven.newProject)
- [ ] `src/content/features-i18n/it/starting-a-project.md:22`: “**Progetto: nuovo progetto da modello…**” → “**Progetto: Nuovo progetto da modello…**” (command.project.newFromTemplate)
- [ ] `src/content/features-i18n/it/starting-a-project.md:28`: “## Git: inizializza repository” → “## Git: Inizializza repository” (command.git.init)
- [ ] `src/content/features-i18n/it/starting-a-project.md:30`: “**Git: inizializza repository…**” → “**Git: Inizializza repository…**” (command.git.init)
- [ ] `src/content/features-i18n/it/structure-narrowing.md:3`: “un interruttore nel pannello Struttura” → “un interruttore nella finestra Struttura” (pannello)
- [ ] `src/content/features-i18n/it/structure-narrowing.md:9`: “Attiva la restrizione nel pannello **Struttura**” → “Attiva la restrizione nella finestra **Struttura**” (pannello)
- [ ] `src/content/features-i18n/it/terminal.md:3`: “Shell in un pannello Terminale” → “Shell in una finestra Terminale” (pannello)
- [ ] `src/content/features-i18n/it/terminal.md:4`: “Shell in un pannello Terminale” → “Shell in una finestra Terminale” (pannello)
- [ ] `src/content/features-i18n/it/terminal.md:5`: “Il pannello Terminale sotto un file Java” → “La finestra Terminale sotto un file Java” (pannello)
- [ ] `src/content/features-i18n/it/terminal.md:9`: “Il pannello **Terminale** esegue shell” → “La finestra **Terminale** esegue shell” (pannello)
- [ ] `src/content/features-i18n/it/todo-highlighting.md:3`: “raccolti in un pannello TODO” → “raccolti in una finestra TODO” (pannello)
- [ ] `src/content/features-i18n/it/todo-highlighting.md:16`: “**TODO: corrispondenza successiva**” → “**TODO: Corrispondenza successiva**” (command.todo.next)
- [ ] `src/content/features-i18n/it/undo-history.md:4`: “da un popup o da un pannello” → “da un popup o da una finestra strumenti” (pannello)
- [ ] `src/content/features-i18n/it/undo-history.md:11`: “**Cronologia annullamenti: scegli checkpoint…**” → “**Cronologia annullamenti: Scegli checkpoint…**” (command.undoHistory.jump)
- [ ] `src/content/features-i18n/it/undo-history.md:13`: “nel pannello **Cronologia annullamenti** … **Impostazioni → Pannelli**” → “nella finestra **Cronologia annullamenti** … **Impostazioni → Finestre strumenti**” (pannello; settings.cat.toolWindows)
- [ ] `src/content/features-i18n/it/zen-mode.md:9`: “le strisce dei pannelli” → “le strisce delle finestre strumenti” (pannelli; settings.zen.note)
- [ ] `src/i18n/strings/it/commands.ts:54`: “"Tool windows": "Pannelli"” → “"Tool windows": "Finestre strumenti"” (settings.cat.toolWindows)
- [ ] `src/i18n/strings/it/home.ts:73`: “Un pannello Agente IA di prima classe” → “Una finestra strumenti Agente IA di prima classe” (pannello)
- [ ] `src/i18n/strings/it/home.ts:78`: “un pannello Spring Boot” → “una finestra strumenti Spring Boot” (pannello)
- [ ] `src/i18n/strings/it/keybindings.ts:9`: “<strong>Impostazioni → Scorciatoie</strong>” → “<strong>Impostazioni → Mappature tasti</strong>” (settings.cat.keymaps)
- [ ] `src/i18n/strings/it/modes.ts:32`: “shows: ["Pannelli", …” → “shows: ["Finestre strumenti", …” (settings.cat.toolWindows)
- [ ] `src/i18n/strings/it/plugins.ts:7`: “con comandi, pannelli e integrazioni” → “con comandi, finestre strumenti e integrazioni” (pannelli)
- [ ] `src/i18n/strings/it/plugins.ts:9`: “scorciatoie da tastiera, pannelli, voci del menu” → “scorciatoie da tastiera, finestre strumenti, voci del menu” (pannelli; plugins.cap.codeAlso)
- [ ] `src/i18n/strings/it/screenshots.ts:22`: “Altro dell’app: pannelli, Git” → “Altro dell’app: finestre strumenti, Git” (pannelli)
- [ ] `src/i18n/strings/it/screenshots.ts:33`: “il pannello Progetto” → “la finestra Progetto” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:34`: “il pannello Progetto” → “la finestra Progetto” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:54`: “etichette di branch e tag” → “etichette di rami e tag” (branch)
- [ ] `src/i18n/strings/it/screenshots.ts:59`: “Il pannello Terminale sotto l’editor” → “La finestra Terminale sotto l’editor” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:63`: “Il pannello Maven accanto” → “La finestra Maven accanto” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:64`: “Il pannello Maven accanto” → “La finestra Maven accanto” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:93`: “con il pannello Progetto aperto accanto” → “con la finestra Progetto aperta accanto” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:103`: “Il pannello Segnalibri raggruppa” → “La finestra Segnalibri raggruppa” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:104`: “Il pannello Segnalibri accanto” → “La finestra Segnalibri accanto” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:109`: “Il pannello Informazioni file” → “La finestra Informazioni file” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:118`: “Il pannello Commit elenca” → “La finestra Commit elenca” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:119`: “Il pannello Commit accanto all’editor” → “La finestra Commit accanto all’editor” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:129`: “sotto il pannello Esecuzione” → “sotto la finestra Esecuzione” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:178`: “elencata nel pannello Note personali” → “elencata nella finestra Note personali” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:179`: “Il pannello Note personali” → “La finestra Note personali” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:184`: “con il pannello Struttura aperto” → “con la finestra Struttura aperta” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:207`: “title: "Scorciatoie"” → “title: "Mappature tasti"” (settings.cat.keymaps)
- [ ] `src/i18n/strings/it/screenshots.ts:208`: “Impostazioni → Scorciatoie:” → “Impostazioni → Mappature tasti:” (settings.cat.keymaps)
- [ ] `src/i18n/strings/it/screenshots.ts:209`: “alla pagina Scorciatoie” → “alla pagina Mappature tasti” (settings.cat.keymaps)
- [ ] `src/i18n/strings/it/screenshots.ts:234`: “sotto il pannello Riferimenti” → “sotto la finestra Riferimenti” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:249`: “Il pannello Trova nei file” → “La finestra Trova nei file” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:252`: “title: "Branch"” → “title: "Rami"” (branch; review.scope.branch)
- [ ] `src/i18n/strings/it/screenshots.ts:253`: “Il popup dei branch: … poi i branch locali e remoti” → “Il popup dei rami: … poi i rami locali e remoti” (branch)
- [ ] `src/i18n/strings/it/screenshots.ts:254`: “Il popup dei branch sopra un file Java” → “Il popup dei rami sopra un file Java” (branch)
- [ ] `src/i18n/strings/it/screenshots.ts:273`: “il pannello Markdown Lint” → “la finestra Lint Markdown” (toolwindow.markdownLint; pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:274`: “sotto il pannello Markdown Lint:” → “sotto la finestra Lint Markdown:” (toolwindow.markdownLint; pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:278`: “Il pannello Collegamenti in entrata elenca” → “La finestra Collegamenti in entrata elenca” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:279`: “sotto il pannello Collegamenti in entrata” → “sotto la finestra Collegamenti in entrata” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:294`: “Il pannello Terminale dopo git log” → “La finestra Terminale dopo git log” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:299`: “Il pannello Risultati dei test” → “La finestra Risultati dei test” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:304`: “accanto al pannello Script del pacchetto” → “accanto alla finestra Script del pacchetto” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:313`: “il pannello Problemi con l’elenco” → “la finestra Problemi con l’elenco” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:314`: “sotto il pannello Problemi:” → “sotto la finestra Problemi:” (pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:449`: “i pulsanti Annulla e Considera attendibile ed esegui” → “i pulsanti Annulla e Rendi attendibile ed esegui” (dialog.trust.accept)
- [ ] `src/i18n/strings/it/screenshots.ts:457`: “Impostazioni dei pannelli” → “Impostazioni delle finestre strumenti” (pannelli; settings.cat.toolWindows)
- [ ] `src/i18n/strings/it/screenshots.ts:458`: “Impostazioni → Pannelli: mostra o nascondi il pulsante di ogni pannello” → “Impostazioni → Finestre strumenti: mostra o nascondi il pulsante di ogni finestra strumenti” (settings.cat.toolWindows; pannello)
- [ ] `src/i18n/strings/it/screenshots.ts:459`: “alla pagina Pannelli: … poi i pannelli elencati” → “alla pagina Finestre strumenti: … poi le finestre strumenti elencate” (settings.cat.toolWindows; pannelli)

## Dutch (`nl`)

Terms to switch in prose and UI names (from the catalog PR's table, only those that occur on the site):

| Old | New | Notes |
| --- | --- | --- |
| aan/uit, aan- of uitzetten, omschakelen, in- of uitschakelen (Toggle in command titles) | in-/uitschakelen | Only in command titles. Keep "aan- of uitzetten" as a prose verb (e.g. `command-driven-core.md:9`), as the catalog's descriptions do; A/B switches keep "wisselen". |
| Sneltoetsen (Keymaps settings page, "Keymap:" command prefix) | Sneltoetsenschema's (page), Sneltoetsenschema: (prefix) | Keep "Sneltoetsen" when it means keyboard shortcuts in general, the /keybindings page, or site section and guide titles. |
| Build-tools (settings page) | Buildtools | Only for "Instellingen → …". Keep "build-tool(s)" as a common noun and the feature page title; the catalog still uses "build-tool" in prose. |
| Worksets | Werksets | |
| inklappen, ingeklapt (code folding) | vouwen, samengevouwen | Keep "inklappen"/"uitklappen" for trees, menus, popup sections and diff context, which the catalog keeps. |
| invouwen, ingevouwen | vouwen (noun), samenvouwen, samengevouwen | The catalog no longer has "invouwen" in any sense. |
| alpha | alfa | |

Strings to change:

- [ ] `src/content/features-i18n/nl/build-tools.md:35`: “Instellingen → Build-tools” → “Instellingen → Buildtools” (settings.cat.buildTools)
- [ ] `src/content/features-i18n/nl/comment-toggling.md:2`: “Commentaar aan/uit” → “Commentaar in-/uitschakelen” (command.edit.toggleComment)
- [ ] `src/content/features-i18n/nl/comment-toggling.md:11`: “Bewerken: Commentaar aan/uit” → “Bewerken: Commentaar in-/uitschakelen” (command.edit.toggleComment)
- [ ] `src/content/features-i18n/nl/debugging.md:27`: “Debuggen: Breakpoint aan/uit” → “Debuggen: Breakpoint in-/uitschakelen” (command.debug.toggleBreakpoint)
- [ ] `src/content/features-i18n/nl/editorconfig.md:20`: “Beeld: EditorConfig-ondersteuning omschakelen” → “Beeld: EditorConfig-ondersteuning in-/uitschakelen” (command.view.toggleEditorConfig)
- [ ] `src/content/features-i18n/nl/expert-mode.md:13`: “Beeld: Expertmodus aan/uit” → “Beeld: Expertmodus in-/uitschakelen” (command.view.toggleExpert)
- [ ] `src/content/features-i18n/nl/keymaps.md:5`: “De kiezer Sneltoetsen: Selecteren” → “De kiezer Sneltoetsenschema: Selecteren” (command.keymap.select)
- [ ] `src/content/features-i18n/nl/keymaps.md:13`: “Instellingen → Sneltoetsen” → “Instellingen → Sneltoetsenschema's”; “Sneltoetsen: Selecteren…” → “Sneltoetsenschema: Selecteren…” (settings.cat.keymaps, command.keymap.select)
- [ ] `src/content/features-i18n/nl/keymaps.md:28`: “## Vim-modus (alpha)” → “## Vim-modus (alfa)” (alpha → alfa; welcome.keymapCard.vimButton)
- [ ] `src/content/features-i18n/nl/keymaps.md:35`: “Instellingen → Sneltoetsen → Vim” → “Instellingen → Sneltoetsenschema's → Vim”; “Sneltoetsen: Vim-modus aan- of uitzetten (alpha)” → “Sneltoetsenschema: Vim-modus in-/uitschakelen (alfa)” (settings.cat.keymaps, command.vim.toggleVimMode)
- [ ] `src/content/features-i18n/nl/line-and-text-tools.md:19`: “Een ingeklapte vouw wordt geopend” → “Een samengevouwen blok wordt geopend” (inklappen → vouwen)
- [ ] `src/content/features-i18n/nl/macros.md:21`: “Instellingen → Sneltoetsen” → “Instellingen → Sneltoetsenschema's” (settings.cat.keymaps)
- [ ] `src/content/features-i18n/nl/menu-bar.md:24`: “Beeld: Menubalk in- of uitschakelen” → “Beeld: Menubalk in-/uitschakelen” (command.view.toggleMenuBar)
- [ ] `src/content/features-i18n/nl/project-map.md:58`: “**Worksets** brengen” → “**Werksets** brengen” (project.map.workingSets)
- [ ] `src/content/features-i18n/nl/projects.md:14`: “invouwingen” → “samengevouwen blokken” (invouwen → samenvouwen)
- [ ] `src/content/features-i18n/nl/read-only-view-mode.md:9`: “markering, invouwen, zoeken en kopiëren” → “markering, vouwen, zoeken en kopiëren” (invouwen → vouwen; as status.largeFileOpened)
- [ ] `src/content/features-i18n/nl/read-only-view-mode.md:11`: “Beeld: Alleen-lezen (weergavemodus) aan/uit” → “Beeld: Alleen-lezen (weergavemodus) in-/uitschakelen” (command.view.toggleReadOnly)
- [ ] `src/content/features-i18n/nl/rulers-indent-guides.md:19`: “slaan ingevouwen regels over” → “slaan samengevouwen regels over” (ingevouwen → samengevouwen)
- [ ] `src/content/features-i18n/nl/rulers-indent-guides.md:23`: “Beeld: Linialen aan/uit” → “Beeld: Linialen in-/uitschakelen”; “Beeld: Inspringlijnen aan/uit” → “Beeld: Inspringlijnen in-/uitschakelen” (command.view.toggleColumnRuler, command.view.toggleIndentGuides)
- [ ] `src/content/features-i18n/nl/simple-ui-mode.md:17`: “Beeld: Eenvoudige UI-modus omschakelen” → “Beeld: Eenvoudige UI-modus in-/uitschakelen” (command.view.toggleSimpleMode)
- [ ] `src/content/features-i18n/nl/structure-narrowing.md:16`: “Structuur: Beperken tot vouwgebied aan/uit” → “Structuur: Beperken tot vouwgebied in-/uitschakelen” (command.structure.narrowFold)
- [ ] `src/content/features-i18n/nl/themes-fonts.md:29`: “Thema-s opnieuw laden” → “Thema's opnieuw laden” (settings.userThemes.reload)
- [ ] `src/content/features-i18n/nl/typst.md:14`: “het overzicht en het invouwen” → “het overzicht en het vouwen” (invouwen → vouwen)
- [ ] `src/content/features-i18n/nl/zen-mode.md:13`: “Beeld: Zenmodus aan/uit” → “Beeld: Zenmodus in-/uitschakelen” (command.view.toggleZen)
- [ ] `src/i18n/strings/nl/keybindings.ts:9`: “Instellingen → Sneltoetsen” → “Instellingen → Sneltoetsenschema's” (settings.cat.keymaps)
- [ ] `src/i18n/strings/nl/keymaps.ts:16`: “Commentaar aan/uit” → “Commentaar in-/uitschakelen” (command.edit.toggleComment)
- [ ] `src/i18n/strings/nl/map.ts:32`: “Worksets en routes” → “Werksets en routes” (project.map.workingSets)
- [ ] `src/i18n/strings/nl/screenshots.ts:99`: “Samenvouwen aan/uit” → “Samenvouwen in-/uitschakelen” (command.view.toggleFold)
- [ ] `src/i18n/strings/nl/screenshots.ts:207`: “Sneltoetsen” → “Sneltoetsenschema's” (settings.cat.keymaps)
- [ ] `src/i18n/strings/nl/screenshots.ts:208`: “Instellingen → Sneltoetsen” → “Instellingen → Sneltoetsenschema's” (settings.cat.keymaps)
- [ ] `src/i18n/strings/nl/screenshots.ts:209`: “op de pagina Sneltoetsen” → “op de pagina Sneltoetsenschema's” (settings.cat.keymaps)

## Polish (`pl`)

Terms to switch in prose and UI names (from the catalog PR's table, only those that occur on the site):

| Old | New | Notes |
| --- | --- | --- |
| Strona powitalna, Powitanie | Ekran powitalny | Leave the IntelliJ "ekran powitalny" / "okno powitalne" on the speed and compare pages alone (they describe IntelliJ, not Editora). |
| Skróty klawiszowe: (Keymap command prefix) | Mapa klawiszy: | Keep "Skróty klawiszowe" when it means Keyboard Shortcuts (the /keybindings page, nav labels, compare row, links to the shortcut list). |
| skróty (abbreviations) | skróty tekstowe | Keep "skrót/skróty" for key bindings, "skrót Emmet", and hash digests (SHA-256, commit hashes). |
| tryb uproszczonego interfejsu | tryb prostego interfejsu | The modes page's mode name "Prosty interfejs" already matches; leave it. |
| Twój, Twoje, Twojego… (mid-sentence) | twój, twoje, twojego… | Listed only where the site quotes UI; sentence-initial words stay capitalized. |

Strings to change:

- [ ] `src/content/features-i18n/pl/doctor.md:11`: “ze strony powitalnej” → “z ekranu powitalnego” (welcome.page)
- [ ] `src/content/features-i18n/pl/emacs-heritage.md:44`: “**Wypełnianie**: `M-q` wypełnia akapit do kolumny wypełnienia” → “**Ponowne zawijanie**: `M-q` ponownie zawija akapit do kolumny wypełnienia” (command.edit.fillParagraph)
- [ ] `src/content/features-i18n/pl/emacs-heritage.md:47`: “**Komentarze i skróty**: … `C-x a g` definiuje skrót” → “**Komentarze i skróty tekstowe**: … `C-x a g` definiuje skrót tekstowy” (command.edit.defineAbbrev, command.edit.expandAbbrev; skróty → skróty tekstowe)
- [ ] `src/content/features-i18n/pl/expert-mode.md:18`: “[tryb uproszczonego interfejsu]” → “[tryb prostego interfejsu]” (tryb uproszczonego interfejsu)
- [ ] `src/content/features-i18n/pl/external-tools.md:17`: “W [trybie uproszczonego interfejsu]” → “W [trybie prostego interfejsu]” (tryb uproszczonego interfejsu)
- [ ] `src/content/features-i18n/pl/full-ide.md:16`: “[tryb uproszczonego interfejsu]” → “[tryb prostego interfejsu]” (tryb uproszczonego interfejsu)
- [ ] `src/content/features-i18n/pl/github.md:14`: “**Zmiany od Twojego ostatniego przeglądu**” → “**Zmiany od twojego ostatniego przeglądu**” (github.review.sinceReview)
- [ ] `src/content/features-i18n/pl/keymaps.md:5`: “Okno wyboru Skróty klawiszowe: Wybierz” → “Okno wyboru Mapa klawiszy: Wybierz” (command.keymap.select)
- [ ] `src/content/features-i18n/pl/keymaps.md:13`: “**Skróty klawiszowe: Wybierz…**” → “**Mapa klawiszy: Wybierz…**” (command.keymap.select)
- [ ] `src/content/features-i18n/pl/keymaps.md:26`: “strona powitalna pyta, które klawisze znają Twoje palce” → “ekran powitalny pyta, które klawisze znają twoje palce” (welcome.page, welcome.keymapCard.title)
- [ ] `src/content/features-i18n/pl/keymaps.md:35`: “**Skróty klawiszowe: Przełącz tryb Vim (alfa)**” → “**Mapa klawiszy: Przełącz tryb Vim (alfa)**” (command.vim.toggleVimMode)
- [ ] `src/content/features-i18n/pl/menu-bar.md:24`: “[tryb uproszczonego interfejsu]” → “[tryb prostego interfejsu]” (tryb uproszczonego interfejsu)
- [ ] `src/content/features-i18n/pl/remote-sftp.md:14`: “i na stronie powitalnej” → “i na ekranie powitalnym” (welcome.page)
- [ ] `src/content/features-i18n/pl/rulers-indent-guides.md:23`: “[trybie uproszczonego interfejsu]” → “[trybie prostego interfejsu]” (tryb uproszczonego interfejsu)
- [ ] `src/content/features-i18n/pl/simple-ui-mode.md:2`: “Tryb uproszczonego interfejsu” → “Tryb prostego interfejsu” (settings.simpleMode)
- [ ] `src/content/features-i18n/pl/simple-ui-mode.md:5`: “Tryb uproszczonego interfejsu: plik Javy” → “Tryb prostego interfejsu: plik Javy” (settings.simpleMode, status.toggle.simpleMode)
- [ ] `src/content/features-i18n/pl/simple-ui-mode.md:9`: “Tryb uproszczonego interfejsu zostawia” → “Tryb prostego interfejsu zostawia” (settings.simpleMode)
- [ ] `src/content/features-i18n/pl/simple-ui-mode.md:17`: “**Widok: Przełącz tryb uproszczonego interfejsu**” → “**Widok: Przełącz tryb prostego interfejsu**” (command.view.toggleSimpleMode)
- [ ] `src/content/features-i18n/pl/zen-mode.md:18`: “[tryb uproszczonego interfejsu]” → “[tryb prostego interfejsu]” (tryb uproszczonego interfejsu)
- [ ] `src/i18n/strings/pl/plugins.ts:13`: “w trybie uproszczonego interfejsu niedostępne” → “w trybie prostego interfejsu niedostępne” (tryb uproszczonego interfejsu)
- [ ] `src/i18n/strings/pl/screenshots.ts:92`: “Powitanie” → “Ekran powitalny” (welcome.tab)
- [ ] `src/i18n/strings/pl/screenshots.ts:93`: “Strona powitalna z otwartym obok oknem narzędzi Projekt” → “Ekran powitalny z otwartym obok oknem narzędzi Projekt” (welcome.page)
- [ ] `src/i18n/strings/pl/screenshots.ts:94`: “Karta Powitanie z logo Editory” → “Karta Ekran powitalny z logo Editory” (welcome.tab)
- [ ] `src/i18n/strings/pl/screenshots.ts:149`: “przełączniki fragmentów kodu, skrótów, szablonów” → “przełączniki fragmentów kodu, skrótów tekstowych, szablonów” (settings.sync.abbreviations)
