(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m5-5",
  "trilha": "t4",
  "tipo": "estudo",
  "taskStatement": "5.5",
  "titulo": "Revisão humana e calibração de confiança",
  "resumo": "Como decidir o que pode ser automatizado numa extração e onde gastar o tempo escasso dos revisores.",
  "cenas": [
    {
      "titulo": "A média esconde o buraco",
      "paragrafos": [
        "97% de acerto global pode conviver com 60% em um tipo de documento raro ou em um campo específico, como data de vigência em contratos digitalizados. A média é dominada pelo que é volumoso e fácil.",
        "Antes de reduzir revisão, quebre a métrica por tipo de documento e por campo. Automatize os segmentos que sustentam o nível exigido; mantenha revisão nos demais."
      ],
      "codigo": {
        "linguagem": "text",
        "texto": "tipo         campo          n     acerto\nnota_fiscal  valor_total  4200    99,4%\ncontrato     vigencia_fim  180    71,0%   <- não automatizar"
      }
    },
    {
      "titulo": "Amostra estratificada do que \"está certo\"",
      "paragrafos": [
        "Erros em extrações de alta confiança não aparecem se ninguém as olha. Sorteie continuamente uma amostra dentro de cada estrato (tipo, campo, faixa de confiança, origem) e revise às cegas.",
        "Amostra aleatória simples quase não pega os estratos pequenos. A estratificação mede o erro onde importa e revela padrões novos, como um layout que o fornecedor mudou."
      ]
    },
    {
      "titulo": "Confiança por campo, calibrada",
      "paragrafos": [
        "Peça uma confiança por campo, não por documento. O número cru não é probabilidade: compare-o com um conjunto de validação rotulado e descubra qual limiar entrega a taxa de erro aceitável para cada campo.",
        "Recalibre quando mudar modelo, prompt ou mix de documentos. Isso é diferente de usar a confiança autodeclarada como gatilho de escalação sem validação nenhuma.",
        "O formato de saída que você define, o schema, deve trazer para cada campo o valor, a confiança e, quando houver dúvida, o motivo, como uma página ilegível. Assim o revisor vai direto ao ponto duvidoso. Uma nota única para o documento inteiro, um simples sim ou não dizendo se o documento parece difícil ou a contagem de tokens gastos não dizem o que conferir."
      ],
      "codigo": {
        "linguagem": "json",
        "texto": "{ \"valor_total\": { \"value\": 1890.5, \"confidence\": 0.97 },\n  \"vigencia_fim\": { \"value\": null, \"confidence\": 0.20, \"reason\": \"data ilegível na p. 3\" } }"
      }
    },
    {
      "titulo": "Roteamento para quem revisa",
      "paragrafos": [
        "Revisor é recurso limitado. Vai para a fila o que tem confiança abaixo do limiar calibrado ou fonte ambígua ou contraditória (dois valores diferentes no mesmo documento). Ordene por risco: campo que dispara pagamento antes de campo descritivo.",
        "Feche o ciclo: a correção do revisor vira dado rotulado para recalibrar e evidência para ajustar o prompt.",
        "Quando o documento se contradiz, o pipeline não decide sozinho: registre os dois valores com o local de cada um, marque o conflito e envie à revisão. Escolher um sem registro, calcular a média ou deixar o campo vazio e aprovar apaga a divergência que o humano precisava ver."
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
      1
    ],
    "S1": [
      2
    ],
    "S2": [
      1
    ],
    "S3": [
      3
    ],
    "S4": [
      4
    ]
  },
  "armadilhas": [
    "Aprovar automação com base em um único número de acurácia.",
    "Revisar só o que o modelo marca como incerto e nunca auditar o resto.",
    "Tratar a confiança declarada como probabilidade sem validar contra rótulos.",
    "Usar o mesmo limiar para todos os campos e tipos de documento."
  ],
  "cartoes": [
    {
      "pergunta": "Por que segmentar a acurácia?",
      "resposta": "A média global pode ocultar segmentos com desempenho ruim."
    },
    {
      "pergunta": "Para que a amostra estratificada de alta confiança?",
      "resposta": "Medir erro onde ninguém revisa e detectar padrões novos."
    },
    {
      "pergunta": "Como calibrar confiança?",
      "resposta": "Comparando com conjunto rotulado e escolhendo limiares por campo."
    },
    {
      "pergunta": "O que priorizar na revisão?",
      "resposta": "Baixa confiança e fontes ambíguas ou contraditórias, por risco."
    }
  ],
  "noExame": "Se a proposta é reduzir revisão humana, a resposta certa pede primeiro validação por tipo e campo. Depois, amostragem contínua e limiares calibrados.",
  "fontes": [
    {
      "titulo": "Claude Platform Docs: Reduce hallucinations",
      "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Anthropic Engineering: Effective context engineering for AI agents",
      "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
