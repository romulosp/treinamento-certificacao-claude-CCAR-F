(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "cenario-4",
  "trilha": "t6",
  "tipo": "cenario",
  "cenario": "c4",
  "titulo": "Cenário 4: Produtividade de desenvolvedores",
  "resumo": "Um agente ajuda a explorar bases desconhecidas, entender sistemas legados e automatizar tarefas com as ferramentas nativas e servidores MCP. Domínios principais: 2, 3 e 1.",
  "cenas": [
    {
      "titulo": "Escolher a ferramenta nativa",
      "paragrafos": [
        "Procurar dentro dos arquivos é trabalho do Grep; procurar arquivos pelo nome é trabalho do Glob. Edit faz alteração pontual por trecho único, e Read seguido de Write resolve quando não há trecho único.",
        "Explore de forma incremental: ache os pontos de entrada e siga as dependências, sem ler tudo de uma vez."
      ]
    },
    {
      "titulo": "Integrar MCP",
      "paragrafos": [
        "Servidor do time fica na configuração do projeto, com segredos por variável de ambiente. Experimento pessoal fica na configuração do usuário.",
        "Descrições ricas evitam que o agente prefira uma ferramenta nativa menos capaz. Catálogos expostos como recursos poupam chamadas de exploração."
      ]
    },
    {
      "titulo": "Sessões e decomposição",
      "paragrafos": [
        "Investigação aberta pede plano que se adapta ao que aparece; revisão previsível pede etapas fixas.",
        "Retome uma sessão quando o contexto ainda vale; comece de novo com um resumo quando os arquivos mudaram muito. Fork serve para comparar caminhos a partir da mesma base."
      ]
    }
  ],
  "armadilhas": [
    "Usar Glob para procurar conteúdo, ou Grep para listar arquivos por nome.",
    "Gravar token direto no arquivo versionado.",
    "Retomar uma sessão com resultados antigos sem avisar o que mudou."
  ],
  "cartoes": [
    {
      "pergunta": "Grep ou Glob para achar quem chama uma função?",
      "resposta": "Grep, porque a busca é no conteúdo."
    },
    {
      "pergunta": "Onde configurar um servidor MCP do time?",
      "resposta": "No .mcp.json do projeto, com variáveis de ambiente."
    },
    {
      "pergunta": "Quando usar fork de sessão?",
      "resposta": "Para testar duas abordagens a partir da mesma análise."
    },
    {
      "pergunta": "Edit falhou por trecho repetido. E agora?",
      "resposta": "Read do arquivo e Write com o conteúdo corrigido."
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
