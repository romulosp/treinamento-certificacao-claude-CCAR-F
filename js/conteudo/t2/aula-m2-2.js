(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm2-2', trilha: 't2', tipo: 'estudo', taskStatement: '2.2',
    titulo: 'Erros estruturados em ferramentas MCP',
    resumo: 'Um erro bem descrito permite ao agente decidir entre repetir, corrigir, explicar ou escalar.',
    cenas: [
      { titulo: '"Operation failed" não diz o que fazer', paragrafos: [
        'O pagamento falhou e a ferramenta devolve "Operation failed". Repetir? Corrigir o valor? Dizer ao cliente que a política não permite? O agente chuta: insiste numa regra de negócio que nunca vai passar ou desiste de um timeout que passaria na segunda vez.',
        'No MCP, falha de execução volta dentro do resultado, com isError: true, para o modelo ler e reagir. Erro de protocolo (ferramenta desconhecida, requisição malformada) é erro JSON-RPC e o modelo dificilmente consegue se recuperar dele.'
      ], codigo: { linguagem: 'json', texto: `{ "content": [{ "type": "text",
    "text": "Data de retirada no passado. Envie uma data futura (AAAA-MM-DD)." }],
  "isError": true }` } },
      { titulo: 'Quatro categorias', paragrafos: [
        'Transient: timeout, serviço indisponível; repetir costuma ajudar. Validation: entrada inválida; corrigir os argumentos e chamar de novo. Business: viola uma regra (estorno acima do limite); não repetir, explicar ou escalar. Permission: sem autorização; não repetir, pedir acesso ou encaminhar.',
        'Os nomes de campo errorCategory e isRetryable são uma convenção sua, não parte do protocolo MCP. O valor está em serem consistentes entre ferramentas.'
      ], codigo: { linguagem: 'typescript', texto: `return {
  isError: true,
  content: [{ type: 'text', text: JSON.stringify({
    errorCategory: 'business', isRetryable: false,
    message: 'Estorno acima de R$ 500 exige aprovação.',
    customerMessage: 'Vou encaminhar seu estorno para aprovação.' }) }]
};` } },
      { titulo: 'retryable poupa tentativas; a mensagem ao cliente poupa constrangimento', paragrafos: [
        'Com isRetryable: false o agente não gasta três chamadas numa regra que não muda. O guia do exame também escreve retriable: false; escolha um nome e mantenha. Para regra de negócio, inclua um texto que possa ser repassado ao cliente, sem códigos internos nem detalhes de infraestrutura.'
      ] },
      { titulo: 'Vazio não é falha', paragrafos: [
        'Busca que roda e não encontra nada é sucesso com lista vazia. Banco fora do ar é falha. Se os dois voltam como [], o agente conclui que o cliente não tem pedidos. Se o vazio volta como erro, ele fica repetindo uma consulta correta.'
      ], codigo: { linguagem: 'json', texto: `{ "isError": false, "content": [{ "type": "text",
  "text": "{\\"matches\\": [], \\"searched\\": \\"email=ana@ex.com\\"}" }] }` } },
      { titulo: 'Recupere onde der, propague o resto', paragrafos: [
        'Um subagente que toma um timeout deve tentar de novo localmente, com limite e backoff. Só o que não conseguir resolver sobe ao coordenador, levando categoria, o que foi tentado e resultados parciais. Subir toda falha transitória polui o coordenador; engolir a falha persistente esconde uma lacuna do relatório.'
      ], codigo: { linguagem: 'json', texto: `{ "errorCategory": "transient", "isRetryable": true,
  "attempted": "busca 'mercado 2025' (3 tentativas)",
  "partialResults": [{ "url": "https://ex.org/a", "title": "..." }] }` } },
      { titulo: 'Uma resposta de erro que orienta a próxima ação', paragrafos: [
        'Vale padronizar um mesmo envelope em todas as ferramentas: categoria, se pode repetir, uma descrição que o modelo consiga ler e, quando couber, um texto seguro para o cliente. Só um código numérico, só o mesmo idioma ou uma mensagem longa e educada sem essas informações não ajudam a decidir. Em erro de validação, diga qual campo está errado, o formato esperado e, se ajudar, a data de hoje.',
        'A categoria segue a causa. Credencial ou assinatura vencida e conta sem autorização são permissão: repetir não muda nada, então se pede o acesso ou se busca outra via. Uma janela de horário, um limite de valor ou uma turma lotada são regras de negócio: explique a regra e o caminho permitido, sem sugerir contorná-la, por exemplo dividindo um valor em partes. Indisponibilidade, arquivo bloqueado e tempo esgotado são transitórios. Repetir com backoff exponencial significa esperar intervalos cada vez maiores, como um, dois e quatro segundos, com um número máximo de tentativas.',
        'Nunca disfarce a falha. Sucesso vazio, sucesso com um aviso escondido no texto, um registro em branco, zero itens marcados como processados ou um valor trocado por outro fazem o agente acreditar que deu certo. Se uma verificação não rodou, diga que não foi realizada, para que ninguém leia a ausência de resposta como ausência de problemas, e não deixe o aviso só no log.',
        'Também não basta limitar o número de chamadas no prompt, o que corta retentativas úteis, nem encerrar a conexão ou a sessão, o que tira do modelo a chance de reagir. Quando parte das consultas falha, entregue o que deu certo e descreva a lacuna: qual fonte, o que foi pedido e o tipo da falha. Não descarte o que foi obtido e não estime o que faltou.'
      ] }
    ],
    cobertura: { K1: [1], K2: [2], K3: [1], K4: [3], S1: [2], S2: [2, 3], S3: [5], S4: [4] },
    armadilhas: [
      'Mensagem genérica igual para toda falha.',
      'Marcar regra de negócio como retryable.',
      'Devolver lista vazia quando a fonte está fora do ar.',
      'Propagar ao coordenador falhas transitórias que o subagente resolveria.'
    ],
    cartoes: [
      { pergunta: 'Como o MCP sinaliza falha de execução?', resposta: 'No resultado da ferramenta, com isError: true.' },
      { pergunta: 'Quais as quatro categorias?', resposta: 'Transient, validation, business e permission.' },
      { pergunta: 'Vazio válido contra falha de acesso?', resposta: 'Vazio é sucesso sem correspondências; falha de acesso é erro que pede decisão de retry.' },
      { pergunta: 'O que sobe ao coordenador?', resposta: 'Só o não resolvido, com o que foi tentado e resultados parciais.' }
    ],
    naDocumentacaoAtual: 'A revisão atual da especificação MCP (2026-07-28) mantém os dois mecanismos: erro de protocolo JSON-RPC e erro de execução com isError. Na API de Messages, o campo equivalente no tool_result é is_error.',
    fontes: [
      { titulo: 'MCP specification: Tools (error handling)', url: 'https://modelcontextprotocol.io/specification/2026-07-28/server/tools', consultadoEm: '2026-12-21' },
      { titulo: 'Handle tool calls', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
