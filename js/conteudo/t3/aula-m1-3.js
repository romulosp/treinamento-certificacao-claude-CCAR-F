(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm1-3',
    trilha: 't3',
    tipo: 'estudo',
    taskStatement: '1.3',
    titulo: 'Invocar subagentes: Task, AgentDefinition, contexto e fork',
    resumo: 'Configuração da delegação no Agent SDK, passagem explícita de contexto, paralelismo e ramificação de sessão.',
    cenas: [
      {
        titulo: 'A ferramenta de delegação',
        paragrafos: [
          'Para o coordenador criar subagentes, a ferramenta de delegação precisa estar liberada em allowedTools. No guia ela se chama Task; nas versões atuais, Agent.',
          'Atenção ao significado de allowedTools: é uma lista de aprovação automática, não uma lista do que existe. Para tirar uma ferramenta do alcance do modelo, use disallowedTools ou restrinja tools.',
          'permissionMode define o que acontece com uma chamada que não foi pré-aprovada. No modo "dontAsk" nada é perguntado: o que pediria confirmação é negado. A ferramenta de delegação é a que vai na lista de pré-aprovação; o nome de cada subagente não entra ali, porque o tipo escolhido é um parâmetro da própria chamada de delegação. Criar um subagente também não passa pelo Bash nem pelo Read. Na documentação atual, a delegação roda sem pedir permissão mesmo sem estar na lista, mas no exame a resposta esperada é incluir Task em allowedTools.'
        ],
        codigo: {
          linguagem: 'python',
          texto: `options = ClaudeAgentOptions(
    allowed_tools=["Read", "Grep", "Glob", "Task"],  # "Agent" nas versões atuais
    agents={
        "analista-docs": AgentDefinition(
            description="Extrai afirmações e fontes de documentos",
            prompt="Devolva achados com claim, trecho, fonte e data.",
            tools=["Read", "Grep", "Glob"],
        )
    },
)`
        }
      },
      {
        titulo: 'AgentDefinition',
        paragrafos: [
          'description diz ao modelo quando usar o subagente (escreva como descrição de ferramenta); prompt é o system prompt dele; tools restringe o que pode usar (se omitido, herda as disponíveis); há ainda model, maxTurns e outros campos.',
          'Um analista somente leitura não precisa de Write nem de Bash. Menos ferramentas reduz erro de escolha e raio de dano.'
        ]
      },
      {
        titulo: 'Contexto explícito e completo',
        paragrafos: [
          'Não há memória compartilhada entre invocações nem herança do histórico. Ao pedir a síntese, inclua no prompt os achados da busca e da análise, e não apenas "use o que já foi encontrado".',
          'Separe conteúdo de metadados em formato estruturado, para a atribuição sobreviver até o relatório.',
          'Dar nome a uma sessão, escrever na description que o agente se lembra de tudo ou aumentar o max_tokens não transfere informação entre agentes. Em parágrafo corrido, ou em uma lista de endereços no fim do relatório, perde-se a ligação entre cada afirmação e sua origem. E passar o pertinente não é despejar tudo: erros observados, caminhos suspeitos, hipóteses descartadas e o formato esperado ajudam; a transcrição inteira das conversas anteriores só consome contexto.'
        ],
        codigo: {
          linguagem: 'json',
          texto: `{
  "claim": "A latência caiu 18% após o cache",
  "evidencia": "trecho literal curto",
  "fonte": {"tipo": "relatorio", "nome": "perf-q3.pdf", "pagina": 7},
  "data": "2026-09"
}`
        }
      },
      {
        titulo: 'Paralelismo',
        paragrafos: [
          'Subtarefas independentes devem ser pedidas em várias chamadas de delegação na mesma resposta do coordenador. O tempo total tende ao do mais lento. Pedir uma por turno serializa sem necessidade.',
          'Não paralelize quando uma subtarefa depende do resultado de outra, nem quando agentes vão editar os mesmos arquivos.'
        ]
      },
      {
        titulo: 'Prompts por objetivo',
        paragrafos: [
          'Dê ao subagente objetivo, escopo, critérios de qualidade, formato de retorno e o que já se sabe. Um roteiro passo a passo impede que ele se adapte quando a primeira estratégia falha. Passos rígidos só fazem sentido onde a ordem é obrigatória, e aí o melhor é impor por código.'
        ]
      },
      {
        titulo: 'Explorar abordagens a partir de uma base comum',
        paragrafos: [
          'Quando você já fez uma análise cara e quer testar duas direções, ramifique a sessão: cada ramo parte do mesmo histórico e evolui sem contaminar o outro. No Agent SDK usa-se resume com fork_session; na CLI, --resume com --fork-session.',
          'O fork ramifica a conversa, não os arquivos: edições de um ramo aparecem para o outro se usarem o mesmo diretório.',
          'Compactar é outra coisa: troca o histórico antigo por um resumo dentro da mesma sessão. Serve para liberar contexto, não para separar duas abordagens, e não garante que a primeira deixe de influenciar a segunda.'
        ],
        codigo: { linguagem: 'python', texto: 'options = ClaudeAgentOptions(resume=sessao_da_analise, fork_session=True)' }
      }
    ],
    cobertura: { K1: [1], K2: [3], K3: [2], K4: [6], S1: [3], S2: [3], S3: [4], S4: [5] },
    armadilhas: [
      'Achar que allowedTools impede o uso das ferramentas não listadas.',
      'Delegar com "continue a análise" sem anexar os achados.',
      'Misturar texto e fontes em um bloco corrido e perder a atribuição.',
      'Pedir delegações independentes uma por turno.'
    ],
    cartoes: [
      { pergunta: 'O que o coordenador precisa em allowedTools?', resposta: 'A ferramenta de delegação: Task no exame, Agent hoje.' },
      { pergunta: 'Campos centrais de AgentDefinition?', resposta: 'description, prompt e tools (restrição).' },
      { pergunta: 'Como paralelizar subagentes?', resposta: 'Várias chamadas de delegação na mesma resposta.' },
      { pergunta: 'Para que serve fork_session?', resposta: 'Criar um ramo independente a partir de uma análise compartilhada.' }
    ],
    noExame: 'A ferramenta se chama Task e allowedTools precisa incluir "Task".',
    naDocumentacaoAtual: 'Desde a versão 2.1.63 do Claude Code, Task foi renomeada para Agent (blocos tool_use usam "Agent"; a lista de ferramentas do init ainda mostra "Task"). Ferramentas como Agent não pedem permissão no modo padrão, e allowed_tools apenas pré-aprova.',
    fontes: [
      { titulo: 'Agent SDK: subagents', url: 'https://code.claude.com/docs/en/agent-sdk/subagents', consultadoEm: '2026-12-21' },
      { titulo: 'Agent SDK: permissions', url: 'https://code.claude.com/docs/en/agent-sdk/permissions', consultadoEm: '2026-12-21' },
      { titulo: 'Agent SDK: sessions', url: 'https://code.claude.com/docs/en/agent-sdk/sessions', consultadoEm: '2026-12-21' },
      { titulo: 'Claude Code: manage sessions', url: 'https://code.claude.com/docs/en/sessions', consultadoEm: '2026-12-22' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
