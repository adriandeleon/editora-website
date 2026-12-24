---
title: "Servidor MCP"
summary: "Permite que um agente de IA como o Claude Code leia o que está aberto no Editora, proponha edições que você aceita ou rejeita e participe da revisão de código. Só em loopback, pergunta antes de agir, desativado por padrão."
description: "Um servidor MCP só em loopback dentro do Editora: agentes como o Claude Code leem o estado do editor, propõem edições, executam comandos que você aprova e comentam revisões."
alt: "Configurações → Servidor MCP com o servidor MCP em loopback ativado"
source: "029d5cc9d37d"
---

O servidor MCP permite que um agente de IA como o Claude Code trabalhe com o editor que você tem aberto. O agente vê seus arquivos, problemas e o status do Git, e age pelos próprios comandos do Editora, onde você pode ver e desfazer o que ele faz.

## Configure uma vez

- **Um comando para o Claude Code**: `claude mcp add --scope user editora -- editora mcp`. Ele encontra sozinho o editor em execução e continua funcionando depois que o Editora reinicia. **Copiar comando de conexão** em **Configurações → Servidor MCP** copia a linha.
- **O Claude Desktop** instala as ferramentas do Editora a partir de uma extensão, e um plugin do Claude Code acrescenta skills de revisão e comandos de barra.

## O que um agente pode fazer

- **Ler o estado ao vivo**: arquivos abertos com texto não salvo, a seleção, diagnósticos, símbolos, definições, referências e hover, status do Git, Histórico local, resultados de testes e o depurador pausado.
- **Observar recursos**: ele é avisado quando um arquivo abre ou fecha e quando um arquivo observado muda.
- **Propor edições**: uma edição abre como um diff com o motivo do agente, e você a aceita, altera ou rejeita.
- **Executar comandos que você aprova**: cada comando que ele executa é perguntado antes, com **Permitir sempre** para um em que você confia.
- **Participar da revisão de código**: listar threads de revisão, deixar apontamentos em linhas, responder e resolver o que ele corrigiu.
- **Refatorar e depurar**: renomear um símbolo, aplicar uma correção rápida ou formatar pelo servidor de linguagem, e executar um teste com falha no depurador.

## Continua nas suas mãos

- **Perguntar é o padrão.** Edições são propostas e comandos são perguntados antes, também em instalações anteriores a esse recurso. Um agente não pode desativar nenhum dos dois.
- **Desfaça o que ele fez.** **Agente: revisar alterações** mostra o que uma rodada de edições do agente mudou, e **Reverter turno** desfaz tudo.
- **Só neste computador.** O servidor escuta em loopback, exige um token e recusa requisições de páginas web.
- **Fora dos lugares privados.** As edições recusam a pasta de configuração do Editora, a pasta `.editora/` de um projeto e pastas de controle de versão como `.git/`, e nenhuma ferramenta lê um arquivo criptografado.

**Desativado por padrão.** Ative em **Configurações → Servidor MCP** ou com **Exibir: Ativar/desativar o servidor MCP**, e aceite o aviso de segurança. Veja o [guia do servidor MCP](/docs/mcp/#enabling-and-connecting).
