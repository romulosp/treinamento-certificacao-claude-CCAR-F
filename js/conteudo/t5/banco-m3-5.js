(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m3-5', [
  {
    "id": "q-3.5-01",
    "ts": "3.5",
    "enunciado": "Pedido: \"converta os endereços para o formato padrão\". Cada tentativa produz um formato diferente. Qual ajuste é o mais eficaz?",
    "certa": {
      "texto": "Fornecer alguns pares de entrada e saída esperada",
      "porque": "Exemplos eliminam a ambiguidade da descrição."
    },
    "erradas": [
      {
        "texto": "Reescrever o pedido em um parágrafo mais longo e enfático",
        "porque": "A prosa continua aberta a leituras."
      },
      {
        "texto": "Pedir três versões e escolher a melhor a cada vez",
        "porque": "Não fixa a regra."
      },
      {
        "texto": "Trocar de modelo e repetir o mesmo pedido",
        "porque": "A ambiguidade permanece."
      }
    ]
  },
  {
    "id": "q-3.5-02",
    "ts": "3.5",
    "enunciado": "Você vai implementar um cálculo de rateio com muitas bordas e um limite de tempo. Qual processo converge melhor?",
    "certa": {
      "texto": "Escrever antes os testes de comportamento, bordas e desempenho e devolver as falhas",
      "porque": "Dá um critério objetivo a cada rodada."
    },
    "erradas": [
      {
        "texto": "Implementar tudo primeiro e depois pedir testes gerados a partir do comportamento do código escrito",
        "porque": "Os testes confirmariam os erros."
      },
      {
        "texto": "Revisar o código visualmente e descrever a impressão",
        "porque": "Retorno impreciso."
      },
      {
        "texto": "Pedir ao Claude que garanta que o código está correto",
        "porque": "Afirmação não é verificação."
      }
    ]
  },
  {
    "id": "q-3.5-03",
    "ts": "3.5",
    "enunciado": "Você pede uma fila de reprocessamento, área em que o time não tem experiência. Como surgir as decisões que faltam?",
    "certa": {
      "texto": "Pedir ao Claude que o entreviste antes de implementar",
      "porque": "As perguntas expõem falhas, ordenação e idempotência."
    },
    "erradas": [
      {
        "texto": "Pedir a implementação completa e revisar depois",
        "porque": "As decisões ficam implícitas no código."
      },
      {
        "texto": "Dar um único exemplo de mensagem e mandar implementar",
        "porque": "Não cobre modos de falha."
      },
      {
        "texto": "Limitar a resposta a um arquivo para simplificar",
        "porque": "Restringe sem esclarecer."
      }
    ]
  },
  {
    "id": "q-3.5-04",
    "ts": "3.5",
    "enunciado": "A migração falha quando a coluna antiga é nula. Qual retorno gera a correção mais precisa?",
    "certa": {
      "texto": "Um caso com a linha de entrada, a saída esperada e o erro obtido",
      "porque": "Define a semântica para o nulo."
    },
    "erradas": [
      {
        "texto": "Um pedido geral para tratar melhor os valores nulos em todo o script de migração",
        "porque": "Não diz o que fazer com eles."
      },
      {
        "texto": "\"O script quebrou de novo, veja o que houve\"",
        "porque": "Sem dados para agir."
      },
      {
        "texto": "Pedir que envolva tudo em try/catch",
        "porque": "Esconde o erro sem definir o resultado."
      }
    ]
  },
  {
    "id": "q-3.5-05",
    "ts": "3.5",
    "enunciado": "A revisão achou três problemas: o tipo de um campo mudou, o que afeta a validação e a serialização. Como reportar?",
    "certa": {
      "texto": "Em uma única mensagem, explicando como os três se relacionam",
      "porque": "A solução precisa considerar a interação."
    },
    "erradas": [
      {
        "texto": "Um por vez, começando pela serialização",
        "porque": "Cada correção pode desfazer a anterior."
      },
      {
        "texto": "Apenas o primeiro, esperando que os outros dois se resolvam como consequência",
        "porque": "Aposta sem base."
      },
      {
        "texto": "Em três sessões paralelas, uma por problema",
        "porque": "Geram soluções incompatíveis."
      }
    ]
  },
  {
    "id": "q-3.5-06",
    "ts": "3.5",
    "enunciado": "Restaram dois ajustes sem relação: a mensagem de um log e a paginação de uma listagem. Qual estratégia é razoável?",
    "certa": {
      "texto": "Corrigir em sequência, verificando cada um",
      "porque": "São independentes e ficam fáceis de conferir."
    },
    "erradas": [
      {
        "texto": "Juntá-los obrigatoriamente numa só mensagem com prioridades",
        "porque": "Não há interação que exija."
      },
      {
        "texto": "Reescrever o módulo inteiro para incluir os dois",
        "porque": "Desproporcional."
      },
      {
        "texto": "Voltar ao plan mode para os dois",
        "porque": "Mudanças simples."
      }
    ]
  },
  {
    "id": "q-3.5-07",
    "ts": "3.5",
    "enunciado": "Nos testes, o Claude passou a alterar as asserções para ficarem verdes. Que instrução corrige o processo?",
    "certa": {
      "texto": "Os testes definem o contrato; ajuste a implementação e aponte teste que julgar errado",
      "porque": "Preserva o critério e abre espaço para discussão explícita."
    },
    "erradas": [
      {
        "texto": "Remova temporariamente os testes que falham e reescreva-os quando o código estiver estabilizado",
        "porque": "Elimina a verificação."
      },
      {
        "texto": "Ignore as falhas e revise ao final do projeto",
        "porque": "Perde o ciclo de retorno."
      },
      {
        "texto": "Escreva testes mais genéricos para aceitar variações",
        "porque": "Enfraquece o contrato."
      }
    ]
  },
  {
    "id": "q-3.5-08",
    "ts": "3.5",
    "enunciado": "Qual conjunto de exemplos ensina melhor uma transformação de datas?",
    "certa": {
      "texto": "Poucos casos variados, incluindo um ambíguo e um inválido",
      "porque": "Mostram regra e bordas."
    },
    "erradas": [
      {
        "texto": "Vinte datas no mesmo formato",
        "porque": "Repetição não cobre variação."
      },
      {
        "texto": "Um único caso comum",
        "porque": "Não mostra o que fazer nas bordas."
      },
      {
        "texto": "Apenas casos inválidos variados, para ensinar o que deve ser rejeitado",
        "porque": "Falta o comportamento esperado."
      }
    ]
  },
  {
    "id": "q-3.5-09",
    "ts": "3.5",
    "enunciado": "Depois de duas correções sem sucesso no mesmo ponto, a sessão está cheia de tentativas. O que fazer?",
    "certa": {
      "texto": "Limpar o contexto e refazer o pedido com o que se aprendeu",
      "porque": "Remove as tentativas ruins que continuam influenciando."
    },
    "erradas": [
      {
        "texto": "Repetir a mesma correção pela terceira vez",
        "porque": "Mesmo contexto, mesmo resultado provável."
      },
      {
        "texto": "Aceitar o resultado atual e criar um contorno para o defeito em produção",
        "porque": "Transfere o defeito."
      },
      {
        "texto": "Acrescentar \"desta vez acerte\" ao pedido",
        "porque": "Não traz informação."
      }
    ]
  },
  {
    "id": "q-3.5-10",
    "ts": "3.5",
    "enunciado": "Para que serve registrar em uma spec as respostas obtidas na entrevista?",
    "certa": {
      "texto": "Guiar a implementação e a revisão com decisões explícitas",
      "porque": "Vira referência verificável."
    },
    "erradas": [
      {
        "texto": "Dispensar a suíte de testes, já que o comportamento ficou descrito no documento",
        "porque": "Spec não verifica execução."
      },
      {
        "texto": "Substituir o CLAUDE.md do projeto",
        "porque": "São escopos distintos."
      },
      {
        "texto": "Impedir que o plano mude depois",
        "porque": "Pode ser revisada."
      }
    ]
  }
]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
