---
title: "Integração com Git"
summary: "Git nativo: branch na barra de status, barras de alteração na margem em relação ao HEAD, uma janela de ferramentas Commit, merges e rebases com um resolvedor de conflitos, branches, remotos, tags, stashes e patches, um log paginado com grafo de commits e blame."
description: "Git pelo seu próprio git: branch na barra de status, barras de alteração na margem, uma janela Commit, resolvedor de conflitos, log paginado com grafo e blame."
alt: "A janela Commit ao lado de um arquivo Java: um arquivo alterado, dois não rastreados e uma mensagem de commit digitada"
source: "3e97b8416730"
---

Faça o trabalho diário com o Git sem sair do editor. O Editora executa o `git` que você tem instalado, então ele se comporta exatamente como na linha de comando, com a sua configuração e as suas credenciais.

## Veja o que mudou

- **O branch na barra de status**, com as contagens de commits à frente e atrás e um menu para trocar ou criar branches, fazer pull, fetch e push.
- **Barras de alteração na margem** marcam linhas adicionadas, alteradas e excluídas. Clique numa para ver as linhas antigas e reverter ou preparar esse bloco.
- **A árvore Projeto é colorida pelo status**: arquivos adicionados, modificados, excluídos, renomeados e não rastreados, com as pastas alteradas destacadas.

## Commit

- **A janela Commit** (`M-4` no mapa de teclas Emacs) agrupa arquivos preparados, alterados e não rastreados, com preparar, tirar da preparação, descartar e uma caixa de mensagem.
- **Opções de commit**: Emendar, Confirmar e enviar, Sign-off e Desfazer o último commit.

## Merge, rebase e sincronização

- **Operações em andamento**, como um merge, rebase, cherry-pick ou revert, aparecem na barra de status e na janela Commit com Continuar, Ignorar e Abortar.
- **Conflitos** ganham um grupo próprio e abrem no [resolvedor em três vias](/features/diff-merge/). Concluir uma resolução prepara o arquivo.
- **Faça pull do seu jeito**, só fast-forward, rebase ou merge, e faça push com lease ou para outro remoto.
- **Gerencie branches** pelo menu da barra de status: renomear, fazer merge, rebase sobre, definir upstream, comparar e excluir.
- **Remotos, worktrees, tags, stashes e patches** têm cada um seus próprios comandos.

## Revise código

- **Comentários de revisão**: **Adicionar comentário de revisão** em linhas de um arquivo, ou **Sugerir alteração** com um novo texto. Uma conversa abre um cartão para responder, resolver, descartar com um motivo ou aplicar a sugestão.
- **As conversas acompanham suas linhas** enquanto você edita, e ficam desatualizadas quando as linhas somem. **Comentários de revisão** lista todas, incluindo os apontamentos dos agentes.
- **Guardados de forma privada** na sua pasta de configuração, ou no `.editora/reviews.json` do repositório para compartilhá-los com a sua equipe.

## Explore o histórico

- **O Histórico do Git** (`C-x v S-l` no mapa de teclas Emacs) percorre todo o histórico página por página com um grafo de commits. Pesquise por mensagem, autor, conteúdo, data ou caminho, e pressione Enter num commit para revisar tudo o que ele mudou.
- **Blame** (`C-x v g` no mapa de teclas Emacs) mostra quem alterou cada linha por último. Pode ignorar espaços em branco, seguir linhas movidas e voltar com uma linha por revisões anteriores.

## Saiba o que ele executou

- **Uma transcrição do Git** no console Saída lista cada comando que você pediu, com sua saída, código de saída e duração. Clone, fetch, pull e push mostram o progresso ali, com um botão Parar.
- **Pastas remotas também funcionam.** Numa [pasta remota](/features/remote-sftp/), o próprio `git` do host é executado pela mesma conexão SSH.

Nada aparece até o `git` ser encontrado. Os atalhos dos outros mapas de teclas estão na página de [atalhos de teclado](/keybindings/).

**Ativado por padrão.** Desative em **Configurações → Controlo de versões → Git**. Veja o [guia do Git](/docs/git/#git-integration).
