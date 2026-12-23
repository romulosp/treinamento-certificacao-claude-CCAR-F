(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm1-2',
    trilha: 't3',
    tipo: 'estudo',
    taskStatement: '1.2',
    titulo: 'Coordenador e subagentes',
    resumo: 'Arquitetura hub-and-spoke: quando dividir o trabalho, como particionar o escopo e como o coordenador controla qualidade.',
    cenas: [
      {
        titulo: 'Hub-and-spoke',
        paragrafos: [
          'Um coordenador recebe o objetivo, decompõe, delega a subagentes especializados, agrega os resultados e decide o que falta. Os subagentes não conversam entre si: tudo passa pelo centro.',
          'Isso dá um único ponto para observar, registrar, tratar erros e controlar que informação segue para quem. O custo é latência e tokens a mais, e o coordenador vira gargalo. Se a tarefa é sequencial e pequena, um agente só é melhor.',
          'Vale dividir quando há frentes independentes, que podem andar em paralelo, quando há exploração volumosa que não precisa ficar no contexto principal, ou quando partes do trabalho pedem especialidades diferentes. O coordenador mantém quatro responsabilidades: decompor, delegar, agregar e julgar se o resultado atende ao objetivo.',
          'Paralelo só serve para tarefas que não dependem umas das outras. Se a análise precisa das fontes que a busca vai encontrar, delegue primeiro a busca e depois a análise, com os achados escritos no prompt. Um subagente não enxerga o que outro está fazendo, então pedir que espere, ou dar a ele mais turnos, não faz os dados chegarem.'
        ]
      },
      {
        titulo: 'Contexto isolado',
        paragrafos: [
          'Um subagente começa com contexto próprio: o system prompt dele, o prompt de delegação, as ferramentas e, conforme a configuração, o CLAUDE.md do projeto. Ele não recebe o histórico do coordenador. O que ele precisa saber tem de estar escrito na delegação.',
          'Só o relatório final volta ao coordenador. É uma vantagem (a exploração ruidosa não polui o contexto principal) e um risco (o que não for relatado se perde).',
          'Também não existe uma memória compartilhada que os subagentes consultem por conta própria, nem uma visão parcial da conversa do coordenador. E contexto isolado não significa arquivos isolados: por padrão, os subagentes trabalham sobre o mesmo diretório.'
        ]
      },
      {
        titulo: 'Escolher quem chamar',
        paragrafos: [
          'O coordenador deve analisar o pedido e acionar somente o necessário. Passar toda pergunta pelo pipeline completo (buscar, analisar, sintetizar, redigir) desperdiça tempo quando bastava consultar um documento já fornecido.',
          'Na decomposição, atribua subtemas ou tipos de fonte distintos a cada subagente para evitar trabalho repetido, por exemplo um para artigos acadêmicos e outro para documentação de fornecedores, com o que ficou fora do escopo de cada um.',
          'A quantidade de subagentes acompanha a complexidade do pedido e o número de frentes realmente independentes. Não é um número fixo, nem o máximo que a plataforma permite, nem um para cada ferramenta registrada.'
        ]
      },
      {
        titulo: 'Decomposição estreita demais',
        paragrafos: [
          'O erro típico é o coordenador transformar um tema amplo em poucas fatias parecidas. Cada subagente cumpre bem sua parte e o relatório final fica cego para áreas inteiras. O defeito está no plano, não em quem executou.',
          'Peça ao coordenador que primeiro enumere as dimensões do tema, depois distribua, e que declare o que não será coberto.'
        ]
      },
      {
        titulo: 'Refinamento iterativo',
        paragrafos: [
          'Depois da síntese, o coordenador avalia lacunas contra os critérios do pedido, delega buscas direcionadas e pede nova síntese. Defina o que significa cobertura suficiente e um limite de rodadas como segurança.',
          'A lacuna se fecha com busca, não com memória do modelo. Pedir que a síntese ou a redação preencha o tema ausente com conhecimento próprio gera afirmações sem fonte, inaceitáveis em um relatório que precisa citar. Repetir o mesmo pipeline com as mesmas instruções tende a repetir a mesma omissão.'
        ],
        codigo: {
          linguagem: 'python',
          texto: `rascunho = sintetizar(achados)
for rodada in range(MAX_RODADAS):            # rede de segurança
    lacunas = coordenador.avaliar(rascunho, criterios)
    if not lacunas:
        break
    achados += delegar(consultas_dirigidas(lacunas))
    rascunho = sintetizar(achados)`
        }
      },
      {
        titulo: 'Tudo pelo coordenador',
        paragrafos: [
          'Encaminhar a comunicação pelo coordenador permite registrar cada delegação, aplicar a mesma política de erro (repetir, trocar de estratégia, seguir com parcial) e decidir o que repassar. Canais diretos entre subagentes parecem eficientes, mas criam fluxo invisível e falhas difíceis de reproduzir.'
        ]
      }
    ],
    cobertura: { K1: [1], K2: [2], K3: [1, 3, 5], K4: [4], S1: [3], S2: [3], S3: [5], S4: [6] },
    armadilhas: [
      'Supor que o subagente viu a conversa do coordenador.',
      'Rodar sempre o pipeline completo.',
      'Culpar o subagente por lacunas que vieram da decomposição.',
      'Usar multiagente onde um único agente resolveria.'
    ],
    cartoes: [
      { pergunta: 'O que um subagente herda do histórico do pai?', resposta: 'Nada da conversa (exceto em um fork); o necessário vai no prompt de delegação.' },
      { pergunta: 'Principal risco de decompor de forma estreita?', resposta: 'Cobertura incompleta mesmo com todos os subagentes bem-sucedidos.' },
      { pergunta: 'Por que rotear tudo pelo coordenador?', resposta: 'Observabilidade, tratamento uniforme de erros e controle do fluxo de informação.' },
      { pergunta: 'O que o refinamento iterativo precisa?', resposta: 'Critério de suficiência, delegações dirigidas às lacunas e um limite de segurança.' }
    ],
    naDocumentacaoAtual: 'A ferramenta de delegação se chama Agent (antes Task). Subagentes rodam em segundo plano por padrão, podem criar subagentes até um limite de profundidade, e existe o subagente do tipo fork, que copia a conversa do pai.',
    fontes: [
      { titulo: 'Agent SDK: subagents', url: 'https://code.claude.com/docs/en/agent-sdk/subagents', consultadoEm: '2026-12-21' },
      { titulo: 'Anthropic: Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
