(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "cenario-5",
  "trilha": "t6",
  "tipo": "cenario",
  "cenario": "c5",
  "titulo": "Cenário 5: Claude Code em integração contínua",
  "resumo": "O pipeline roda revisão automática, gera testes e comenta pull requests, com foco em comentários acionáveis e poucos falsos positivos. Domínios principais: 3 e 4.",
  "cenas": [
    {
      "titulo": "Rodar sem gente",
      "paragrafos": [
        "Execução não interativa usa -p (--print). Saída em JSON com schema permite publicar comentários por código. Limites de turnos e de gasto param execuções que não convergem.",
        "O contexto do projeto, como padrões de teste e critérios de revisão, vem dos arquivos de instrução do repositório."
      ]
    },
    {
      "titulo": "Precisão",
      "paragrafos": [
        "Critério categórico do que reportar e do que ignorar funciona melhor que pedir cautela. Exemplos curtos fixam o formato e os casos ambíguos.",
        "Categoria com muito falso positivo pode ser desligada enquanto o prompt é melhorado, para preservar a confiança no resto."
      ]
    },
    {
      "titulo": "Revisar de verdade",
      "paragrafos": [
        "Quem escreveu não revisa bem na mesma sessão: use uma instância independente.",
        "Muitos arquivos pedem uma passada por arquivo e outra de integração. Em nova execução, inclua os achados anteriores para não repetir comentários."
      ]
    },
    {
      "titulo": "Síncrono ou lote",
      "paragrafos": [
        "Verificação que bloqueia o merge precisa de chamada síncrona. Relatório noturno aceita a Message Batches API, mais barata e sem garantia de prazo curto."
      ]
    }
  ],
  "armadilhas": [
    "Rodar no pipeline sem -p e ver o job travar esperando entrada.",
    "Resolver qualidade ruim de revisão só com um modelo de contexto maior.",
    "Colocar em lote algo que um desenvolvedor está esperando."
  ],
  "cartoes": [
    {
      "pergunta": "Flag para modo não interativo?",
      "resposta": "-p, ou --print."
    },
    {
      "pergunta": "Como evitar comentários duplicados?",
      "resposta": "Enviar os achados anteriores e pedir só o novo ou não resolvido."
    },
    {
      "pergunta": "Revisão de muitos arquivos?",
      "resposta": "Passada local por arquivo e passada de integração."
    },
    {
      "pergunta": "Quando usar lote?",
      "resposta": "Quando a carga tolera até 24 horas."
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
