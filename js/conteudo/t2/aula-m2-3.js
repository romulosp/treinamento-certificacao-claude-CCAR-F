(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm2-3', trilha: 't2', tipo: 'estudo', taskStatement: '2.3',
    titulo: 'Distribuir ferramentas entre agentes e controlar tool_choice',
    resumo: 'Menos ferramentas por agente, acesso restrito ao papel, exceções pontuais e tool_choice quando a chamada precisa acontecer.',
    cenas: [
      { titulo: 'Dezoito ferramentas, escolhas piores', paragrafos: [
        'Dar tudo a todos parece flexível. Na prática cada ferramenta extra é mais uma opção a distinguir, e a seleção degrada: algo como 18 ferramentas contra 4 ou 5 por papel. E agente com ferramenta fora da especialidade a usa: o sintetizador resolve "só conferir" na web e vira um pesquisador ruim.'
      ], codigo: { linguagem: 'python', texto: `agents = {
  "pesquisa": AgentDefinition(description="Busca fontes", prompt="...",
                              tools=["WebSearch", "WebFetch"]),
  "sintese":  AgentDefinition(description="Consolida achados", prompt="...",
                              tools=["mcp__fatos__verify_fact"]),
}` } },
      { titulo: 'Trocar o genérico pelo restrito', paragrafos: [
        'fetch_url aceita qualquer endereço: o agente de documentos acaba navegando. load_document aceita apenas URLs do repositório documental e valida no servidor. A restrição vira garantia de código, não pedido no prompt.'
      ], codigo: { linguagem: 'python', texto: `def load_document(url: str) -> str:
    if not url.startswith("https://docs.empresa.com/"):
        raise ToolError("validation: só documentos de docs.empresa.com")
    return baixar(url)` } },
      { titulo: 'Exceção medida, não portas abertas', paragrafos: [
        'Se o sintetizador precisa conferir datas e nomes o tempo todo, cada ida e volta pelo coordenador custa latência. Dê a ele uma ferramenta estreita, verify_fact, para o caso frequente e simples. Investigações que exigem várias buscas continuam passando pelo coordenador. Se a necessidade for rara, não crie a exceção.'
      ] },
      { titulo: 'auto, any e forçado', paragrafos: [
        'auto: pode responder em texto. any: chama alguma ferramenta; útil quando uma resposta conversacional quebraria o fluxo. Forçado com {"type":"tool","name":"extract_metadata"}: garante o primeiro passo; depois volte a auto nos turnos seguintes, senão o agente fica preso chamando a mesma ferramenta.'
      ], codigo: { linguagem: 'python', texto: `r1 = client.messages.create(..., tools=T,
        tool_choice={"type": "tool", "name": "extract_metadata"})
# executa, anexa o tool_result
r2 = client.messages.create(..., tools=T, tool_choice={"type": "auto"})` } },
      { titulo: 'Atenção ao modelo que você usa', paragrafos: [
        'Vários modelos recentes rejeitam any e tool com erro 400. Neles, peça a ferramenta explicitamente na mensagem do usuário, use strict: true para os argumentos e verifique no código se o tool_use veio. Ordem obrigatória com consequência de negócio pede pré-requisito no código, qualquer que seja o tool_choice.'
      ] },
      { titulo: 'A lista de ferramentas de cada subagente', paragrafos: [
        'No Agent SDK, AgentDefinition descreve um subagente, e o campo tools lista o que ele pode usar. Se o campo for omitido, o subagente herda as ferramentas disponíveis, inclusive as que alteram coisas. No Claude Code, Read, Grep e Glob servem para ler arquivos, buscar no conteúdo e localizar arquivos por nome. Edit e Write alteram arquivos, e Bash executa comandos.',
        'A lista segue o papel: quem analisa recebe leitura, e sem ferramenta nenhuma não há como examinar o código. Conferir o resultado depois, ou pedir contenção no prompt, não retira a capacidade. Restrinja o agente que não precisa dela, sem tirá-la de quem precisa.',
        'A capacidade sobrando é um risco de segurança. Na injeção de prompt, um texto malicioso dentro do material lido, como a descrição de um pedido de mudança, tenta passar por instrução. Se o agente só pode ler e comentar, ele não consegue executar o que o texto manda. Exigir justificativa ou filtrar palavras é frágil.'
      ] },
      { titulo: 'O que não melhora a escolha', paragrafos: [
        'Cada definição de ferramenta ocupa contexto e concorre na escolha, mesmo que nunca seja usada. O protocolo MCP não fixa um máximo de ferramentas: o limite é prático. Repetir descrições no prompt, listar o que evitar, mudar só o nome de uma ferramenta, fundir várias em uma só com um parâmetro de ação em texto livre ou filtrar o resultado no final não reduz a complexidade nem impõe restrição.',
        'A ordem em que as ferramentas são listadas não obriga nenhuma chamada. Com tool_choice none, o modelo não pode chamar ferramentas. Temperatura, que regula a variação das respostas, e max_tokens, que corta a saída no tamanho máximo, também não obrigam uma chamada. Com any, a escolha entre as ferramentas continua sendo do modelo. Forçar um nome fixo para todos os casos aplica o mesmo formato a documentos de tipos diferentes.',
        'Onde o forçado não é aceito, repetir a mesma requisição devolve o mesmo erro, e um pedido no texto não dispensa a verificação no código. O schema da ferramenta é o contrato dos argumentos e deve ser mantido.'
      ] }
    ],
    cobertura: { K1: [1], K2: [1], K3: [1, 3], K4: [4], S1: [1], S2: [2], S3: [3], S4: [4], S5: [4] },
    armadilhas: [
      'Dar acesso total "para evitar round-trips".',
      'Deixar tool_choice forçado em todos os turnos.',
      'Confiar no prompt para limitar o que uma ferramenta genérica pode acessar.',
      'Usar any quando só uma ferramenta específica serve.'
    ],
    cartoes: [
      { pergunta: 'Efeito de ferramentas demais?', resposta: 'Seleção menos confiável pela complexidade de decisão.' },
      { pergunta: 'Quando dar ferramenta de outro papel?', resposta: 'Quando a necessidade é frequente, e com escopo estreito.' },
      { pergunta: 'any garante o quê?', resposta: 'Que alguma ferramenta será chamada, não qual.' },
      { pergunta: 'Como garantir extract_metadata primeiro?', resposta: 'Forçar no primeiro turno e seguir o resto em turnos posteriores.' }
    ],
    naDocumentacaoAtual: 'Claude Fable 5.1 e 5.2, Mythos 5.1 e 5.2, Opus 5.5 e 5.6 e Sonnet 5.5 e 5.6 retornam 400 para tool_choice any e tool. Há também a opção none. No exame, valem auto, any e forçado.',
    fontes: [
      { titulo: 'Claude Agent SDK: Subagents', url: 'https://code.claude.com/docs/en/agent-sdk/subagents', consultadoEm: '2026-12-22' },
      { titulo: 'Claude Code: Security', url: 'https://code.claude.com/docs/en/security', consultadoEm: '2026-12-22' },
      { titulo: 'Model Context Protocol: Tools', url: 'https://modelcontextprotocol.io/specification/2025-06-18/server/tools', consultadoEm: '2026-12-22' },
      { titulo: 'Define tools (tool_choice)', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools', consultadoEm: '2026-12-21' },
      { titulo: 'Claude Code: Tools reference', url: 'https://code.claude.com/docs/en/tools-reference', consultadoEm: '2026-12-21' },
      { titulo: 'Prompting best practices: subagent orchestration', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
