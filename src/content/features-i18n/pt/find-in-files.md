---
title: "Localizar nos arquivos"
summary: "Pesquisa e substituição em todo o projeto com resultados agrupados por arquivo, incluindo texto não salvo, rápida com ripgrep, além de pesquisa incremental no arquivo e AceJump."
description: "Pesquisa e substituição em todo o projeto com resultados agrupados por arquivo, usando o ripgrep quando instalado e no host para pastas remotas, além do AceJump."
alt: "Localizar nos arquivos pesquisando \"themeFor\" no projeto com ripgrep: 10 ocorrências em 6 arquivos, agrupadas por arquivo"
source: "51f78f5c3fce"
---

Pesquise e substitua num projeto inteiro, incluindo edições não salvas, e obtenha respostas rápidas mesmo num repositório grande ou num servidor.

## Pesquise no projeto

- **Localizar nos arquivos** abre com `C-S-f` no mapa de teclas Emacs e `Ctrl+Shift+F` nos outros (`Cmd+Shift+F` no macOS), com as ocorrências agrupadas por arquivo.
- Opções de **maiúsculas/minúsculas, regex e palavra inteira**, além de globs de inclusão e exclusão, restringem o que é encontrado.
- **Texto não salvo conta**: os arquivos abertos são pesquisados como estão no editor, não como estão no disco.
- **Ignora o ruído**: o que o `.gitignore` exclui, todas as pastas `node_modules`, arquivos binários e arquivos com mais de 2 MB.
- **Rápida com ripgrep** quando ele está instalado. Numa [pasta remota](/features/remote-sftp/), o próprio ripgrep do host pesquisa num único comando.
- **Localizar em arquivos (pop-up)** é uma pesquisa rápida, feita para o teclado, para quando você não quer a janela de ferramentas.

## Substitua em vários arquivos

**Substituir nos arquivos** reescreve as ocorrências após uma confirmação. Os arquivos abertos mudam no editor, onde Desfazer funciona, e os arquivos fechados mantêm seus fins de linha.

## Localize no arquivo atual

- **Pesquisa incremental** com `C-s` e `C-r` no mapa de teclas Emacs, `Ctrl+F` nos outros (`Cmd+F` no macOS), destaca todas as ocorrências e as conta.
- **Ir: AceJump**, `M-g j` no mapa de teclas Emacs, rotula cada ponto visível para que você leve o cursor até lá digitando o rótulo.

Veja o [guia de localizar nos arquivos](/docs/navigation/#find-in-files).
