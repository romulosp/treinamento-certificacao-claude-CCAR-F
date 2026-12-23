(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm4-1', trilha: 't1', tipo: 'estudo', taskStatement: '4.1',
    titulo: 'Critérios explícitos: precisão acima de intenção',
    resumo: 'Como trocar pedidos vagos por critérios verificáveis, reduzir false positives e recuperar a confiança dos desenvolvedores.',
    cenas: [
      { titulo: 'O revisor que comenta tudo', paragrafos: [
        'Você ligou o Claude na revisão de pull requests com a instrução "verifique se os comentários estão corretos". Vieram dezenas de apontamentos: comentário incompleto, redação fraca, comentário que poderia ser mais detalhado. Quase nada era defeito. O modelo cumpriu o pedido; o pedido é que não definia o que é um problema.',
        'Um critério explícito descreve a condição observável que gera um achado: "sinalize um comentário somente quando o comportamento que ele afirma contradiz o que o código faz". Isso é testável: duas pessoas olhando o mesmo trecho chegam à mesma decisão. "Correto", "relevante" e "de qualidade" não são testáveis.'
      ], codigo: { linguagem: 'text', texto: `Antes:  Verifique se os comentários estão corretos.

Depois: Sinalize um comentário somente se o comportamento afirmado por ele
contradiz o comportamento do código. Não sinalize comentário ausente,
incompleto ou mal redigido.` } },
      { titulo: '"Seja conservador" não é um critério', paragrafos: [
        'A reação comum é acrescentar "seja conservador" ou "só reporte achados de alta confiança". O volume pode até cair, mas a precisão por categoria não melhora de forma confiável: o modelo não sabe qual é a sua fronteira, então corta de forma arbitrária, inclusive bugs reais. Filtro por confiança autodeclarada tem o mesmo defeito.',
        'O que funciona é decidir por categoria: o que reportar (bugs de lógica, falhas de segurança, perda de dados) e o que ignorar (estilo menor, formatação que o linter já cobre, padrões locais aceitos pelo time). O tradeoff é honesto: a lista precisa de manutenção e algo fora dela pode passar. Se o objetivo for cobertura total com um filtro posterior, peça tudo nesta etapa e filtre na seguinte, em vez de pedir moderação ao mesmo passo.'
      ], codigo: { linguagem: 'text', texto: `<reportar>
- bug de lógica que altera o resultado
- injeção, segredo no código, falha de autorização
- recurso não liberado em caminho de erro
</reportar>
<ignorar>
- nomes, ordem de imports, formatação (o linter cobre)
- convenções locais: Result<T> no lugar de exceções
</ignorar>` } },
      { titulo: 'False positive custa confiança, e o custo se espalha', paragrafos: [
        'Se a categoria "documentação desatualizada" erra na maioria das vezes, o desenvolvedor passa a ignorar o bot inteiro, inclusive os achados de segurança que estavam certos. A precisão percebida é a da pior categoria barulhenta.',
        'A manobra de curto prazo é desligar temporariamente as categorias com muito false positive, manter as confiáveis e melhorar o prompt das desligadas fora do caminho crítico, medindo contra um conjunto de PRs já julgados. Religue quando a taxa medida for aceitável. Manter tudo ligado "para não perder nada" é a opção errada quando o time já parou de ler.'
      ] },
      { titulo: 'Severidade com exemplos de código', paragrafos: [
        'Rótulos como "alta" e "média" sem definição variam entre execuções e entre arquivos. Defina cada nível pelo efeito e mostre um exemplo concreto de código para cada um. O exemplo ancora a fronteira melhor do que adjetivos.',
        'Valide o resultado rodando o mesmo conjunto de PRs algumas vezes: se o mesmo trecho muda de nível, a definição daquela fronteira está fraca.'
      ], codigo: { linguagem: 'text', texto: `critical: perda de dados ou acesso indevido
  db.query("SELECT * FROM u WHERE id = " + req.params.id)
major: resultado errado em caminho plausível
  total = itens.reduce((s, i) => s + i.preco, 0)   // ignora i.quantidade
minor: dificulta manutenção sem alterar o resultado
  if (ativo == true) { return true } return false` } },
      { titulo: 'Atalhos que parecem solução e não são', paragrafos: [
        'Várias ideias soam razoáveis e não criam fronteira. Palavras como criterioso, relevante, rigoroso, tolerante ou equilibrado, o pedido de usar o bom senso e a persona, como julgar igual a um especialista muito experiente, continuam sem dizer o que gera um achado. Repetir a frase no início e no fim do prompt, escrevê-la com mais ênfase, deixar o prompt mais longo ou mandar mais contexto também não dizem. Isso vale em repositório pequeno ou grande, e um modelo mais capaz não resolve: ele pode seguir uma restrição vaga ainda mais ao pé da letra e reportar menos.',
        'Cortar volume não é o mesmo que ganhar precisão. Um teto de comentários por arquivo, ou um sorteio de quais alertas exibir, descarta problemas reais e mantém o ruído entre os que sobram. Jogar a categoria ruim para o fim do comentário, com aviso de baixa certeza ou outra cor, continua publicando o ruído. Pedir ao modelo uma nota de confiança e cortar por ela usa um número que ele mesmo declarou, sem medição que o confirme. Um segundo passo que apaga o que pareça estilo apenas repete a mesma ambiguidade em outra chamada.',
        'Também não há memória entre execuções: cada revisão começa do zero, a menos que o seu sistema envie o histórico. Pedir consistência ou que o modelo lembre classificações anteriores não funciona. Reduzir a escala de severidade deixa a fronteira em aberto, e rodar a revisão várias vezes para ficar com o nível mais alto multiplica o custo e infla a severidade.',
        'Para saber se o prompt melhorou, meça em casos já julgados. A opinião do próprio modelo sobre o texto, o tamanho do prompt e as reclamações colhidas em produção, quando o time já desconfia, não substituem essa medição.'
      ] },
      { titulo: 'Convenções locais e critérios para testes', paragrafos: [
        'Alguns times não usam exceções para erros esperados. Em vez disso, a função devolve um valor do tipo Result, que traz o sucesso ou o erro, e quem chama verifica qual dos dois veio. Um revisor sem essa informação pode acusar erro não tratado onde há apenas a convenção. O critério diz que devolver Result é aceito e que o defeito é descartar o erro devolvido sem olhar para ele.',
        'A regra geral é separar o que é estilo, listando exemplos como nomes e ordem de imports, do que altera o resultado, que sempre se reporta. Uma variável sombreada é um bom teste: é uma variável interna com o mesmo nome de uma externa, que passa a escondê-la. Parece assunto de nomes, mas pode causar um bug.',
        'Há também código que parece morto e não é. Reflexão é quando o programa descobre e chama classes ou métodos durante a execução, por exemplo a partir de um nome em texto. Nenhuma chamada aparece no código, e um revisor pode apontar como sem uso algo que é usado. Se uma categoria erra assim com frequência, ela está imprecisa e merece ser desligada e refeita.',
        'O mesmo vale para testes. Perguntar se o teste é bom gera opinião. Condições observáveis geram achados: teste sem asserção, isto é, que executa o código e não confere resultado nenhum; teste que só repete o que o mock, um substituto falso de uma dependência, foi programado para devolver; e teste que continuaria passando com o código errado.'
      ] }
    ],
    cobertura: { K1: [1], K2: [2], K3: [3], S1: [2], S2: [3], S3: [4] },
    armadilhas: [
      'Achar que "seja conservador" aumenta a precisão: sem fronteira definida, o corte é arbitrário.',
      'Filtrar por confiança autodeclarada do modelo como substituto de critério.',
      'Manter ligada uma categoria barulhenta enquanto o time já ignora o revisor.',
      'Definir severidade só com adjetivos, sem exemplo de código por nível.'
    ],
    cartoes: [
      { pergunta: 'O que torna um critério de revisão explícito?', resposta: 'Ele descreve uma condição observável que gera ou não o achado, por categoria.' },
      { pergunta: 'Por que "somente alta confiança" falha?', resposta: 'Não diz qual é a fronteira; reduz volume sem garantir precisão por categoria.' },
      { pergunta: 'Qual o efeito de uma categoria com muitos false positives?', resposta: 'Derruba a confiança no conjunto todo, inclusive nas categorias precisas.' },
      { pergunta: 'Ação imediata para uma categoria barulhenta?', resposta: 'Desligá-la temporariamente e melhorar o prompt medindo contra exemplos julgados.' },
      { pergunta: 'Como obter severidade consistente?', resposta: 'Definir cada nível pelo efeito e ilustrar com código concreto.' }
    ],
    noExame: 'Alternativas com "seja mais cuidadoso", "só alta confiança" ou "aumente o limiar" costumam ser distratores. Procure a que define categorias, fronteiras e exemplos.',
    fontes: [
      { titulo: 'Prompting best practices', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', consultadoEm: '2026-12-21' },
      { titulo: 'Claude Code: Code Review', url: 'https://code.claude.com/docs/en/code-review', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
