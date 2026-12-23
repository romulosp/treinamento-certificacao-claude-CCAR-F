(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm4-4', trilha: 't1', tipo: 'estudo', taskStatement: '4.4',
    titulo: 'Validação, retry com feedback e laços de melhoria',
    resumo: 'O que vale a pena tentar de novo, como devolver o erro ao modelo e como transformar descartes em dados para melhorar o prompt.',
    cenas: [
      { titulo: 'Dois tipos de erro, dois tratamentos', paragrafos: [
        'Erro de schema (JSON malformado, tipo errado) é em grande parte eliminado por tool use estrito. O que sobra é erro semântico: a soma dos itens não bate, a data de entrega é anterior à do pedido, o nome do fornecedor foi para o campo do comprador. Só o seu código, com regras de negócio, pega isso.',
        'Valide com um verificador determinístico (Pydantic, zod ou funções próprias). Pedir ao mesmo modelo "confira se está certo" sem critério é mais fraco que uma conta feita em código.'
      ], codigo: { linguagem: 'python', texto: `def validar(f):
    erros = []
    soma = round(sum(i["valor"] for i in f["itens"]), 2)
    if soma != f["total_declarado"]:
        erros.append(f"itens somam {soma}, total_declarado é {f['total_declarado']}")
    return erros` } },
      { titulo: 'Retry que ensina', paragrafos: [
        'Repetir o mesmo pedido é torcer por sorte. O retry útil envia três coisas: o documento original, a extração que falhou e os erros específicos. Assim o modelo corrige o ponto apontado em vez de refazer às cegas. Limite as tentativas e encaminhe o restante para revisão humana.',
        'Retry resolve formato e estrutura: data em formato errado, valor no campo trocado, item esquecido que está no texto. Não resolve ausência: se o número do contrato está num anexo que não foi enviado, mais tentativas só aumentam a chance de invenção. Aí a ação certa é devolver null e sinalizar, ou buscar o anexo.'
      ], codigo: { linguagem: 'text', texto: `<documento>...</documento>
<extracao_anterior>{"total_declarado": 1200, "itens": [...]}</extracao_anterior>
<erros>itens somam 1080.0, total_declarado é 1200</erros>
Corrija a extração. Se o documento não permitir resolver, mantenha os
valores como aparecem e marque conflict_detected = true.` } },
      { titulo: 'Autocorreção desenhada no schema', paragrafos: [
        'Faça o modelo expor a inconsistência em vez de escondê-la: extraia stated_total (o que o documento diz) e calculated_total (o que os itens somam); quando divergirem, o código sinaliza. Um booleano conflict_detected cobre fontes que se contradizem, como dois endereços de entrega no mesmo pedido.',
        'Não peça que ele "conserte" o total: um documento com erro real precisa chegar ao humano com o erro visível. E a soma que decide o roteamento deve ser refeita em código.'
      ], codigo: { linguagem: 'json', texto: `{ "stated_total": 1200.00, "calculated_total": 1080.00,
  "conflict_detected": true,
  "conflict_note": "rodapé e tabela divergem" }` } },
      { titulo: 'Aprender com os descartes', paragrafos: [
        'Num revisor de código, o desenvolvedor descarta achados. Sem estrutura, você só sabe que "o bot erra". Grave em cada achado um detected_pattern, o tipo de construção que o disparou. Agrupando descartes por padrão, aparece que, digamos, 80% das rejeições vêm de acesso opcional encadeado: ajuste o critério ou acrescente um contraexemplo, e meça de novo.'
      ], codigo: { linguagem: 'json', texto: `{ "arquivo": "api/pedidos.ts", "linha": 88, "severidade": "major",
  "problema": "possível acesso nulo",
  "detected_pattern": "optional_chaining_sem_fallback" }` } },
      { titulo: 'Quando tentar de novo e quando parar', paragrafos: [
        'A pergunta que decide é se a resposta pode ser obtida do que foi enviado. Um formato errado, um papel trocado entre dois nomes, uma referência a uma linha que não existe no material analisado ou uma data escrita de forma relativa, quando a entrada traz a data de referência, são corrigíveis: devolva o material original, a saída anterior e o erro específico. Uma informação que só está em anexo, página ou sistema que o modelo não recebeu não é corrigível. Aí se busca a fonte, ou se registra nulo e se sinaliza o motivo.',
        'Um retry fraco repete o pedido igual, diz apenas que está errado, ou manda o erro sem o material original. Trocar de modelo, insistir com mais ênfase, preencher com zero, com estimativa ou com um dado parecido, e mudar o nome do campo não criam a informação ausente.',
        'Esgotado o limite de tentativas, o caso segue para uma pessoa com o documento, a extração e os erros pendentes. Gravar como válido, afrouxar a regra para aquele caso, repetir sem fim ou descartar o lote inteiro por causa de um item espalham o problema ou perdem o que estava certo.',
        'O mesmo cuidado vale para contradições e padrões. Não escolha em silêncio entre dois valores que se contradizem: guarde os dois e marque o conflito. E contar achados, dar uma nota geral ou pedir justificativas longas em prosa não mostra qual construção provoca os descartes. Um campo curto e padronizado, como detected_pattern, pode ser agrupado e medido.'
      ] }
    ],
    cobertura: { K1: [2], K2: [2], K3: [4], K4: [1], S1: [2], S2: [2], S3: [4], S4: [3] },
    armadilhas: [
      'Repetir o pedido sem dizer o que falhou.',
      'Insistir em retry quando a informação não está no documento.',
      'Deixar o modelo ajustar o total para "fechar" e apagar o erro real.',
      'Coletar descartes sem registrar qual padrão disparou o achado.'
    ],
    cartoes: [
      { pergunta: 'O que entra num retry com feedback?', resposta: 'Documento original, extração que falhou e erros de validação específicos.' },
      { pergunta: 'Quando o retry é inútil?', resposta: 'Quando a informação não está na fonte fornecida.' },
      { pergunta: 'Para que stated_total e calculated_total?', resposta: 'Expor divergências sem escondê-las, para sinalização e revisão.' },
      { pergunta: 'Função de detected_pattern?', resposta: 'Permitir analisar quais construções geram achados descartados.' }
    ],
    fontes: [
      { titulo: 'Strict tool use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use', consultadoEm: '2026-12-21' },
      { titulo: 'Handle tool calls', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls', consultadoEm: '2026-12-21' },
      { titulo: 'Prompting best practices: chain complex prompts', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
