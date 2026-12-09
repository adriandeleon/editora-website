---
title: "Depuração (DAP)"
summary: "Depuração completa para Java, Python, JavaScript, TypeScript, Groovy, Kotlin, Clojure, Scala, Go, Rust, C, C++, C#, Ruby, PHP, Bash, PowerShell, Elixir, Dart e Lua: pontos de interrupção, entrar/passar por cima/sair, inspeções, alterar valores, executar até o cursor, valores em linha, Histórico de depuração e um console interativo."
description: "Depure 20 linguagens pelo Debug Adapter Protocol: pontos de interrupção de todo tipo, execução passo a passo, inspeções, valores em linha, Histórico de depuração e vistas de memória."
alt: "Um programa Java pausado num ponto de interrupção, com valores em linha e a pilha de chamadas e as variáveis da janela Depurar"
source: "776cb181886f"
---

Pare um programa onde ele dá errado, leia seus valores e percorra-o passo a passo, numa única janela Depurar que funciona da mesma forma em todas as linguagens.

## Inicie uma sessão

**Depurar: Iniciar / Continuar** é `C-c C-d d` no mapa de teclas Emacs e `F5` nos mapas de teclas CUA, Sublime Text e VS Code (veja os [atalhos de teclado](/keybindings/) para o IntelliJ IDEA). Ele compila antes e para se houver erros de compilação.

- **Depurar arquivo** no menu de contexto do editor depura o arquivo em que você está.
- **Depurar teste no cursor** depura um único teste, em JUnit, pytest, Go, Rust, Jest, RSpec, PHPUnit e na maioria dos outros frameworks.
- **Aplicações web** são depuradas enquanto são servidas: Django, Flask, FastAPI, Rails, PHP e Electron.
- **Depurar no navegador…** abre uma página no Chrome, Edge ou Firefox sob o depurador.
- **O `launch.json` do VS Code** inicia como no VS Code, inclusive compounds e `preLaunchTask`.
- **Várias sessões** rodam ao mesmo tempo, cada uma em sua própria aba.
- **Anexar a um processo…** lista os programas desta máquina que você pode depurar, e Parar deixa em execução o que você escolheu.
- **Anexar a um programa remoto…** depura um programa C, C++ ou Rust sob gdbserver ou lldb-server em outra máquina, e **Anexar a um Delve remoto…** um programa Go sob Delve.
- **Abrir core dump…** abre o que um programa Go, C, C++ ou Rust deixou ao falhar.

## Defina pontos de interrupção

**Depurar: Alternar ponto de interrupção** é `C-c C-b` no mapa de teclas Emacs e `F9` nos mapas de teclas CUA, Sublime Text e VS Code.

- **Condições e contagens de acertos** decidem quando um ponto de interrupção para, e um **temporário** se remove sozinho depois de atingido.
- **Logpoints** imprimem uma mensagem sem parar; Shift+clique na margem para adicionar um.
- Pontos de interrupção **acionados** esperam por outro, e os **de gravação** registram a parada e deixam o programa continuar.
- **Pontos de interrupção em linha** param na posição do cursor numa linha, não onde a linha começa.
- **Pontos de interrupção de lambda, método e campo** param dentro de uma lambda, ao entrar num método Java ou quando um campo muda.
- **Pontos de interrupção de exceções** param nas exceções que você indicar, como `java.io.*`, e um cartão sob a linha que lançou mostra o que foi lançado.
- **Filtros** limitam um ponto de interrupção a algumas threads, chamadores ou um objeto marcado.
- **Grupos** ligam e desligam um conjunto de pontos de interrupção juntos, e **exportar e importar** permite compartilhá-los.

## Percorra o código

- **Entrar, Passar por cima e Sair**, com o tempo que cada passo levou mostrado depois da linha.
- **Executar até o cursor**, ou **Forçar execução até o cursor** passando por todos os pontos de interrupção.
- **Não entrar aqui…** faz Entrar passar por cima de uma classe, pacote, módulo ou arquivo.
- **Entrar de forma seletiva…** escolhe a chamada em que entrar, e **Reiniciar frame** executa uma função de novo.
- **Substituição de código a quente** carrega uma alteração Java salva no programa em execução.
- **Passo atrás** executa C e C++ para trás no GDB quando **Depurar: Gravar a execução** está ativo.
- **Pause ou retome uma thread** enquanto as outras continuam.

## Inspecione valores

- **Valores em linha** acompanham cada linha durante a pausa, e passar o mouse desdobra um valor como árvore.
- **A árvore Variáveis** destaca o que o último passo alterou e edita um valor no lugar.
- **Avaliar expressão** executa código no frame parado, numa janela própria ou com Alt+clique.
- **O console de depuração** abre os campos de um objeto no lugar e recolhe `console.group`.
- **Inspeções e valores fixados** são atualizados a cada parada; um valor fixado fica no fim da sua linha.
- **Automáticas** lista os valores que a linha parada usa, e um Sair mostra o valor de retorno quando o depurador o informa.
- **Mostrar valor como** mostra um número em hexadecimal, binário, octal ou como caractere.
- **Renderizadores de tipos** mostram um tipo do seu jeito, como um `Money` como `12.50 EUR`.
- **Ver como tabela** abre uma lista ou um mapa como tabela ordenável, e um DataFrame do pandas ou um array do numpy como suas linhas.
- **Marcar objeto** rotula um objeto, e **Ver como JSON ou XML** formata uma string.

## Olhe para trás e mais a fundo

- **Histórico de depuração** mostra uma parada anterior como ela era, com sua pilha, valores e inspeções.
- **Despejo de threads** mostra a pilha de cada thread, mesmo num programa travado, e **Pilhas em paralelo** as desenha como uma única árvore.
- As vistas **Desmontagem e Memória** avançam instrução por instrução e editam bytes em C, C++, Rust e Go.
- **Fontes carregadas** abre código sem arquivo, como código de `eval`, onde ele para.

## Linguagens e adaptadores

O depurador de cada linguagem é instalado separadamente: o cartão dela em **Configurações → Depuração** diz se ele foi encontrado e oferece **Instalar…**. **Depurar: Editar os adaptadores de depuração** adiciona qualquer outro depurador que fale o Debug Adapter Protocol. Cada página em [Linguagens](/docs/languages/) diz o que o seu depurador suporta.

**Ativado por padrão.** Desative em **Configurações → Depuração**. Veja o [guia de depuração](/docs/debugging/#start-debugging).
