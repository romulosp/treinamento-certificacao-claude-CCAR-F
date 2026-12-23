(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "cenario-2",
  "trilha": "t6",
  "tipo": "cenario",
  "cenario": "c2",
  "titulo": "Cenário 2: Geração de código com Claude Code",
  "resumo": "O time usa o Claude Code para gerar, refatorar, depurar e documentar código, com comandos, skills e CLAUDE.md compartilhados. Domínios principais: 3 e 5.",
  "cenas": [
    {
      "titulo": "Onde cada coisa mora",
      "paragrafos": [
        "A pergunta mais comum é de escopo: vale para uma pessoa, para o projeto ou para uma parte dos arquivos? O que o time precisa receber vai no repositório; o que é pessoal fica na pasta do usuário.",
        "Convenção que depende do tipo de arquivo, espalhado por várias pastas, combina com regra por caminho em .claude/rules/."
      ]
    },
    {
      "titulo": "Sempre, sob demanda ou obrigatório",
      "paragrafos": [
        "CLAUDE.md carrega sempre e serve para padrões gerais. Skills e comandos entram quando chamados, e um contexto isolado evita que saída longa polua a conversa.",
        "O que não pode acontecer vai em permissões; o que precisa rodar sempre vai em hook."
      ]
    },
    {
      "titulo": "Planejar ou executar",
      "paragrafos": [
        "Mudança grande, com várias abordagens ou decisão de arquitetura, começa em plan mode. Correção pequena e clara vai direto.",
        "Exploração verbosa pode ir para um subagente que devolve só o resumo."
      ]
    },
    {
      "titulo": "Refinar e não perder o fio",
      "paragrafos": [
        "Exemplos de entrada e saída, testes escritos antes e perguntas do Claude antes de implementar reduzem interpretações erradas.",
        "Em sessões longas, anote achados em um arquivo de rascunho e compacte o contexto quando a saída de exploração tomar espaço."
      ]
    }
  ],
  "armadilhas": [
    "Pôr instrução de time no arquivo pessoal do usuário.",
    "Juntar tudo em um CLAUDE.md gigante e esperar que o modelo adivinhe a seção.",
    "Entrar em execução direta em uma refatoração que atravessa dezenas de arquivos."
  ],
  "cartoes": [
    {
      "pergunta": "Como compartilhar um comando com o time?",
      "resposta": "Versionado dentro do repositório, na pasta de comandos ou skills do projeto."
    },
    {
      "pergunta": "Regra para testes espalhados pelo código?",
      "resposta": "Regra em .claude/rules/ com glob no frontmatter."
    },
    {
      "pergunta": "Quando usar plan mode?",
      "resposta": "Mudança ampla, várias abordagens ou decisão de arquitetura."
    },
    {
      "pergunta": "Preferência, proibição e ação obrigatória: onde vão?",
      "resposta": "CLAUDE.md, permissões e hooks, nessa ordem."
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
