(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm2-1', trilha: 't2', tipo: 'estudo', taskStatement: '2.1',
    titulo: 'Interfaces de ferramentas que o modelo consegue escolher',
    resumo: 'A description é o principal sinal de seleção. Descreva fronteiras, elimine sobreposição e revise o system prompt.',
    cenas: [
      { titulo: 'Duas ferramentas, a mesma frase', paragrafos: [
        'analyze_content: "Analisa conteúdo". analyze_document: "Analisa um documento". O agente alterna entre elas sem lógica aparente, e não há como esperar outra coisa: para escolher, o modelo tem basicamente o nome, a description e o schema. Descrições mínimas ou quase idênticas causam misrouting.',
        'Trate a definição da ferramenta como a documentação de uma API para um integrador que não pode perguntar nada.'
      ] },
      { titulo: 'O que uma boa description contém', paragrafos: [
        'O que faz e o que retorna; formatos de entrada aceitos; exemplos de pedidos que ela atende; casos de borda; e quando não usá-la, apontando a alternativa. Algumas frases bem escritas valem mais que um classificador de roteamento na frente do agente.',
        'O custo é tokens de definição em toda chamada. É barato perto de uma chamada errada, mas corte o que não ajuda a decidir.'
      ], codigo: { linguagem: 'json', texto: `{ "name": "lookup_order",
  "description": "Consulta UM pedido pelo número (formato PED-000000). Retorna status, itens, valor e datas. Use para 'onde está meu pedido', 'o que comprei no PED-123456'. Não use para dados cadastrais ou para localizar um cliente por nome ou e-mail: use get_customer. Número inexistente retorna lista vazia, não erro.",
  "input_schema": { "type": "object",
    "properties": { "order_id": { "type": "string", "description": "PED-000000" } },
    "required": ["order_id"] } }` } },
      { titulo: 'Renomear e dividir', paragrafos: [
        'Se duas ferramentas se sobrepõem, mude o contrato, não apenas o texto: analyze_content vira extract_web_results, com description específica de resultados web. Se uma ferramenta genérica faz três coisas conforme o humor do prompt, divida em extract_data_points, summarize_content e verify_claim_against_source, cada uma com entrada e saída definidas.',
        'Não divida por reflexo. A documentação atual também recomenda consolidar operações muito próximas em menos ferramentas: separe quando os contratos e propósitos diferem; consolide quando só muda um verbo sobre o mesmo recurso.'
      ], codigo: { linguagem: 'text', texto: `verify_claim_against_source(claim: string, source_url: uri)
  -> { verdict: "supports" | "contradicts" | "not_found", excerpt }` } },
      { titulo: 'O system prompt também roteia', paragrafos: [
        'Uma linha como "sempre que o usuário mencionar conta, verifique o cadastro" cria uma associação por palavra-chave que passa por cima de descriptions bem escritas: "quanto veio na conta deste pedido?" vai para o lugar errado.',
        'Quando o roteamento erra apesar de boas descriptions, procure no system prompt gatilhos por palavra e reescreva em termos de intenção ("quando precisar de dados cadastrais"). Teste com um conjunto de pedidos ambíguos antes e depois.'
      ] },
      { titulo: 'Parâmetros também precisam de contrato', paragrafos: [
        'A definição de uma ferramenta tem nome, description e input_schema, que descreve os parâmetros, seus tipos e quais são obrigatórios. Cada parâmetro pode ter a sua própria description. Dizer apenas que o valor é texto não informa o formato. Para datas, declare o formato, como ano, mês e dia, dê um exemplo e diga o que fazer com expressões relativas, como amanhã. Deixar o servidor adivinhar um valor ambíguo faz o erro passar calado.',
        'Quando um parâmetro decide o que a ferramenta fará, prefira valores definidos em um enum, uma lista fechada, e torne-o obrigatório se omiti-lo tiver um custo alto, dizendo quanto custa cada opção. Um campo de texto livre para a ação ou para instruções deixa o modelo inventar valores e deixa a saída sem formato. Reduzir o tempo limite ou pedir economia no prompt não define o contrato.',
        'A saída também é contrato. Uma verificação de afirmação, por exemplo, devolve um veredito entre poucos valores, como apoia, contradiz ou não encontrado, junto do trecho que justifica. Um parágrafo de opinião é difícil de consumir, um sim ou não mistura contradição com ausência de informação, e devolver a página inteira só enche o contexto.',
        'Separar também dá controle. Se uma única ferramenta extrai, confere e grava, não há onde revisar antes da gravação. Com etapas separadas, o seu código ou uma pessoa inspeciona o resultado antes do passo que muda dados. Um modo de simulação que o próprio modelo escolhe usar, ou um pedido para pensar antes, não cria esse ponto de controle.'
      ] },
      { titulo: 'Onde a escolha deve ficar', paragrafos: [
        'O que a ferramenta não diz ao modelo ele não sabe. Casos de borda, como uma lista vazia que significa não encontrado, e o custo ou o tamanho do retorno vão na description. Um comentário no código, o README do servidor ou um nome comprido não orientam a escolha. Isso vale para ferramentas definidas na API e para as de um servidor MCP, o protocolo que conecta ferramentas ao agente.',
        'Uma ferramenta nova com description ampla, do tipo que serve para qualquer assunto, captura pedidos que eram das específicas. Restrinja o texto ao que só ela faz. Mudar a ordem da lista, usar ordem alfabética, acrescentar palavras de ênfase, criar cópias ou uma ferramenta que escolhe entre as outras não cria fronteira. Forçar uma ferramenta por tool_choice, a opção da requisição que obriga uma chamada, impede as outras quando elas são as certas. Já max_tokens limita o tamanho da resposta e não é mecanismo de escolha.',
        'Às vezes o modelo não tem como escolher, porque a decisão depende de algo que só se vê por dentro do dado, como saber se um PDF tem texto selecionável ou é só imagem e precisa de OCR, o reconhecimento de caracteres. Nesse caso, ofereça uma única ferramenta e deixe o código do servidor detectar e decidir. Descriptions longas não entregam ao modelo uma informação que ele não tem, e chamar as duas opções dobra o custo.',
        'Depois de mudar qualquer coisa, meça a escolha em um conjunto de pedidos ambíguos. O número de caracteres, o custo ou a opinião do modelo sobre a clareza não dizem se ele passou a escolher certo.'
      ] }
    ],
    cobertura: { K1: [1], K2: [2], K3: [1, 3], K4: [4], S1: [2], S2: [3], S3: [3], S4: [4] },
    armadilhas: [
      'Responder a erro de seleção com classificador ou consolidação antes de melhorar descriptions.',
      'Descrever o que a ferramenta faz e omitir quando usar a vizinha.',
      'Manter nomes quase sinônimos para ferramentas diferentes.',
      'Esquecer que instruções por palavra-chave no system prompt competem com as descriptions.'
    ],
    cartoes: [
      { pergunta: 'Principal sinal de seleção de ferramenta?', resposta: 'A description, junto com nome e schema.' },
      { pergunta: 'Itens de uma boa description?', resposta: 'Propósito, entradas, saídas, exemplos, casos de borda e fronteiras com alternativas.' },
      { pergunta: 'Como tratar sobreposição?', resposta: 'Renomear e especializar, ou dividir em contratos distintos.' },
      { pergunta: 'Por que revisar o system prompt?', resposta: 'Palavras-gatilho criam associações que desviam a escolha.' }
    ],
    noExame: 'Para misrouting com descrições pobres, o primeiro passo é expandir as descriptions.',
    naDocumentacaoAtual: 'A documentação chama descriptions detalhadas de fator mais importante do desempenho, sugere ao menos 3 a 4 frases, oferece o campo input_examples e recomenda nomes com prefixo de serviço.',
    fontes: [
      { titulo: 'Define tools', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools', consultadoEm: '2026-12-21' },
      { titulo: 'Prompting best practices: tool use', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
