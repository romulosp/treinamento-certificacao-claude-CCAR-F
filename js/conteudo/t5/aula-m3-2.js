(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m3-2",
  "trilha": "t5",
  "tipo": "estudo",
  "taskStatement": "3.2",
  "titulo": "Comandos e skills",
  "resumo": "Como empacotar um procedimento repetido, para quem ele vale e o que ele pode fazer enquanto roda.",
  "cenas": [
    {
      "titulo": "Comandos de projeto e de usuário",
      "paragrafos": [
        "Um arquivo .claude/commands/release-notes.md cria /release-notes para todo o time, porque vai no git. Em ~/.claude/commands/ o comando é só seu.",
        "O conteúdo é o prompt. $ARGUMENTS recebe o que foi digitado depois do nome."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "# .claude/commands/release-notes.md\nGere as notas de versão a partir dos commits desde $ARGUMENTS."
      }
    },
    {
      "titulo": "Skills: pasta com SKILL.md",
      "paragrafos": [
        "Uma skill em .claude/skills/<nome>/SKILL.md tem frontmatter e pode levar arquivos de apoio e scripts. O corpo só entra no contexto quando a skill é invocada, por você (/nome) ou pelo Claude quando a descrição combina com o pedido.",
        "argument-hint mostra no autocomplete o que informar. allowed-tools declara ferramentas que a skill usa sem pedir confirmação; context: fork a executa em subagente."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "---\nname: mapa-modulo\ndescription: Mapeia dependências de um módulo. Use antes de refatorar.\nargument-hint: \"[caminho-do-modulo]\"\ncontext: fork\nagent: Explore\nallowed-tools: Read Grep Glob\n---\nMapeie quem depende de $ARGUMENTS e devolva um resumo com arquivo:linha."
      }
    },
    {
      "titulo": "Isolar saída barulhenta",
      "paragrafos": [
        "Análise de codebase ou brainstorming de alternativas enchem a conversa de material que você não quer carregar adiante. Com context: fork, a skill roda num contexto separado e só o resultado volta.",
        "Dois cuidados: o subagente não vê o histórico da conversa, então a skill precisa ser autossuficiente; e fork só faz sentido quando há uma tarefa, não apenas diretrizes."
      ]
    },
    {
      "titulo": "Restringir o que a skill pode fazer",
      "paragrafos": [
        "No modelo do exame, allowed-tools é a forma de limitar as ferramentas da skill (por exemplo, só escrita de arquivo, sem comandos destrutivos).",
        "Na implementação atual, allowed-tools pré-aprova; quem remove é disallowed-tools, e proibição firme fica em permissions.deny. Se a skill não pode apagar nada, não confie só na lista de permitidas."
      ],
      "codigo": {
        "linguagem": "yaml",
        "texto": "allowed-tools: Write Read\ndisallowed-tools: Bash"
      }
    },
    {
      "titulo": "Variantes pessoais sem afetar o time",
      "paragrafos": [
        "Quer sua versão do commit assistido? Crie em ~/.claude/skills/ com outro nome, por exemplo /meu-commit. A skill do time continua igual para os colegas.",
        "Na precedência atual, uma skill pessoal com o mesmo nome venceria a do projeto para você, o que confunde; nomes diferentes evitam a surpresa."
      ]
    },
    {
      "titulo": "Skill ou CLAUDE.md",
      "paragrafos": [
        "CLAUDE.md é carregado sempre: padrões universais, comandos de build, arquitetura. Skill é sob demanda: procedimentos como preparar release, revisar migração, gerar scaffold.",
        "Procedimento longo no CLAUDE.md paga contexto em toda sessão; padrão obrigatório dentro de uma skill pode simplesmente não carregar."
      ]
    },
    {
      "titulo": "Quem pode acionar e outros campos do frontmatter",
      "paragrafos": [
        "Por padrão, tanto você quanto o Claude podem acionar uma skill. O campo disable-model-invocation com valor true impede o Claude de acioná-la por conta própria: ela só roda quando alguém digita o nome. É o indicado para ações com efeito, como um deploy.",
        "O campo user-invocable com valor false faz o inverso: some do menu de barra, você não a executa digitando o nome, e apenas o Claude a usa. Nem allowed-tools nem context: fork controlam quem aciona.",
        "O campo model escolhe o modelo do turno em que a skill é chamada. Ele não informa ninguém sobre um argumento que faltou: para isso há o argument-hint, que é só orientação na tela. A description, por sua vez, serve para o Claude decidir quando usar a skill, e não controla o tamanho da resposta.",
        "A lista disallowed-tools nega as ferramentas indicadas enquanto a skill está ativa. Uma frase no corpo pedindo para não usar o terminal é apenas um pedido."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "---\nname: publicar-homologacao\ndescription: Publica a versão atual em homologação.\ndisable-model-invocation: true\n---"
      }
    },
    {
      "titulo": "Onde guardar cada tipo de conteúdo",
      "paragrafos": [
        "O que vale para todo código gerado, como linguagem, versão, comando de testes e convenções de nomes, vai no CLAUDE.md. Uma regra em .claude/rules/ sem o campo paths também é carregada em toda sessão, e um arquivo importado com @ também. Um README comum não é carregado como instrução.",
        "Um fluxo específico, com passos e modelo próprios, pede uma skill. É o caso de gerar um ADR, sigla em inglês para registro de decisão de arquitetura: um documento curto com o contexto, a decisão tomada e as consequências.",
        "Um servidor MCP serve para conectar o Claude a ferramentas e sistemas externos. Criar um só para devolver o texto de um procedimento é peça a mais, quando uma skill no repositório já entrega o texto sob demanda.",
        "Para personalizar sem afetar ninguém, não edite a skill versionada nem apague arquivos do repositório: uma alteração local pode ir parar em um commit. Crie a variante na sua pasta de usuário, com outro nome."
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
      3
    ],
    "K4": [
      5
    ],
    "S1": [
      1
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
      6
    ]
  },
  "armadilhas": [
    "Colocar o comando do time em ~/.claude/commands/.",
    "Criar skill com context: fork contendo só diretrizes, sem tarefa.",
    "Presumir que allowed-tools proíbe o resto na versão atual.",
    "Guardar padrão obrigatório numa skill que talvez não seja invocada."
  ],
  "cartoes": [
    {
      "pergunta": "Onde fica um comando compartilhado?",
      "resposta": ".claude/commands/ no repositório."
    },
    {
      "pergunta": "O que faz context: fork?",
      "resposta": "Roda a skill em subagente, isolando a saída da conversa principal."
    },
    {
      "pergunta": "Para que serve argument-hint?",
      "resposta": "Indicar no autocomplete os argumentos esperados."
    },
    {
      "pergunta": "Variante pessoal sem afetar o time?",
      "resposta": "~/.claude/skills/ com outro nome."
    },
    {
      "pergunta": "Skill x CLAUDE.md?",
      "resposta": "Sob demanda para procedimentos; sempre carregado para padrões universais."
    }
  ],
  "noExame": "O exame trata .claude/commands/ e skills como mecanismos de slash command e allowed-tools como restrição de ferramentas na execução da skill.",
  "naDocumentacaoAtual": "Comandos personalizados foram incorporados às skills: .claude/commands/ continua funcionando e a skill vence em nome igual. allowed-tools apenas pré-aprova ferramentas; para remover use disallowed-tools ou regras deny.",
  "fontes": [
    {
      "titulo": "Model Context Protocol: introdução",
      "url": "https://modelcontextprotocol.io/docs/getting-started/intro",
      "consultadoEm": "2026-12-22"
    },
    {
      "titulo": "Claude Code Docs: Skills",
      "url": "https://code.claude.com/docs/en/skills",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: How Claude remembers your project",
      "url": "https://code.claude.com/docs/en/memory",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
