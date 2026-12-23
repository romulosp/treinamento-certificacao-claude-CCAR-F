(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm4-5', trilha: 't1', tipo: 'estudo', taskStatement: '4.5',
    titulo: 'Processamento em lote com Message Batches API',
    resumo: 'Quando o desconto de 50% compensa, como cumprir um SLA com janela de 24 horas e como tratar falhas por custom_id.',
    cenas: [
      { titulo: 'A conta que seduz e o gate que trava', paragrafos: [
        'A Message Batches API cobra metade do preço, processa de forma assíncrona e não promete latência: a janela é de até 24 horas. Muitos lotes terminam antes de uma hora, mas isso não é contrato.',
        'Serve para o que tolera espera: auditoria noturna, relatório semanal, geração de testes durante a madrugada, reprocessamento de acervo. Não serve para check de pré-merge ou qualquer fluxo em que uma pessoa está parada esperando. Ali use a API síncrona, mesmo mais cara.'
      ] },
      { titulo: 'custom_id é a sua chave', paragrafos: [
        'Cada item leva um custom_id único e os parâmetros de uma chamada normal de Messages. Os resultados podem voltar em qualquer ordem, então correlacione sempre pelo custom_id, nunca pela posição. Cada resultado é succeeded, errored, canceled ou expired.',
        'O lote aceita até 100.000 pedidos ou 256 MB, e os resultados ficam disponíveis por 29 dias após a criação.'
      ], codigo: { linguagem: 'python', texto: `lote = client.messages.batches.create(requests=[
  {"custom_id": f"contrato-{c.id}",
   "params": {"model": MODELO, "max_tokens": 2048,
              "messages": [{"role": "user", "content": prompt(c)}]}}
  for c in contratos])
# depois de processing_status == "ended"
for r in client.messages.batches.results(lote.id):
    if r.result.type != "succeeded":
        falhas.append(r.custom_id)` } },
      { titulo: 'Sem ida e volta de ferramentas no meio', paragrafos: [
        'Um item do lote é um pedido único: seu código não consegue executar uma ferramenta no meio e devolver o resultado. Se a tarefa exige consultar um banco, ler o retorno e decidir o passo seguinte, você precisa do loop síncrono, ou de buscar os dados antes e colocá-los no prompt.',
        'Para extração com schema, uma única chamada com a ferramenta de extração ou structured outputs funciona bem em lote.'
      ] },
      { titulo: 'SLA, amostra e reenvio', paragrafos: [
        'Conta de SLA: o pior caso é a espera até o próximo envio mais 24 horas de processamento. Para garantir 30 horas, envie a cada 4 horas (4 + 24 = 28, com 2 horas de folga para coletar e validar).',
        'Antes de disparar 50 mil documentos, ajuste o prompt numa amostra representativa: cada erro sistemático descoberto depois vira um reenvio pago.',
        'Na falha, reenvie somente os custom_id afetados, corrigindo a causa: documento que estourou o contexto deve ser dividido em partes; erro de validação do pedido precisa de correção; erro de servidor ou expirado pode ser reenviado como está.'
      ], codigo: { linguagem: 'text', texto: `pior_caso = intervalo_entre_envios + 24h + tempo_de_pos_processamento
30h >= 4h + 24h + 2h` } },
      { titulo: 'Itens independentes e etapas em cadeia', paragrafos: [
        'Cada item do lote é processado de forma independente. Um item não lê a saída de outro, a ordem de inclusão não define a ordem de execução e o custom_id serve só para correlacionar, não para passar dados. Se uma etapa usa o resultado da anterior, cada etapa precisa de um lote próprio, enviado depois que o anterior terminar, e cada lote pode levar até 24 horas. Some os piores casos: se a soma passa da folga, use chamadas síncronas.',
        'O lote aceita declarar ferramentas. O que ele não faz é executar as suas: nenhuma opção de tool_choice cria essa execução. Também não aceita streaming, que é receber a resposta aos pedaços enquanto é gerada; os resultados são baixados depois que o lote encerra.',
        'O lote não é garantia de rapidez em nenhum horário nem para nenhum tamanho. Ele encerra cada item em até 24 horas, concluído ou expirado. Se o prazo é maior que isso, a sobra serve para tratar falhas; um segundo lote pode, de novo, levar até 24 horas.'
      ] },
      { titulo: 'O que cada falha significa e o que não economiza', paragrafos: [
        'Um item errored teve erro, como pedido inválido ou falha do servidor. Um item expired é aquele que não chegou a ser enviado ao modelo antes do fim das 24 horas; não é cobrado e pode ser reenviado. Nenhum dos dois tem relação com os 29 dias, que são o tempo em que os resultados continuam disponíveis para baixar. Uma recusa do modelo também é outra coisa.',
        'Erro por excesso de contexto se repete se o item for reenviado igual, e cortar o fim do documento perde conteúdo: divida em partes. Do mesmo modo, juntar muitos documentos em uma só requisição estoura o contexto e mistura os casos.',
        'Para gastar menos, o desconto vem do lote e do acerto na primeira passada, com o prompt testado em amostra que represente as variações. Reduzir max_tokens, o teto da resposta, corta análises pela metade sem mudar o preço de cada token. Mais paralelismo em chamadas síncronas só termina antes, pelo mesmo preço, e enviar tudo duas vezes dobra o custo.'
      ] }
    ],
    cobertura: { K1: [1], K2: [1], K3: [3], K4: [2], S1: [1], S2: [4], S3: [4], S4: [4] },
    armadilhas: [
      'Usar lote em check bloqueante porque "costuma terminar rápido".',
      'Correlacionar resultados pela ordem de envio.',
      'Reenviar o lote inteiro quando poucos itens falharam.',
      'Calcular o SLA sem somar a espera até o próximo envio.',
      'Esperar que o lote execute as suas ferramentas e continue o raciocínio.'
    ],
    cartoes: [
      { pergunta: 'Preço e prazo do Batch?', resposta: '50% de desconto; até 24 horas, sem SLA de latência.' },
      { pergunta: 'Como casar pedido e resposta?', resposta: 'Pelo custom_id; a ordem não é garantida.' },
      { pergunta: 'SLA de 30 horas: frequência segura?', resposta: 'Envios a cada 4 horas, deixando folga além das 24 horas.' },
      { pergunta: 'Item estourou o contexto: o que fazer?', resposta: 'Dividir o documento e reenviar só esse custom_id.' },
      { pergunta: 'Ferramentas cliente no meio de um item?', resposta: 'Não há como executá-las e devolver o resultado dentro do mesmo pedido.' }
    ],
    noExame: 'Bloqueante vai para a API síncrona; tolerante a latência vai para o lote.',
    naDocumentacaoAtual: 'Hoje as server tools (web search, web fetch, code execution, MCP connector e tool search) rodam o loop no servidor também dentro do lote. A limitação do guia vale para ferramentas que o seu código executa.',
    fontes: [
      { titulo: 'Batch processing', url: 'https://platform.claude.com/docs/en/build-with-claude/batch-processing', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
