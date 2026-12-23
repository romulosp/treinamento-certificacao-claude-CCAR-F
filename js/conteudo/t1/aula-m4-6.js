(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm4-6', trilha: 't1', tipo: 'estudo', taskStatement: '4.6',
    titulo: 'Revisão com múltiplas instâncias e múltiplas passagens',
    resumo: 'Por que quem gerou o código revisa mal o próprio trabalho e como dividir revisões grandes sem perder a visão de conjunto.',
    cenas: [
      { titulo: 'O autor aprova o próprio PR', paragrafos: [
        'O Claude gerou um módulo e, na mesma sessão, você pede "revise". Ele tende a confirmar: o contexto ainda contém as premissas e o raciocínio que levaram àquelas decisões, então fica pouco inclinado a questioná-las.',
        'Uma segunda instância, sem esse histórico, recebe só o código, os requisitos e os critérios. Costuma achar problemas sutis que autorrevisão ou mais extended thinking na mesma conversa não acham. Passe o que é necessário para julgar (especificação, convenções), não a justificativa do autor.'
      ], codigo: { linguagem: 'bash', texto: `claude -p "Implemente o estorno parcial conforme docs/estorno.md"
# outra execução, contexto novo
git diff main | claude -p "Revise este diff contra docs/estorno.md.
Reporte só bugs de lógica e segurança."` } },
      { titulo: 'A mudança grande em uma passada só', paragrafos: [
        'Uma mudança que atravessa muitos arquivos, revisada em uma passada, gera profundidade desigual: comentários detalhados em alguns arquivos, superficiais em outros, e veredictos contraditórios sobre o mesmo padrão. É diluição de atenção, e janela de contexto maior não resolve.',
        'Divida: uma passada por arquivo para problemas locais, e uma passada de integração para o que atravessa arquivos (contratos, fluxo de dados, ordem de chamadas, transações). Sem a passada de integração você perde justamente os bugs entre módulos. Para um PR de duas linhas, isso é custo sem ganho.'
      ], codigo: { linguagem: 'bash', texto: `for f in $(git diff --name-only main); do
  git diff main -- "$f" | claude -p "Problemas locais em $f" > "rev/$(basename $f).md"
done
claude -p "Com os diffs e rev/*.md, verifique só a integração:
tipos trocados entre camadas, chamadas não atualizadas, transações." ` } },
      { titulo: 'Verificação com confiança para rotear', paragrafos: [
        'Uma passada de verificação pode reavaliar cada achado e anexar uma confiança e a evidência. Isso alimenta o roteamento: alta confiança e severidade alta vai direto ao autor; dúvida vai para uma fila de triagem humana.',
        'Cuidado: confiança autodeclarada não é calibrada por si só. Defina os limiares medindo contra achados já julgados, e não a use como único filtro de precisão, que continua sendo papel dos critérios explícitos.'
      ], codigo: { linguagem: 'json', texto: `{ "achado": "saldo lido fora da transação",
  "evidencia": "conta.ts:31 lê antes do BEGIN em conta.ts:35",
  "severidade": "critical", "confianca": 0.9 }` } },
      { titulo: 'O que dá independência e o que não dá', paragrafos: [
        'O que torna a revisão independente é o contexto limpo, não o esforço. Extended thinking é o modo em que o modelo raciocina mais antes de responder. Ativá-lo, pedir mais rigor, reler várias vezes ou pedir uma nota de confiança na mesma sessão mantém as mesmas premissas. A autorrevisão não é fraca por bloqueio técnico, por perda de qualidade depois do primeiro turno ou por falta de tokens de saída, já que o limite de saída vale por resposta. É fraca porque o raciocínio anterior continua ali.',
        'A ideia vale para qualquer produto do modelo, não só código. Um texto é conferido contra as fontes, e uma extração contra o documento original, por uma instância que não viu o raciocínio de quem produziu. Verificar apenas ortografia, tamanho ou se o JSON segue o schema confere a forma, não o conteúdo. Refazer o trabalho e aceitar o novo sem comparar também não é revisar.',
        'Na passada de integração, um contrato é o combinado entre quem produz um dado e quem o consome: formato, unidade, nome dos campos e ordem das chamadas. Essa passada recebe os contratos alterados e os achados locais, compara os dois lados e resolve veredictos opostos sobre o mesmo padrão com um critério único. Uma passada por arquivo vê um lado só, e nenhuma delas conhece as outras.',
        'Calibrar a confiança é comparar o número que o modelo escreve com a taxa de acerto que se observa em achados já julgados. Sem essa comparação, nenhum ponto de corte, alto ou baixo, garante o que parece prometer. Confiança é texto gerado pelo modelo, como o resto da resposta.'
      ] }
    ],
    cobertura: { K1: [1], K2: [1], K3: [2], S1: [1], S2: [2], S3: [3] },
    armadilhas: [
      'Pedir autorrevisão na mesma sessão e tratar como revisão independente.',
      'Resolver diluição de atenção apenas com um modelo de janela maior.',
      'Revisar só arquivo por arquivo e esquecer a integração.',
      'Usar a confiança autodeclarada sem calibrar com exemplos julgados.'
    ],
    cartoes: [
      { pergunta: 'Por que a autorrevisão é limitada?', resposta: 'O modelo mantém o raciocínio da geração e tende a não questioná-lo.' },
      { pergunta: 'O que a instância revisora deve receber?', resposta: 'Código, requisitos e critérios, sem o raciocínio do gerador.' },
      { pergunta: 'Como revisar um PR grande?', resposta: 'Passadas por arquivo mais uma passada de integração entre arquivos.' },
      { pergunta: 'Para que confiança por achado?', resposta: 'Rotear a revisão, com limiares calibrados.' }
    ],
    naDocumentacaoAtual: 'O Code Review gerenciado do Claude Code já aplica a mesma ideia: vários agentes procuram em paralelo e uma etapa de verificação filtra false positives antes de publicar.',
    fontes: [
      { titulo: 'Claude Code: Code Review', url: 'https://code.claude.com/docs/en/code-review', consultadoEm: '2026-12-21' },
      { titulo: 'Prompting best practices: chain complex prompts', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
