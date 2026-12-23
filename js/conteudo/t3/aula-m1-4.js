(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm1-4',
    trilha: 't3',
    tipo: 'estudo',
    taskStatement: '1.4',
    titulo: 'Fluxos em várias etapas: garantia por código e handoff',
    resumo: 'Quando o prompt não basta, como impor pré-requisitos, tratar pedidos com várias questões e escalar com um resumo autossuficiente.',
    cenas: [
      {
        titulo: 'Orientação contra imposição',
        paragrafos: [
          'Uma instrução no system prompt aumenta a chance de o agente seguir a ordem certa. Um pré-requisito no código torna o passo errado impossível. A primeira é probabilística, a segunda determinística.',
          'Pergunte: o que acontece se falhar uma vez em mil? Se a resposta envolve dinheiro, segurança, privacidade ou obrigação legal, imponha por código. Se é preferência de estilo ou ordem recomendável, o prompt basta e o gate seria rigidez desnecessária.',
          'Continua sendo orientação, por mais enfática que seja, a regra escrita na descrição da ferramenta, mostrada em exemplos no prompt (a técnica chamada few-shot), repetida em mensagens de usuário ou detalhada em um arquivo de regras. O problema não é leitura: o system prompt acompanha cada requisição e o modelo o entende. O problema é que entender não garante cumprir todas as vezes.'
        ]
      },
      {
        titulo: 'Gate de pré-requisito',
        paragrafos: [
          'O gate vive fora do modelo: verifica o estado da sessão antes de executar a ferramenta e devolve um erro explicativo para o agente se corrigir. Pode ser um hook PreToolUse ou a própria camada que executa a ferramenta.',
          'O estado deve ser gravado a partir de resultados reais de ferramentas, nunca do que o modelo afirma.',
          'Um campo que o próprio modelo preenche na chamada, dizendo que o requisito foi cumprido, é apenas autodeclaração. E o gate precisa cobrir todas as ferramentas capazes de produzir o mesmo efeito: se existe um segundo caminho sem a verificação, a regra pode ser contornada por ele.',
          'Quando a verificação vale para um conteúdo específico, como um texto ou um arquivo, o registro tem de apontar para aquela versão, por exemplo por um identificador calculado a partir do conteúdo. Se o conteúdo muda depois de verificado, o registro antigo não vale e a verificação precisa ser refeita.'
        ],
        codigo: {
          linguagem: 'python',
          texto: `def emitir_credito(sessao, args):
    if args["conta_id"] not in sessao.contratos_conferidos:
        return {"is_error": True,
                "content": "Confira o contrato desta conta antes do crédito."}
    return billing.creditar(**args)`
        }
      },
      {
        titulo: 'Pedidos com várias questões',
        paragrafos: [
          'Um cliente pode trazer cobrança duplicada, mudança de endereço e dúvida de garantia na mesma mensagem. Liste os itens explicitamente, investigue em paralelo o que for independente, reaproveitando o contexto comum (cliente, conta), e responda de forma unificada, dizendo o estado de cada item.',
          'Sem essa decomposição, o agente costuma resolver o primeiro e esquecer os demais. Itens com dependência (o reembolso muda conforme a troca) não vão em paralelo.'
        ]
      },
      {
        titulo: 'Handoff estruturado',
        paragrafos: [
          'O atendente humano não lê a conversa do agente. O resumo tem de se sustentar sozinho: identificação do cliente, o que foi pedido, causa apurada, valores, o que já foi feito, ação recomendada e por que escalou.',
          'Junto da causa, leve as evidências que a sustentam: é o que permite ao humano discordar da recomendação com fundamento. Uma transcrição bruta obriga a garimpar, e o identificador da sessão não ajuda quem não tem acesso à conversa.'
        ],
        codigo: {
          linguagem: 'json',
          texto: `{
  "cliente_id": "C-2291",
  "causa_raiz": "cobrança duplicada por reenvio do gateway",
  "valor": 340.00,
  "ja_feito": ["identidade verificada", "duplicidade confirmada"],
  "acao_recomendada": "estornar a segunda cobrança",
  "motivo_escalonamento": "valor acima da alçada do agente"
}`
        }
      },
      {
        titulo: 'Escolhendo o mecanismo',
        paragrafos: [
          'Prompt: flexível e barato, falha às vezes. Gate ou hook: garantido para o que ele inspeciona, mas exige código, testes e um caminho de saída para o caso legítimo bloqueado. Um gate sem rota alternativa (escalar, pedir dado que falta) só troca um erro por um beco sem saída.',
          'Diante de um bloqueio repetido, a saída é explicar qual pré-requisito falta e como cumpri-lo. Fingir sucesso engana agente e cliente, desligar o gate depois de algumas tentativas desfaz a garantia justamente sob pressão, e ignorar a chamada deixa o tool_use sem resultado e quebra o loop.'
        ]
      }
    ],
    cobertura: { K1: [1, 5], K2: [1], K3: [4], S1: [2], S2: [3], S3: [4] },
    armadilhas: [
      'Reforçar o prompt em maiúsculas e chamar isso de garantia.',
      'Gravar "verificado" com base no que o modelo disse.',
      'Escalar com "cliente precisa de ajuda" e nada mais.',
      'Bloquear sem oferecer caminho alternativo.'
    ],
    cartoes: [
      { pergunta: 'Diferença entre prompt e gate?', resposta: 'Probabilístico contra determinístico.' },
      { pergunta: 'Quando exigir garantia por código?', resposta: 'Quando uma única falha tem consequência financeira, legal ou de segurança.' },
      { pergunta: 'O que deve conter um handoff?', resposta: 'Identificação, causa, valores, o que já foi feito, ação recomendada e motivo.' },
      { pergunta: 'Como tratar várias questões em uma mensagem?', resposta: 'Separar em itens, investigar os independentes em paralelo e responder de forma unificada.' }
    ],
    fontes: [
      { titulo: 'Agent SDK: hooks', url: 'https://code.claude.com/docs/en/agent-sdk/hooks', consultadoEm: '2026-12-21' },
      { titulo: 'Agent SDK: permissions', url: 'https://code.claude.com/docs/en/agent-sdk/permissions', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
