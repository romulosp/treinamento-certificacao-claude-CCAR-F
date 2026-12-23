(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m5-1",
  "trilha": "t4",
  "tipo": "estudo",
  "taskStatement": "5.1",
  "titulo": "Contexto em conversas longas",
  "resumo": "O que precisa sobreviver a uma conversa longa, o que pode ser resumido e o que nem deveria ter entrado no contexto.",
  "cenas": [
    {
      "titulo": "A API não lembra de nada",
      "paragrafos": [
        "A Messages API é stateless: a cada requisição o seu código envia o histórico inteiro em messages, com os blocos tool_use e tool_result exatamente como vieram. Se o backend guardar só a última pergunta, o Claude responde como se a conversa tivesse começado agora.",
        "Tudo conta para a janela: system prompt, definições de tools, mensagens, resultados de tools e a própria resposta. Quarenta tools com descrições longas já consomem espaço antes da primeira palavra do usuário. Janela grande também não é sinônimo de atenção uniforme: a precisão cai conforme o volume cresce (context rot).",
        "Dois parâmetros da requisição não resolvem o esquecimento. O max_tokens limita apenas o tamanho da resposta que será gerada e não dá memória nenhuma ao modelo. O campo metadata aceita um identificador opaco do usuário, útil para detectar abuso, mas a Messages API não usa identificador seu para recuperar conversas anteriores.",
        "Cada tool definida viaja com nome, descrição e schema de entrada em toda requisição, mesmo que não seja chamada. O peso maior está nas descrições e nos schemas. Encurtar nomes economiza quase nada e um nome obscuro atrapalha a escolha da ferramenta. A medida que funciona é expor em cada fluxo somente as tools que ele usa."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{\n  \"system\": \"...regras + bloco de fatos do caso...\",\n  \"tools\": [ \"...cada definição ocupa contexto...\" ],\n  \"messages\": [\n    { \"role\": \"user\", \"content\": \"Fui cobrado duas vezes no pedido 8812.\" },\n    { \"role\": \"assistant\", \"content\": [ { \"type\": \"tool_use\", \"id\": \"t1\", \"name\": \"lookup_order\", \"input\": { \"order_id\": \"8812\" } } ] },\n    { \"role\": \"user\", \"content\": [ { \"type\": \"tool_result\", \"tool_use_id\": \"t1\", \"content\": \"...\" } ] }\n  ]\n}"
      }
    },
    {
      "titulo": "Resumo progressivo apaga justamente o que importa",
      "paragrafos": [
        "Para caber, muitos sistemas condensam os turnos antigos. O resumo preserva o assunto e perde a precisão: \"R$ 1.249,90 cobrados em 03/11, cliente espera estorno até sexta\" vira \"cliente reclama de cobrança\". Valores, percentuais, datas, identificadores e o que o cliente disse esperar são os primeiros a sumir.",
        "A correção é não deixar esses dados passarem pelo resumidor. Um bloco de fatos do caso é extraído para uma estrutura própria, atualizado pelo seu código e injetado em toda requisição, fora do histórico resumido. O histórico pode encolher; o bloco não.",
        "O mesmo vale para a compaction, que é a troca automática ou comandada do histórico antigo por um resumo, como acontece no Claude Code em sessões longas. Valores de configuração, códigos de erro e outros dados exatos observados podem sumir nessa troca. Para protegê-los, registre-os em um arquivo de notas, que fica fora do histórico resumido e pode ser lido de novo quando for preciso. Citar o dado uma vez no meio de uma mensagem longa não protege, e mudar para um modelo mais rápido também não."
      ],
      "codigo": {
        "linguagem": "xml",
        "texto": "<fatos_do_caso>\n  <pedido id=\"8812\" valor=\"1249.90\" cobrado_em=\"2026-11-03\" status=\"pago_em_duplicidade\"/>\n  <expectativa_do_cliente>estorno até sexta-feira</expectativa_do_cliente>\n</fatos_do_caso>"
      }
    },
    {
      "titulo": "Sessões com vários problemas pedem uma camada própria",
      "paragrafos": [
        "Quando o mesmo atendimento trata de um estorno, uma troca e um endereço errado, uma narrativa única mistura valores e status. Mantenha um registro por problema (order id, valor, status, próxima ação) em uma camada de contexto separada da conversa, persistida pela aplicação.",
        "O tradeoff: você passa a manter um extrator e um schema. Para um chatbot de perguntas avulsas é exagero; para um agente que movimenta dinheiro é o que impede aplicar o valor do pedido A no pedido B."
      ]
    },
    {
      "titulo": "Corte o resultado de tool na entrada",
      "paragrafos": [
        "Um lookup_order que devolve 40 campos quando a decisão de devolução usa 5 gasta contexto a cada turno seguinte, porque o resultado fica no histórico e é reenviado. Filtre antes de entrar: no próprio tool, no servidor MCP ou em um hook PostToolUse.",
        "Sliding window é o outro corte comum: mantém só os últimos N turnos ou os últimos resultados recuperados. É barato e previsível, mas descarta por idade e não por importância. Combine com o bloco de fatos, senão o número do pedido informado no primeiro turno sai pela borda da janela."
      ],
      "codigo": {
        "linguagem": "python",
        "texto": "CAMPOS_DEVOLUCAO = (\"order_id\", \"status\", \"delivered_at\", \"total\", \"return_window_ends\")\n\ndef enxugar(pedido: dict) -> dict:\n    return {k: pedido[k] for k in CAMPOS_DEVOLUCAO if k in pedido}"
      }
    },
    {
      "titulo": "Posição importa: lost in the middle",
      "paragrafos": [
        "Em entradas longas, o que está no começo e no fim tende a ser usado com mais confiabilidade do que o que está no meio. Ao agregar saídas de várias fontes, abra com um resumo dos achados principais e depois organize o detalhe em seções com cabeçalhos ou tags XML explícitas.",
        "A documentação atual de prompting acrescenta: coloque os documentos longos no topo e a pergunta ou instrução no final. Isso não contradiz o resumo no início; o que você evita é deixar o achado decisivo enterrado sem rótulo no meio de um despejo de texto.",
        "Ajustar a temperature não corrige esse efeito. Esse parâmetro controla o quanto a escolha das palavras da resposta é aleatória, e não quais partes da entrada recebem atenção. Embaralhar a ordem das fontes também não resolve, porque só muda quem fica no meio. O que resolve é a estrutura: resumo no início e seções identificadas."
      ]
    },
    {
      "titulo": "Agentes que alimentam outros agentes",
      "paragrafos": [
        "Se o agente de síntese tem orçamento curto, o problema se resolve rio acima. Peça aos subagentes saídas estruturadas com fato, citação, fonte, data, método e score de relevância, em vez de páginas de texto com o raciocínio junto.",
        "Os metadados não são enfeite: sem data, dois números de anos diferentes parecem contradição; sem localização da fonte, o relatório final não consegue citar. O custo é um contrato de saída mais rígido em cada subagente."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{\n  \"findings\": [\n    { \"claim\": \"Adoção subiu de 18% para 31%\", \"source\": \"relatorio-setorial.pdf, p. 12\",\n      \"published\": \"2026-03\", \"method\": \"survey, n=412\", \"relevance\": 0.9 }\n  ]\n}"
      }
    }
  ],
  "cobertura": {
    "K1": [
      2
    ],
    "K2": [
      5
    ],
    "K3": [
      4
    ],
    "K4": [
      1
    ],
    "K5": [
      1,
      4
    ],
    "S1": [
      2
    ],
    "S2": [
      3
    ],
    "S3": [
      4
    ],
    "S4": [
      5
    ],
    "S5": [
      6
    ],
    "S6": [
      6
    ]
  },
  "armadilhas": [
    "Achar que uma janela de 1M de tokens dispensa curadoria: mais contexto não é automaticamente melhor.",
    "Resumir o histórico inteiro, inclusive valores e datas, e depois pedir ao modelo para ter cuidado com os números.",
    "Guardar a resposta crua das tools no histórico para o caso de precisar; ela é reenviada em toda requisição.",
    "Enviar apenas a última mensagem do usuário esperando que a API lembre a conversa."
  ],
  "cartoes": [
    {
      "pergunta": "Onde ficam valores, datas e identificadores quando o histórico é resumido?",
      "resposta": "Em um bloco de fatos do caso, fora do histórico resumido, incluído em todo prompt."
    },
    {
      "pergunta": "O que conta para a janela de contexto?",
      "resposta": "System prompt, definições de tools, todas as mensagens (incluindo tool_result) e a resposta gerada."
    },
    {
      "pergunta": "Como reduzir o efeito lost in the middle?",
      "resposta": "Resumo dos achados no início, seções com cabeçalhos explícitos e instrução ou pergunta no fim."
    },
    {
      "pergunta": "Quando enxugar a saída de uma tool?",
      "resposta": "Antes de ela entrar no histórico, mantendo só os campos relevantes para a tarefa."
    },
    {
      "pergunta": "Qual a fraqueza de uma sliding window pura?",
      "resposta": "Descarta por idade, não por importância: o fato dito no primeiro turno pode sair."
    }
  ],
  "noExame": "Procure a opção que separa dados transacionais do histórico resumido ou que corta a saída de tool na origem, não a que simplesmente troca por um modelo com janela maior.",
  "naDocumentacaoAtual": "Hoje a API oferece compaction no servidor e context editing (limpeza de resultados de tool). Eles ajudam no volume, mas não dispensam o bloco de fatos: resumo continua sendo resumo.",
  "fontes": [
    {
      "titulo": "Claude Platform Docs: Using the Messages API",
      "url": "https://platform.claude.com/docs/en/build-with-claude/working-with-messages",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude API Reference: Create a Message",
      "url": "https://platform.claude.com/docs/en/api/messages/create",
      "consultadoEm": "2026-12-22"
    },
    {
      "titulo": "Claude Platform Docs: Glossary (temperature)",
      "url": "https://platform.claude.com/docs/en/about-claude/glossary",
      "consultadoEm": "2026-12-22"
    },
    {
      "titulo": "Claude Platform Docs: Context windows",
      "url": "https://platform.claude.com/docs/en/build-with-claude/context-windows",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Platform Docs: Prompting best practices",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Anthropic Engineering: Effective context engineering for AI agents",
      "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
