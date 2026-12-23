(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m3-3",
  "trilha": "t5",
  "tipo": "estudo",
  "taskStatement": "3.3",
  "titulo": "Regras por caminho",
  "resumo": "Convenções que aparecem só quando o arquivo certo entra em cena.",
  "cenas": [
    {
      "titulo": "Frontmatter paths",
      "paragrafos": [
        "Um arquivo em .claude/rules/ com o campo paths vale apenas para os arquivos que casam com os globs. Os padrões são relativos à pasta do projeto que contém o .claude."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "---\npaths:\n  - \"terraform/**/*\"\n---\n- Todo recurso precisa das tags owner e cost-center.\n- Nunca fixe credenciais; use variáveis."
      }
    },
    {
      "titulo": "Quando a regra entra no contexto",
      "paragrafos": [
        "Regra sem paths carrega no início da sessão. Regra com paths carrega quando o Claude trabalha com um arquivo correspondente, o que reduz tokens e evita que convenção de frontend interfira em código de infraestrutura.",
        "Isso significa que a regra não está presente enquanto nenhum arquivo correspondente foi tocado. Se a orientação é necessária antes disso (por exemplo, para decidir onde criar um módulo), ela pertence ao CLAUDE.md."
      ]
    },
    {
      "titulo": "Glob x CLAUDE.md de diretório",
      "paragrafos": [
        "CLAUDE.md de subpasta é preso à pasta. Convenção por tipo de arquivo, como testes *.spec.ts ao lado do código em dezenas de pastas, exigiria cópias. Um glob cobre todas com um arquivo só.",
        "O inverso também vale: se a convenção é de um único diretório, um CLAUDE.md ali é suficiente e mais fácil de achar."
      ],
      "codigo": {
        "linguagem": "yaml",
        "texto": "paths:\n  - \"**/*.spec.ts\"\n  - \"**/*.spec.tsx\""
      }
    },
    {
      "titulo": "Globs na prática",
      "paragrafos": [
        "**/*.sql casa em qualquer nível; src/api/**/* cobre tudo sob src/api; chaves expandem alternativas como **/*.{ts,tsx}. Teste o padrão pedindo ao Claude para abrir um arquivo que deveria casar e conferindo o que carregou.",
        "YAML inválido no frontmatter faz a regra carregar como se não tivesse paths."
      ]
    },
    {
      "titulo": "O que decide a carga de uma regra",
      "paragrafos": [
        "Quem decide é o campo paths, e é o único campo que o Claude Code lê no frontmatter de uma regra. O nome do arquivo, um título ou uma frase no corpo dizendo para quem ela vale não mudam a carga: quando o modelo lê a frase, o texto já está no contexto.",
        "Os arquivos de .claude/rules/ são descobertos sozinhos, no terminal ou em um editor. Não é preciso importá-los, registrá-los no settings.json nem chamá-los por um comando de barra. Já o CLAUDE.md da raiz, e tudo que ele importa com @, entra em toda sessão. Depois de um /compact, que resume a conversa, a regra condicional pode sair do contexto e volta quando um arquivo correspondente é trabalhado de novo.",
        "Atenção ao alcance do glob. Um padrão com caminho, como tests/*.py, fica preso àquela pasta na raiz do projeto e um asterisco simples não desce em subpastas. Dois asteriscos seguidos, no começo, alcançam qualquer profundidade, e o restante pode filtrar por sufixo ou prefixo do nome. Padrões listando arquivo por arquivo quebram a cada arquivo novo."
      ],
      "codigo": {
        "linguagem": "yaml",
        "texto": "paths:\n  - \"**/migrations/*.sql\"   # qualquer pasta migrations\n  - \"src/jobs/**/*\"         # tudo sob src/jobs"
      }
    },
    {
      "titulo": "Time, pessoa e bloqueio",
      "paragrafos": [
        "As regras de .claude/rules/ do repositório são versionadas e chegam ao time. As de ~/.claude/rules/, na pasta do usuário, são pessoais e não vão para o git. A pasta .claude/commands/ guarda comandos, e o arquivo .mcp.json configura servidores MCP, que ligam o Claude a ferramentas externas: nenhum dos dois é lugar de convenção por caminho.",
        "Convenção textual também não se resolve com hook nem com um comando chamado no início do trabalho: o primeiro é complexidade demais para isso e o segundo depende de lembrança.",
        "Regra é orientação, mesmo quando carrega justamente no momento da edição. Para impedir que uma pasta seja editada, use uma regra Edit com o caminho dela em permissions.deny no settings.json, aplicada pelo próprio Claude Code."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{ \"permissions\": { \"deny\": [\"Edit(./terceiros/**)\"] } }"
      }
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
      3
    ],
    "S1": [
      1
    ],
    "S2": [
      3,
      4
    ],
    "S3": [
      3
    ]
  },
  "armadilhas": [
    "Replicar CLAUDE.md em cada pasta para cobrir um tipo de arquivo.",
    "Esperar que uma regra com paths oriente decisões antes de qualquer arquivo ser aberto.",
    "Errar o glob (src/*.ts não desce em subpastas).",
    "Usar paths para algo que deveria ser um bloqueio de permissão."
  ],
  "cartoes": [
    {
      "pergunta": "Qual campo torna uma regra condicional?",
      "resposta": "paths, com padrões glob, no frontmatter."
    },
    {
      "pergunta": "Ganho das regras por caminho?",
      "resposta": "Menos contexto irrelevante e menos tokens."
    },
    {
      "pergunta": "Testes espalhados: o que usar?",
      "resposta": "Uma regra com glob como **/*.spec.ts."
    },
    {
      "pergunta": "Quando preferir CLAUDE.md de pasta?",
      "resposta": "Quando a convenção é de um único diretório."
    }
  ],
  "noExame": "Para o exame, a regra carrega quando se edita um arquivo que casa; a vantagem é valer por tipo de arquivo em qualquer pasta.",
  "naDocumentacaoAtual": "A documentação atual informa que a regra carrega quando o Claude lê, escreve ou edita um arquivo correspondente (inclusive com cat ou head), e não quando um comando de shell altera o arquivo, como sed -i.",
  "fontes": [
    {
      "titulo": "Claude Code Docs: Configure permissions",
      "url": "https://code.claude.com/docs/en/permissions",
      "consultadoEm": "2026-12-22"
    },
    {
      "titulo": "Claude Code Docs: How Claude remembers your project",
      "url": "https://code.claude.com/docs/en/memory",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: Explore the context window",
      "url": "https://code.claude.com/docs/en/context-window",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
