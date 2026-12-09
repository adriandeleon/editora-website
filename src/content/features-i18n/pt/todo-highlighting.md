---
title: "Realce de TODO"
summary: "Padrões regex configuráveis (TODO, FIXME e os seus) realçados no editor e reunidos numa janela de ferramentas TODO, com marcas na barra de rolagem e no minimapa."
description: "TODO, FIXME e seus próprios padrões regex realçados no editor, listados numa janela TODO e marcados na barra de rolagem e no minimapa."
alt: "Comentários TODO realçados num arquivo Java, com a janela TODO contando 1.309 ocorrências em 163 arquivos"
source: "167ddd4b700a"
---

---
---
Cada TODO, FIXME e padrão seu se destaca onde foi escrito e é reunido numa lista, para que as notas que você deixa no código sejam retomadas.

## Veja

- **Realçados no texto**, cada padrão com sua cor.
- **Marcas** na barra de rolagem e na borda do minimapa mostram onde eles estão; clique numa para saltar até lá.
- **A janela TODO** abre com `M-g o` no mapa de teclas do Emacs, ou **Janela de ferramentas: TODO** na paleta, e lista cada ocorrência no projeto, agrupada por arquivo.
- **Próxima e anterior** ocorrência no arquivo com `M-g ]` e `M-g [` no mapa de teclas do Emacs, ou **TODO: próxima ocorrência** na paleta.

## Organize

- **Tags e prioridades**: escreva `TODO [auth] (high) fix token refresh`, e a janela TODO agrupa as ocorrências por arquivo, prioridade, tag ou palavra-chave.
- **Edite pela lista**: clique com o botão direito numa ocorrência para marcá-la como feita, definir a prioridade ou mudar o texto, e o código-fonte muda junto.

## Escolha os padrões

**Configurações → TODO → Realce de TODO** define o nome, a regex, a cor e a diferenciação de maiúsculas de cada padrão. Seis vêm com o Editora: TODO, FIXME, HACK, NOTE, XXX e DONE. A regex de um padrão novo é preenchida a partir do nome.

**Ativado por padrão.** Desative em **Configurações → TODO → Realce de TODO** (**Realçar padrões TODO/FIXME**). Veja o [guia de realce de TODO](/docs/todo/).
