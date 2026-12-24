---
title: "Doctor"
summary: "Uma tela de diagnóstico para cada ferramenta externa que o Editora usa: o que encontrou, qual versão e onde. Os problemas vêm primeiro, com um botão <strong>Instalar…</strong> ou <strong>Ativar</strong> quando o Editora consegue resolver."
description: "O Doctor verifica cada ferramenta externa que o Editora pode usar, mostra o que encontrou, a versão e o caminho, e instala ou ativa o que você precisa."
alt: "O Doctor listando o Git, o GitHub CLI, o ripgrep e as ferramentas de diagramas como encontrados, com suas versões"
source: "c635359f6222"
---

O Editora usa as ferramentas instaladas na sua máquina em vez de incluir cópias próprias. O Doctor mostra numa única aba o que encontrou, qual versão é e onde fica, e ajuda você a resolver o que está faltando.

Abra-o com **Exibir: Doctor** no menu **Ferramentas** ou na paleta, na página de boas-vindas, ou pelo botão **Abrir o Doctor** no registro de mensagens.

## O que ele verifica

O Doctor verifica o Git e o GitHub CLI, o ripgrep, o GnuPG, as ferramentas de visualização e de diagramas, cada servidor de linguagem que você ativou, os formatadores e linters, cada adaptador de depuração, os interpretadores que Executar usa, as ferramentas de compilação, o provedor e o agente de IA, o mecanismo de contêineres e o WSL, e qualquer plugin que não carregou. As linhas são agrupadas por área, e uma área em que tudo está OK se recolhe numa única linha.

## Só conta o que você usa

- **Problemas primeiro.** **Requer atenção**, no topo, reúne o que está faltando e o que foi encontrado mas ainda não pode ser usado, como um `gh` sem login ou um JDK antigo demais para executar um arquivo.
- **Sem alarmes falsos.** Uma ferramenta ausente só conta quando a janela precisa dela: um arquivo daquela linguagem está aberto, o projeto tem o arquivo marcador da ferramenta, como `pom.xml` ou `go.mod`, ou você definiu o comando dela. Caso contrário, a linha diz **Não instalado**.
- **Sempre atual.** Cada verificação examina a máquina do zero, e o cabeçalho diz quando ela foi feita. Num projeto num host SSH, no WSL ou num contêiner, o cabeçalho avisa que as linhas descrevem este computador.

## Resolva pela própria linha

- **Instalar…** baixa a ferramenta, **Ativar** liga um recurso que está desligado, **Como instalar** explica os passos quando o Editora não consegue fazer isso, e **Configurações…** abre a página que a configura.
- **Atualizar…** aparece quando um servidor que o Editora instala numa versão testada está mais antigo que essa versão.
- **Procurar versões mais recentes** consulta as versões mais recentes das outras ferramentas, só quando você clica, e as lista em **Atualizações disponíveis**.
- **Copiar relatório** coloca o relatório inteiro, com a versão do Editora, o sistema operacional e o Java, na área de transferência para um relatório de bug.

Veja o [guia do Doctor](/docs/doctor/#reading-the-report).
