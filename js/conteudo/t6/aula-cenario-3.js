(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "cenario-3",
  "trilha": "t6",
  "tipo": "cenario",
  "cenario": "c3",
  "titulo": "Cenário 3: Sistema de pesquisa multiagente",
  "resumo": "Um coordenador delega para subagentes que buscam, analisam documentos, sintetizam e escrevem relatórios com citações. Domínios principais: 1, 2 e 5.",
  "cenas": [
    {
      "titulo": "O coordenador decide a cobertura",
      "paragrafos": [
        "Relatório incompleto com subagentes que fizeram bem a sua parte costuma indicar decomposição estreita no coordenador.",
        "O coordenador escolhe quem chamar conforme a pergunta, divide o escopo sem sobreposição e volta a delegar quando a síntese mostra lacunas."
      ]
    },
    {
      "titulo": "Contexto é explícito",
      "paragrafos": [
        "Subagente não herda a conversa do coordenador. Os achados vão no prompt, com conteúdo separado de metadados.",
        "Subtarefas independentes podem ser disparadas juntas na mesma resposta."
      ]
    },
    {
      "titulo": "Falhas e ferramentas",
      "paragrafos": [
        "Falha volta estruturada: tipo, o que foi tentado, resultados parciais e alternativas. Resultado vazio de uma busca que funcionou não é erro.",
        "Cada agente recebe só as ferramentas do seu papel, com uma exceção estreita quando a necessidade é frequente."
      ]
    },
    {
      "titulo": "Proveniência",
      "paragrafos": [
        "Cada afirmação carrega fonte, trecho e data até o relatório final.",
        "Fontes que discordam aparecem com as duas versões e a origem, separadas do que é consenso, e as lacunas de cobertura ficam declaradas."
      ]
    }
  ],
  "armadilhas": [
    "Culpar o subagente que executou exatamente o que recebeu.",
    "Esconder a falha devolvendo lista vazia como sucesso.",
    "Dar ao agente de síntese todas as ferramentas de busca para economizar uma ida ao coordenador."
  ],
  "cartoes": [
    {
      "pergunta": "Sintoma de decomposição estreita?",
      "resposta": "Tudo roda sem erro, mas faltam áreas inteiras do tema."
    },
    {
      "pergunta": "Como o subagente sabe o que os outros acharam?",
      "resposta": "Só pelo que o coordenador põe no prompt."
    },
    {
      "pergunta": "O que um erro propagado deve conter?",
      "resposta": "Tipo de falha, tentativa feita, parciais e alternativas."
    },
    {
      "pergunta": "Duas estatísticas diferentes: o que fazer?",
      "resposta": "Manter as duas com fonte e data, sem escolher no escuro."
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
