---
title: "Recuperação após falha"
summary: "Edições não salvas, inclusive buffers sem título, são guardadas enquanto você trabalha e oferecidas de volta na próxima inicialização se o Editora não tiver fechado normalmente. Restaurar nunca grava nos seus arquivos."
description: "O Editora guarda uma cópia de recuperação das edições não salvas, inclusive de buffers sem título, e as oferece de volta como abas não salvas após uma falha."
alt: "Configurações → Espaço de trabalho com \"Manter uma cópia de recuperação das alterações não salvas\" ativado"
source: "5febfd908b4e"
---

---
---
O Editora guarda uma cópia de recuperação de cada buffer com edições não salvas, inclusive os sem título, em todas as janelas. As cópias ficam na pasta de configuração e são gravadas enquanto você trabalha.

Se o Editora não tiver fechado normalmente (uma falha, um kill, um logout, uma queda de energia), a próxima inicialização oferece as edições de volta.

- Restaurar abre o texto como **abas não salvas**. Nunca grava nos seus arquivos, então você decide o que salvar.
- Um arquivo que mudou no disco nesse meio-tempo é sinalizado.
- Uma cópia é removida quando você salva, reverte ou fecha o buffer.
- Se uma refatoração que move ou exclui arquivos for interrompida, na próxima vez que o projeto for aberto o Editora se oferece para colocar os arquivos de volta.

Buffers com mais de cerca de 16,8 milhões de caracteres não são cobertos. **Arquivo: Recuperar alterações não salvas…** mostra o que está guardado.

**Ativado por padrão.** Desative em **Configurações → Espaço de trabalho** (**Manter uma cópia de recuperação das alterações não salvas**) ou com **Exibir: Alternar recuperação após falha**. Veja o [guia de recuperação após falha](/docs/undo-history/#crash-recovery).
