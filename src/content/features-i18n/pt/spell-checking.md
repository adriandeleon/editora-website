---
title: "Verificação ortográfica"
summary: "Sublinhados ondulados vermelhos em texto, comentários e strings, nunca nos seus identificadores, com sugestões a um clique direito. Inglês, espanhol e francês."
description: "Verificação ortográfica de texto, comentários e strings em inglês, espanhol e francês, com sugestões, um dicionário pessoal e um dicionário técnico."
alt: "Um parágrafo em Markdown com quatro palavras erradas sublinhadas em vermelho"
source: "569b37f9d45f"
---

Erros de digitação ganham um sublinhado ondulado vermelho onde quer que pessoas vão ler o texto, e os identificadores do seu código ficam em paz, então os sublinhados que restam valem a correção.

## O que é verificado

- **Texto** em texto simples, Markdown, HTML e Typst é verificado por inteiro, exceto código, destinos de links e marcação.
- **Código-fonte** tem só os comentários e as strings literais verificados.
- **Formatos de dados e de configuração** como JSON, YAML e TOML vêm desativados por padrão. Ative ou desative qualquer tipo de arquivo em **Configurações → Ortografia → Tipos de arquivo**.

## Corrija uma palavra

- **Clique com o botão direito** numa palavra marcada para ver sugestões, **Adicionar ao dicionário** ou **Ignorar**.
- **Trabalhe pelo teclado** com **Ortografia: Próximo erro ortográfico** e **Ortografia: Corrigir a palavra no cursor…** (`M-S-4` no mapa de teclas do Emacs). Os comandos de adicionar e ignorar também estão na paleta.

## Dicionários

- **Inglês** (EUA e Reino Unido), **espanhol** e **francês** vêm com o aplicativo, sem nenhuma biblioteca nativa para instalar. Escolha um por arquivo com **Ortografia: Definir idioma…**, ou defina o padrão em **Configurações → Ortografia**.
- **Suas palavras** ficam em `dictionary.txt`, mantidas entre sessões.
- **Um dicionário técnico** com mais de 2.000 termos, como `async`, `kubernetes` e `worktree`, evita que palavras de programação sejam marcadas, incluindo plurais e possessivos.

**Ativado por padrão.** Desative em **Configurações → Ortografia**. Veja o [guia de verificação ortográfica](/docs/languages/#spell-checking).
