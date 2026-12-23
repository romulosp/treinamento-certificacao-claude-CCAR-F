(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m3-5",
  "trilha": "t5",
  "tipo": "estudo",
  "taskStatement": "3.5",
  "titulo": "Refinamento iterativo",
  "resumo": "Como fazer o resultado convergir: exemplos, testes, perguntas e a ordem certa das correções.",
  "cenas": [
    {
      "titulo": "Exemplos de entrada e saída",
      "paragrafos": [
        "Quando a prosa gera interpretações diferentes (\"normalize os telefones\"), dois ou três pares entrada e saída fixam a regra melhor que um parágrafo. Inclua um caso difícil."
      ],
      "codigo": {
        "linguagem": "text",
        "texto": "\"(11) 9 8765-4321\"   -> \"+5511987654321\"\n\"011 3333-4444 r.12\" -> \"+551133334444;ext=12\"\n\"\"                   -> null"
      }
    },
    {
      "titulo": "Testes primeiro",
      "paragrafos": [
        "Escreva a suíte com o comportamento esperado, casos de borda e requisitos de desempenho antes da implementação. Depois, o ciclo é mecânico: rodar, colar a falha, corrigir.",
        "A falha concreta vale mais que \"ainda não está bom\". Cuidado para o modelo não ajustar o teste para passar: diga que os testes são o contrato."
      ],
      "codigo": {
        "linguagem": "bash",
        "texto": "pytest tests/test_importacao.py -q"
      }
    },
    {
      "titulo": "Padrão de entrevista",
      "paragrafos": [
        "Em domínio que você não domina, peça para ser entrevistado antes de implementar. As perguntas trazem à tona invalidação de cache, concorrência, modos de falha e quem pode ver o quê.",
        "Feche registrando as respostas em uma spec e implemente a partir dela, de preferência em sessão nova."
      ],
      "codigo": {
        "linguagem": "text",
        "texto": "Quero adicionar cache às consultas de preço. Antes de codar, me entreviste\nsobre invalidação, consistência e falhas, uma pergunta por vez."
      }
    },
    {
      "titulo": "Casos de borda com dado concreto",
      "paragrafos": [
        "Se o script de migração quebra com nulos, não diga \"trate os nulos\". Mostre a linha de entrada, a saída esperada e o erro atual. O modelo para de adivinhar a semântica: nulo vira vazio, vira default ou a linha é rejeitada?"
      ]
    },
    {
      "titulo": "Junto ou em sequência",
      "paragrafos": [
        "Problemas que interagem (o schema mudou, o que afeta a validação e o mapeamento) vão numa única mensagem detalhada, para a solução considerar todos. Problemas independentes (um typo no log e um índice faltando) podem ir um de cada vez, o que facilita conferir cada correção.",
        "Se duas correções seguidas falharem no mesmo ponto, pare: limpe o contexto e reescreva o pedido com o que aprendeu."
      ]
    },
    {
      "titulo": "O que não dá sinal ao modelo",
      "paragrafos": [
        "Uma descrição mais longa, mais enfática ou cheia de adjetivos continua aberta a interpretações. O mesmo vale para repetir o pedido até sair algo bom, trocar de modelo, pedir consistência, aumentar o limite de turnos ou enviar um grande volume de dados sem dizer qual é a saída esperada. Bons exemplos são poucos e variados: um caso comum, um ambíguo e um inválido, cada um com o resultado que se quer.",
        "O retorno precisa ser verificável. Impressão visual, um simples quebrou de novo ou um pedido de garantia não informam o que está errado. Um bloco try/catch captura a exceção para o programa não parar, mas sozinho esconde o erro sem definir o resultado correto. Contorno em produção apenas transfere o defeito.",
        "Testes escritos depois, a partir do código pronto, tendem a confirmar os próprios erros. Escritos antes, eles seguram as regressões, isto é, o que funcionava e deixou de funcionar. Uma asserção é a linha do teste que compara o obtido com o esperado. O modelo não deve enfraquecê-la nem removê-la para passar: se achar que um teste está errado, deve apontar e discutir.",
        "Na entrevista, procure também perguntas sobre ordem de processamento e idempotência, que é poder repetir a mesma operação sem efeito duplicado. A especificação com as respostas guia a implementação e a revisão, mas não executa verificação, não substitui testes nem o CLAUDE.md e pode ser revisada."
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
      2
    ],
    "S3": [
      3
    ],
    "S4": [
      4
    ],
    "S5": [
      5
    ]
  },
  "armadilhas": [
    "Reescrever a mesma descrição em prosa com mais adjetivos.",
    "Dizer \"não funcionou\" sem colar a falha.",
    "Implementar em domínio desconhecido sem levantar as decisões de desenho.",
    "Pedir uma de cada vez correções que dependem umas das outras."
  ],
  "cartoes": [
    {
      "pergunta": "Prosa interpretada de formas diferentes: o que fazer?",
      "resposta": "Dar 2 a 3 exemplos concretos de entrada e saída."
    },
    {
      "pergunta": "Como iterar com testes?",
      "resposta": "Escrever a suíte antes e devolver as falhas."
    },
    {
      "pergunta": "O que é o padrão de entrevista?",
      "resposta": "Pedir que o Claude pergunte antes de implementar."
    },
    {
      "pergunta": "Quando juntar correções?",
      "resposta": "Quando interagem entre si."
    }
  ],
  "fontes": [
    {
      "titulo": "Claude Code Docs: Best practices",
      "url": "https://code.claude.com/docs/en/best-practices",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Platform Docs: Prompting best practices",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
