---
title: "Uma barra de menus sobre os mesmos comandos"
summary: "Menus <strong>Arquivo / Editar / Procurar / Exibir / Navegar / Código / Executar / Git / Ferramentas / Janela / Ajuda</strong>, construídos sobre o registro de comandos, então cada item mostra seu atalho atual. Oculte-a com uma tecla."
description: "Menus de Arquivo a Ajuda construídos sobre o registro de comandos, cada item com seu atalho atual. No Windows e no Linux, a barra de menus divide a barra de título por padrão."
alt: "O menu Git aberto, listando seus comandos com os atalhos e submenus como Ramos e Stash"
source: "91a3a1831655"
---

A paleta de comandos encontra qualquer coisa que você saiba nomear, mas é difícil de explorar. A barra de menus serve para ver o que o editor sabe fazer: onze menus, de **Arquivo** a **Ajuda**, cada item um [comando](/features/command-driven-core/) registrado, então um menu nunca cita uma ação que não existe.

## Explore o que o Editora sabe fazer

- **Teclas ao vivo**: cada item mostra seu atalho atual e se atualiza quando você [troca de mapa de teclas](/features/keymaps/).
- **Um mapa estável**: um comando cujo recurso está desativado fica acinzentado em vez de sumir, então os menus nunca se reorganizam sozinhos.
- **Os mesmos ícones em todo lugar**: um item traz o símbolo que a ação tem nos menus de clique direito, então Salvar tem a mesma cara onde quer que você o encontre.
- **Menus curtos**: os itens do dia a dia ficam no topo e o resto fica um nível abaixo. O Git agrupa seus comandos pelo que eles afetam, o Executar mantém o depurador em quatro submenus e **Arquivo ▸ Exportar** reúne os formatos de exportação.
- **Uma seleção cuidadosa**: o Editora tem mais de 1.600 comandos, então os menus trazem os úteis e a paleta continua sendo o índice completo.

## Mantenha-a fora do caminho

- **Pelo teclado**: **Exibir: focar a barra de menus** (`F10` no mapa de teclas do Emacs, `Ctrl+Shift+F10` no CUA, VS Code e Sublime Text) abre o primeiro menu.
- **Uma só faixa de moldura**: no Linux e no Windows, os menus dividem a barra de título da janela, devolvendo uma linha inteira ao editor. Desative **Juntar a barra de menus à barra de título** em **Configurações → Interface** para usar a barra de título do sistema; vale depois de reiniciar.
- **No macOS**, os menus ficam na barra de menus do sistema.
- **Oculte-a** com **Exibir: mostrar ou ocultar a barra de menus**. Ela se oculta sozinha nos modos Zen e Expert, e o [modo de interface simples](/features/simple-ui-mode/) mantém uma barra de menus reduzida, porque quem usa pela primeira vez é quem mais tende a explorar.

**Ativado por padrão.** Desative em **Configurações → Interface → Elementos da janela**. Veja o [guia do espaço de trabalho](/docs/workspace-layout/#window-chrome).
