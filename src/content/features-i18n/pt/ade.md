---
title: "ADE: sessões de agente"
summary: "Um segundo tipo de janela, construído em torno de sessões de agente: várias ao mesmo tempo nos seus projetos, cada uma em seu próprio worktree do Git, com plano, diff, terminal e testes ao lado da transcrição."
description: "Uma janela para sessões de agentes de programação: várias ao mesmo tempo, cada uma em seu worktree do Git, com plano, diff, terminal e testes ao lado."
alt: "A janela do ADE: uma lista de sessões de agente, a transcrição da sessão aberta e o plano dela em um painel lateral"
source: "f657be100fde"
---

O **ADE** (ambiente de desenvolvimento agêntico) é um segundo tipo de janela do Editora, para quando o agente faz o trabalho e você observa, responde e revisa. Ele executa os mesmos agentes que o [painel Agente de IA](/features/ai/), sobre as mesmas sessões, então você pode passar de um para o outro.

## Várias sessões ao mesmo tempo

- **Uma só lista para todos os projetos.** A barra lateral mostra quais sessões estão trabalhando, esperando por você ou concluídas.
- **Um worktree para cada uma.** Em um repositório Git, uma sessão nova trabalha por padrão em um ramo próprio, longe dos seus arquivos e das outras sessões.
- **Comece por uma issue.** Escolha uma do GitHub ou do GitLab, e o texto dela vai com o primeiro prompt.

## Tudo ao lado da transcrição

- **Os painéis laterais** mostram o plano, o diff, um terminal, os arquivos, as execuções e os testes, os problemas, a pull request, uma prévia do navegador, o Git e o depurador.
- **Verificado ou não.** Um turno que alterou código diz se o agente fez alguma verificação depois da última edição.

## Você continua no controle

- **Ele pergunta antes.** Com o Claude Code e o agente do Editora, publicar um pacote, fazer deploy ou o push de um ramo que não seja o da sessão espera a sua resposta em todos os modos.
- **Volte atrás.** **Rebobinar até aqui…** devolve os arquivos ao estado em que estavam antes de um prompt. Em um repositório Git, isso inclui os arquivos alterados por um comando do shell.
- **Revise antes do merge.** Com **Revisão IA**, um segundo agente, só de leitura, comenta as alterações. O **Auto-fix**, depois que você o ativa, responde às verificações que falharam, aos conflitos e aos comentários de revisão da pull request.

**Em alfa, e inativo até você ativar a IA.** Abra com **Janela: abrir ADE** ou `editora --ade`. Veja o [guia do ADE](/docs/ade/#before-you-start).
