---
title: "Pesquisar em todos os lugares"
summary: "Um seletor sobre <strong>comandos, arquivos e símbolos</strong>. Digite o nome da coisa em vez de primeiro escolher em qual buscador ela está. Um prefixo <code>&gt;</code>, <code>#</code> ou <code>@</code> restringe a busca quando você já sabe."
description: "Um seletor sobre comandos, arquivos do projeto e símbolos, agrupados por origem. Um prefixo > (comandos), # (arquivos) ou @ (símbolos) restringe a um só tipo."
alt: "Pesquisar em todos os lugares por \"theme\", com os arquivos e símbolos encontrados em grupos separados"
source: "ef9ed9d1cad6"
---

Todos os outros seletores pedem que você decida que tipo de coisa quer antes de digitar o nome. O Pesquisar em todos os lugares pula essa etapa: digite o nome, e comandos, arquivos do projeto e símbolos são buscados juntos.

- **Abra**: `M-S-x` no mapa de teclas do Emacs, `Ctrl+Shift+E` nos outros (`Cmd+Shift+E` no macOS).
- **Restrinja quando souber**: comece com `>` só para comandos, `#` só para arquivos ou `@` só para símbolos.
- **Resultados agrupados**: comandos, arquivos e símbolos mantêm cada um seu grupo e uma parte justa das linhas, então milhares de símbolos nunca empurram para fora da lista o único comando que você queria.
- **Melhor grupo primeiro**: os grupos são ordenados pelo melhor resultado, não pela quantidade de resultados.
- **Ensina como a paleta**: uma busca vazia lista todos os comandos, o comando de um recurso desativado aparece acinzentado com a configuração que o ativa, e a descrição da linha destacada fica embaixo da lista.
- **Nenhum servidor necessário**: os símbolos vêm do próprio [índice de símbolos do projeto](/features/code-navigation/) do Editora, então funcionam sem nenhum servidor de linguagem instalado.
- **Um atalho para tudo**: **O atalho da paleta abre Pesquisar em todos os lugares** em **Configurações → Interface → Seletores** passa o atalho da paleta para o Pesquisar em todos os lugares.

Num [projeto remoto](/features/remote-sftp/), ele lista arquivos do host e não tem símbolos.

Veja o [guia de navegação](/docs/navigation/#search-everywhere).
