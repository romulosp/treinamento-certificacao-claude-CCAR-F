(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm1-7',
    trilha: 't3',
    tipo: 'estudo',
    taskStatement: '1.7',
    titulo: 'Estado de sessão: retomar, ramificar ou recomeçar',
    resumo: 'Quando retomar uma sessão é seguro, quando ramificar e quando começar de novo com um resumo.',
    cenas: [
      {
        titulo: 'O que uma sessão guarda',
        paragrafos: [
          'A sessão é o histórico: prompts, chamadas de ferramentas, resultados e respostas, salvo em disco. Ela guarda a conversa, não o sistema de arquivos: um resultado de Read continua mostrando o conteúdo antigo mesmo que o arquivo tenha mudado.'
        ]
      },
      {
        titulo: 'Retomar por nome',
        paragrafos: [
          'Na CLI, dê um nome à sessão e retome-a depois. Útil para investigações que duram vários dias.',
          'A opção --resume, seguida do nome ou do identificador, volta exatamente àquela conversa. Já --continue reabre a conversa mais recente do diretório, qualquer que seja o assunto, e acrescenta a ela. Evite abrir a mesma sessão em dois terminais ao mesmo tempo: os dois gravam no mesmo histórico, as conversas se confundem e mensagens podem se perder.'
        ],
        codigo: {
          linguagem: 'bash',
          texto: `claude -n investiga-vazamento          # nomeia a sessão
claude --resume investiga-vazamento    # retoma depois
claude --resume investiga-vazamento --fork-session  # ramifica`
        }
      },
      {
        titulo: 'Ramificar para comparar',
        paragrafos: [
          'fork_session cria uma sessão nova com cópia do histórico; a original segue intacta. Serve para comparar duas estratégias de teste ou de refatoração partindo da mesma análise, sem uma contaminar a outra. Se os dois ramos vão editar código, isole os arquivos (worktrees separados), porque o fork não faz isso.',
          'O fork recebe um identificador próprio, e nada do que acontece nele volta para a original. Na CLI, combine --resume ou --continue com --fork-session. No Agent SDK, informe em resume o identificador da sessão e ative fork_session: sem dizer de qual sessão partir não há o que ramificar, e continue sozinho apenas estende a mais recente.',
          'Um worktree é um recurso do git que cria outra pasta de trabalho do mesmo repositório, com seus próprios arquivos, para que dois ramos editem sem se atropelar.'
        ]
      },
      {
        titulo: 'Retomar ou recomeçar',
        paragrafos: [
          'Retome quando o que está no histórico ainda é majoritariamente verdadeiro. Recomece com um resumo estruturado quando muita coisa mudou: resultados antigos competem com os novos e o agente pode raciocinar sobre código que não existe mais.',
          'Um bom resumo traz objetivo, decisões tomadas, achados confirmados, hipóteses descartadas, arquivos relevantes e próximos passos, sem os dumps brutos.',
          'Há um terceiro caso: a sessão está cheia de saídas volumosas, mas as conclusões continuam válidas e o código não mudou. Aí o problema é só tamanho: retome e compacte, com o comando /compact, que troca o histórico antigo por um resumo. Ramificar não ajuda nisso, porque o fork copia o histórico inteiro. E compactar não serve para isolar duas abordagens: o que veio antes continua presente, em forma de resumo, na mesma conversa.',
          'Dados que mudam com o tempo, como o status de um pedido ou de uma entrega, devem ser consultados de novo na fonte, mesmo que já apareçam no histórico ou no resumo.'
        ]
      },
      {
        titulo: 'Avisar o que mudou',
        paragrafos: [
          'Ao retomar depois de alterações, diga quais arquivos e o que mudou, e peça releitura apenas deles. Sem aviso, o agente confia na leitura antiga; pedir para reexplorar tudo desperdiça tempo e contexto.'
        ],
        codigo: {
          linguagem: 'text',
          texto: `Desde a última sessão:
- src/auth/token.ts: validação movida para middleware/jwt.ts
- tests/auth: 2 testes removidos
Releia esses arquivos antes de continuar; o resto não mudou.`
        }
      }
    ],
    cobertura: { K1: [2], K2: [3], K3: [5], K4: [1, 4], S1: [2], S2: [3], S3: [4], S4: [5] },
    armadilhas: [
      'Retomar e presumir que o agente sabe das mudanças no disco.',
      'Achar que fork isola os arquivos.',
      'Arrastar resultados obsoletos em vez de resumir.',
      'Confundir "continuar a mais recente" com "retomar uma sessão específica".'
    ],
    cartoes: [
      { pergunta: 'Como retomar uma sessão específica na CLI?', resposta: 'claude --resume <nome ou id>.' },
      { pergunta: 'O que fork_session faz?', resposta: 'Cria um ramo independente com cópia do histórico.' },
      { pergunta: 'Quando começar do zero com resumo?', resposta: 'Quando os resultados de ferramentas guardados estão desatualizados.' },
      { pergunta: 'O que informar ao retomar após mudanças?', resposta: 'Os arquivos alterados e a natureza da mudança.' }
    ],
    naDocumentacaoAtual: 'Na CLI o fork é --fork-session (com --resume ou --continue); no SDK, fork_session/forkSession junto de resume. Há também --continue para a sessão mais recente do diretório.',
    fontes: [
      { titulo: 'Agent SDK: sessions', url: 'https://code.claude.com/docs/en/agent-sdk/sessions', consultadoEm: '2026-12-21' },
      { titulo: 'Claude Code: manage sessions', url: 'https://code.claude.com/docs/en/sessions', consultadoEm: '2026-12-22' },
      { titulo: 'Claude Code: CLI reference',url: 'https://code.claude.com/docs/en/cli-reference', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
