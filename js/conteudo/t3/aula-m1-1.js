(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm1-1',
    trilha: 't3',
    tipo: 'estudo',
    taskStatement: '1.1',
    titulo: 'O loop agêntico: ciclo, término e decisão pelo modelo',
    resumo: 'Como implementar o ciclo pedir, executar, devolver e repetir, usando stop_reason como sinal de controle.',
    cenas: [
      {
        titulo: 'O ciclo em quatro passos',
        paragrafos: [
          'Um agente é um loop em torno da Messages API. Você envia o histórico e as definições de ferramentas; o Claude responde; se stop_reason for "tool_use", seu código executa as ferramentas pedidas e devolve os resultados; se for "end_turn", o turno acabou.',
          'O modelo não executa nada sozinho (nas ferramentas de cliente): ele descreve a chamada em um bloco tool_use com id, name e input. Quem executa, autoriza e registra é o seu código.'
        ]
      },
      {
        titulo: 'Implementação correta',
        paragrafos: [
          'O loop continua enquanto stop_reason for "tool_use". Cada resultado volta em um bloco tool_result com o tool_use_id correspondente; todos os resultados de uma mesma resposta vão juntos em uma única mensagem de usuário, sem texto antes deles.'
        ],
        codigo: {
          linguagem: 'python',
          texto: `messages = [{"role": "user", "content": pedido}]
while True:
    r = client.messages.create(model=MODEL, max_tokens=4096,
                               tools=TOOLS, messages=messages)
    messages.append({"role": "assistant", "content": r.content})
    if r.stop_reason != "tool_use":
        break
    results = [{"type": "tool_result", "tool_use_id": b.id,
                "content": executar(b.name, b.input)}
               for b in r.content if b.type == "tool_use"]
    messages.append({"role": "user", "content": results})
# aqui: tratar end_turn, max_tokens, refusal etc.`
        }
      },
      {
        titulo: 'Por que o histórico importa',
        paragrafos: [
          'A API não guarda estado entre requisições. O modelo só raciocina sobre o resultado de uma ferramenta porque você anexa ao histórico a resposta do assistant (com o tool_use) e depois o tool_result. Se faltar um dos dois, o modelo não sabe o que já fez, repete chamadas ou a API rejeita a requisição.',
          'Em caso de falha da ferramenta, devolva o tool_result com is_error verdadeiro e uma mensagem útil: erro também é informação para a próxima decisão.',
          'A falha se comunica ao modelo, não se esconde. Um resultado vazio faz o modelo concluir que não existe registro; repetir a mesma chamada com os mesmos argumentos não corrige uma entrada inválida; abortar o loop e mostrar o rastreamento de pilha encerra uma tarefa que ainda era recuperável e expõe detalhes internos.',
          'O tool_result é o canal que responde a uma chamada. Colar o resultado no system prompt ou em um texto solto deixa o tool_use sem resposta e mistura dados com instruções. O parâmetro max_tokens também não resolve falta de histórico: ele só limita o tamanho da resposta que o modelo gera.'
        ]
      },
      {
        titulo: 'Decisão pelo modelo ou fluxo fixo',
        paragrafos: [
          'No loop agêntico, o Claude escolhe a próxima ferramenta a partir do que acabou de observar. Uma árvore de decisão ou sequência fixa no código escolhe de antemão.',
          'Use decisão do modelo quando o caminho depende do que se descobre (diagnóstico, investigação, atendimento variado). Use sequência fixa quando os passos são sempre os mesmos ou quando a ordem é exigência de negócio: deixar o modelo decidir a ordem de uma operação regulada é a escolha errada. Os dois convivem: modelo decide, código impõe limites.',
          'Um fluxo pré-configurado também pode chamar ferramentas; a diferença está em quem escolhe o próximo passo. O loop agêntico ganha flexibilidade e paga com menos previsibilidade e mais tokens, porque o histórico acumulado é reenviado a cada volta.',
          'Entregar de antemão todos os dados de todas as fontes em uma única chamada não substitui o loop: enche o contexto e não permite consultar o que só o resultado anterior mostrou ser necessário. Da mesma forma, pedir um plano completo e executá-lo sem devolver os resultados ao modelo tira dele a chance de se adaptar.'
        ]
      },
      {
        titulo: 'Antipadrões de término',
        paragrafos: [
          'Procurar frases como "tarefa concluída" no texto é frágil: a redação varia e o modelo pode dizer isso antes de chamar outra ferramenta. Considerar terminado porque veio um bloco de texto também falha, pois texto e tool_use aparecem na mesma resposta.',
          'Um teto de iterações é uma rede de segurança contra custo descontrolado, não o critério normal de parada: se ele dispara, trate como falha e registre. No Agent SDK, max_turns e max_budget_usd encerram com os subtipos error_max_turns e error_max_budget_usd.'
        ]
      },
      {
        titulo: 'Outros valores de stop_reason',
        paragrafos: [
          '"max_tokens" indica resposta cortada (um tool_use pode vir incompleto: repita com limite maior); "pause_turn" ocorre com ferramentas executadas no servidor e pede que você reenvie o conteúdo para continuar; "refusal" indica recusa; "stop_sequence", que uma sequência sua apareceu. Um loop robusto não trata tudo que não é tool_use como sucesso.',
          'max_tokens é o teto, definido por você na requisição, para o tamanho da resposta. Quando a resposta é cortada no meio de um tool_use, os argumentos estão incompletos: não execute a chamada nem complete os campos com valores padrão. Refaça a requisição com um max_tokens maior.',
          'Ferramenta executada no servidor é aquela que roda na infraestrutura da Anthropic, como a busca na web: seu código não a executa nem devolve tool_result. O "pause_turn" aparece quando o ciclo interno do servidor atinge o limite de iterações antes de terminar. Para continuar, anexe o conteúdo recebido como mensagem do assistant e envie de novo, com as mesmas ferramentas e sem nova mensagem de usuário. A resposta pausada ainda não é a final.'
        ]
      }
    ],
    cobertura: { K1: [1, 2, 6], K2: [2, 3], K3: [4], S1: [2, 6], S2: [2, 3], S3: [5] },
    armadilhas: [
      'Usar texto do assistant como sinal de conclusão.',
      'Usar limite de iterações como forma principal de parar.',
      'Devolver os resultados sem antes anexar a resposta do assistant que pediu as ferramentas.',
      'Tratar max_tokens como se fosse end_turn.'
    ],
    cartoes: [
      { pergunta: 'Quando o loop continua?', resposta: 'Enquanto stop_reason for "tool_use".' },
      { pergunta: 'Onde vai o resultado da ferramenta?', resposta: 'Em um bloco tool_result, com o tool_use_id, numa mensagem de usuário logo após a resposta do assistant.' },
      { pergunta: 'Para que serve um teto de iterações?', resposta: 'Rede de segurança contra loops e custo, nunca o critério normal de término.' },
      { pergunta: 'Quando preferir sequência fixa à decisão do modelo?', resposta: 'Quando os passos são previsíveis ou a ordem precisa ser garantida.' }
    ],
    noExame: 'Pense no contraste "tool_use" (continua) e "end_turn" (termina).',
    naDocumentacaoAtual: 'A API tem outros stop_reason (max_tokens, pause_turn, refusal, model_context_window_exceeded e, em modelos novos, schema_enforcement_failed). Há também o tool runner dos SDKs, que executa o loop por você, e o Agent SDK.',
    fontes: [
      { titulo: 'Claude API: stop reasons and fallback', url: 'https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons', consultadoEm: '2026-12-21' },
      { titulo: 'Agent SDK: how the agent loop works', url: 'https://code.claude.com/docs/en/agent-sdk/agent-loop', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
