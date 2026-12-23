(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm1-6',
    trilha: 't3',
    tipo: 'estudo',
    taskStatement: '1.6',
    titulo: 'Estratégias de decomposição de tarefas',
    resumo: 'Cadeia fixa de prompts ou decomposição adaptativa, e como dividir revisões grandes sem diluir a atenção.',
    cenas: [
      {
        titulo: 'Duas famílias',
        paragrafos: [
          'Prompt chaining: sequência definida de chamadas, cada uma usando a saída da anterior, com verificações entre elas. Decomposição adaptativa: as próximas subtarefas nascem do que foi descoberto.',
          'Escolha pelo grau de previsibilidade. Se você consegue escrever os passos antes de ver o material, encadeie. Se não consegue, deixe o plano se adaptar.'
        ]
      },
      {
        titulo: 'Quando a cadeia é a melhor opção',
        paragrafos: [
          'Revisão com aspectos conhecidos (segurança, depois contratos, depois testes), extrair e então validar, gerar e então traduzir. Ganha qualidade e depuração, ao custo de latência. É a opção errada para investigar um bug de causa desconhecida: a cadeia seguirá o roteiro mesmo quando a evidência apontar para outro lado.',
          'A verificação programática entre etapas é um código que confere a saída, por exemplo se o formato esperado veio completo, e barra o que for inválido antes que contamine as etapas seguintes. Como cada etapa usa o resultado da anterior, elas não podem ser disparadas em paralelo.'
        ]
      },
      {
        titulo: 'Revisões grandes em passes',
        paragrafos: [
          'Analisar muitos arquivos em um único passe dilui a atenção: profundidade desigual e julgamentos contraditórios. Divida em um passe local por arquivo e depois um passe de integração que olha só o que cruza arquivos: contratos, fluxo de dados, efeitos colaterais.',
          'Cada passe local deve entregar um resumo em formato padronizado, com as interfaces, as dependências e os achados daquela parte. É o suficiente para cruzar sem recarregar tudo. Um simples aprovado ou reprovado não permite comparar nada, texto livre em formatos diferentes dificulta a comparação, e repassar todos os arquivos e raciocínios traz de volta a diluição.'
        ],
        codigo: {
          linguagem: 'python',
          texto: `achados = [revisar_arquivo(a) for a in alterados]      # local
cruzados = revisar_integracao(interfaces(alterados), achados)`
        }
      },
      {
        titulo: 'Plano adaptativo',
        paragrafos: [
          'Para "adicionar testes a um sistema legado": primeiro mapeie a estrutura, depois identifique áreas de alto impacto (muito usadas, que mudam muito, sem cobertura), monte um plano priorizado e revise-o quando aparecerem dependências escondidas. Começar escrevendo testes pelo primeiro arquivo da lista gasta esforço onde não importa.',
          'Planejar cada teste antes de ler o código é planejar sem informação, e um único teste de ponta a ponta para o sistema todo é frágil e diz pouco sobre onde está a falha. Descobrir que o mapa estava incompleto é esperado: atualize o plano, sem abandonar a tarefa nem refazer tudo do começo.'
        ]
      },
      {
        titulo: 'Tradeoffs',
        paragrafos: [
          'Cadeia: previsível, barata de observar, rígida. Adaptativa: cobre o inesperado, custa mais, pode se dispersar e precisa de critério de parada. Para tarefas simples, nenhuma das duas: uma chamada resolve. Aumente a complexidade só quando ela melhora um resultado medido.'
        ]
      }
    ],
    cobertura: { K1: [1, 2, 5], K2: [3], K3: [4], S1: [1, 2, 5], S2: [3], S3: [4] },
    armadilhas: [
      'Trocar para um modelo maior quando o problema é a diluição de atenção.',
      'Impor roteiro fixo a uma investigação aberta.',
      'Fazer só o passe por arquivo e perder os problemas de integração.',
      'Criar agentes para o que cabe em uma única chamada.'
    ],
    cartoes: [
      { pergunta: 'Quando usar prompt chaining?', resposta: 'Quando os passos são previsíveis e fixos.' },
      { pergunta: 'Quando decompor dinamicamente?', resposta: 'Quando as próximas subtarefas dependem do que se descobrir.' },
      { pergunta: 'Como dividir uma revisão grande?', resposta: 'Passes locais por arquivo e um passe de integração.' },
      { pergunta: 'Primeiro passo de uma tarefa aberta em código legado?', resposta: 'Mapear a estrutura e priorizar por impacto.' }
    ],
    fontes: [
      { titulo: 'Anthropic: Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', consultadoEm: '2026-12-21' },
      { titulo: 'Agent SDK: subagents', url: 'https://code.claude.com/docs/en/agent-sdk/subagents', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
