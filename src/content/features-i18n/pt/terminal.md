---
title: "Terminal"
summary: "Shells numa janela de ferramentas Terminal, nesta máquina ou onde o projeto roda: um host SSH, um contêiner ou o WSL. Integração com o shell, busca e caminhos clicáveis."
description: "Shells numa janela de ferramentas Terminal, nesta máquina, num host SSH, num contêiner ou no WSL, com integração com o shell, busca e caminhos clicáveis."
alt: "A janela de ferramentas Terminal abaixo de um arquivo Java, com uma aba de shell local mostrando um grafo do git log na pasta do projeto"
source: "30d2eea6d125"
---

---
---
A janela de ferramentas **Terminal** roda shells dentro do Editora, um por aba, abaixo do editor. Ela abre com `M-0` no mapa de teclas do Emacs, ``Ctrl+` `` nos mapas de teclas CUA, Sublime Text e VS Code e `Alt+F12` no do IntelliJ IDEA (`Option+F12` no macOS), e **Abrir terminal aqui** numa aba, numa pasta da árvore do projeto ou na trilha de navegação inicia um shell nessa pasta. Um terminal com foco fica com o teclado, então `Ctrl+C`, `Escape` e os atalhos do seu shell funcionam como em qualquer terminal, e `Shift+Escape` volta ao editor.

- **Onde o projeto roda.** O terminal de um [projeto remoto](/features/remote-sftp/) é um shell no host SSH dele, e uma pasta cujas ferramentas rodam num dev container ou numa distribuição WSL ganha um shell lá dentro. O selo de cada aba diz onde o shell dela roda. Quando uma conexão cai, a saída fica sob um aviso **Reconectar**.
- **Integração com o shell** para bash e zsh: a aba acompanha a pasta do shell, `Ctrl+Shift+Up` e `Ctrl+Shift+Down` saltam entre prompts, e **Copiar a saída do último comando** copia o que o último comando imprimiu. Seus próprios arquivos de inicialização rodam normalmente e nunca são alterados.
- **Abra o que a saída cita.** `Ctrl`-clique (`Cmd`-clique no macOS) num nome de arquivo, num `path:line:column` de um compilador ou de um stack trace, numa pasta ou numa URL. Hiperlinks que os programas imprimem (OSC 8) funcionam do mesmo jeito.
- **Busque** no histórico de rolagem com `Ctrl+Shift+F` (`Cmd+F` no macOS).
- Programas de tela cheia como vim, htop e less funcionam, e programas que falam o **protocolo de teclado do kitty**, como Neovim e Helix, recebem teclas sem ambiguidade.
- **Digitação antecipada** mostra na hora o que você digita numa conexão lenta, antes de o host ecoar.
- Os programas podem enviar **notificações da área de trabalho** (OSC 9 e OSC 777) e copiar para a área de transferência (OSC 52), mas nunca lê-la.
- Uma [configuração de execução](/features/run-configurations/) pode rodar seu programa numa aba de terminal, para programas que desenham na tela ou leem teclas avulsas.

As cores seguem o tema do editor, ou um esquema de terminal fixo como Solarized, Dracula ou Nord. A fonte é a do editor, e os ícones do `eza` e dos prompts powerline aparecem sem instalar uma Nerd Font. **Configurações → Terminal** guarda o shell, o histórico de rolagem e o resto.

Veja o [guia do terminal](/docs/terminal/).
