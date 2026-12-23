(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m5-5', [
    {
      "id": "q-5.5-01",
      "ts": "5.5",
      "enunciado": "Uma extração de faturas atinge 98% de acerto geral e a gestão quer eliminar a revisão humana. O que verificar antes?",
      "certa": {
        "texto": "A acurácia por tipo de documento e por campo",
        "porque": "A média pode esconder segmentos ruins."
      },
      "erradas": [
        {
          "texto": "Se o acerto geral se mantém em 98% por mais uma semana",
          "porque": "Repete a mesma métrica cega aos segmentos."
        },
        {
          "texto": "Se o modelo declara confiança alta nas faturas",
          "porque": "Declaração não é medida de acerto."
        },
        {
          "texto": "Se o custo por documento ficou abaixo do custo do revisor",
          "porque": "É dado de negócio, não de qualidade."
        }
      ]
    },
    {
      "id": "q-5.5-02",
      "ts": "5.5",
      "enunciado": "Só as extrações de baixa confiança são revisadas. Meses depois descobre-se um erro sistemático em um layout novo, sempre com confiança alta. Que prática o teria revelado?",
      "certa": {
        "texto": "Amostragem estratificada contínua das extrações de alta confiança",
        "porque": "Audita o que passa direto e detecta padrões novos."
      },
      "erradas": [
        {
          "texto": "Elevar o limiar de confiança uma única vez",
          "porque": "O erro vinha com confiança alta e passaria de novo."
        },
        {
          "texto": "Pedir ao modelo no prompt que seja mais cauteloso ao encontrar layouts de documento novos",
          "porque": "Ele não sabe que o layout é problema."
        },
        {
          "texto": "Revisar apenas os documentos que os clientes reclamarem",
          "porque": "Detecta tarde e de forma enviesada."
        }
      ]
    },
    {
      "id": "q-5.5-03",
      "ts": "5.5",
      "enunciado": "O pipeline gera uma nota de confiança de 0 a 1 por campo. Como definir o limiar de revisão?",
      "certa": {
        "texto": "Comparando as notas com um conjunto rotulado, campo a campo",
        "porque": "O limiar passa a refletir a taxa de erro observada."
      },
      "erradas": [
        {
          "texto": "Fixando 0,9 para todos os campos por ser um valor conservador",
          "porque": "A mesma nota significa coisas diferentes por campo."
        },
        {
          "texto": "Perguntando ao próprio modelo qual limiar ele recomenda",
          "porque": "Não há evidência por trás da recomendação."
        },
        {
          "texto": "Ajustando até a fila caber na equipe, sem medir erros",
          "porque": "Define capacidade, não qualidade."
        }
      ]
    },
    {
      "id": "q-5.5-04",
      "ts": "5.5",
      "enunciado": "A equipe de revisão só dá conta de 5% do volume. Qual critério de fila aproveita melhor esse tempo?",
      "certa": {
        "texto": "Baixa confiança calibrada e documentos com informação contraditória",
        "porque": "Concentra esforço onde o erro é mais provável."
      },
      "erradas": [
        {
          "texto": "Os primeiros documentos recebidos a cada dia",
          "porque": "Ordem de chegada não indica risco."
        },
        {
          "texto": "Os documentos mais longos do lote",
          "porque": "Tamanho é um proxy fraco."
        },
        {
          "texto": "Sorteio simples de 5% entre todos os documentos, sem considerar a confiança atribuída",
          "porque": "Desperdiça a informação disponível para priorizar."
        }
      ]
    },
    {
      "id": "q-5.5-05",
      "ts": "5.5",
      "enunciado": "Por que uma amostra aleatória simples é insuficiente para acompanhar a qualidade quando 1% dos documentos são aditivos contratuais?",
      "certa": {
        "texto": "Quase não sorteia aditivos, deixando o erro deles invisível",
        "porque": "Estratificar garante observações em cada segmento."
      },
      "erradas": [
        {
          "texto": "Amostragem aleatória altera o resultado da extração",
          "porque": "Sortear para revisar não muda a saída."
        },
        {
          "texto": "Aditivos não podem ser avaliados por revisores humanos comuns",
          "porque": "Podem, se forem sorteados."
        },
        {
          "texto": "A amostra simples exige revisar o lote inteiro",
          "porque": "É o contrário do que uma amostra faz."
        }
      ]
    },
    {
      "id": "q-5.5-06",
      "ts": "5.5",
      "enunciado": "Um contrato traz \"prazo de 24 meses\" no resumo e \"36 meses\" na cláusula 8. Como o pipeline deve tratar?",
      "certa": {
        "texto": "Registrar os dois valores, marcar conflito e enviar à revisão",
        "porque": "A fonte é contraditória e a decisão cabe a um humano."
      },
      "erradas": [
        {
          "texto": "Adotar o valor da cláusula por ser mais detalhada, sem registro",
          "porque": "Decisão arbitrária que apaga a divergência."
        },
        {
          "texto": "Adotar a média de 30 meses como estimativa",
          "porque": "Inventa um valor inexistente."
        },
        {
          "texto": "Deixar o campo vazio e aprovar o documento",
          "porque": "Perde a informação e não aciona revisão."
        }
      ]
    },
    {
      "id": "q-5.5-07",
      "ts": "5.5",
      "enunciado": "Após trocar o modelo de extração, o time mantém os limiares antigos de revisão. Qual o risco?",
      "certa": {
        "texto": "A relação entre nota e erro mudou e o limiar deixou de valer",
        "porque": "Calibração é específica da combinação modelo e dados."
      },
      "erradas": [
        {
          "texto": "Nenhum, pois a nota de confiança é uma probabilidade universal",
          "porque": "Não é calibrada por natureza."
        },
        {
          "texto": "O novo modelo deixará de emitir notas",
          "porque": "A saída é definida pelo schema."
        },
        {
          "texto": "A fila de revisão ficará obrigatoriamente vazia",
          "porque": "Pode crescer ou encolher, sem garantia."
        }
      ]
    },
    {
      "id": "q-5.5-08",
      "ts": "5.5",
      "enunciado": "Que informação o schema de saída precisa trazer para rotear revisão com precisão?",
      "certa": {
        "texto": "Confiança por campo, com motivo quando houver dúvida",
        "porque": "O revisor vai direto ao ponto duvidoso."
      },
      "erradas": [
        {
          "texto": "Uma confiança única para o documento inteiro",
          "porque": "Não diz qual campo conferir."
        },
        {
          "texto": "O número de tokens usados na extração",
          "porque": "Não mede incerteza."
        },
        {
          "texto": "Um booleano dizendo se o documento parece difícil",
          "porque": "Grosseiro demais para calibrar."
        }
      ]
    },
    {
      "id": "q-5.5-09",
      "ts": "5.5",
      "enunciado": "A revisão corrige centenas de campos por semana, mas o sistema não aprende nada com isso. Que passo fecha o ciclo?",
      "certa": {
        "texto": "Usar as correções como rótulos para recalibrar e revisar o prompt",
        "porque": "Transforma revisão em melhoria mensurável."
      },
      "erradas": [
        {
          "texto": "Aplicar cada correção ao registro e descartá-la em seguida para não acumular dados",
          "porque": "Perde a evidência de onde o sistema erra."
        },
        {
          "texto": "Reduzir a fila para que sobrem menos correções",
          "porque": "Esconde erros em vez de corrigi-los."
        },
        {
          "texto": "Pedir aos revisores que corrijam mais depressa",
          "porque": "Não altera o sistema."
        }
      ]
    },
    {
      "id": "q-5.5-10",
      "ts": "5.5",
      "enunciado": "O relatório mostra 96% de acerto em \"data\" somando todos os documentos. Antes de automatizar esse campo, o que ainda falta saber?",
      "certa": {
        "texto": "O acerto do campo em cada tipo de documento",
        "porque": "O campo pode falhar em um tipo específico."
      },
      "erradas": [
        {
          "texto": "O acerto do campo somado ao dos demais campos",
          "porque": "Agregar mais esconde ainda mais."
        },
        {
          "texto": "Quantas vezes o campo apareceu vazio no total",
          "porque": "Isolado não informa correção por tipo."
        },
        {
          "texto": "Se 96% é maior que a média do mercado",
          "porque": "Referência externa não valida o seu fluxo."
        }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
