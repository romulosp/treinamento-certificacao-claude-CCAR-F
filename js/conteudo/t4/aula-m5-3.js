(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m5-3",
  "trilha": "t4",
  "tipo": "estudo",
  "taskStatement": "5.3",
  "titulo": "Propagação de erros em multiagentes",
  "resumo": "Como uma falha num subagente chega ao coordenador com informação suficiente para decidir o que fazer.",
  "cenas": [
    {
      "titulo": "O coordenador só decide com o que recebe",
      "paragrafos": [
        "O subagente roda em contexto próprio. Se ele volta dizendo \"busca indisponível\", o coordenador não sabe se vale repetir, mudar a consulta, usar outra fonte ou seguir sem aquele dado.",
        "Um erro útil traz o tipo de falha, o que foi tentado, o que já se obteve e alternativas. É o mesmo cuidado de um bom relatório de incidente, em formato que outro agente consegue ler.",
        "Na arquitetura com coordenador, os subagentes não conversam entre si: cada um recebe a tarefa do coordenador e devolve o resultado a ele. Por isso, o que não vier nessa resposta não chega a ninguém. Se todos devolvem apenas um status genérico de falha, o coordenador só consegue reagir do mesmo jeito a todos, qualquer que seja o modelo ou a quantidade de subagentes."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{\n  \"status\": \"error\",\n  \"failure_type\": \"timeout\",\n  \"attempted_query\": \"regulação de IA saúde Brasil 2026\",\n  \"partial_results\": [ { \"title\": \"...\", \"url\": \"...\" } ],\n  \"alternatives\": [ \"restringir a 2025-2026\", \"consultar base legislativa\" ],\n  \"retryable\": true\n}"
      }
    },
    {
      "titulo": "Falha de acesso não é resultado vazio",
      "paragrafos": [
        "Consulta executada com sucesso e zero correspondências é informação: \"não há contrato para este CNPJ\". Timeout, 503 ou permissão negada significam que ninguém sabe se há. Os dois casos precisam de status diferentes.",
        "Confundir os dois gera o pior tipo de defeito: o relatório afirma que não existe nada quando a fonte nem foi consultada.",
        "O tipo da falha diz o que fazer. Timeout ou serviço indisponível costumam ser transitórios e admitem nova tentativa. Acesso negado, como o código 403 de uma API, não muda com repetição: é preciso corrigir a permissão ou usar outra fonte. Erro de validação significa que os parâmetros enviados foram recusados e precisam ser corrigidos. Já uma consulta aceita e respondida sem correspondência não é erro: devolva sucesso vazio com o que foi pesquisado, para que o dado de entrada possa ser conferido, sem inventar um registro nem trocar por um valor parecido."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{ \"status\": \"ok\", \"results\": [], \"searched\": \"contratos ativos do CNPJ informado\" }\n{ \"status\": \"error\", \"failure_type\": \"permission_denied\", \"searched\": null }"
      }
    },
    {
      "titulo": "Recupere localmente, propague o que sobrar",
      "paragrafos": [
        "Falha transitória se resolve onde aconteceu: poucas tentativas com backoff, dentro do subagente ou da própria tool. O coordenador não precisa saber de cada soluço de rede.",
        "O que não se resolve localmente sobe com o registro do que foi tentado e com os resultados parciais. Retry ilimitado é o erro oposto: queima orçamento e esconde a falha.",
        "Resultado parcial sobe identificado como parcial: o que foi obtido, o que ficou sem consulta, o motivo e como completar depois. Somar só as partes que responderam e apresentar como total, ou usar o último valor conhecido como se fosse o atual, engana quem decide. Se houver um dado antigo útil, informe que é antigo e que a situação atual não foi verificada."
      ]
    },
    {
      "titulo": "Os dois antipadrões",
      "paragrafos": [
        "Suprimir: capturar a exceção e devolver lista vazia como sucesso. O pipeline fica verde e o resultado, errado. Abortar: uma fonte entre seis falha e o fluxo inteiro é encerrado, jogando fora o trabalho pronto.",
        "O caminho do meio é degradar de forma declarada: o coordenador decide repetir, redirecionar ou seguir, e a decisão aparece no produto. Em fluxos onde o dado é obrigatório (verificação de identidade antes de pagamento), parar é o correto."
      ]
    },
    {
      "titulo": "Cobertura declarada na síntese",
      "paragrafos": [
        "A síntese deve dizer o que está bem sustentado e o que ficou com lacuna por indisponibilidade de fonte. O leitor decide se a lacuna importa; sem a anotação ele nem sabe que ela existe.",
        "Uma tabela curta de cobertura por tema custa pouco e torna a falha auditável. Em sistemas longos, combine com checkpoints para retomar do ponto da falha em vez de recomeçar.",
        "Checkpoint é o estado de cada etapa salvo fora da conversa, para que a retomada aproveite o que já está pronto. E lacuna não se preenche com o conhecimento geral do modelo: isso mistura suposição com apuração. Também não basta um aviso genérico de que pode haver erros, nem omitir o tema que ficou fraco; diga qual tema, com que sustentação e por quê."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "| Tema | Cobertura | Observação |\n|---|---|---|\n| Mercado | boa (4 fontes) | |\n| Regulação | parcial | base legislativa com timeout; dados até 2025 |"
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
      1
    ],
    "K4": [
      4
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
      5
    ]
  },
  "armadilhas": [
    "Devolver lista vazia com status de sucesso quando a fonte falhou.",
    "Encerrar o fluxo inteiro por causa de um subagente com problema.",
    "Propagar uma mensagem genérica sem a consulta tentada nem os parciais.",
    "Repetir indefinidamente dentro do subagente sem avisar o coordenador."
  ],
  "cartoes": [
    {
      "pergunta": "O que um erro propagado deve conter?",
      "resposta": "Tipo de falha, o que foi tentado, resultados parciais e alternativas."
    },
    {
      "pergunta": "Vazio válido x falha de acesso?",
      "resposta": "No vazio a consulta rodou e não há correspondências; na falha não se sabe."
    },
    {
      "pergunta": "Quem trata falhas transitórias?",
      "resposta": "O subagente, com retry limitado; só o que não resolve sobe."
    },
    {
      "pergunta": "O que são anotações de cobertura?",
      "resposta": "Indicação, na síntese, do que está bem sustentado e do que ficou com lacuna."
    }
  ],
  "noExame": "Quase sempre vence a opção que devolve contexto estruturado e deixa o coordenador decidir. Perdem: status genérico, sucesso falso e derrubar tudo.",
  "fontes": [
    {
      "titulo": "Anthropic Engineering: How we built our multi-agent research system",
      "url": "https://www.anthropic.com/engineering/multi-agent-research-system",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: Subagents",
      "url": "https://code.claude.com/docs/en/sub-agents",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
