(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m5-3', [
    {
      "id": "q-5.3-01",
      "ts": "5.3",
      "enunciado": "Um subagente consulta uma base de patentes que responde 403. Hoje ele devolve {\"results\": []}. O relatório final afirma que não há patentes sobre o tema. O que corrigir?",
      "certa": {
        "texto": "Reportar falha de permissão, distinta de uma busca sem correspondências",
        "porque": "O coordenador passa a saber que a base não foi consultada."
      },
      "erradas": [
        {
          "texto": "Repetir a chamada até a base devolver algum resultado",
          "porque": "403 não é transitório; repetir não muda nada."
        },
        {
          "texto": "Instruir a síntese a desconfiar de listas vazias",
          "porque": "Sem status, ela não distingue os dois casos."
        },
        {
          "texto": "Encerrar a pesquisa inteira sempre que alguma das bases consultadas devolver uma lista vazia",
          "porque": "Vazio pode ser resposta legítima."
        }
      ]
    },
    {
      "id": "q-5.3-02",
      "ts": "5.3",
      "enunciado": "O subagente de inventário consulta três depósitos e um deles continua fora do ar após as tentativas. O coordenador precisa decidir se promete a entrega. O que o subagente deve devolver?",
      "certa": {
        "texto": "Saldo dos dois depósitos, qual ficou sem consulta, o motivo e como obtê-lo depois",
        "porque": "O coordenador sabe o que é sólido, o que falta e quais saídas existem."
      },
      "erradas": [
        {
          "texto": "A soma dos dois saldos como estoque total, para o coordenador responder sem demora",
          "porque": "Apresenta um total parcial como se fosse completo."
        },
        {
          "texto": "Apenas o aviso de que o inventário está indisponível no momento, sem os saldos",
          "porque": "Descarta dois resultados válidos e o contexto da falha."
        },
        {
          "texto": "O último saldo conhecido do terceiro depósito, somado aos demais sem ressalva",
          "porque": "Mistura dado antigo com atual sem avisar."
        }
      ]
    },
    {
      "id": "q-5.3-03",
      "ts": "5.3",
      "enunciado": "Cada timeout momentâneo de uma API interna sobe até o coordenador, que gasta turnos decidindo o óbvio. O que ajustar?",
      "certa": {
        "texto": "Retry limitado no subagente e propagar só o que persistir",
        "porque": "Falha transitória é resolvida perto da origem."
      },
      "erradas": [
        {
          "texto": "Retry ilimitado no subagente até a API voltar",
          "porque": "Pode travar o fluxo e consumir orçamento sem aviso."
        },
        {
          "texto": "Ocultar os timeouts devolvendo sucesso com dados vazios",
          "porque": "Suprime a falha."
        },
        {
          "texto": "Aumentar o número de turnos do coordenador",
          "porque": "Paga mais pelo mesmo ruído."
        }
      ]
    },
    {
      "id": "q-5.3-04",
      "ts": "5.3",
      "enunciado": "Num fluxo de due diligence com 7 subagentes, um falha definitivamente. Seis já concluíram. Qual a melhor política padrão?",
      "certa": {
        "texto": "Seguir com os seis e marcar no relatório a lacuna causada pelo sétimo",
        "porque": "Preserva o trabalho e deixa a limitação visível."
      },
      "erradas": [
        {
          "texto": "Descartar tudo e reiniciar o fluxo do zero",
          "porque": "Desperdiça resultados válidos."
        },
        {
          "texto": "Entregar o relatório como completo, já que seis de sete bastam",
          "porque": "Omite informação que o leitor precisa."
        },
        {
          "texto": "Pedir ao subagente de síntese que preencha a área faltante com conhecimento geral",
          "porque": "Mistura suposição com apuração."
        }
      ]
    },
    {
      "id": "q-5.3-05",
      "ts": "5.3",
      "enunciado": "Um subagente obteve 3 de 10 documentos antes de o serviço cair de vez. O que ele deve devolver?",
      "certa": {
        "texto": "Os 3 documentos, o que faltou e a causa da interrupção",
        "porque": "Parciais mais contexto permitem decidir o complemento."
      },
      "erradas": [
        {
          "texto": "Apenas o erro, pois resultados parciais podem induzir conclusões erradas",
          "porque": "Joga fora dados úteis; o risco se trata anotando."
        },
        {
          "texto": "Os 3 documentos com status de sucesso",
          "porque": "Sugere que a coleta está completa."
        },
        {
          "texto": "Nada até conseguir os 10 documentos",
          "porque": "Bloqueia o coordenador indefinidamente."
        }
      ]
    },
    {
      "id": "q-5.3-06",
      "ts": "5.3",
      "enunciado": "A consulta de histórico de um cliente novo retorna zero registros sem erro algum. Como o subagente deve reportar?",
      "certa": {
        "texto": "Sucesso com resultado vazio, indicando o que foi pesquisado",
        "porque": "É um achado válido: não há histórico."
      },
      "erradas": [
        {
          "texto": "Falha recuperável, para o coordenador repetir a consulta depois",
          "porque": "Provoca retries inúteis."
        },
        {
          "texto": "Erro de validação dos parâmetros de entrada",
          "porque": "Os parâmetros foram aceitos."
        },
        {
          "texto": "Sucesso com um registro sintético \"cliente sem dados\"",
          "porque": "Polui o conjunto com um item falso."
        }
      ]
    },
    {
      "id": "q-5.3-07",
      "ts": "5.3",
      "enunciado": "Que instrução ao agente de síntese melhor lida com fontes indisponíveis em parte da pesquisa?",
      "certa": {
        "texto": "Indicar por tema o nível de sustentação e as lacunas, com a causa",
        "porque": "O leitor sabe em que confiar."
      },
      "erradas": [
        {
          "texto": "Omitir os temas com pouca fonte para manter o relatório assertivo",
          "porque": "Esconde que o escopo não foi coberto."
        },
        {
          "texto": "Colocar um aviso genérico de que pode haver erros",
          "porque": "Não diz onde está o problema."
        },
        {
          "texto": "Igualar o tamanho de todas as seções do relatório",
          "porque": "Disfarça a diferença de evidência."
        }
      ]
    },
    {
      "id": "q-5.3-08",
      "ts": "5.3",
      "enunciado": "A verificação de identidade falha por indisponibilidade antes de uma transferência de valores. Um dev propõe seguir com \"modo degradado\". Qual a avaliação correta?",
      "certa": {
        "texto": "Interromper a transferência e reportar, pois o passo é pré-requisito",
        "porque": "Degradar não serve quando o dado é obrigatório para a ação."
      },
      "erradas": [
        {
          "texto": "Seguir com a transferência e anotar no resultado que a identidade ficou pendente de verificação",
          "porque": "A anotação não desfaz o risco financeiro."
        },
        {
          "texto": "Seguir se o valor for parecido com o histórico do cliente",
          "porque": "Heurística não substitui verificação."
        },
        {
          "texto": "Devolver verificação vazia como sucesso e auditar depois",
          "porque": "É supressão silenciosa em passo crítico."
        }
      ]
    },
    {
      "id": "q-5.3-09",
      "ts": "5.3",
      "enunciado": "O coordenador recebe {\"status\":\"failed\"} de três subagentes por razões diferentes e reage igual aos três. Qual a causa raiz?",
      "certa": {
        "texto": "O status genérico não informa o tipo de falha nem se cabe repetir",
        "porque": "Sem essa informação as reações não podem variar."
      },
      "erradas": [
        {
          "texto": "O coordenador usa um modelo pequeno demais para diferenciar as causas",
          "porque": "Nenhum modelo infere o que não foi enviado."
        },
        {
          "texto": "Os subagentes deveriam falar entre si antes de responder",
          "porque": "Quebra o hub-and-spoke e não cria contexto de erro."
        },
        {
          "texto": "Há subagentes demais para um só coordenador tratar",
          "porque": "A contagem não explica a reação uniforme."
        }
      ]
    },
    {
      "id": "q-5.3-10",
      "ts": "5.3",
      "enunciado": "Uma pesquisa de 40 minutos cai no minuto 35 por falha em uma fonte, e o time reexecuta tudo. Que mudança reduz o desperdício mantendo a correção?",
      "certa": {
        "texto": "Salvar o estado de cada etapa e retomar do ponto da falha",
        "porque": "Checkpoints evitam refazer o que já está válido."
      },
      "erradas": [
        {
          "texto": "Capturar a falha e concluir como se a fonte não existisse",
          "porque": "Gera resultado incompleto sem aviso."
        },
        {
          "texto": "Aumentar o timeout global para várias horas",
          "porque": "Não trata a falha nem preserva o progresso."
        },
        {
          "texto": "Remover do fluxo toda fonte que já falhou uma vez",
          "porque": "Reduz cobertura por um evento pontual."
        }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
