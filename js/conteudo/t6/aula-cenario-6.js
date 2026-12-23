(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "cenario-6",
  "trilha": "t6",
  "tipo": "cenario",
  "cenario": "c6",
  "titulo": "Cenário 6: Extração de dados estruturados",
  "resumo": "O sistema extrai dados de documentos não estruturados, valida contra um schema e alimenta outros sistemas. Domínios principais: 4 e 5.",
  "cenas": [
    {
      "titulo": "Forma garantida",
      "paragrafos": [
        "Tool use com JSON Schema elimina erro de sintaxe. tool_choice escolhe entre deixar livre, obrigar alguma ferramenta ou forçar uma específica.",
        "Campo que pode não existir no documento deve aceitar nulo, para o modelo não inventar. Enum com opção de outro ou incerto evita classificação forçada."
      ]
    },
    {
      "titulo": "Forma não é verdade",
      "paragrafos": [
        "Schema não garante soma correta nem valor no campo certo. Valide o significado em código e devolva o erro específico em uma nova tentativa.",
        "Repetir não ajuda quando a informação não está no documento."
      ]
    },
    {
      "titulo": "Volume",
      "paragrafos": [
        "Teste o prompt em uma amostra antes do lote. No lote, custom_id liga resposta a documento, e só os que falharam são reenviados.",
        "Documento grande demais pode ser dividido."
      ]
    },
    {
      "titulo": "Revisão humana",
      "paragrafos": [
        "Acurácia média esconde segmento ruim: meça por tipo de documento e por campo.",
        "Calibre a confiança por campo com um conjunto rotulado, encaminhe o incerto para revisão e amostre também o que parece certo."
      ]
    }
  ],
  "armadilhas": [
    "Marcar todo campo como obrigatório.",
    "Automatizar com base só na acurácia geral.",
    "Reprocessar o lote inteiro por causa de poucas falhas."
  ],
  "cartoes": [
    {
      "pergunta": "O que o schema não resolve?",
      "resposta": "Erros de significado, como totais que não fecham."
    },
    {
      "pergunta": "Informação ausente no documento: retentar?",
      "resposta": "Não; o campo deve vir nulo."
    },
    {
      "pergunta": "Para que serve custom_id?",
      "resposta": "Ligar cada resultado ao pedido e reenviar só os que falharam."
    },
    {
      "pergunta": "Como medir erro no que é de alta confiança?",
      "resposta": "Amostragem estratificada contínua."
    }
  ],
  "fontes": [
    {
      "titulo": "Página oficial da certificação CCAR-F",
      "url": "https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Exam Guide CCAR-F v1.2 (PDF oficial)",
      "url": "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
