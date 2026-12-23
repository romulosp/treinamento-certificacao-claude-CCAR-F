(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m5-2",
  "trilha": "t4",
  "tipo": "estudo",
  "taskStatement": "5.2",
  "titulo": "Escalação e ambiguidade",
  "resumo": "Quando o agente resolve, quando passa para um humano e quando precisa perguntar antes de agir.",
  "cenas": [
    {
      "titulo": "Três gatilhos legítimos",
      "paragrafos": [
        "Escale quando o cliente pede um humano, quando a política não cobre o caso ou abre exceção, e quando o agente não consegue avançar. Complexidade sozinha não é gatilho: um caso com vários passos, todos previstos na política, é trabalho do agente.",
        "Ambiguidade e silêncio da política são o caso mais traiçoeiro. Se a regra só fala em ajuste de preço do próprio site e o cliente pede para cobrir o preço de um concorrente, negar ou conceder é inventar política. Passe adiante com o contexto."
      ]
    },
    {
      "titulo": "Pedido explícito versus frustração",
      "paragrafos": [
        "\"Quero falar com uma pessoa\" se cumpre na hora: nada de rodar três consultas antes ou tentar convencer o cliente. O respeito a esse pedido é parte do produto.",
        "Já \"isso é um absurdo, meu pacote veio errado\" é frustração com um problema que o agente sabe resolver. Reconheça o incômodo, ofereça a solução concreta e escale se o cliente reiterar que prefere um humano."
      ]
    },
    {
      "titulo": "Proxies que enganam",
      "paragrafos": [
        "Sentimento negativo mede humor, não dificuldade: um cliente furioso pode ter um caso trivial e um cliente educado pode pedir uma exceção séria. A nota de confiança que o próprio modelo declara também não é calibrada: ele pode estar seguro justamente onde está errado.",
        "Criar um classificador separado pode ser útil em escala, mas exige dados rotulados e operação. Antes disso, escreva os critérios que faltam."
      ]
    },
    {
      "titulo": "Critérios explícitos com exemplos",
      "paragrafos": [
        "No system prompt, liste o que escala e o que se resolve, e mostre 2 a 4 exemplos de fronteira com o motivo da decisão. Os exemplos ensinam o julgamento; a lista sozinha deixa margem.",
        "Lembre que prompt é orientação. Se uma regra não pode falhar nunca (estorno acima de um teto), bloqueie por código com um hook ou gate na tool e redirecione para a fila humana.",
        "Um hook é um trecho de código seu que o Claude Code ou o Agent SDK executa em momentos definidos, por exemplo antes de uma tool rodar, e que pode impedir a chamada. Um gate na tool é a mesma ideia escrita dentro da própria ferramenta: antes de agir, o código confere o dado real, como o valor ou uma marca na conta, e recusa se a regra não permitir. Destacar o alerta em maiúsculas, pedir justificativa ao modelo ou revisar no dia seguinte não impedem o erro no momento da ação."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "## Escalar (use escalate_to_human)\n- Cliente pede atendente: imediatamente, sem investigar antes.\n- Pedido que a política não menciona ou permite interpretação.\n## Resolver sozinho\n- Troca ou estorno dentro das regras, mesmo com cliente irritado.\n\n<exemplo>\nCliente: \"Vi 15% mais barato em outra loja, cubram.\"\nAção: escalar. A política trata só de preços do nosso site.\n</exemplo>"
      }
    },
    {
      "titulo": "Vários registros: pergunte",
      "paragrafos": [
        "Quando get_customer devolve três \"Ana Souza\", escolher a mais recente ou a de maior gasto é chute com acesso a dados de terceiros. Peça um identificador adicional (e-mail, número do pedido, data) antes de seguir.",
        "A tool pode ajudar: devolver um indicador de ambiguidade e os campos úteis para desempate, sem expor dados sensíveis dos outros registros.",
        "A mesma regra vale para qualquer alvo ambíguo, não só para clientes: dois trechos de código que poderiam ser o citado, várias branches com o mesmo perfil ou duas normas com o mesmo apelido. Liste as candidatas, mostre em que diferem e pergunte qual é a certa antes de agir ou delegar o trabalho. Em ação destrutiva, como apagar ou remover, escolher por idade, por número de referências ou por popularidade é palpite, e agir sobre todas faz mais do que foi pedido, mesmo que exista como recuperar depois. Perguntar resolve; escalar ou recusar só se justifica quando a pergunta não basta."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{ \"matches\": 3, \"status\": \"ambiguous\",\n  \"disambiguate_with\": [\"email\", \"order_id\"] }"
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
    "K4": [
      5
    ],
    "S1": [
      4
    ],
    "S2": [
      2
    ],
    "S3": [
      2
    ],
    "S4": [
      1
    ],
    "S5": [
      5
    ]
  },
  "armadilhas": [
    "Investigar o caso antes de atender a um pedido explícito de falar com humano.",
    "Usar sentimento ou confiança autodeclarada como roteador de escalação.",
    "Escolher um entre vários clientes encontrados por heurística (mais recente, maior volume).",
    "Tratar silêncio da política como permissão ou como proibição."
  ],
  "cartoes": [
    {
      "pergunta": "Quais são os gatilhos de escalação?",
      "resposta": "Pedido do cliente por humano, exceção ou lacuna de política e incapacidade de avançar."
    },
    {
      "pergunta": "Cliente irritado com um problema simples: o que fazer?",
      "resposta": "Reconhecer, oferecer a solução e escalar se ele reiterar que quer um humano."
    },
    {
      "pergunta": "Por que não usar sentimento para escalar?",
      "resposta": "Humor não mede a complexidade nem o enquadramento na política."
    },
    {
      "pergunta": "Busca retornou vários clientes: próximo passo?",
      "resposta": "Pedir identificadores adicionais antes de agir."
    },
    {
      "pergunta": "Como melhorar a calibração de escalação primeiro?",
      "resposta": "Critérios explícitos e exemplos de fronteira no system prompt."
    }
  ],
  "noExame": "A resposta costuma ser a proporcional: critérios explícitos com exemplos, pedir identificador, escalar lacuna de política. Desconfie de classificador, sentimento e nota de confiança como primeira medida.",
  "fontes": [
    {
      "titulo": "Claude Platform Docs: Prompting best practices",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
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
