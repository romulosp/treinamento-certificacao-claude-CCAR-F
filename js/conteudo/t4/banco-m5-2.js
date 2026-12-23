(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m5-2', [
    {
      "id": "q-5.2-01",
      "ts": "5.2",
      "enunciado": "No primeiro turno o cliente escreve: \"Não quero bot, me passa para um atendente.\" O sistema tem todas as ferramentas para resolver o problema provável dele. O que o agente deve fazer?",
      "certa": {
        "texto": "Encaminhar para um humano imediatamente, registrando o contexto disponível",
        "porque": "Pedido explícito é atendido sem exigir tentativa prévia."
      },
      "erradas": [
        {
          "texto": "Consultar pedido e histórico para entregar um diagnóstico junto do encaminhamento",
          "porque": "Adia o que o cliente pediu de forma clara."
        },
        {
          "texto": "Explicar que pode resolver mais rápido e pedir uma chance antes de transferir",
          "porque": "Insistir contraria a preferência declarada."
        },
        {
          "texto": "Medir o sentimento das próximas mensagens antes de decidir",
          "porque": "Não há o que decidir: o pedido já é o gatilho."
        }
      ]
    },
    {
      "id": "q-5.2-02",
      "ts": "5.2",
      "enunciado": "Um cliente reclama, em tom ríspido, que a cor entregue está errada. A troca está prevista na política e o agente pode executá-la. Ele não pediu atendente. Qual a melhor conduta?",
      "certa": {
        "texto": "Reconhecer o incômodo e oferecer a troca, escalando se ele pedir um humano",
        "porque": "O caso está ao alcance do agente e a preferência do cliente segue respeitada."
      },
      "erradas": [
        {
          "texto": "Escalar de imediato para um atendente, pois o tom ríspido indica risco de perder o cliente",
          "porque": "Tom não mede complexidade."
        },
        {
          "texto": "Executar a troca sem comentar o tom e encerrar o atendimento",
          "porque": "Ignora a frustração e não confirma o que o cliente quer."
        },
        {
          "texto": "Perguntar primeiro se ele prefere falar com uma pessoa",
          "porque": "Desvia um caso simples para a fila sem necessidade."
        }
      ]
    },
    {
      "id": "q-5.2-03",
      "ts": "5.2",
      "enunciado": "A política de garantia cobre defeito de fabricação por 12 meses. Um cliente pede troca por dano causado por queda de energia no 3º mês; o texto não menciona dano elétrico. O que fazer?",
      "certa": {
        "texto": "Escalar, informando que a política não trata desse tipo de dano",
        "porque": "É lacuna de política, gatilho legítimo."
      },
      "erradas": [
        {
          "texto": "Negar, já que o dano não está na lista de coberturas",
          "porque": "Transforma silêncio em regra sem autorização."
        },
        {
          "texto": "Aprovar, por estar dentro do prazo de 12 meses",
          "porque": "O prazo não define a cobertura do dano."
        },
        {
          "texto": "Autoavaliar a confiança de 1 a 10 e aprovar se for 8 ou mais",
          "porque": "Confiança declarada não substitui política."
        }
      ]
    },
    {
      "id": "q-5.2-04",
      "ts": "5.2",
      "enunciado": "A busca por nome e cidade devolve duas contas. Uma fez pedido ontem, o que parece combinar com a reclamação. Qual o próximo passo?",
      "certa": {
        "texto": "Pedir e-mail ou número do pedido para confirmar a conta",
        "porque": "Desambigua sem arriscar agir na conta de outra pessoa."
      },
      "erradas": [
        {
          "texto": "Assumir a conta do pedido de ontem e seguir com o atendimento",
          "porque": "É seleção heurística com risco de expor dados."
        },
        {
          "texto": "Mostrar os dados das duas contas para o cliente apontar a sua",
          "porque": "Vaza informação de terceiro."
        },
        {
          "texto": "Escalar porque o sistema retornou mais de um resultado",
          "porque": "Uma pergunta resolve; escalar é desproporcional."
        }
      ]
    },
    {
      "id": "q-5.2-05",
      "ts": "5.2",
      "enunciado": "O agente passou a escalar quase tudo depois que o prompt ganhou a frase \"na dúvida, chame um atendente\". Casos cobertos pela política agora vão para a fila humana. Qual revisão é mais adequada?",
      "certa": {
        "texto": "Trocar a regra genérica por gatilhos nomeados, com exemplos do que o agente resolve sozinho",
        "porque": "Define a fronteira nos dois sentidos: quando transferir e quando resolver."
      },
      "erradas": [
        {
          "texto": "Retirar do prompt qualquer menção a atendentes, deixando o modelo decidir caso a caso",
          "porque": "Ficam sem orientação também os casos que precisam de humano."
        },
        {
          "texto": "Manter a frase e limitar a um encaminhamento por hora para proteger a fila humana",
          "porque": "Um teto arbitrário deixa sem atendimento quem precisa dele."
        },
        {
          "texto": "Reescrever a frase como \"somente em caso de muita dúvida\", para reduzir o volume",
          "porque": "Continua vaga e não diz o que é dúvida."
        }
      ]
    },
    {
      "id": "q-5.2-06",
      "ts": "5.2",
      "enunciado": "Depois de várias tentativas, o sistema de cobrança recusa a correção com um erro que o agente não consegue contornar. O cliente segue paciente. O que se aplica?",
      "certa": {
        "texto": "Escalar por falta de progresso, com o que foi tentado",
        "porque": "Incapacidade de avançar é gatilho, mesmo sem irritação."
      },
      "erradas": [
        {
          "texto": "Continuar tentando enquanto o cliente não reclamar",
          "porque": "Gasta o tempo dele sem perspectiva."
        },
        {
          "texto": "Informar que o problema foi registrado e encerrar a conversa",
          "porque": "Não entrega o caso a ninguém."
        },
        {
          "texto": "Aguardar o sentimento ficar negativo para transferir",
          "porque": "Atrela a decisão a um proxy irrelevante."
        }
      ]
    },
    {
      "id": "q-5.2-07",
      "ts": "5.2",
      "enunciado": "Após o agente oferecer o reenvio gratuito, o cliente responde pela segunda vez: \"Prefiro resolver com uma pessoa.\" O que fazer agora?",
      "certa": {
        "texto": "Transferir, levando o resumo do caso e a solução já oferecida",
        "porque": "A preferência foi reiterada e deve ser honrada."
      },
      "erradas": [
        {
          "texto": "Detalhar as vantagens do reenvio antes de transferir",
          "porque": "Já houve uma oferta; insistir desrespeita o pedido."
        },
        {
          "texto": "Executar o reenvio e encerrar, já que resolve o problema",
          "porque": "Age contra a vontade do cliente."
        },
        {
          "texto": "Pedir que ele descreva o motivo da preferência",
          "porque": "Cria barreira para exercer o pedido."
        }
      ]
    },
    {
      "id": "q-5.2-08",
      "ts": "5.2",
      "enunciado": "Um gestor propõe escalar automaticamente toda conversa com sentimento negativo acima de um limiar. Qual a principal falha?",
      "certa": {
        "texto": "Sentimento não indica se o caso cabe na política ou nas capacidades do agente",
        "porque": "O roteamento erra nos dois sentidos."
      },
      "erradas": [
        {
          "texto": "Análise de sentimento não funciona em português",
          "porque": "Não é verdade como regra e não é o ponto."
        },
        {
          "texto": "O cálculo de sentimento em cada mensagem tornaria a escalação lenta demais para o cliente irritado",
          "porque": "Latência não é o problema central."
        },
        {
          "texto": "O agente perderia o direito de usar tools depois do limiar",
          "porque": "A proposta não trata de tools."
        }
      ]
    },
    {
      "id": "q-5.2-09",
      "ts": "5.2",
      "enunciado": "Contas marcadas como \"disputa judicial\" não podem receber acordo do agente, só de um analista. A marca vem da consulta à conta, e o prompt já menciona a restrição, mas houve um acordo indevido. Qual mudança garante a regra?",
      "certa": {
        "texto": "Recusar no código a tool de acordo quando a conta consultada tiver a marca, e encaminhar",
        "porque": "A decisão usa o dado real da conta e não depende do modelo."
      },
      "erradas": [
        {
          "texto": "Destacar a marca no resultado da consulta com um alerta escrito em letras maiúsculas",
          "porque": "Chama atenção, mas o modelo ainda pode seguir adiante."
        },
        {
          "texto": "Pedir ao agente que justifique por escrito cada acordo antes de chamar a tool",
          "porque": "A justificativa sai do mesmo julgamento que errou."
        },
        {
          "texto": "Revisar diariamente os acordos feitos e desfazer os que envolvam contas em disputa",
          "porque": "Corrige depois que o efeito já ocorreu."
        }
      ]
    },
    {
      "id": "q-5.2-10",
      "ts": "5.2",
      "enunciado": "Que instrução ao agente trata corretamente resultados com múltiplas correspondências?",
      "certa": {
        "texto": "Quando a tool indicar ambiguidade, solicitar outro identificador antes de qualquer ação",
        "porque": "Define comportamento claro e seguro para o caso."
      },
      "erradas": [
        {
          "texto": "Quando houver várias correspondências, usar a de atividade mais recente",
          "porque": "Heurística que pode atingir a pessoa errada."
        },
        {
          "texto": "Quando houver várias correspondências, aplicar a ação em todas por segurança",
          "porque": "Multiplica o dano potencial."
        },
        {
          "texto": "Quando houver várias correspondências, seguir com a primeira e corrigir se o cliente reclamar",
          "porque": "Age primeiro e descobre o erro depois."
        }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
