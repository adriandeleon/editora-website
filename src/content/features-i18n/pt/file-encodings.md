---
title: "Codificações de arquivo"
summary: "Reabra um arquivo na codificação em que ele realmente está, ou salve-o em outra: Shift_JIS, GBK, windows-1251 e todas as outras codificações que o JDK conhece. A escolha é lembrada por arquivo."
description: "Reabra um arquivo na codificação em que ele realmente está, ou salve-o em outra, de Shift_JIS a windows-1251. A escolha é lembrada por arquivo."
alt: "Um arquivo de texto Shift_JIS aberto como ISO-8859-1, com a codificação na cor de aviso na barra de status e Reabrir com codificação filtrado para Shift_JIS"
source: "a393e3a79d54"
---

---
---
Abra um arquivo na codificação em que ele foi realmente escrito, ou salve-o na que outra ferramenta espera, sem perder um byte pelo caminho. O Editora lê UTF-8, a menos que uma marca de ordem de bytes ou o [`.editorconfig`](/features/editorconfig/) diga outra coisa, e um arquivo que não é UTF-8 válido ainda abre com todos os bytes preservados, com a codificação mostrada na cor de aviso na barra de status porque é um palpite.

Clique na codificação na barra de status ou use a paleta:

- **Buffer: Reabrir com codificação…** lê o arquivo de novo na codificação que você escolher. Se os bytes não forem válidos nela, nada muda e a barra de status indica o primeiro ponto que falhou.
- **Buffer: Salvar com codificação…** grava o arquivo em outra codificação a partir do próximo salvamento. Texto que essa codificação não consegue representar é recusado, com o caractere e a linha indicados, em vez de ser gravado como pontos de interrogação.
- **Todas as codificações que o runtime conhece**: as comuns vêm primeiro, agrupadas por sistema de escrita, de Shift_JIS e GBK a windows-1251, e a lista é a mesma em todos os sistemas.
- **Lembrada por arquivo**: a escolha se mantém após reiniciar e renomear, e funciona num [host remoto](/features/remote-sftp/), onde o `.editorconfig` não é lido.
- **Segura**: alterações não salvas são confirmadas antes de reabrir, e o Histórico local guarda uma cópia.

Veja o [guia de codificações de arquivo](/docs/workspace/#file-encodings).
