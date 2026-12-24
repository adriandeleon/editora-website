---
title: "Assistência de IA"
summary: "Ações de IA pontuais (explicar, reescrever, mensagem de commit, conclusão em linha) e um agente de programação incorporado via ACP. Anthropic, Codex ou um modelo local. Desativado por padrão."
description: "Ações de IA opcionais (explicar, reescrever, mensagens de commit, conclusão em linha) e um agente ACP, com Anthropic, Codex ou um modelo local. Desativado por padrão."
alt: "Configurações → Agente de IA com o agente ativado, Claude Code como cliente ativo e o contexto do editor incluído nos prompts"
source: "0830f1befd47"
---

A IA no Editora não atrapalha até você pedir por ela: ações rápidas sobre o código à sua frente ou um agente de programação cujas edições esperam sua revisão.

## Ações rápidas

- **IA: Gerar mensagem de commit** escreve uma mensagem a partir do diff preparado (staged) na janela de commit.
- **IA: Explicar seleção** explica o código selecionado em um buffer Markdown próprio.
- **IA: Reescrever seleção…** reescreve a seleção conforme sua instrução, como uma única edição que você pode desfazer.
- **Conclusão em linha** mostra uma sugestão discreta de uma linha no cursor após uma pausa na digitação, e Tab a aceita. Ela tem seu próprio interruptor e seu próprio modelo rápido.

## Um agente de programação ao lado do seu código

- **O agente que você escolher.** O Claude Code é o padrão, e Gemini CLI, GitHub Copilot CLI, Codex, Qwen Code e OpenCode também funcionam, pelo [Agent Client Protocol](https://agentclientprotocol.com). Você instala o agente; o Editora nunca inclui um.
- **Ele vê o que você vê.** As leituras do agente incluem suas alterações não salvas.
- **Você revisa cada edição.** As edições dele em arquivos abertos chegam como edições de buffer reversíveis que você mesmo salva, e cada ação pede sua permissão antes.
- **Revise e reverta um turno.** **Agente: revisar alterações** mostra os arquivos que um turno gravou, antes e agora, e **Reverter turno** os restaura. O histórico de arquivos guarda um ponto de restauração por turno.
- **Aponte-o para o código.** **Adicionar ao prompt do agente** adiciona uma seleção, uma alteração de um diff ou uma conversa de revisão ao prompt, e **Corrigir com o agente** envia a ele um apontamento da revisão.
- **Ele recebe as ferramentas do Editora.** Enquanto o [servidor MCP](/features/mcp/) estiver ativo, o agente também pode ler diagnósticos e comentários de revisão e propor edições por meio dele.
- **Ele fica dentro do projeto.** As leituras e gravações de arquivos dele ficam dentro da pasta do projeto da sua janela, e ele pede que você confie em uma pasta antes do primeiro prompt nela.
- **Uma janela só para eles.** Para executar vários agentes lado a lado, abra o [ADE](/features/ade/).

## Seu modelo, suas chaves

- **API da Anthropic**, com a chave de `ANTHROPIC_API_KEY` ou das Configurações.
- **Um modelo local** por qualquer servidor compatível com OpenAI, ou pelo LM Studio ou Bionic, que também podem executar o agente pelo OpenCode.
- **Codex**, pelo seu login existente do Codex. Ele executa as ações rápidas, mas não a conclusão em linha.
- **As chaves ficam onde devem ficar.** Cada provedor guarda sua própria chave, endpoint e modelo, então trocar de provedor nunca envia uma chave ao servidor de outro provedor. Chaves digitadas nas Configurações vão para o chaveiro do sistema, nunca para o `settings.json`.

**Desativado por padrão.** Ative em **Configurações → IA**. Veja o [guia de IA](/docs/ai/#turning-it-on).
