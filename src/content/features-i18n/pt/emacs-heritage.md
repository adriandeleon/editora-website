---
title: "Herança do Emacs"
summary: "O <em>modelo</em> de edição do Emacs, não apenas seus atalhos: um kill ring e um anel de marcas, registros, retângulos <code>C-x r</code>, restrição, query-replace, argumentos de prefixo <kbd>C-u</kbd> e movimento estrutural por sexp. O Emacs é o mapa de teclas padrão."
description: "O modelo de edição do Emacs no Editora: kill ring, anel de marcas, registros, retângulos C-x r, restrição, query-replace, argumentos de prefixo C-u e movimento por sexp."
alt: "A paleta de comandos filtrada por \"kill\", listando os comandos kill do Emacs com seus atalhos"
source: "36c90b904d2c"
---

Muitos editores trazem um "mapa de teclas Emacs" que associa um punhado de atalhos aos seus próprios comandos. O Editora constrói o modelo por baixo, então os conceitos que um usuário do Emacs usa sem pensar são recursos de verdade, não apelidos de atalhos. Cada atalho abaixo está no mapa de teclas Emacs, o padrão; os mesmos comandos estão na paleta e podem ser associados nos outros quatro mapas de teclas.

## Kill e yank

O kill ring guarda os últimos 120 kills, kills consecutivos se juntam numa única entrada, e o anel é compartilhado com a área de transferência do sistema nos dois sentidos.

- **Kill**: `C-k` linha, `M-d` palavra, `M-backspace` palavra para trás, `C-S-backspace` linha inteira, `M-z` até um caractere (zap to char), `C-M-k` sexp.
- **Yank**: `C-y` cola, e `M-y` percorre o anel para trás.

## Marca, retângulos e registros

- **A marca**: `C-space` a define, `C-x C-space` volta pelo anel, `C-x h` marca o buffer inteiro. O anel é por buffer, e as marcas ficam presas ao seu texto enquanto você edita.
- **Retângulos**: toda a família `C-x r` funciona nas colunas entre o ponto e a marca: kill, copiar, yank, apagar, limpar, abrir, string-rectangle e number-lines, cada um como um único passo de desfazer.
- **Registros de texto**: `C-x r s` copia a região para um registro de um caractere, e `C-x r i` a insere.
- **Registros de posição**: `C-x r space` guarda o ponto, e `C-x r j` volta até ele, abrindo o arquivo se estiver fechado. A posição acompanha as edições no arquivo.
- **Editar: Listar registros** mostra todos. Os registros duram a sessão, um conjunto por janela.

## Restringir, pesquisar e mover

- **Restrição**: `C-x n n`, `C-x n d` e `C-x n f` restringem à região, à defun ou a uma região de dobra, e `C-x n w` alarga. Pesquisa, substituição e macros veem só a parte restrita; salvar grava o arquivo inteiro. Veja [Restrição pela estrutura](/features/structure-narrowing/).
- **Pesquisa incremental**: `C-s` e `C-r`, repetindo o atalho para percorrer as ocorrências.
- **Query-replace**: `M-S-5` (o `M-%` do Emacs) e `C-M-S-5` para a forma com regexp, com as respostas de sempre `y`, `n`, `!`, `.` e `q`.
- **Ocorrências**: `M-s o` lista todas as linhas do buffer que correspondem.
- **Sexps e defuns**: `C-M-f` e `C-M-b` movem por sexp, `C-M-space` marca uma, `C-M-a` e `C-M-e` saltam para o início e o fim de uma defun.
- **Salto por rótulo**: `M-g j` e `M-g S-l` saltam para qualquer caractere ou linha visível digitando seu rótulo, no espírito do avy.

## Repetir e gravar

- **Argumentos de prefixo**: `C-u` repete o próximo comando, como em `C-u 5 C-n`, ou `C-u 40 -` para uma fileira de traços.
- **Macros de teclado**: `F3` grava, `F4` para, `C-x e` reproduz, e uma macro salva vira um comando que você pode associar a uma tecla. Veja [Macros de teclado](/features/macros/).
- **M-x** encontra qualquer comando pelo nome, com sua descrição e tecla, e uma linha esmaecida diz por que um comando não pode ser executado. Veja o [núcleo orientado a comandos](/features/command-driven-core/).

## O resto da memória muscular

- **Transpor**: `C-t`, `M-t` e `C-x C-t`.
- **Preencher**: `M-q` preenche um parágrafo até a coluna de preenchimento, com auto-fill opcional.
- **Maiúsculas e minúsculas**: `M-u`, `M-l` e `M-c`.
- **Espaços e linhas**: `M-\`, `M-space`, `C-x C-o`, `C-o` e `M-S-6` (o `M-^` do Emacs).
- **Comentários e abreviaturas**: `M-;` comenta, `C-x a g` define uma abreviatura e `C-x a e` a expande.
- **Desistir**: `C-g` cancela qualquer coisa.

## O que o Editora faz diferente

- **Sem Elisp.** O Editora responde "ele faz X?" [executando as ferramentas que você tem instaladas](/features/doctor/): o seu `git`, o seu `ripgrep`, os seus servidores de linguagem. Você o estende com [plugins](/features/plugins/) e o sistema de comandos, então ele não substitui uma configuração de Emacs bem ajustada.
- **Fácil de descobrir.** Cada ação tem um título e uma descrição, as Configurações são uma janela de verdade com caixas de seleção, e você não deveria precisar do manual para encontrar um recurso.
- **Um padrão, não uma exigência.** Outros quatro [mapas de teclas](/features/keymaps/) completos vêm incluídos, e qualquer comando pode ser reassociado.
- **Janelas modernas.** Abas, janelas de ferramentas, uma árvore de projeto, arrastar e soltar e um mouse que funciona substituem o modelo de buffers e janelas do Emacs.

## Limites da adaptação

- `C-u` repete em vez de passar um argumento numérico de verdade, então um argumento negativo não inverte um movimento.
- Os retângulos contam colunas de caracteres, então uma tabulação conta como uma.
- Registros de número, de retângulo e de configuração de janelas, um anel de marcas global entre buffers e o dabbrev não são suportados; `M-/` abre a conclusão no lugar disso.

Navegue pela [lista de comandos](/commands/) ou pelos [atalhos de teclado](/keybindings/). Veja o [guia do modelo de edição do Emacs](/docs/editing/#the-emacs-editing-model).
