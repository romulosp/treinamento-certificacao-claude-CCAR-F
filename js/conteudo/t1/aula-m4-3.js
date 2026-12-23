(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm4-3', trilha: 't1', tipo: 'estudo', taskStatement: '4.3',
    titulo: 'Saída estruturada com tool use e JSON Schema',
    resumo: 'Como obter dados em formato previsível, escolher tool_choice e desenhar um schema que não force o modelo a inventar.',
    cenas: [
      { titulo: 'O parser quebrou de novo', paragrafos: [
        'Pedir "responda em JSON" funciona quase sempre, e o "quase" derruba o pipeline: vírgula sobrando, texto antes da chave, campo ausente. A abordagem que o exame trata como mais confiável é tool use: você define uma ferramenta cujo input_schema é o formato desejado e lê os dados em tool_use.input. A ferramenta não precisa executar nada.',
        'Para a garantia de schema, ligue strict: true na definição (com additionalProperties: false), em modelos que a suportam.'
      ], codigo: { linguagem: 'python', texto: `tools = [{
  "name": "registrar_fatura",
  "description": "Registra os campos extraídos de uma fatura.",
  "strict": True,
  "input_schema": {
    "type": "object",
    "properties": {
      "numero": {"type": "string"},
      "vencimento": {"type": ["string", "null"], "description": "AAAA-MM-DD ou null"}
    },
    "required": ["numero", "vencimento"],
    "additionalProperties": False
  }
}]
# dados = next(b.input for b in resp.content if b.type == "tool_use")` } },
      { titulo: 'tool_choice: auto, any ou forçado', paragrafos: [
        'auto: o modelo decide, e pode responder em texto. any: tem de chamar alguma ferramenta, escolhendo qual; é o que serve quando há um schema por tipo de documento e o tipo é desconhecido. Forçado ({"type": "tool", "name": "..."}): chama aquela ferramenta; serve para garantir que extract_metadata rode antes dos enriquecimentos, que seguem em turnos posteriores.',
        'Forçar quando há vários tipos de documento é erro: você escolhe pelo modelo uma ferramenta que pode não se aplicar. auto é erro quando o código depende de sempre haver um tool_use.'
      ], codigo: { linguagem: 'json', texto: `{ "tool_choice": { "type": "any" } }
{ "tool_choice": { "type": "tool", "name": "extract_metadata" } }` } },
      { titulo: 'Sintaxe garantida não é conteúdo certo', paragrafos: [
        'O schema elimina erros de sintaxe e de forma. Não elimina erros semânticos: itens cuja soma não fecha com o total, data de emissão gravada em vencimento, valor no campo errado. Isso exige validação em código (próximo módulo).',
        'Fontes também chegam sujas: "R$ 1.234,50", "1234.5 BRL", "3 de março". O schema define o tipo; as regras de normalização vão no prompt ou na description do campo (moeda como número com ponto decimal, datas em ISO 8601, unidade em campo separado).'
      ], codigo: { linguagem: 'text', texto: `Normalize: datas em AAAA-MM-DD; valores como número com ponto decimal,
sem símbolo; moeda em campo próprio (ISO 4217). Se a data estiver
ambígua (ex.: 03/04 sem contexto), devolva null e marque "unclear".` } },
      { titulo: 'O schema que induz à invenção', paragrafos: [
        'Campo obrigatório e não anulável para um dado que nem todo documento tem é um convite à fabricação: o modelo precisa escrever algo. Torne-o anulável (ou opcional) e diga quando usar null. Para categorias, inclua "unclear" para o caso ambíguo e "other" acompanhado de um campo de detalhe, para que o conjunto cresça sem forçar encaixe.',
        'Prefira required com tipo ["string","null"] quando quiser distinguir "não existe" de "esqueci de preencher". Há limites de complexidade em modo strict, então não transforme tudo em opcional.'
      ], codigo: { linguagem: 'json', texto: `"categoria": { "type": "string",
  "enum": ["hardware", "software", "servico", "unclear", "other"] },
"categoria_detalhe": { "type": ["string", "null"] },
"desconto": { "type": ["number", "null"] }` } },
      { titulo: 'O que mudou na API', paragrafos: [
        'Hoje existe também structured outputs: output_config.format com um JSON schema molda a resposta textual sem precisar de ferramenta. E alguns modelos recentes rejeitam tool_choice any e tool com erro 400; neles usa-se auto com pedido explícito no turno do usuário, strict tool use ou structured outputs, sempre verificando stop_reason e a presença do tool_use.',
        'No exame, responda com o modelo mental de tool use e tool_choice. Em projeto real, confira o suporte do modelo que você usa.'
      ], codigo: { linguagem: 'python', texto: `resp = client.messages.create(
  model=MODELO, max_tokens=1024, messages=msgs,
  output_config={"format": {"type": "json_schema", "schema": SCHEMA}})
if resp.stop_reason != "end_turn":
    tratar_falha(resp)   # recusa, max_tokens etc.` } },
      { titulo: 'O que o schema controla e o que não controla', paragrafos: [
        'Um schema declara nomes, tipos e quais campos são obrigatórios. Um enum é uma lista fechada de valores aceitos, útil quando outro programa decide algo a partir do texto, como aprovar ou bloquear. Sem enum, o mesmo veredito pode chegar escrito de várias maneiras, e normalizar variações no seu script nunca termina.',
        'No modo estrito, restrições numéricas como minimum e maximum não são aceitas e causam erro. Já minLength e maxLength são aceitos, mas não são aplicados. O schema também não expressa contas entre campos: nem o modo estrito nem a escolha da ferramenta somam itens ou conferem se o valor foi para o campo certo. Aumentar max_tokens, o teto de tamanho da resposta, não corrige conteúdo.',
        'A ordem dos campos importa. Nos modelos até o Claude 5.5, o modelo escreve as propriedades na ordem em que o schema as lista e não volta a um campo opcional que pulou, então um valor presente no documento pode se perder. A saída é marcar o campo como obrigatório e aceitar null, ou deixar os opcionais depois dos obrigatórios. Em modelos posteriores, a documentação avisa que um opcional ainda pode ser omitido e que obrigatório e anulável continua sendo a escolha segura.',
        'Campo obrigatório com tipo texto, um valor mínimo ou um valor padrão obrigam a escrever algo mesmo sem informação. Tornar opcional e depois descartar o registro incompleto perde dados. Um enum com duzentas categorias ainda deixa lacunas e dificulta a escolha, texto livre perde a padronização, e um sim ou não joga fora a informação sobre qual era a categoria.'
      ] },
      { titulo: 'Atalhos frágeis e opções de tool_choice', paragrafos: [
        'Além de auto, any e ferramenta forçada, existe none, que impede o modelo de usar qualquer ferramenta. A ordem das ferramentas na lista não define qual será chamada, e forçar a mesma ferramenta em todos os turnos impede o fluxo de avançar para as etapas seguintes. Melhorar ou retirar a description muda a escolha, mas não garante a chamada.',
        'Pedir JSON em texto e consertar com expressões regulares, que são padrões de busca em texto, pedir XML, que é outro formato de texto com marcações, ou repetir a chamada até o programa conseguir ler a resposta mantém a saída livre. Declarar valores como texto para o banco de dados interpretar depois só empurra a ambiguidade adiante.',
        'Um recurso antigo para forçar o começo da resposta era o prefill: escrever você mesmo o início da mensagem do assistente, como uma chave aberta, para o modelo continuar. Os modelos posteriores ao Claude 4.5 rejeitam isso com erro 400. O erro 400 para uma opção que o modelo não aceita também se repete em toda nova tentativa, até o pedido mudar.'
      ] }
    ],
    cobertura: { K1: [1], K2: [2], K3: [3], K4: [4], S1: [1], S2: [2], S3: [2], S4: [4], S5: [4], S6: [3] },
    armadilhas: [
      'Concluir que JSON válido significa dados corretos.',
      'Marcar como obrigatório e não anulável um campo que a fonte pode não ter.',
      'Usar tool_choice auto e assumir que sempre virá um tool_use.',
      'Forçar uma ferramenta específica quando o tipo do documento é desconhecido.',
      'Enum fechado sem "other" ou "unclear".'
    ],
    cartoes: [
      { pergunta: 'Diferença entre any e forçado?', resposta: 'any obriga a chamar alguma ferramenta; forçado obriga a chamar a ferramenta nomeada.' },
      { pergunta: 'O que o schema não impede?', resposta: 'Erros semânticos, como somas que não fecham ou valor em campo errado.' },
      { pergunta: 'Como evitar valor inventado?', resposta: 'Campo anulável ou opcional, com instrução de quando usar null.' },
      { pergunta: 'Para que serve "other" com detalhe?', resposta: 'Categorizar o imprevisto sem forçar encaixe e sem perder a informação.' },
      { pergunta: 'Onde vão as regras de normalização?', resposta: 'No prompt ou nas descriptions, ao lado do schema.' }
    ],
    noExame: 'Tool use com JSON schema é a resposta para erro de sintaxe; validação semântica é a resposta para soma ou campo errado.',
    naDocumentacaoAtual: 'Existem structured outputs (output_config.format) e strict tool use. Em Claude Fable 5.1 e 5.2, Mythos 5.1 e 5.2, Opus 5.5 e 5.6 e Sonnet 5.5 e 5.6, tool_choice any ou tool retorna erro 400; em outros modelos, forçar não combina com extended thinking manual. Em modelos posteriores ao Claude 5.5, a saída pode não casar com o schema (stop_reason schema_enforcement_failed).',
    fontes: [
      { titulo: 'Define tools (forcing tool use)', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools', consultadoEm: '2026-12-21' },
      { titulo: 'Strict tool use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use', consultadoEm: '2026-12-21' },
      { titulo: 'Structured outputs', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs', consultadoEm: '2026-12-21' },
      { titulo: 'Structured outputs schema rules', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules', consultadoEm: '2026-12-21' },
      { titulo: 'Using the Messages API: prefill', url: 'https://platform.claude.com/docs/en/build-with-claude/working-with-messages', consultadoEm: '2026-12-22' },
      { titulo: 'Structured outputs on later models', url: 'https://platform.claude.com/docs/en/build-with-claude/structured-outputs/later-models', consultadoEm: '2026-12-22' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
