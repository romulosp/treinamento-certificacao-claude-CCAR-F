(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m3-1",
  "trilha": "t5",
  "tipo": "estudo",
  "taskStatement": "3.1",
  "titulo": "CLAUDE.md: hierarquia e organização",
  "resumo": "Onde cada instrução deve morar, como modularizar e quando instrução não basta e é preciso enforcement.",
  "cenas": [
    {
      "titulo": "Três níveis que o exame cobra",
      "paragrafos": [
        "Usuário: ~/.claude/CLAUDE.md, vale para você em todos os projetos e não vai para o git. Projeto: CLAUDE.md na raiz ou .claude/CLAUDE.md, versionado e recebido por todo o time. Diretório: CLAUDE.md em subpasta, carregado quando o Claude trabalha com arquivos dali.",
        "Os arquivos se somam, não se substituem. Há ainda o CLAUDE.local.md (pessoal no projeto, no .gitignore) e o CLAUDE.md gerenciado pela organização. Se duas instruções se contradizem, o modelo pode seguir qualquer uma."
      ],
      "codigo": {
        "linguagem": "text",
        "texto": "~/.claude/CLAUDE.md          # só você\nrepo/CLAUDE.md               # time (git)\nrepo/billing/CLAUDE.md       # ao mexer em billing/"
      }
    },
    {
      "titulo": "O novato que não recebe a regra",
      "paragrafos": [
        "Sintoma clássico: o Claude de um dev segue a convenção e o do colega recém-chegado não. Quase sempre a regra está no arquivo de usuário de quem a escreveu. Mova para o CLAUDE.md do projeto e faça commit.",
        "Para diagnosticar, use /memory (lista e abre os arquivos de memória de usuário e projeto) e /context para ver o que de fato entrou na sessão. Comportamento diferente entre sessões costuma ser arquivo diferente carregado."
      ]
    },
    {
      "titulo": "@import para modularizar",
      "paragrafos": [
        "CLAUDE.md pode puxar outros arquivos com @caminho, relativo ao arquivo que importa, inclusive em cadeia (até quatro saltos). Em monorepo, cada pacote importa só os padrões que o dono dele sabe que se aplicam.",
        "Atenção ao tradeoff: import organiza, mas não economiza contexto, porque o conteúdo importado entra junto na carga."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "# repo/packages/api/CLAUDE.md\n@../../docs/padroes/http.md\n@../../docs/padroes/seguranca.md"
      }
    },
    {
      "titulo": ".claude/rules/ em vez do arquivo gigante",
      "paragrafos": [
        "Quando o CLAUDE.md vira um documento de centenas de linhas, quebre por assunto em .claude/rules/: testing.md, api-conventions.md, deployment.md. Regras sem frontmatter carregam sempre; com paths carregam só quando há arquivo correspondente (módulo 3.3).",
        "A recomendação atual é manter cada CLAUDE.md abaixo de cerca de 200 linhas."
      ],
      "codigo": {
        "linguagem": "text",
        "texto": ".claude/\n  CLAUDE.md\n  rules/\n    testing.md\n    api-conventions.md\n    deployment.md"
      }
    },
    {
      "titulo": "Preferência, proibição ou ação obrigatória",
      "paragrafos": [
        "CLAUDE.md é contexto: o modelo tenta seguir, sem garantia. Proibição vai para permissions.deny em settings.json, aplicada pelo cliente. Ação que tem de rodar sempre (formatar após editar, checar antes de um comando) vai para hook.",
        "Cuidado: regra de Bash casa o texto do comando e não é fronteira de segurança absoluta; para isso há hook que inspeciona a chamada e sandbox."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{\n  \"permissions\": { \"deny\": [\"Read(./.env)\", \"Edit(./migrations/**)\", \"Bash(git push *)\"] },\n  \"hooks\": {\n    \"PostToolUse\": [ { \"matcher\": \"Edit|Write\",\n      \"hooks\": [ { \"type\": \"command\", \"command\": \"./scripts/format.sh\" } ] } ]\n  }\n}"
      }
    },
    {
      "titulo": "Lendo a configuração: permissões, hooks e o que é só contexto",
      "paragrafos": [
        "O arquivo .claude/settings.json fica no repositório e é compartilhado com o time. O settings.local.json é a sua variação pessoal. Em permissions, a lista deny bloqueia e a lista allow apenas autoriza uma ação sem pedir confirmação: allow não faz nada acontecer e não ensina convenção alguma.",
        "Um hook é um comando que o próprio Claude Code executa em um evento da sessão, sem depender de o modelo lembrar. O evento PostToolUse dispara depois que uma ferramenta roda, e o matcher escolhe quais, como Edit e Write, as ferramentas de edição de arquivo. Já um procedimento que alguém precisa chamar, como um comando ou uma skill, depende de lembrança.",
        "Uma regra Read em deny vale para as ferramentas de arquivo do Claude, inclusive as de edição no mesmo caminho. Não conte com um comportamento padrão que ignore arquivos ocultos, como o .env: sem a regra, não há garantia. E texto em CLAUDE.md ou em .claude/rules/, mesmo explicando o risco, é contexto, não bloqueio. Ênfase em maiúsculas também não muda isso.",
        "Preferências pessoais de resposta não vão para arquivos versionados do projeto, como o settings.json, o CLAUDE.md ou as regras de .claude/rules/, porque todos os colegas os recebem."
      ]
    },
    {
      "titulo": "O que não resolve um problema de instruções",
      "paragrafos": [
        "O comando /compact resume a conversa atual para liberar contexto. Ele não traz arquivos de outra máquina. O carregamento de um CLAUDE.md também não depende de quem criou o repositório: o que importa é onde o arquivo está. Um arquivo longo é carregado por inteiro, mas a aderência tende a cair. Uma janela de contexto maior só dá mais espaço: não remove conflito nem texto irrelevante.",
        "O arquivo pessoal de uma pessoa não existe na máquina dos colegas nem no executor de um pipeline de integração contínua. Copiar à mão gera versões divergentes, e o /memory mostra e abre arquivos locais, sem sincronizar nada entre máquinas.",
        "Existe ainda a memória automática: notas que o próprio Claude grava a partir das correções que recebe. Ela fica na máquina de cada pessoa, na pasta do usuário, e não é compartilhada pelo git. Para um padrão de equipe, escreva no CLAUDE.md do projeto."
      ]
    }
  ],
  "cobertura": {
    "K1": [
      1
    ],
    "K2": [
      1,
      2
    ],
    "K3": [
      3
    ],
    "K4": [
      4
    ],
    "K5": [
      5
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
      2
    ],
    "S5": [
      5
    ]
  },
  "armadilhas": [
    "Colocar padrão de time em ~/.claude/CLAUDE.md.",
    "Achar que @import reduz o que é carregado no contexto.",
    "Escrever \"NUNCA faça X\" no CLAUDE.md e tratar como bloqueio.",
    "Deixar um CLAUDE.md monolítico com regras contraditórias."
  ],
  "cartoes": [
    {
      "pergunta": "Qual arquivo não é compartilhado pelo git?",
      "resposta": "~/.claude/CLAUDE.md (usuário)."
    },
    {
      "pergunta": "Como modularizar um CLAUDE.md?",
      "resposta": "@import de arquivos ou tópicos em .claude/rules/."
    },
    {
      "pergunta": "Como ver que memória está carregada?",
      "resposta": "/memory para listar e abrir os arquivos; /context para ver o que entrou."
    },
    {
      "pergunta": "Proibição obrigatória vai onde?",
      "resposta": "permissions.deny (ou hook que bloqueia), não em prosa."
    },
    {
      "pergunta": "Ação que precisa rodar sempre?",
      "resposta": "Hook."
    }
  ],
  "noExame": "Classifique o requisito antes de escolher: preferência = CLAUDE.md; proibição = permissions; ação obrigatória = hook.",
  "naDocumentacaoAtual": "Além dos três níveis, a documentação atual lista política gerenciada e CLAUDE.local.md, lê AGENTS.md quando não há CLAUDE.md no caminho e usa /context all para conferir o que carregou.",
  "fontes": [
    {
      "titulo": "Claude Code Docs: Explore the context window",
      "url": "https://code.claude.com/docs/en/context-window",
      "consultadoEm": "2026-12-22"
    },
    {
      "titulo": "Claude Code Docs: How Claude remembers your project",
      "url": "https://code.claude.com/docs/en/memory",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: Configure permissions",
      "url": "https://code.claude.com/docs/en/permissions",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: Automate actions with hooks",
      "url": "https://code.claude.com/docs/en/hooks-guide",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
