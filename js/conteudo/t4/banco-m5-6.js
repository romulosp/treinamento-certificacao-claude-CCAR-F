(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m5-6', [
    {
      "id": "q-5.6-01",
      "ts": "5.6",
      "enunciado": "O relatório final de um sistema multiagente traz números corretos, mas ninguém consegue dizer de onde vieram. Os subagentes devolvem resumos em prosa. O que mudar?",
      "certa": {
        "texto": "Exigir claims estruturados com fonte e trecho, preservados na síntese",
        "porque": "A atribuição vira dado que atravessa as etapas."
      },
      "erradas": [
        {
          "texto": "Pedir à síntese que acrescente referências plausíveis ao final",
          "porque": "Gera referências sem vínculo verificável."
        },
        {
          "texto": "Anexar no rodapé a lista completa de todas as URLs que foram visitadas",
          "porque": "Não liga afirmação a fonte."
        },
        {
          "texto": "Aumentar o tamanho dos resumos dos subagentes",
          "porque": "Mais prosa não garante atribuição."
        }
      ]
    },
    {
      "id": "q-5.6-02",
      "ts": "5.6",
      "enunciado": "Duas fontes confiáveis informam participação de mercado de 34% e 41% para a mesma empresa. O que o agente de análise deve entregar?",
      "certa": {
        "texto": "Os dois valores atribuídos, com o conflito anotado para o coordenador",
        "porque": "Preserva a informação para quem vai reconciliar."
      },
      "erradas": [
        {
          "texto": "A média, 37,5%, como melhor estimativa",
          "porque": "Cria um número que nenhuma fonte afirma."
        },
        {
          "texto": "O valor da fonte encontrada primeiro",
          "porque": "Ordem de busca não é critério."
        },
        {
          "texto": "Nenhum dos dois, registrando apenas que os dados disponíveis são inconsistentes",
          "porque": "Omite um achado relevante."
        }
      ]
    },
    {
      "id": "q-5.6-03",
      "ts": "5.6",
      "enunciado": "A síntese afirmou que há contradição: desemprego de 9% em uma fonte e 6% em outra. As coletas tinham três anos de diferença. O que faltava?",
      "certa": {
        "texto": "A data de coleta em cada achado estruturado",
        "porque": "Permitiria ler como mudança no tempo."
      },
      "erradas": [
        {
          "texto": "Uma regra para sempre preferir o menor número",
          "porque": "Regra sem base."
        },
        {
          "texto": "Mais fontes, para formar maioria",
          "porque": "Maioria não explica o período."
        },
        {
          "texto": "Um subagente exclusivo para resolver contradições",
          "porque": "Sem datas ele teria o mesmo problema."
        }
      ]
    },
    {
      "id": "q-5.6-04",
      "ts": "5.6",
      "enunciado": "Uma fonte descreve um resultado como \"preliminar, amostra de 40\". O relatório o apresenta como fato. Que instrução corrige?",
      "certa": {
        "texto": "Manter a caracterização e o método da fonte e separar o que é contestado",
        "porque": "O grau de certeza chega ao leitor."
      },
      "erradas": [
        {
          "texto": "Excluir todo resultado com amostra pequena",
          "porque": "Perde sinal útil; o caso é apresentar com ressalva."
        },
        {
          "texto": "Acrescentar a expressão \"segundo especialistas\" antes de cada um dos achados do relatório",
          "porque": "Vago e sem atribuição real."
        },
        {
          "texto": "Usar tom mais cauteloso no relatório inteiro",
          "porque": "Enfraquece igualmente o que é sólido."
        }
      ]
    },
    {
      "id": "q-5.6-05",
      "ts": "5.6",
      "enunciado": "O relatório mistura balanço trimestral, repercussão na imprensa e análise de arquitetura, tudo em bullets. Qual orientação melhora a síntese?",
      "certa": {
        "texto": "Tabela para financeiro, prosa para notícias e listas para achados técnicos",
        "porque": "O formato acompanha a natureza do conteúdo."
      },
      "erradas": [
        {
          "texto": "Converter tudo em tabela para uniformizar",
          "porque": "Narrativa em tabela perde encadeamento."
        },
        {
          "texto": "Converter tudo em prosa contínua",
          "porque": "Comparações numéricas ficam difíceis."
        },
        {
          "texto": "Manter tudo em bullets, usando níveis de aninhamento para separar cada tipo de conteúdo",
          "porque": "Não resolve a inadequação."
        }
      ]
    },
    {
      "id": "q-5.6-06",
      "ts": "5.6",
      "enunciado": "O coordenador combina achados de dois subagentes que citam o mesmo fato de fontes diferentes. Como fundir?",
      "certa": {
        "texto": "Um claim com as duas fontes listadas",
        "porque": "Fusão sem perder nenhuma atribuição."
      },
      "erradas": [
        {
          "texto": "Um claim com a fonte do subagente que respondeu antes",
          "porque": "Descarta evidência de corroboração."
        },
        {
          "texto": "Dois parágrafos separados, repetindo o fato",
          "porque": "Duplica e sugere achados distintos."
        },
        {
          "texto": "Um claim sem fonte, por haver consenso",
          "porque": "Consenso sem referência não se verifica."
        }
      ]
    },
    {
      "id": "q-5.6-07",
      "ts": "5.6",
      "enunciado": "Uma fonte não traz data de publicação, e o schema exige o campo. O que é correto?",
      "certa": {
        "texto": "Permitir nulo e sinalizar que a data é desconhecida",
        "porque": "Evita uma data inventada."
      },
      "erradas": [
        {
          "texto": "Preencher o campo com a data em que a coleta foi feita",
          "porque": "Confunde coleta com publicação."
        },
        {
          "texto": "Estimar o ano pelo estilo do texto",
          "porque": "É palpite apresentado como dado."
        },
        {
          "texto": "Descartar o campo de data de todas as fontes",
          "porque": "Perde a informação onde ela existe."
        }
      ]
    },
    {
      "id": "q-5.6-08",
      "ts": "5.6",
      "enunciado": "Ao revisar respostas sobre documentos, o time quer poder conferir cada afirmação rapidamente. Qual técnica ajuda mais?",
      "certa": {
        "texto": "Exigir trecho citado que sustente cada afirmação, retirando a que não tiver",
        "porque": "Torna a saída auditável e reduz invenção."
      },
      "erradas": [
        {
          "texto": "Pedir ao modelo que declare, antes de cada resposta, se está seguro do que vai afirmar",
          "porque": "Declaração não é evidência."
        },
        {
          "texto": "Limitar a resposta a três frases",
          "porque": "Curto não significa verificável."
        },
        {
          "texto": "Pedir uma segunda resposta e entregar sempre a mais longa",
          "porque": "Comprimento não indica apoio em fonte."
        }
      ]
    },
    {
      "id": "q-5.6-09",
      "ts": "5.6",
      "enunciado": "O documento analisado contém dois totais de receita diferentes em páginas distintas. O que o subagente de análise faz?",
      "certa": {
        "texto": "Conclui a análise incluindo ambos, com as páginas e a anotação",
        "porque": "Não bloqueia o fluxo nem esconde o problema."
      },
      "erradas": [
        {
          "texto": "Interrompe e devolve erro fatal ao coordenador",
          "porque": "O conflito é dado, não falha de execução."
        },
        {
          "texto": "Usa o total da última página, por ser provavelmente o revisado",
          "porque": "Escolha não sustentada."
        },
        {
          "texto": "Omite a receita do resultado",
          "porque": "Retira informação relevante."
        }
      ]
    },
    {
      "id": "q-5.6-10",
      "ts": "5.6",
      "enunciado": "Entre pesquisa e relatório há três etapas de resumo. Qual contrato evita a perda de proveniência?",
      "certa": {
        "texto": "Cada etapa recebe e devolve o mapeamento claim-fonte",
        "porque": "O vínculo não depende da prosa."
      },
      "erradas": [
        {
          "texto": "Só a primeira etapa guarda as fontes, e a última as adivinha",
          "porque": "Quebra o vínculo no meio."
        },
        {
          "texto": "As fontes são enviadas apenas quando o usuário pede",
          "porque": "Depois do resumo não há como recompor."
        },
        {
          "texto": "A última etapa recebe o texto mais curto possível",
          "porque": "Compressão sem estrutura é o que causa a perda."
        }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
