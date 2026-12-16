---
title: "EditorConfig"
summary: "Respeita o <code>.editorconfig</code> de um projeto: estilo/tamanho de indentação, largura da tabulação, fim de linha, charset, comprimento máximo de linha e, ao salvar, remoção de espaços / nova linha final. Ativado por padrão."
description: "O Editora segue o .editorconfig do projeto: estilo e tamanho da indentação, tabulação, fins de linha, charset, comprimento máximo de linha, espaços finais e nova linha final."
alt: "Um arquivo .editorconfig com seções para todos os arquivos, Java, XML, JSON e YAML"
source: "aa02d7709c80"
---

O Editora lê o `.editorconfig` de um projeto para que seus arquivos sigam as convenções do projeto automaticamente. Ao abrir um arquivo, ele resolve a configuração mais próxima, subindo pela árvore de diretórios até um arquivo com `root = true`, e o diretório mais próximo prevalece.

Ele respeita as chaves comuns:

- **`indent_style`** / **`indent_size`** / **`tab_width`**: Tab e Enter as seguem, assim como novos arquivos criados a partir de modelos.
- **`end_of_line`** e **`charset`** (utf-8, utf-8-bom, latin1, utf-16le/be), preservados na leitura e ao salvar. Uma codificação que você mesmo escolhe para um arquivo ([Reabrir ou salvar com codificação](/features/file-encodings/)) tem precedência.
- **`max_line_length`**, que define a primeira [régua](/features/rulers-indent-guides/) (`off` oculta todas).
- Ao salvar, **`trim_trailing_whitespace`** e **`insert_final_newline`**.

Scripts de shell mantêm fins de linha LF e nenhuma marca de ordem de bytes: `end_of_line = crlf` e `charset = utf-8-bom` não são aplicados a eles, porque o bash não consegue executar um script assim.

Sem um `.editorconfig`, uma preferência global de **Estilo de indentação** (Detectar / Espaços / Tabulações) continua valendo. **Exibir: Alternar suporte a EditorConfig** ativa ou desativa o EditorConfig pela paleta.

**Ativado por padrão.** Desative em **Configurações → Editor**. Veja o [guia de EditorConfig](/docs/editorconfig/#supported-keys).
