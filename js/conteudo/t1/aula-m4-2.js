(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm4-2', trilha: 't1', tipo: 'estudo', taskStatement: '4.2',
    titulo: 'Few-shot: mostrar o julgamento, não só descrevê-lo',
    resumo: 'Quando instruções detalhadas ainda produzem saída irregular, poucos exemplos bem escolhidos fixam formato e critério em casos ambíguos.',
    cenas: [
      { titulo: 'A instrução já é longa e a saída continua irregular', paragrafos: [
        'O prompt de revisão pede local, problema, severidade e correção sugerida. Em um arquivo vem tudo; em outro, um parágrafo solto sem linha. Acrescentar mais uma frase de instrução rende pouco. Mostrar o formato preenchido costuma ser o recurso mais eficaz para consistência quando a descrição sozinha falhou.',
        'Use poucos exemplos e variados. O guia do exame fala em 2 a 4 exemplos direcionados aos casos ambíguos. Cada um consome tokens em toda chamada, então não gaste exemplo com o caso óbvio que o modelo já acerta.'
      ], codigo: { linguagem: 'text', texto: `<example>
local: src/pagamento/estorno.ts:42
problema: estorno parcial usa o valor total do pedido
severidade: major
correcao: usar item.valorPago em vez de pedido.total
</example>` } },
      { titulo: 'Exemplos para os casos de fronteira, com o porquê', paragrafos: [
        'O ganho maior está onde há duas ações plausíveis: "verifique meu último pedido" pode ir para a ferramenta de cliente ou de pedido; um teste cobre a função mas não o ramo de erro. O exemplo deve mostrar a escolha e a razão pela qual a alternativa foi descartada.',
        'Com a razão explícita, o modelo aprende o princípio e o aplica a situações que você não listou. Sem a razão, ele tende a imitar a superfície: se todos os exemplos apontam problema em um try/catch, passará a ver problema em todo try/catch.'
      ], codigo: { linguagem: 'text', texto: `<example>
pedido: "o teste de calcularFrete passa, falta algo?"
decisao: reportar lacuna no ramo peso > 30 kg
por_que: a linha é executada no arquivo, mas nenhum caso entra no ramo;
cobertura por função esconderia isso
</example>` } },
      { titulo: 'Aceitável contra problema real', paragrafos: [
        'Para reduzir false positives, inclua pares: um padrão do time que parece suspeito mas é aceitável, e um que parece parecido e é defeito. Só exemplos positivos ensinam o modelo a procurar; o contraexemplo ensina onde parar.'
      ], codigo: { linguagem: 'typescript', texto: `// Aceitável: falha ignorada de propósito e registrada
await metricas.enviar(evento).catch(e => log.debug('metrica', e));

// Problema: falha de cobrança engolida, o pedido segue como pago
await gateway.cobrar(pedido).catch(() => {});` } },
      { titulo: 'Extração em documentos que não se parecem', paragrafos: [
        'Na extração, um artigo traz citações no texto, outro numera uma bibliografia; um tem seção de metodologia, outro espalha o método em parágrafos. Se o prompt só mostra um layout, os demais produzem campos vazios mesmo com a informação presente, ou valores inventados.',
        'Mostre um exemplo por variação estrutural que importa, incluindo um em que o campo realmente não existe e a resposta correta é null. Isso reduz alucinação em medidas informais ("uns dois palmos") e evita preenchimento forçado.',
        'Limite: exemplo não garante conformidade de formato. Para JSON válido, use tool use ou structured outputs e deixe os exemplos cuidarem do julgamento.'
      ], codigo: { linguagem: 'json', texto: `[
  { "entrada": "Amostra descrita no 3º parágrafo: 48 pacientes.",
    "saida": { "amostra": 48, "onde": "corpo do texto" } },
  { "entrada": "Relato editorial, sem estudo próprio.",
    "saida": { "amostra": null, "onde": null } }
]` } },
      { titulo: 'Valores informais, ramos de código e datas calculadas', paragrafos: [
        'O exemplo precisa mostrar o tratamento do caso difícil. Quando a fonte traz uma medida informal, como um punhado, o exemplo mantém o texto como está e deixa o número nulo. Converter para uma média, usar um percentual padrão ou completar com a data de hoje cria um dado que o documento não tem. Descartar o item inteiro, por outro lado, perde informação que existe.',
        'Calcular é diferente de inventar quando todos os ingredientes estão no documento. Um vencimento descrito como um prazo contado da emissão pode ser calculado e escrito no formato ano, mês e dia, conhecido como ISO 8601. O exemplo mostra também o limite: sem a data de emissão, a resposta é nulo.',
        'Em testes, linha coberta não é ramo coberto. Um ramo é cada caminho de uma decisão, como o caminho de erro de um if. A linha da condição pode ser executada sem que nenhum teste entre no caminho de erro. Um exemplo útil mostra essa situação e a lacuna reportada. O caso da função sem teste algum é fácil, e um relatório de cobertura colado sem decisão nenhuma não ensina o que reportar.',
        'Quanto às quantidades, poucos exemplos com a razão da decisão generalizam para padrões novos. Uma lista enorme de casos, ou só de nomes de padrões, gasta tokens e incentiva a imitação. Uma regra de desempate fixa, como escolher sempre a ação de menor impacto, também não substitui o exemplo, porque pode contrariar a intenção de quem pediu.'
      ] },
      { titulo: 'O que não resolve saída irregular', paragrafos: [
        'Repetir a descrição em maiúsculas, em vários pontos ou em tom imperativo reforça um texto que já não bastou. Aumentar max_tokens, o teto de tamanho da resposta, só ajuda quando a resposta foi cortada, o que a API informa com stop_reason igual a max_tokens; não cria um campo que o modelo deixou de escrever. Trocar de modelo por causa da janela de contexto, que é o limite do que cabe em uma chamada, só faz sentido se houver sinal de que o conteúdo não coube.',
        'Temperatura é um parâmetro que controla quanto a escolha das palavras varia. Ele não ensina um layout e não explica uma falha que se repete no mesmo tipo de documento. A documentação atual recomenda não enviá-lo, e versões novas da API o rejeitam.',
        'Juntar duas execuções, converter o texto depois com expressões regulares, que são padrões de busca em texto, ou pedir que o modelo lembre o formato usado antes também não resolve. O código não recupera a linha ou o campo que não veio, e cada execução é independente.',
        'Um schema é a descrição formal dos campos, com seus tipos e quais são obrigatórios. Tornar um campo obrigatório não diz onde procurar a informação e pressiona o modelo a inventar quando ela falta. Trocar o nome do campo ou retirar a estrutura também não ensina o layout. Para garantir o formato usa-se tool use, em que o modelo preenche os parâmetros de uma ferramenta definida por um schema, ou structured outputs, em que a própria resposta segue o schema. Mais exemplos melhoram a consistência, mas não viram garantia, e também não a atrapalham.'
      ] }
    ],
    cobertura: { K1: [1], K2: [2], K3: [2], K4: [4], S1: [2], S2: [1], S3: [3], S4: [4], S5: [4] },
    armadilhas: [
      'Encher o prompt de exemplos do caso fácil e nenhum do ambíguo.',
      'Exemplos todos iguais: o modelo copia a superfície em vez do critério.',
      'Omitir o exemplo em que a resposta certa é null ou "sem achado".',
      'Usar few-shot como garantia de schema no lugar de tool use ou structured outputs.'
    ],
    cartoes: [
      { pergunta: 'Quando few-shot é a melhor primeira resposta?', resposta: 'Quando instruções detalhadas ainda geram formato ou julgamento inconsistentes.' },
      { pergunta: 'O que um exemplo de caso ambíguo deve conter?', resposta: 'A decisão tomada e por que a alternativa plausível foi descartada.' },
      { pergunta: 'Como exemplos reduzem false positives?', resposta: 'Contrastando padrão aceitável com problema real de aparência parecida.' },
      { pergunta: 'Como evitar campos vazios em documentos variados?', resposta: 'Um exemplo por variação estrutural, incluindo o caso sem a informação.' },
      { pergunta: 'O que exemplos não garantem?', resposta: 'Conformidade estrita ao schema; isso é papel de tool use e structured outputs.' }
    ],
    naDocumentacaoAtual: 'A documentação atual de prompting sugere de 3 a 5 exemplos, envoltos em tags <example>. O guia do exame fala em 2 a 4 exemplos direcionados; a ideia central (poucos, relevantes e variados) é a mesma.',
    fontes: [
      { titulo: 'Prompting best practices: use examples effectively', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', consultadoEm: '2026-12-21' },
      { titulo: 'Reduce hallucinations', url: 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations', consultadoEm: '2026-12-21' },
      { titulo: 'Using the Messages API: sampling parameters', url: 'https://platform.claude.com/docs/en/build-with-claude/working-with-messages', consultadoEm: '2026-12-22' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
