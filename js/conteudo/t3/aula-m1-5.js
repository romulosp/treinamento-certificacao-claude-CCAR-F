(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm1-5',
    trilha: 't3',
    tipo: 'estudo',
    taskStatement: '1.5',
    titulo: 'Hooks do Agent SDK: interceptar chamadas e normalizar dados',
    resumo: 'PreToolUse para barrar ou alterar ações, PostToolUse para transformar resultados antes de o modelo vê-los.',
    cenas: [
      {
        titulo: 'Dois pontos de interceptação',
        paragrafos: [
          'Um hook é uma função sua executada em um evento do ciclo do agente. PreToolUse roda antes da ferramenta: permite, nega, pede confirmação ou altera a entrada. PostToolUse roda depois: pode acrescentar contexto ou substituir a saída que o modelo vai ler.',
          'O matcher filtra por nome da ferramenta; ferramentas MCP têm o formato mcp__servidor__acao.',
          'Quem dispara o hook é o SDK, sempre que o evento acontece; o modelo não decide se ele roda e não pode ignorar uma negação. Sem matcher, o hook roda em todas as ocorrências do evento. Um matcher específico limita o custo e os efeitos colaterais, mas o código ainda precisa conferir os argumentos, como o valor de um pedido.',
          'Há eventos que não envolvem ferramenta. O hook Stop, por exemplo, é disparado quando o agente encerra a execução: tarde demais para corrigir um dado que o modelo já usou para raciocinar.'
        ]
      },
      {
        titulo: 'Normalizar com PostToolUse',
        paragrafos: [
          'Ferramentas diferentes devolvem data em epoch Unix, em ISO 8601 ou em formato local, e status como 1, 2, 3. Converter no hook evita que o modelo faça conversão de cabeça, onde erra em silêncio. No SDK atual, updatedToolOutput substitui o que o Claude lê.',
          'Epoch Unix é a contagem de segundos desde o primeiro dia de 1970. O mesmo hook serve para enxugar uma saída grande, mantendo só os campos relevantes e trocando códigos numéricos por palavras, o que também economiza contexto.'
        ],
        codigo: {
          linguagem: 'python',
          texto: `STATUS = {1: "pendente", 2: "enviado", 3: "entregue"}

async def normalizar(data, tool_use_id, context):
    bruto = carregar(data["tool_response"])
    bruto["data"] = iso8601(bruto["data"])
    bruto["status"] = STATUS.get(bruto["status"], "desconhecido")
    return {"hookSpecificOutput": {
        "hookEventName": "PostToolUse",
        "updatedToolOutput": formatar(bruto)}}`
        }
      },
      {
        titulo: 'Barrar e redirecionar com PreToolUse',
        paragrafos: [
          'Regra: reembolso acima de 500 exige humano. O hook nega a chamada e explica a alternativa no motivo, que o modelo recebe e usa para escalar. Se vários hooks decidem, deny prevalece sobre defer, ask e allow.',
          'Os dois campos de texto têm destinatários diferentes. permissionDecisionReason explica a decisão ao modelo, por isso deve citar a regra violada e o caminho a seguir. systemMessage mostra uma mensagem ao usuário, não ao modelo. Uma negação sem explicação tende a levar o agente a tentar variações da mesma operação.'
        ],
        codigo: {
          linguagem: 'python',
          texto: `async def limite(data, tool_use_id, context):
    if data["tool_input"]["valor"] > 500:
        return {"hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason":
              "Acima de 500: use escalate_to_human."}}
    return {}

hooks = {"PreToolUse": [HookMatcher(
    matcher="mcp__suporte__process_refund", hooks=[limite])]}`
        }
      },
      {
        titulo: 'Hook ou prompt',
        paragrafos: [
          'Hook quando a regra precisa valer sempre e é verificável por código. Prompt quando depende de julgamento (tom, quando oferecer alternativa). Um hook que tenta interpretar intenção com palavras-chave erra dos dois lados.',
          'O hook só garante o que passa por ele: um matcher em Write e Edit não impede a escrita via Bash. Revise os caminhos alternativos para a mesma ação.'
        ]
      },
      {
        titulo: 'Cuidados de produção',
        paragrafos: [
          'PostToolUse não desfaz o efeito: a ferramenta já executou. Para impedir, use PreToolUse. Teste o hook com entradas reais, trate formato inesperado e lembre que há timeout: se um hook PostToolUse estoura o tempo, o modelo lê a saída original.'
        ]
      }
    ],
    cobertura: { K1: [1, 2], K2: [1, 3], K3: [4], S1: [2], S2: [3], S3: [4] },
    armadilhas: [
      'Tentar bloquear uma ação em PostToolUse, depois que ela já ocorreu.',
      'Deixar o modelo converter formatos heterogêneos por conta própria.',
      'Negar sem dizer o que fazer em vez disso.',
      'Esquecer outra ferramenta capaz de produzir o mesmo efeito.'
    ],
    cartoes: [
      { pergunta: 'Qual hook impede uma ação?', resposta: 'PreToolUse, com permissionDecision "deny".' },
      { pergunta: 'Qual hook normaliza resultados?', resposta: 'PostToolUse (updatedToolOutput).' },
      { pergunta: 'Quando escolher hook em vez de prompt?', resposta: 'Quando a regra de negócio exige cumprimento garantido.' },
      { pergunta: 'Como é o nome de ferramenta MCP no matcher?', resposta: 'mcp__<servidor>__<acao>.' }
    ],
    noExame: 'PostToolUse transforma resultados; interceptação de chamadas impõe regras antes da execução.',
    naDocumentacaoAtual: 'updatedToolOutput substitui a saída de ferramentas nativas e MCP; updatedMCPToolOutput é o campo antigo, só para MCP. Há muitos outros eventos (PostToolUseFailure, SubagentStop, PreCompact, entre outros).',
    fontes: [
      { titulo: 'Agent SDK: hooks', url: 'https://code.claude.com/docs/en/agent-sdk/hooks', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
