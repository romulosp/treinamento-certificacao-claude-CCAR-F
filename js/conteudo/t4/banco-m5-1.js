(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m5-1', [
  {
    "id": "q-5.1-01",
    "ts": "5.1",
    "enunciado": "Um agente de cobrança resume os turnos antigos quando a conversa passa de 30 mensagens. Depois do resumo, ele passou a citar parcelas e datas de vencimento erradas. Qual mudança ataca a causa?",
    "certa": {
      "texto": "Manter valores e datas em um bloco estruturado, fora do resumo, reenviado a cada turno",
      "porque": "Os dados exatos deixam de depender da compressão feita pelo resumidor."
    },
    "erradas": [
      {
        "texto": "Pedir no prompt de resumo que o texto seja o mais fiel possível aos números citados",
        "porque": "Continua sendo compressão probabilística; a perda só fica menos frequente."
      },
      {
        "texto": "Resumir com mais frequência, para que cada resumo cubra um trecho menor",
        "porque": "Mais passagens de resumo significam mais chances de degradar o dado."
      },
      {
        "texto": "Trocar para um modelo com janela maior e manter o mesmo resumo a cada 30 mensagens",
        "porque": "O resumo é o que destrói o dado; a janela não muda isso."
      }
    ]
  },
  {
    "id": "q-5.1-02",
    "ts": "5.1",
    "enunciado": "Um backend grava a conversa no banco, mas envia à Messages API apenas a mensagem atual do usuário. Os usuários reclamam que o assistente \"esquece\" o que acabaram de dizer. O que corrigir?",
    "certa": {
      "texto": "Enviar o histórico da conversa em messages a cada requisição",
      "porque": "A API é stateless; a coerência vem do histórico enviado pelo cliente."
    },
    "erradas": [
      {
        "texto": "Informar no system prompt que o usuário continua a conversa anterior",
        "porque": "A frase não traz o conteúdo anterior."
      },
      {
        "texto": "Aumentar max_tokens para o modelo ter espaço para recordar",
        "porque": "max_tokens limita a saída e não dá memória."
      },
      {
        "texto": "Enviar um session_id em metadata para a API recuperar o histórico",
        "porque": "A Messages API não reconstrói conversas a partir de um identificador seu."
      }
    ]
  },
  {
    "id": "q-5.1-03",
    "ts": "5.1",
    "enunciado": "Um agente logístico consulta get_shipment, que devolve 60 campos. A decisão de reagendar usa 6. Após dez consultas, a qualidade cai. Qual a intervenção mais direta?",
    "certa": {
      "texto": "Filtrar o resultado para os 6 campos antes que entre no histórico",
      "porque": "Evita que o volume irrelevante se acumule e seja reenviado."
    },
    "erradas": [
      {
        "texto": "Instruir o modelo a ignorar os campos que não forem úteis ao reagendamento",
        "porque": "Os tokens continuam no contexto competindo por atenção."
      },
      {
        "texto": "Limitar a sessão a cinco consultas por conversa",
        "porque": "Corta capacidade do produto em vez de cortar desperdício."
      },
      {
        "texto": "Resumir a conversa inteira depois de cada consulta",
        "porque": "Gasta uma chamada extra e arrisca perder dados exatos."
      }
    ]
  },
  {
    "id": "q-5.1-04",
    "ts": "5.1",
    "enunciado": "Um relatório agregado traz a saída de 12 analistas concatenada. A recomendação final ignora com frequência o que veio dos analistas 5 a 8. O que fazer primeiro?",
    "certa": {
      "texto": "Abrir a entrada com os achados principais de todos e separar o detalhe em seções rotuladas",
      "porque": "Mitiga o efeito de posição e torna cada bloco localizável."
    },
    "erradas": [
      {
        "texto": "Embaralhar a ordem dos analistas a cada execução",
        "porque": "Só muda quem é prejudicado em cada rodada."
      },
      {
        "texto": "Acrescentar ao final da entrada um pedido explícito para dar o mesmo peso ao que cada um dos analistas escreveu",
        "porque": "Não altera a estrutura que causa a omissão."
      },
      {
        "texto": "Elevar a temperatura para o modelo explorar mais partes do texto",
        "porque": "Temperatura não controla atenção à posição."
      }
    ]
  },
  {
    "id": "q-5.1-05",
    "ts": "5.1",
    "enunciado": "Num atendimento, o cliente tratou de dois pedidos: um estorno de R$ 80 e uma troca de tamanho. O agente acabou oferecendo o estorno no pedido da troca. Que desenho previne isso?",
    "certa": {
      "texto": "Registrar cada problema com order id, valor e status próprios em uma camada de contexto",
      "porque": "Os dados ficam associados ao pedido certo sem depender da narrativa."
    },
    "erradas": [
      {
        "texto": "Obrigar o cliente a abrir um atendimento separado para cada pedido, sem registro conjunto de valores",
        "porque": "Transfere ao cliente uma limitação do sistema."
      },
      {
        "texto": "Reduzir o histórico para os três últimos turnos da conversa",
        "porque": "Aumenta a chance de perder qual valor é de qual pedido."
      },
      {
        "texto": "Adicionar ao system prompt um lembrete para não confundir pedidos",
        "porque": "Não fornece a associação que se perdeu."
      }
    ]
  },
  {
    "id": "q-5.1-06",
    "ts": "5.1",
    "enunciado": "Para economizar, um time mantém só os últimos 8 turnos (sliding window). Em conversas longas, o agente volta a pedir o número do contrato informado no início. Qual ajuste preserva a economia?",
    "certa": {
      "texto": "Extrair o número do contrato para um bloco persistente e manter a janela",
      "porque": "Fatos essenciais deixam de depender da idade do turno."
    },
    "erradas": [
      {
        "texto": "Abandonar a janela e enviar sempre todo o histórico",
        "porque": "Resolve o esquecimento e joga fora a economia."
      },
      {
        "texto": "Aumentar a janela para 16 turnos",
        "porque": "Apenas adia o ponto em que o dado sai."
      },
      {
        "texto": "Pedir ao modelo que repita o número do contrato em todas as respostas",
        "porque": "Depende do modelo lembrar de repetir e polui a conversa."
      }
    ]
  },
  {
    "id": "q-5.1-07",
    "ts": "5.1",
    "enunciado": "O agente de síntese recebe de três subagentes textos longos com o raciocínio completo de cada um e estoura o orçamento de contexto. Onde agir?",
    "certa": {
      "texto": "Nos subagentes: devolver fatos, citações e relevância em formato estruturado",
      "porque": "Reduz o volume na origem preservando o que a síntese precisa."
    },
    "erradas": [
      {
        "texto": "Na síntese: truncar cada texto recebido nos primeiros 2 mil tokens",
        "porque": "Corta por posição e pode descartar o achado principal."
      },
      {
        "texto": "No coordinator: enviar cada um dos três textos à síntese em uma conversa independente das outras",
        "porque": "A síntese deixa de comparar as fontes entre si."
      },
      {
        "texto": "Na síntese: instruir o modelo a ler por alto os trechos de raciocínio",
        "porque": "Os tokens já ocuparam a janela."
      }
    ]
  },
  {
    "id": "q-5.1-08",
    "ts": "5.1",
    "enunciado": "Um pipeline de pesquisa mistura estatísticas de 2023 e 2026 e a síntese as trata como contraditórias. O que exigir dos subagentes?",
    "certa": {
      "texto": "Data de coleta ou publicação e método em cada achado estruturado",
      "porque": "Permite distinguir evolução temporal de conflito real."
    },
    "erradas": [
      {
        "texto": "Que descartem qualquer fonte com mais de um ano",
        "porque": "Perde série histórica e não explica as diferenças restantes."
      },
      {
        "texto": "Que devolvam um único número por tema, já reconciliado",
        "porque": "Esconde a divergência e o critério usado."
      },
      {
        "texto": "Que ordenem os achados do mais recente para o mais antigo no texto",
        "porque": "Ordem não é metadado; a data pode se perder na síntese."
      }
    ]
  },
  {
    "id": "q-5.1-09",
    "ts": "5.1",
    "enunciado": "Um agente expõe 45 tools em toda requisição, embora cada fluxo use cerca de 6. A conversa longa estoura a janela mais cedo do que o previsto. Qual explicação e ação procedem?",
    "certa": {
      "texto": "As definições de tools também ocupam contexto; expor só as do fluxo",
      "porque": "Schemas e descrições são enviados a cada requisição."
    },
    "erradas": [
      {
        "texto": "As definições ficam fora da janela de contexto, portanto a causa está apenas no tamanho do histórico",
        "porque": "Falso: elas contam como entrada."
      },
      {
        "texto": "Tools só ocupam contexto quando são chamadas; nada a mudar",
        "porque": "A definição ocupa espaço mesmo sem chamada."
      },
      {
        "texto": "Encurtar os nomes das 45 tools para economizar tokens",
        "porque": "O peso está em descrições e schemas, e nomes crípticos pioram a seleção."
      }
    ]
  },
  {
    "id": "q-5.1-10",
    "ts": "5.1",
    "enunciado": "Ao resumir sessões de suporte, o sistema registra \"cliente insatisfeito com prazo\". Na retomada, o agente oferece 10 dias, mas o cliente havia dito que só aceitaria até o dia 12. O que faltou preservar?",
    "certa": {
      "texto": "A expectativa declarada pelo cliente, como fato explícito com data",
      "porque": "Expectativas declaradas são dado crítico que o resumo vago apaga."
    },
    "erradas": [
      {
        "texto": "O tom emocional de cada mensagem, para calibrar a resposta seguinte",
        "porque": "Tom não informa o limite aceito."
      },
      {
        "texto": "A lista de tools chamadas na sessão anterior",
        "porque": "Não contém o que o cliente disse."
      },
      {
        "texto": "O raciocínio do modelo em cada resposta",
        "porque": "Volume alto e não garante o dado."
      }
    ]
  }
]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
