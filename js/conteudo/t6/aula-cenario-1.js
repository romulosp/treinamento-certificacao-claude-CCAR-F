(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "cenario-1",
  "trilha": "t6",
  "tipo": "cenario",
  "cenario": "c1",
  "titulo": "Cenário 1: Agente de atendimento ao cliente",
  "resumo": "Um agente com o Claude Agent SDK resolve devoluções, cobranças e problemas de conta usando ferramentas MCP sobre os sistemas internos, com meta alta de resolução no primeiro contato. Domínios principais: 1, 2 e 5.",
  "cenas": [
    {
      "titulo": "O que está em jogo",
      "paragrafos": [
        "Há duas forças opostas: resolver sozinho o que dá para resolver e passar adiante o que não dá. Errar para um lado sobrecarrega a equipe humana, e errar para o outro mexe em dinheiro e em conta sem base.",
        "Antes de escolher uma resposta, identifique se o problema do enunciado é de ordem das operações, de escolha de ferramenta, de critério de escalada ou de contexto que se perdeu."
      ]
    },
    {
      "titulo": "Garantia ou orientação",
      "paragrafos": [
        "Regra que não pode falhar, como verificar identidade antes de movimentar dinheiro ou limitar um valor, pede mecanismo em código: pré-requisito programático ou hook que intercepta a chamada. Instrução no prompt reduz a falha, mas não a elimina.",
        "Preferência de tom e julgamento em casos ambíguos pedem instrução clara e poucos exemplos."
      ]
    },
    {
      "titulo": "Ferramentas e erros",
      "paragrafos": [
        "Escolha errada entre ferramentas parecidas se corrige primeiro na descrição: formato de entrada, quando usar e quando não usar.",
        "O erro devolvido precisa dizer a categoria e se vale repetir, para o agente decidir entre tentar de novo, pedir outro dado, explicar a política ou escalar."
      ]
    },
    {
      "titulo": "Escalada e contexto",
      "paragrafos": [
        "Pedido explícito por um humano, lacuna de política e falta de progresso justificam escalar. Sentimento negativo e confiança autodeclarada são sinais fracos.",
        "Em atendimentos longos, valores, datas e números de pedido ficam em um bloco de fatos separado do histórico resumido. A passagem para o humano leva um resumo que se entende sem a conversa."
      ]
    }
  ],
  "armadilhas": [
    "Resolver com prompt o que precisa de garantia em código.",
    "Criar um classificador ou uma camada de roteamento antes de melhorar descrições e critérios.",
    "Escolher um cliente por palpite quando a busca devolve vários."
  ],
  "cartoes": [
    {
      "pergunta": "Quando usar um pré-requisito programático?",
      "resposta": "Quando a ordem das chamadas protege dinheiro, identidade ou conformidade."
    },
    {
      "pergunta": "Primeiro passo contra escolha errada de ferramenta?",
      "resposta": "Descrições que diferenciem propósito, entradas e limites."
    },
    {
      "pergunta": "O que o resumo de escalada deve levar?",
      "resposta": "Cliente, causa provável, valores, o que já foi feito e a ação recomendada."
    },
    {
      "pergunta": "O que fazer com vários resultados para o mesmo nome?",
      "resposta": "Pedir um identificador adicional."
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
