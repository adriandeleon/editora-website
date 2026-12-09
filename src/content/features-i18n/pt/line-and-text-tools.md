---
title: "Comandos de linha e ferramentas de texto"
summary: "Insira, exclua, selecione e indente linhas inteiras em cada cursor; ordene, filtre e remova linhas duplicadas; codifique, decodifique e escape a seleção; incremente o número em cada cursor."
description: "Comandos de linha que funcionam em cada cursor, além de ordenação, filtragem, conversão de maiúsculas e minúsculas, codificação Base64 e URL e incremento de números."
alt: "Doze linhas Map.entry selecionadas num arquivo Java com o seletor Manipulação de cadeias filtrado por sort"
source: "214fafb3a7d8"
---

As pequenas edições que você faz o dia inteiro, como comandos que funcionam em **cada cursor** e se desfazem num único passo.

## Comandos de linha

- **Inserir linha abaixo** (`Ctrl+Enter`) abre uma nova linha indentada sob a atual, onde quer que o cursor esteja nela; **Inserir linha acima** (`Ctrl+Shift+Enter`) abre uma acima.
- **Excluir linha** (`Ctrl+Shift+K`, `Ctrl+Y` no mapa de teclas IntelliJ) exclui a linha, ou todas as linhas que uma seleção toca, e mantém a coluna do cursor. A área de transferência e o kill ring ficam intactos.
- **Selecionar linha** (`Ctrl+L`) seleciona a linha inteira; pressione de novo para pegar a seguinte.
- **Aumentar recuo das linhas** / **Diminuir recuo das linhas** (`Ctrl+]` / `Ctrl+[`) deslocam a linha pela unidade de indentação do arquivo, onde quer que o cursor esteja.
- **Duplicar linha** e **Mover linha para cima / para baixo** funcionam na linha ou no bloco selecionado.

Uma dobra recolhida é aberta antes que um comando de linha a altere, e uma lista Markdown numerada que ele altera é renumerada em sequência. Os atalhos acima são os do mapa de teclas VS Code (`Cmd` no macOS). O Sublime Text usa os mesmos, o CUA compartilha Inserir linha e Excluir linha, e o IntelliJ associa atalhos próprios para esses dois. No mapa de teclas Emacs, o padrão, esses comandos de linha rodam pela paleta; todos os atalhos estão na página de [atalhos de teclado](/keybindings/).

## Manipulação de cadeias

**Editar: Manipulação de cadeias…** (`C-c x` no mapa de teclas Emacs) é um único seletor filtrável com tudo isto:

- **Maiúsculas e minúsculas**: camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, dot.case, inverter maiúsculas e minúsculas, e um ciclo pelos estilos.
- **Linhas**: ordenar de forma crescente ou decrescente em ordem natural (números pelo valor, sem diferenciar maiúsculas de minúsculas), ordenar diferenciando maiúsculas, ordenar mantendo um de cada, ordenar pelo comprimento, inverter, embaralhar, remover linhas duplicadas ou vazias, remover espaços no fim e **manter** ou **remover as linhas correspondentes** a uma expressão regular. Atuam nas linhas selecionadas, ou no arquivo inteiro quando nada está selecionado.
- **Codifique e decodifique a seleção**: Base64, codificação de URL, escapes de string JSON, entidades HTML e escapes `\uXXXX`. Com várias seleções, cada uma é convertida, num único passo de desfazer; uma decodificação que não consegue ler uma delas não altera nenhuma.
- **Incrementar / Decrementar número** alteram o número em cada cursor, ou o próximo na sua linha: negativos, zeros à esquerda (`007` → `008`) e hexadecimais (`0x0f` → `0x10`) mantêm sua forma. No mapa de teclas Emacs, são `C-c =` e `C-c -`, e `C-u 10` avança de dez em dez.

Veja o [guia de manipulação de cadeias](/docs/editing/#string-manipulation).
