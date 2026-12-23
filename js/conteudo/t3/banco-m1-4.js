(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m1-4', [
    {
      id: 'q-1.4-01',
      ts: '1.4',
      enunciado: 'Um gate exige orçamento confirmado antes de "emitir_pedido", mas surgem pedidos sem orçamento criados por "duplicar_pedido". O que corrigir?',
      certa: { texto: 'Aplicar o mesmo pré-requisito a toda ferramenta capaz de produzir um pedido.', porque: 'A garantia precisa cobrir todos os caminhos para o efeito.' },
      erradas: [
        { texto: 'Explicar na descrição de "duplicar_pedido" que ela também exige orçamento.', porque: 'Descrição orienta, mas não bloqueia.' },
        { texto: 'Tornar o gate de "emitir_pedido" mais rigoroso quanto ao valor do orçamento.', porque: 'O desvio não passa por essa ferramenta.' },
        { texto: 'Pedir ao modelo que declare o orçamento antes de duplicar qualquer pedido.', porque: 'Declaração não é estado verificado.' }
      ]
    },
    {
      id: 'q-1.4-02',
      ts: '1.4',
      enunciado: 'Para qual regra um gate programático seria exagero, bastando orientação no prompt?',
      certa: { texto: 'Preferir listas curtas quando a resposta tiver mais de três itens a comparar.', porque: 'Falha ocasional de estilo tem custo baixo.' },
      erradas: [
        { texto: 'Nunca alterar dados bancários sem uma segunda verificação de identidade.', porque: 'Risco alto exige garantia.' },
        { texto: 'Não excluir registros fiscais antes de vencido o prazo legal de guarda.', porque: 'Obrigação legal exige garantia.' },
        { texto: 'Só liberar acesso administrativo após aprovação registrada do responsável.', porque: 'Segurança exige garantia.' }
      ]
    },
    {
      id: 'q-1.4-03',
      ts: '1.4',
      enunciado: 'Um hóspede pede, na mesma mensagem, correção de uma cobrança, troca da data da estadia e nota fiscal. O agente só trata o primeiro item. Qual desenho ajuda?',
      certa: { texto: 'Listar os itens, investigar os independentes em paralelo e responder sobre todos.', porque: 'Decomposição explícita com resposta unificada.' },
      erradas: [
        { texto: 'Pedir ao hóspede que envie cada assunto em uma conversa separada de suporte.', porque: 'Transfere ao cliente a limitação do sistema.' },
        { texto: 'Escalar para um atendente humano toda mensagem que contiver mais de um assunto distinto.', porque: 'Desperdiça atendimento humano em casos resolvíveis.' },
        { texto: 'Responder ao item de maior valor financeiro e encerrar o contato em seguida.', porque: 'Deixa pedidos sem tratamento.' }
      ]
    },
    {
      id: 'q-1.4-04',
      ts: '1.4',
      enunciado: 'Ao escalar, o agente envia: "Cliente insatisfeito, favor verificar". O atendente precisa perguntar tudo de novo. O que o handoff deveria conter?',
      certa: { texto: 'Identificação, causa apurada, valores, ações já feitas e próxima ação recomendada.', porque: 'Resumo autossuficiente para quem não vê a conversa.' },
      erradas: [
        { texto: 'A transcrição bruta e completa da conversa, incluindo cada retorno de ferramenta em JSON.', porque: 'Volume sem síntese obriga o atendente a garimpar.' },
        { texto: 'A nota de sentimento do cliente e o tempo total gasto na conversa até ali.', porque: 'Não diz o que resolver.' },
        { texto: 'O identificador da sessão para que o atendente a abra quando for necessário.', porque: 'O atendente não tem acesso à conversa.' }
      ]
    },
    {
      id: 'q-1.4-05',
      ts: '1.4',
      enunciado: 'A flag "identidade_verificada" é ligada quando o modelo escreve que verificou. Qual é o problema?',
      certa: { texto: 'O estado do gate deve vir do resultado real da ferramenta, não da fala do modelo.', porque: 'Senão a garantia continua probabilística.' },
      erradas: [
        { texto: 'O modelo deveria escrever a confirmação em maiúsculas para evitar ambiguidade.', porque: 'Formatação não torna a afirmação verdadeira.' },
        { texto: 'A flag deveria ser ligada só no fim da conversa, depois da operação executada.', porque: 'Tarde demais para bloquear.' },
        { texto: 'O gate deveria perguntar ao modelo se ele tem certeza antes de prosseguir.', porque: 'Autoconfirmação não é verificação.' }
      ]
    },
    {
      id: 'q-1.4-06',
      ts: '1.4',
      enunciado: 'Um gate bloqueia operações sem contrato conferido, e o agente fica repetindo a mesma chamada. O que melhora o desenho?',
      certa: { texto: 'Devolver erro com o pré-requisito pendente e o passo que o cumpre.', porque: 'O agente sabe o que fazer a seguir.' },
      erradas: [
        { texto: 'Retornar sucesso fictício para que o agente saia do ciclo de repetições.', porque: 'Engana o agente e o cliente.' },
        { texto: 'Retirar o gate depois da terceira tentativa bloqueada dentro da sessão.', porque: 'Desfaz a garantia justamente sob pressão.' },
        { texto: 'Ignorar as chamadas bloqueadas sem devolver nenhum resultado ao modelo.', porque: 'Chamada sem resultado quebra o loop.' }
      ]
    },
    {
      id: 'q-1.4-07',
      ts: '1.4',
      enunciado: 'Um time quer justificar por que não confiar só no prompt para conferir limite de crédito. Qual argumento é correto?',
      certa: { texto: 'Instruções de prompt têm taxa de falha diferente de zero e o erro aqui custa caro.', porque: 'É a distinção central.' },
      erradas: [
        { texto: 'O modelo não consegue ler com precisão os números escritos dentro do system prompt recebido.', porque: 'Ele lê sem dificuldade.' },
        { texto: 'Prompts longos impedem que as ferramentas sejam chamadas durante a conversa.', porque: 'Não impedem.' },
        { texto: 'Regras de crédito no prompt são apagadas pela API após o primeiro turno.', porque: 'O system prompt segue em cada requisição.' }
      ]
    },
    {
      id: 'q-1.4-08',
      ts: '1.4',
      enunciado: 'Duas solicitações do mesmo cliente: trocar um produto e reembolsar a diferença de preço da troca. Como tratar?',
      certa: { texto: 'Resolver a troca primeiro, pois o valor do reembolso depende do resultado dela.', porque: 'Há dependência, então não paraleliza.' },
      erradas: [
        { texto: 'Processar as duas em paralelo para minimizar o tempo de resposta ao cliente.', porque: 'O reembolso usaria um valor ainda desconhecido.' },
        { texto: 'Processar primeiro o reembolso, já que mexe com dinheiro e é mais urgente.', porque: 'Ordem invertida em relação à dependência.' },
        { texto: 'Tratar apenas a troca e sugerir que o cliente volte depois para o reembolso.', porque: 'Abandona parte do pedido sem motivo.' }
      ]
    },
    {
      id: 'q-1.4-09',
      ts: '1.4',
      enunciado: 'Que elemento do handoff permite ao humano discordar com fundamento da ação recomendada pelo agente?',
      certa: { texto: 'A causa apurada acompanhada das evidências que a sustentam, além da recomendação.', porque: 'Sem o porquê, a recomendação não é auditável.' },
      erradas: [
        { texto: 'O nome do modelo utilizado e a quantidade de tokens consumidos no atendimento.', porque: 'Dados operacionais não ajudam na decisão.' },
        { texto: 'Uma frase afirmando que o agente está muito confiante na recomendação feita.', porque: 'Confiança declarada não é evidência.' },
        { texto: 'A lista de todas as ferramentas disponíveis ao agente durante a conversa.', porque: 'Não explica o caso.' }
      ]
    },
    {
      id: 'q-1.4-10',
      ts: '1.4',
      enunciado: 'Onde um pré-requisito programático pode ser implementado de modo que o modelo não consiga contorná-lo por texto?',
      certa: { texto: 'Em um hook PreToolUse ou na camada que executa a ferramenta antes de chamá-la.', porque: 'Ambos ficam fora do controle do modelo.' },
      erradas: [
        { texto: 'Na descrição da ferramenta, informando claramente que ela só deve ser usada após a conferência.', porque: 'Descrição é orientação.' },
        { texto: 'Em um exemplo few-shot no qual o agente se recusa a pular a etapa exigida.', porque: 'Orientação probabilística.' },
        { texto: 'Em uma mensagem de usuário repetida a cada turno lembrando a regra vigente.', porque: 'Continua sendo texto.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
