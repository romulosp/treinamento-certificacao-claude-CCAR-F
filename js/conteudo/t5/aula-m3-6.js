(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m3-6",
  "trilha": "t5",
  "tipo": "estudo",
  "taskStatement": "3.6",
  "titulo": "Claude Code em CI/CD",
  "resumo": "Rodar sem ninguém no teclado, com saída que máquina entende, custo limitado e revisão que o time respeita.",
  "cenas": [
    {
      "titulo": "Modo não interativo",
      "paragrafos": [
        "-p (ou --print) executa o prompt, imprime o resultado e encerra. Sem ele, o job espera uma entrada que nunca chega. Ferramentas que pediriam permissão são negadas sem alguém para aprovar, então libere o necessário com --allowedTools."
      ],
      "codigo": {
        "linguagem": "bash",
        "texto": "git diff origin/main | claude -p \"Revise este diff; reporte apenas bugs e riscos de segurança\" \\\n  --allowedTools \"Read,Grep,Glob\""
      }
    },
    {
      "titulo": "Saída estruturada",
      "paragrafos": [
        "--output-format json devolve um envelope com o resultado, o id da sessão e o custo. Com --json-schema, a saída validada vem no campo structured_output, pronta para um script publicar comentários inline. Cheque is_error e a presença do campo antes de usar."
      ],
      "codigo": {
        "linguagem": "bash",
        "texto": "claude -p \"Revise o diff\" --output-format json \\\n  --json-schema \"$(cat findings.schema.json)\" | jq '.structured_output'\n# findings: [{ \"file\": \"...\", \"line\": 42, \"severity\": \"high\", \"issue\": \"...\", \"fix\": \"...\" }]"
      }
    },
    {
      "titulo": "Limites de turnos e gasto",
      "paragrafos": [
        "--max-turns limita os turnos agênticos e --max-budget-usd para a execução quando o gasto estimado atinge o teto. Valem para print mode. São o freio do próprio Claude Code; o timeout do job continua sendo outra camada.",
        "O teto é baseado em estimativa e pode ser ultrapassado um pouco, então deixe folga."
      ],
      "codigo": {
        "linguagem": "bash",
        "texto": "claude -p \"Gere testes para src/pricing\" --max-turns 15 --max-budget-usd 2.00"
      }
    },
    {
      "titulo": "System prompt: substituir ou estender",
      "paragrafos": [
        "--append-system-prompt acrescenta instruções e mantém o comportamento padrão de agente de código. --system-prompt troca o prompt inteiro: use só se você quer de fato assumir tudo, inclusive orientações de uso de ferramentas que o padrão traz."
      ]
    },
    {
      "titulo": "CLAUDE.md, fixtures e testes existentes",
      "paragrafos": [
        "O Claude invocado no CI lê o CLAUDE.md do projeto. Documente ali o padrão de testes, o que é um teste de valor, as fixtures disponíveis e os critérios de review. Sem isso, saem testes triviais que recriam dados de apoio.",
        "Para geração de testes, coloque os arquivos de teste atuais no contexto e peça só cenários não cobertos. Atenção: --bare pula a descoberta do CLAUDE.md; se usar, passe o contexto por flags."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "## Testes\n- Use as fixtures de tests/fixtures/ (ex.: make_order).\n- Valem: regras de preço, limites, erros. Não testar getters."
      }
    },
    {
      "titulo": "Quem revisa não é quem escreveu",
      "paragrafos": [
        "A sessão que gerou o código carrega as justificativas das próprias escolhas e tende a confirmá-las. Rode a revisão numa instância nova, que só vê o diff e os critérios.",
        "Ao reexecutar após novos commits, inclua os achados anteriores e peça só o que é novo ou continua sem solução, para não duplicar comentários."
      ],
      "codigo": {
        "linguagem": "bash",
        "texto": "claude -p \"Achados anteriores em prior.json. Reporte apenas problemas novos ou ainda abertos.\" \\\n  --output-format json < diff.patch"
      }
    },
    {
      "titulo": "REVIEW.md",
      "paragrafos": [
        "REVIEW.md na raiz traz instruções que valem só para code review: o que é severo, o que ignorar (arquivos gerados, o que o linter já cobre), teto de nits, checagens obrigatórias. CLAUDE.md continua sendo o contexto geral.",
        "No Code Review gerenciado, o arquivo é lido do branch base ou padrão, nunca das mudanças do próprio PR."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "# Review instructions\nImportant: só o que quebra comportamento ou vaza dados.\nNo máximo 5 nits. Ignore src/gen/."
      }
    },
    {
      "titulo": "Flags que parecem resolver e não resolvem",
      "paragrafos": [
        "O --output-format aceita text, que é o padrão e devolve texto livre, json, com o envelope de resultado e metadados, e stream-json, com eventos em sequência. Só mudar o formato não limita gasto nem muda o que o modelo sabe. O --verbose mostra o registro detalhado de cada turno: é para depurar, não um contrato para script.",
        "Um código de saída zero não garante que os campos pedidos vieram, e o campo result é a resposta em texto, não o dado validado pelo schema. Pedir no prompt um formato, economia ou pressa é só um pedido.",
        "O --permission-mode escolhe como as ações são aprovadas, sem acrescentar instruções. Ignorar todas as permissões, com --dangerously-skip-permissions, libera muito mais do que um job precisa: prefira liberar apenas o comando necessário em --allowedTools. Reduzir turnos não concede permissão, e tirar o -p faz o job esperar por alguém."
      ]
    },
    {
      "titulo": "Contexto e revisão no pipeline",
      "paragrafos": [
        "O executor do pipeline, o runner, não tem os arquivos da sua pasta de usuário. Nome de job ou documento em wiki sem referência no repositório também não chegam ao modelo. Instruções de revisão compartilhadas não ficam no settings.json pessoal de um mantenedor, e o .mcp.json só configura servidores de ferramentas externas. Proibir no CLAUDE.md a leitura de arquivos afetaria todas as tarefas, não só a revisão.",
        "Revisar na mesma sessão que gerou o código, mesmo pedindo postura crítica, repetindo a revisão ou aumentando o raciocínio estendido, que é o modelo pensar mais antes de responder, mantém as mesmas premissas.",
        "Ao reexecutar em um pull request, informar os achados anteriores evita repetição. Olhar apenas o último commit pode perder efeitos sobre o conjunto, apagar comentários destrói a discussão, e revisar só no primeiro envio deixa o resto sem revisão.",
        "Na geração de testes, o modelo só evita duplicar o que ele consegue ver. Mais turnos ou um pedido de criatividade não mostram o que já está coberto."
      ]
    }
  ],
  "cobertura": {
    "K1": [
      1
    ],
    "K2": [
      2
    ],
    "K3": [
      5
    ],
    "K4": [
      6
    ],
    "K5": [
      3
    ],
    "K6": [
      4
    ],
    "K7": [
      7
    ],
    "S1": [
      1
    ],
    "S2": [
      2
    ],
    "S3": [
      6
    ],
    "S4": [
      5
    ],
    "S5": [
      5
    ],
    "S6": [
      3
    ],
    "S7": [
      7
    ]
  },
  "armadilhas": [
    "Rodar claude sem -p no pipeline.",
    "Fazer parse de texto livre com regex em vez de usar --json-schema.",
    "Revisar o código na mesma sessão que o gerou.",
    "Usar --system-prompt para acrescentar uma regra e perder o prompt padrão."
  ],
  "cartoes": [
    {
      "pergunta": "Flag de modo não interativo?",
      "resposta": "-p ou --print."
    },
    {
      "pergunta": "Como obter JSON validado?",
      "resposta": "--output-format json com --json-schema; ler structured_output."
    },
    {
      "pergunta": "Como limitar a execução?",
      "resposta": "--max-turns e --max-budget-usd."
    },
    {
      "pergunta": "--system-prompt x --append-system-prompt?",
      "resposta": "Substitui x acrescenta ao prompt padrão."
    },
    {
      "pergunta": "Onde ficam instruções só de review?",
      "resposta": "REVIEW.md."
    }
  ],
  "noExame": "Associe cada sintoma à flag: trava = -p; parsing frágil = json + schema; loop caro = limites; comentários repetidos = achados anteriores no contexto; ruído = REVIEW.md.",
  "naDocumentacaoAtual": "Rodando sem --bare, claude -p carrega CLAUDE.md, hooks e servidores MCP do diretório sem diálogo de confiança; a documentação indica --bare para scripts e avisa que ele deverá virar padrão do -p.",
  "fontes": [
    {
      "titulo": "Claude Code Docs: Permission modes",
      "url": "https://code.claude.com/docs/en/permission-modes",
      "consultadoEm": "2026-12-22"
    },
    {
      "titulo": "Claude Code Docs: Run Claude Code programmatically",
      "url": "https://code.claude.com/docs/en/headless",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: CLI reference",
      "url": "https://code.claude.com/docs/en/cli-reference",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: Code Review",
      "url": "https://code.claude.com/docs/en/code-review",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: Customize Code Review",
      "url": "https://code.claude.com/docs/en/code-review-customize",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: Best practices",
      "url": "https://code.claude.com/docs/en/best-practices",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
