(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m1-1', [
    {
      id: 'q-1.1-01',
      ts: '1.1',
      enunciado: 'Um agente de operações interrompe o trabalho no meio: a resposta trouxe o texto "Vou verificar os logs" seguido de um tool_use, e o código encerrou o loop ao ver o bloco de texto. Qual correção é adequada?',
      certa: { texto: 'Decidir a continuação por stop_reason, executando as ferramentas enquanto ele for "tool_use".', porque: 'stop_reason é o sinal estruturado; texto e tool_use podem vir juntos.' },
      erradas: [
        { texto: 'Proibir no system prompt qualquer texto antes das chamadas de ferramenta disponíveis.', porque: 'Depende de obediência do modelo e mantém o critério errado no código.' },
        { texto: 'Encerrar somente quando o texto contiver a frase combinada "investigação concluída".', porque: 'Continua interpretando linguagem natural, que varia.' },
        { texto: 'Executar sempre cinco iterações fixas antes de considerar a investigação como terminada.', porque: 'Número fixo corta tarefas longas e desperdiça nas curtas.' }
      ]
    },
    {
      id: 'q-1.1-02',
      ts: '1.1',
      enunciado: 'Depois de executar uma ferramenta, o código envia uma nova requisição apenas com o resultado, sem a mensagem anterior do assistant. A chamada falha. O que deve ser feito?',
      certa: { texto: 'Anexar a resposta do assistant com o tool_use e depois o tool_result correspondente.', porque: 'A API é sem estado e o tool_result precisa do tool_use que o originou.' },
      erradas: [
        { texto: 'Colar o resultado no system prompt da próxima requisição, como um bloco de texto simples.', porque: 'Perde a ligação entre chamada e resultado e mistura dados com instruções.' },
        { texto: 'Reenviar o pedido original pedindo ao modelo que se lembre da ferramenta já usada.', porque: 'Não há memória no servidor para o modelo consultar.' },
        { texto: 'Aumentar max_tokens para que a resposta comporte o histórico completo da conversa.', porque: 'max_tokens limita a saída, não reconstrói o histórico.' }
      ]
    },
    {
      id: 'q-1.1-03',
      ts: '1.1',
      enunciado: 'Uma resposta traz três blocos tool_use independentes. Como devolver os resultados?',
      certa: { texto: 'Em uma única mensagem de usuário com três tool_result, cada um com seu tool_use_id.', porque: 'Todos os resultados da mesma resposta voltam juntos e identificados.' },
      erradas: [
        { texto: 'Em três requisições separadas, cada uma levando apenas um dos resultados obtidos.', porque: 'Deixa chamadas sem resultado, o que a API rejeita.' },
        { texto: 'Em uma única mensagem de texto que resume os três resultados em um parágrafo.', porque: 'Sem tool_result identificado, as chamadas ficam sem resposta.' },
        { texto: 'Somente o resultado da última chamada, pois ela é a mais relevante para o passo.', porque: 'As outras chamadas ficariam sem resultado.' }
      ]
    },
    {
      id: 'q-1.1-04',
      ts: '1.1',
      enunciado: 'Um agente de diagnóstico precisa escolher entre consultar métricas, logs ou histórico de deploys conforme o que for encontrando. Qual desenho é mais adequado?',
      certa: { texto: 'Loop em que o modelo escolhe a próxima ferramenta a partir de cada resultado obtido.', porque: 'O caminho depende das descobertas, caso típico de decisão pelo modelo.' },
      erradas: [
        { texto: 'Sequência fixa no código que consulta métricas, depois logs e por fim os deploys.', porque: 'Gasta chamadas inúteis e não aprofunda onde a evidência aponta.' },
        { texto: 'Árvore de decisão no código que escolhe a ferramenta por palavras do título do incidente.', porque: 'O título não antecipa o que os dados vão mostrar.' },
        { texto: 'Uma única chamada que recebe de antemão todos os dados das três fontes disponíveis.', porque: 'Infla o contexto e não permite consultas dirigidas.' }
      ]
    },
    {
      id: 'q-1.1-05',
      ts: '1.1',
      enunciado: 'Para evitar custo descontrolado, a equipe limitou o loop a 6 iterações e passou a tratar o limite como conclusão normal. Relatórios incompletos aparecem como sucesso. Qual é a melhor mudança?',
      certa: { texto: 'Parar pelo stop_reason e marcar o teto atingido como execução incompleta.', porque: 'O teto é rede de segurança e precisa ser distinguível do sucesso.' },
      erradas: [
        { texto: 'Aumentar o teto para 100 iterações e continuar tratando o limite como conclusão.', porque: 'Só adia o mesmo erro de classificação.' },
        { texto: 'Remover qualquer teto, já que o modelo sempre encerra sozinho quando termina.', porque: 'Perde a proteção contra loops e gasto excessivo.' },
        { texto: 'Pedir ao modelo que declare em texto se conseguiu concluir antes do sexto passo.', porque: 'Autodeclaração em texto não é sinal confiável.' }
      ]
    },
    {
      id: 'q-1.1-06',
      ts: '1.1',
      enunciado: 'A resposta veio com stop_reason "max_tokens" e o último bloco é um tool_use com argumentos cortados. O que o loop deve fazer?',
      certa: { texto: 'Repetir a requisição com max_tokens maior antes de executar qualquer ferramenta.', porque: 'A chamada está incompleta e não pode ser executada com segurança.' },
      erradas: [
        { texto: 'Executar a ferramenta com os argumentos parciais e deixar o erro ensinar o modelo.', porque: 'Pode produzir efeito errado no sistema real.' },
        { texto: 'Considerar o turno encerrado e entregar ao usuário o texto produzido até ali.', porque: 'A resposta foi truncada, não concluída.' },
        { texto: 'Completar os argumentos faltantes no código com valores padrão do cadastro.', porque: 'Inventa parâmetros que o modelo não informou.' }
      ]
    },
    {
      id: 'q-1.1-07',
      ts: '1.1',
      enunciado: 'Uma ferramenta de consulta lança exceção por parâmetro inválido dentro do loop. O que preserva melhor a autonomia do agente?',
      certa: { texto: 'Devolver tool_result com is_error e mensagem indicando o que estava inválido.', porque: 'O modelo recebe a causa e pode corrigir a próxima chamada.' },
      erradas: [
        { texto: 'Abortar o loop e mostrar ao usuário o rastreamento de pilha completo da falha.', porque: 'Encerra uma tarefa recuperável e expõe detalhes internos.' },
        { texto: 'Devolver um resultado vazio como se a consulta não tivesse encontrado registros.', porque: 'Mascara o erro e induz conclusão falsa.' },
        { texto: 'Repetir a mesma chamada com os mesmos argumentos até que ela seja aceita.', porque: 'Entrada inválida não melhora com repetição.' }
      ]
    },
    {
      id: 'q-1.1-08',
      ts: '1.1',
      enunciado: 'Em um code review, qual implementação segue o ciclo agêntico corretamente?',
      certa: { texto: 'Enquanto stop_reason for "tool_use", executar, anexar resultados e chamar de novo.', porque: 'É o ciclo descrito pela API.' },
      erradas: [
        { texto: 'Enquanto a resposta não contiver texto, continuar chamando o modelo sem parar.', porque: 'Presença de texto não indica conclusão.' },
        { texto: 'Executar a primeira ferramenta pedida e devolver seu resultado ao usuário final.', porque: 'O modelo nunca raciocina sobre o resultado.' },
        { texto: 'Pedir ao modelo um plano completo e executá-lo sem devolver os resultados a ele.', porque: 'Perde a adaptação baseada em observações.' }
      ]
    },
    {
      id: 'q-1.1-09',
      ts: '1.1',
      enunciado: 'Um agente com busca web executada no servidor retorna stop_reason "pause_turn". Como prosseguir?',
      certa: { texto: 'Reenviar a conversa incluindo o conteúdo recebido, para o modelo continuar o turno.', porque: 'pause_turn pede continuação do mesmo turno.' },
      erradas: [
        { texto: 'Executar localmente a busca e devolver o tool_result correspondente ao modelo.', porque: 'A ferramenta é do servidor; não há o que executar localmente.' },
        { texto: 'Tratar a resposta parcial como final, pois o limite de buscas já foi alcançado.', porque: 'A pausa não significa conclusão.' },
        { texto: 'Recomeçar a conversa do zero removendo a ferramenta de busca das definições.', porque: 'Descarta o trabalho feito sem necessidade.' }
      ]
    },
    {
      id: 'q-1.1-10',
      ts: '1.1',
      enunciado: 'O que distingue o loop agêntico de um fluxo pré-configurado, na hora de justificar a arquitetura?',
      certa: { texto: 'O modelo decide o próximo passo pelo contexto, em troca de menor previsibilidade.', porque: 'Flexibilidade vem acompanhada de variação de caminho e custo.' },
      erradas: [
        { texto: 'O fluxo pré-configurado não pode usar ferramentas, apenas gerar respostas em texto.', porque: 'Fluxos fixos também chamam ferramentas.' },
        { texto: 'O loop agêntico garante a ordem das operações críticas melhor do que o código.', porque: 'Ordem garantida é papel do código.' },
        { texto: 'O loop agêntico custa menos tokens porque evita reenviar o histórico acumulado.', porque: 'Ele reenvia o histórico e tende a custar mais.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
