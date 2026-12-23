(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m5-4",
  "trilha": "t4",
  "tipo": "estudo",
  "taskStatement": "5.4",
  "titulo": "Contexto na exploração de codebases grandes",
  "resumo": "Como explorar um repositório enorme sem que a sessão principal se perca no próprio volume.",
  "cenas": [
    {
      "titulo": "Sinais de degradação",
      "paragrafos": [
        "Em sessões longas de exploração o modelo começa a se contradizer e a falar de \"o padrão típico nesse tipo de projeto\" em vez da classe que ele mesmo leu uma hora antes. É o sinal de que os achados concretos se diluíram ou foram resumidos.",
        "Não insista perguntando de novo: externalize os achados, reduza o contexto e reinjete o que importa."
      ]
    },
    {
      "titulo": "Delegue o que é verboso",
      "paragrafos": [
        "Buscas como \"liste todos os testes que tocam pagamento\" ou \"rastreie o fluxo de estorno\" geram dezenas de leituras. Mande um subagente: ele gasta o contexto dele e devolve um resumo. A conversa principal fica com o desenho geral e as decisões.",
        "O Claude Code traz o subagente Explore, somente leitura, para isso. Entre fases, resuma o que foi descoberto e coloque o resumo no prompt dos próximos subagentes: eles não herdam a sua conversa.",
        "O Explore é embutido: já vem pronto, e o time não precisa criar arquivo nenhum para usá-lo. A pasta .claude/agents serve para definir subagentes próprios. Como é somente leitura, ele não edita arquivos, e como tem janela de contexto própria, a saída das buscas não ocupa a conversa principal. Delegar compensa quando a tarefa gera muita saída; uma consulta trivial, uma pequena edição em arquivo já aberto ou uma decisão tomada junto com o usuário ficam na conversa principal."
      ],
      "codigo": {
        "linguagem": "text",
        "texto": "Use um subagente para mapear quem chama PaymentGateway.refund.\nContexto já confirmado: o módulo legado está em billing/v1 e não usa a fila.\nDevolva: arquivo:linha, condição de chamada e testes existentes."
      }
    },
    {
      "titulo": "Scratchpad: a memória que sobrevive",
      "paragrafos": [
        "Peça ao agente que registre achados em um arquivo (notas de investigação) e consulte esse arquivo antes de responder perguntas posteriores. O arquivo não sofre compaction nem se perde no /clear.",
        "Escreva fatos com endereço (arquivo, classe, linha), decisões e perguntas em aberto. Nota vaga não ajuda; nota desatualizada atrapalha, então corrija quando o código mudar."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "# notas/estorno.md\n- Entrada: api/refunds.py:41 (RefundController.create)\n- Regra de teto: domain/refund_policy.py:RefundPolicy.limit\n- Em aberto: o job reconcile.py chama o gateway direto?"
      }
    },
    {
      "titulo": "/compact e companhia",
      "paragrafos": [
        "/compact substitui o histórico por um resumo estruturado; você pode orientar o foco. Use antes de começar uma fase nova, quando o contexto está cheio de saída de descoberta. /clear zera e serve para trocar de assunto. /context mostra o que ocupa espaço.",
        "CLAUDE.md da raiz e regras sem paths são recarregados após a compaction. Regras com paths e CLAUDE.md de subdiretório só voltam quando um arquivo correspondente for tocado de novo. Detalhe que só existe na conversa pode se perder no resumo: ponha no scratchpad antes.",
        "Uma regra com paths é um arquivo de instruções na pasta .claude/rules que declara, no cabeçalho, para quais caminhos vale. Ela entra no contexto quando o Claude lê ou edita um arquivo que corresponde a esses caminhos. A compaction resume a conversa, mas não apaga nem altera arquivos do disco, então a regra volta a ser carregada no próximo acesso a um arquivo correspondente, sem abrir outra sessão.",
        "Dois comandos costumam ser confundidos com o /compact, e nenhum deles reduz o histórico. O /memory lista e abre os arquivos de memória, como o CLAUDE.md, para você editar. O /init analisa o projeto e gera um CLAUDE.md inicial."
      ],
      "codigo": {
        "linguagem": "text",
        "texto": "/context\n/compact preserve o mapa do fluxo de estorno e as perguntas em aberto"
      }
    },
    {
      "titulo": "Recuperação após queda",
      "paragrafos": [
        "Em um orquestrador próprio, cada agente exporta o estado (concluído, parcial, pendente, achados) para um local conhecido. O coordenador lê um manifesto ao retomar e injeta nos prompts só o que cada agente precisa.",
        "Retomar a sessão (--resume) reaproveita a conversa; o manifesto funciona mesmo quando a conversa não existe mais ou ficou velha, e é legível por humanos."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{ \"run\": \"2026-12-20-a\",\n  \"agents\": [\n    { \"id\": \"mapear-apis\", \"status\": \"done\", \"state\": \"state/apis.json\" },\n    { \"id\": \"rastrear-jobs\", \"status\": \"partial\", \"state\": \"state/jobs.json\", \"next\": \"jobs/nightly\" }\n  ] }"
      }
    }
  ],
  "cobertura": {
    "K1": [
      1
    ],
    "K2": [
      3
    ],
    "K3": [
      2
    ],
    "K4": [
      5
    ],
    "S1": [
      2
    ],
    "S2": [
      3
    ],
    "S3": [
      2
    ],
    "S4": [
      5
    ],
    "S5": [
      4
    ]
  },
  "armadilhas": [
    "Ler o repositório inteiro na conversa principal para ter certeza.",
    "Lançar subagentes da fase 2 sem contar a eles o que a fase 1 descobriu.",
    "Confiar que o resumo de compaction guarda cada nome de classe.",
    "Guardar estado só na memória da conversa em execuções que podem cair."
  ],
  "cartoes": [
    {
      "pergunta": "Sintoma típico de degradação de contexto?",
      "resposta": "Respostas inconsistentes e referência a padrões genéricos em vez do que foi lido."
    },
    {
      "pergunta": "Para que serve um scratchpad?",
      "resposta": "Persistir achados fora do contexto e consultá-los depois."
    },
    {
      "pergunta": "/compact x /clear?",
      "resposta": "/compact resume o histórico e continua; /clear começa do zero."
    },
    {
      "pergunta": "O que é um manifesto de recuperação?",
      "resposta": "Índice do estado exportado por cada agente, lido pelo coordenador ao retomar."
    },
    {
      "pergunta": "Subagente herda a conversa?",
      "resposta": "Não; passe o resumo no prompt."
    }
  ],
  "naDocumentacaoAtual": "As versões atuais compactam automaticamente e várias têm janela de 1M de tokens; o exame continua cobrando /compact, scratchpad e delegação. O Explore herda o modelo conforme o provedor e não carrega o CLAUDE.md ao iniciar.",
  "fontes": [
    {
      "titulo": "Claude Code Docs: Explore the context window",
      "url": "https://code.claude.com/docs/en/context-window",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: How Claude remembers your project",
      "url": "https://code.claude.com/docs/en/memory",
      "consultadoEm": "2026-12-22"
    },
    {
      "titulo": "Claude Code Docs: Subagents",
      "url": "https://code.claude.com/docs/en/sub-agents",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Anthropic Engineering: Effective context engineering for AI agents",
      "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Anthropic Engineering: How we built our multi-agent research system",
      "url": "https://www.anthropic.com/engineering/multi-agent-research-system",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
