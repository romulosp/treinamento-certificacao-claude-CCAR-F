(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m1-5', [
    {
      id: 'q-1.5-01',
      ts: '1.5',
      enunciado: 'Um agente consulta três sistemas MCP: um devolve datas em epoch, outro em ISO 8601 e outro como dd/mm/aaaa. Ele erra comparações de prazo. Qual abordagem é mais confiável?',
      certa: { texto: 'Hook PostToolUse que converte as datas para um formato único antes do modelo ler.', porque: 'Normalização determinística.' },
      erradas: [
        { texto: 'Instrução no system prompt ensinando o modelo a converter cada um dos formatos.', porque: 'O modelo pode errar a conversão sem avisar.' },
        { texto: 'Hook PreToolUse que altera a consulta enviada para cada um dos três sistemas.', porque: 'A entrada não muda o formato devolvido.' },
        { texto: 'Exemplos few-shot com cálculos de prazo resolvidos passo a passo no prompt.', porque: 'Continua exigindo conversão pelo modelo.' }
      ]
    },
    {
      id: 'q-1.5-02',
      ts: '1.5',
      enunciado: 'A política proíbe transferências acima de um teto sem aprovação. Onde aplicar a regra?',
      certa: { texto: 'Hook PreToolUse que nega a chamada e orienta o fluxo de aprovação humana.', porque: 'Intercepta antes do efeito e redireciona.' },
      erradas: [
        { texto: 'Hook PostToolUse que identifica o excesso e avisa o modelo para pedir desculpas.', porque: 'A transferência já aconteceu.' },
        { texto: 'Descrição da ferramenta informando que valores altos pedem aprovação prévia.', porque: 'Não garante.' },
        { texto: 'Revisão do log ao fim do dia para estornar as operações acima do teto.', porque: 'Corrige depois, se der.' }
      ]
    },
    {
      id: 'q-1.5-03',
      ts: '1.5',
      enunciado: 'Um hook nega a chamada sem informar motivo, e o agente tenta variações da mesma operação. O que ajustar?',
      certa: { texto: 'Devolver em permissionDecisionReason a regra violada e o caminho a seguir.', porque: 'O modelo recebe o motivo e redireciona.' },
      erradas: [
        { texto: 'Trocar a negação por permissão e registrar o caso para análise posterior.', porque: 'Desfaz a proteção.' },
        { texto: 'Colocar a explicação somente em systemMessage, visível ao operador humano.', porque: 'systemMessage não chega ao modelo.' },
        { texto: 'Encerrar a sessão no primeiro bloqueio para impedir novas tentativas iguais.', porque: 'Perde o atendimento quando havia alternativa.' }
      ]
    },
    {
      id: 'q-1.5-04',
      ts: '1.5',
      enunciado: 'Qual requisito pede hook em vez de instrução no prompt?',
      certa: { texto: 'Nenhum dado de cartão pode ser gravado em arquivo pelo agente, sem exceção.', porque: 'Exige cumprimento garantido e é verificável.' },
      erradas: [
        { texto: 'O agente deve adotar tom cordial quando o usuário demonstrar frustração.', porque: 'Julgamento de linguagem cabe ao prompt.' },
        { texto: 'O agente deve preferir explicar conceitos com exemplos do próprio domínio.', porque: 'Preferência flexível.' },
        { texto: 'O agente pode sugerir alternativas quando achar que o pedido não é o ideal.', porque: 'Depende de julgamento.' }
      ]
    },
    {
      id: 'q-1.5-05',
      ts: '1.5',
      enunciado: 'Um hook bloqueia Write e Edit em arquivos de produção, mas o agente alterou um deles. Qual causa provável?',
      certa: { texto: 'A alteração foi feita por Bash, que o matcher do hook não inspeciona.', porque: 'O hook só garante o que passa por ele.' },
      erradas: [
        { texto: 'Hooks PreToolUse não têm efeito sobre ferramentas nativas como Write e Edit.', porque: 'Têm efeito sobre elas.' },
        { texto: 'O modelo pode ignorar a negação de um hook quando julgar que é necessário.', porque: 'A negação impede a execução.' },
        { texto: 'A negação só vale a partir da segunda chamada feita dentro da mesma sessão.', porque: 'Não existe essa regra.' }
      ]
    },
    {
      id: 'q-1.5-06',
      ts: '1.5',
      enunciado: 'Um CRM devolve 60 campos e códigos numéricos de status que o agente interpreta mal. Qual uso do PostToolUse ajuda?',
      certa: { texto: 'Substituir a saída por campos relevantes com o status traduzido em texto.', porque: 'Melhora interpretação e economiza contexto.' },
      erradas: [
        { texto: 'Impedir a chamada ao CRM sempre que houver status numérico no registro pedido.', porque: 'PostToolUse roda depois e o dado é necessário.' },
        { texto: 'Anexar a documentação inteira dos códigos a cada resultado devolvido ao modelo.', porque: 'Aumenta o volume e mantém a interpretação manual.' },
        { texto: 'Repetir a consulta até que o CRM devolva os status em formato textual legível.', porque: 'O sistema não muda por repetição.' }
      ]
    },
    {
      id: 'q-1.5-07',
      ts: '1.5',
      enunciado: 'Um PreToolUse permite e um segundo PreToolUse nega a mesma chamada. O que acontece?',
      certa: { texto: 'A chamada é negada, pois deny tem precedência sobre as demais decisões.', porque: 'Ordem de precedência documentada.' },
      erradas: [
        { texto: 'A chamada é executada, pois a primeira decisão registrada sempre prevalece.', porque: 'Não é a regra.' },
        { texto: 'A decisão é sorteada entre os dois hooks a cada nova tentativa da chamada.', porque: 'Não há sorteio.' },
        { texto: 'A chamada fica pendente até que o modelo escolha qual dos hooks obedecer.', porque: 'O modelo não arbitra hooks.' }
      ]
    },
    {
      id: 'q-1.5-08',
      ts: '1.5',
      enunciado: 'Por que um matcher específico é preferível a um hook sem matcher para uma regra de reembolso?',
      certa: { texto: 'Roda só nas chamadas pertinentes, com menos efeitos colaterais e custo.', porque: 'Escopo preciso.' },
      erradas: [
        { texto: 'Sem matcher o hook nunca é executado em ferramentas fornecidas por MCP.', porque: 'Sem matcher roda em todas.' },
        { texto: 'O matcher torna desnecessário verificar o valor informado dentro do hook.', porque: 'A regra ainda precisa checar o valor.' },
        { texto: 'Só hooks com matcher têm permissão para devolver uma decisão de negação.', porque: 'Qualquer PreToolUse pode negar.' }
      ]
    },
    {
      id: 'q-1.5-09',
      ts: '1.5',
      enunciado: 'Qual frase compara corretamente hook e instrução de prompt?',
      certa: { texto: 'O hook executa sempre no evento coberto; a instrução é seguida com alta chance.', porque: 'Determinístico contra probabilístico.' },
      erradas: [
        { texto: 'A instrução é determinística quando escrita no system prompt em vez do usuário.', porque: 'Posição não torna determinística.' },
        { texto: 'O hook depende de o modelo decidir chamá-lo antes de cada ferramenta sensível.', porque: 'Quem dispara é o SDK.' },
        { texto: 'A instrução é mais adequada sempre que houver risco financeiro envolvido.', porque: 'Risco alto pede garantia.' }
      ]
    },
    {
      id: 'q-1.5-10',
      ts: '1.5',
      enunciado: 'Uma regra manda arredondar e rotular valores em moedas diferentes vindos de duas ferramentas. Onde colocar a lógica?',
      certa: { texto: 'No PostToolUse, para o modelo receber valores já padronizados e rotulados.', porque: 'Transformação antes do processamento.' },
      erradas: [
        { texto: 'No prompt final, pedindo que o modelo confira as moedas antes de responder.', porque: 'Depende de o modelo perceber a diferença.' },
        { texto: 'No hook Stop, corrigindo o texto da resposta depois de o turno terminar.', porque: 'O raciocínio já usou os valores crus.' },
        { texto: 'No PreToolUse, negando a segunda ferramenta quando a moeda for diferente.', porque: 'Elimina dado necessário.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
