(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m5-6",
  "trilha": "t4",
  "tipo": "estudo",
  "taskStatement": "5.6",
  "titulo": "Proveniência e incerteza em síntese",
  "resumo": "Como manter cada afirmação ligada à sua fonte e apresentar divergências sem decidir por conta própria.",
  "cenas": [
    {
      "titulo": "Onde a atribuição se perde",
      "paragrafos": [
        "Cada etapa de resumo tende a juntar frases de fontes diferentes em um parágrafo liso, e a ligação entre afirmação e documento desaparece. Na ponta, ninguém consegue verificar o número.",
        "Trate o vínculo afirmação-fonte como dado, não como texto: os subagentes devolvem, e a síntese preserva e funde, uma lista de claims com URL ou documento, trecho e localização.",
        "Claim é cada afirmação verificável. Quando dois subagentes trazem o mesmo fato de fontes diferentes, a fusão gera um único claim com as duas fontes na lista. Manter só uma delas perde a corroboração, repetir o fato em dois parágrafos sugere achados distintos e tirar a fonte porque há consenso impede a verificação."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{ \"claim\": \"O mercado cresceu 12% em 2025\",\n  \"sources\": [ { \"doc\": \"anuario-2026.pdf\", \"page\": 8,\n                 \"excerpt\": \"...\", \"published\": \"2026-02\" } ],\n  \"method\": \"faturamento declarado\" }"
      }
    },
    {
      "titulo": "Conflitos: anote, não escolha",
      "paragrafos": [
        "Duas fontes respeitáveis com 12% e 7% não se resolvem escolhendo a que soa melhor nem tirando a média. O agente de análise conclui o trabalho com os dois valores, anota o conflito e a possível causa (base, período, método).",
        "Quem reconcilia é o coordenador, antes da síntese, ou o leitor, com as duas atribuições à vista.",
        "Isso vale também quando a divergência está dentro de um mesmo documento, em páginas diferentes: o conflito é um dado a registrar, não uma falha que interrompe o trabalho. Quando são duas versões de uma política ou de uma decisão, apresente ambas com fonte e data. Se não houver uma regra clara de qual prevalece, e a resposta tiver consequência, encaminhe a um humano. O número de documentos que repetem uma versão não prova que ela está em vigor."
      ]
    },
    {
      "titulo": "Data muda a interpretação",
      "paragrafos": [
        "Um número de 2023 e outro de 2026 podem ser uma tendência, não uma contradição. Exija data de publicação ou de coleta em toda saída estruturada.",
        "Se a data não existir na fonte, diga que não existe. Não deixe o modelo preencher.",
        "Data de publicação e data de coleta são informações diferentes e não devem ser trocadas uma pela outra. No schema, permita valor nulo no campo de data de publicação, para que o desconhecido apareça como desconhecido. Um campo obrigatório sem essa saída empurra o modelo a inventar."
      ]
    },
    {
      "titulo": "Relatório que mostra o grau de certeza",
      "paragrafos": [
        "Separe o que está bem estabelecido do que está contestado, mantendo a caracterização original da fonte (\"estimativa preliminar\" não vira fato) e o contexto de método.",
        "Permitir que o modelo diga que não há base suficiente reduz alucinação. Exigir um trecho citado para cada afirmação torna a revisão objetiva; a API tem o recurso de citations para documentos fornecidos.",
        "A regra completa é: se não houver trecho que sustente a afirmação, ela é retirada ou marcada como sem base. Perguntar ao modelo se ele está seguro, encurtar a resposta ou escolher a mais longa entre duas tentativas não substitui a evidência."
      ],
      "codigo": {
        "linguagem": "markdown",
        "texto": "## Bem estabelecido\n## Contestado\n- Crescimento em 2025: 12% (anuário, faturamento) x 7% (instituto, volume)\n## Sem base suficiente"
      }
    },
    {
      "titulo": "Formato segue o conteúdo",
      "paragrafos": [
        "Dados financeiros em tabela, notícias em prosa, achados técnicos em lista estruturada. Forçar tudo em bullets ou em parágrafos esconde comparações ou destrói narrativa.",
        "Defina isso no prompt de síntese com um exemplo curto por tipo de conteúdo."
      ]
    }
  ],
  "cobertura": {
    "K1": [
      1
    ],
    "K2": [
      1
    ],
    "K3": [
      2
    ],
    "K4": [
      3
    ],
    "S1": [
      1
    ],
    "S2": [
      4
    ],
    "S3": [
      2
    ],
    "S4": [
      3
    ],
    "S5": [
      5
    ]
  },
  "armadilhas": [
    "Deixar a síntese receber só prosa e esperar que ela reconstrua as fontes.",
    "Resolver estatísticas divergentes com média ou com a primeira encontrada.",
    "Comparar números sem data de referência.",
    "Uniformizar todo o relatório no mesmo formato."
  ],
  "cartoes": [
    {
      "pergunta": "Como preservar atribuição?",
      "resposta": "Mapeamentos estruturados afirmação-fonte mantidos e fundidos em cada etapa."
    },
    {
      "pergunta": "Fontes confiáveis divergem: o que fazer?",
      "resposta": "Incluir os dois valores com atribuição e anotar o conflito."
    },
    {
      "pergunta": "Por que exigir datas?",
      "resposta": "Para não confundir evolução no tempo com contradição."
    },
    {
      "pergunta": "Que seções ajudam a mostrar incerteza?",
      "resposta": "Estabelecido, contestado e sem base suficiente."
    },
    {
      "pergunta": "Como escolher o formato na síntese?",
      "resposta": "Pelo conteúdo: tabela, prosa ou lista estruturada."
    }
  ],
  "naDocumentacaoAtual": "Para documentos enviados à API, o recurso de citations devolve o trecho exato que sustenta cada afirmação; em um sistema multiagente você ainda precisa propagar o mapeamento entre etapas.",
  "fontes": [
    {
      "titulo": "Anthropic Engineering: How we built our multi-agent research system",
      "url": "https://www.anthropic.com/engineering/multi-agent-research-system",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Platform Docs: Reduce hallucinations",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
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
