(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var resultados = [];

  resultados.push(curriculo.complementar('m3-1', {
    analogia: [
      'Em um prédio há os hábitos de cada morador, o regulamento afixado na entrada e o aviso na porta de uma sala específica. O que todos devem seguir não pode ficar só no caderno de um morador.',
      'E um aviso "não entre" é diferente de uma porta trancada: o CLAUDE.md é o aviso; permissions e hooks são a fechadura e o mecanismo automático.'
    ],
    exemplos: [
      'A preferência de uma pessoa por respostas curtas fica em ~/.claude/CLAUDE.md; o comando de testes do time fica no CLAUDE.md do repositório.',
      'Um monorepo com dois pacotes faz cada um importar com @ apenas os padrões que se aplicam a ele.',
      'A proibição de ler o arquivo .env vira regra em permissions.deny, e a formatação obrigatória após editar vira hook.'
    ],
    caso: {
      situacao: 'Quem escreveu a convenção de mensagens de erro vê o Claude segui-la; a colega recém-chegada no mesmo repositório não vê.',
      decisao: 'O time abre /memory, descobre que a regra está no arquivo de usuário do autor, move para o CLAUDE.md do projeto e faz commit.',
      resultado: 'Quem clona o repositório passa a receber a convenção, e a diferença de comportamento ganha uma explicação verificável.'
    },
    esquema: {
      titulo: 'Onde a instrução mora',
      legenda: 'Primeiro classifique o requisito; depois escolha o arquivo ou o mecanismo.',
      passos: [
        { rotulo: 'Só meu', texto: 'Preferência pessoal vai em ~/.claude/CLAUDE.md.' },
        { rotulo: 'Do time', texto: 'Padrão compartilhado vai no CLAUDE.md do projeto, com commit.' },
        { rotulo: 'De uma área', texto: 'CLAUDE.md na subpasta ou regra em .claude/rules/.' },
        { rotulo: 'Proibição', texto: 'permissions.deny em settings.json.' },
        { rotulo: 'Sempre executar', texto: 'Hook, por exemplo formatar após editar.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Um CLAUDE.md de subpasta substitui o da raiz?', resposta: 'Não. Os arquivos se somam; instruções contraditórias deixam o modelo livre para seguir qualquer uma.' },
      { cena: 3, pergunta: 'Dividir o CLAUDE.md com @import economiza contexto?', resposta: 'Não. Organiza, mas o conteúdo importado entra junto na carga.' },
      { cena: 5, pergunta: 'Escrever "NUNCA faça push" no CLAUDE.md garante o bloqueio?', resposta: 'Não. É contexto. Para bloquear use permissions.deny ou um hook, lembrando que regra de Bash casa texto e não é fronteira absoluta.' }
    ],
    dicas: [
      'Classifique antes de responder: preferência é CLAUDE.md, proibição é permissions, ação obrigatória é hook.',
      'Regra que um colega não recebe quase sempre está no arquivo de usuário de outra pessoa.'
    ],
    pratique: 'Em um projeto de teste, crie um CLAUDE.md com um @import e uma regra em permissions.deny para Read(./.env). Pronto quando /memory e /context mostrarem a memória esperada e o pedido de leitura do .env for negado pela ferramenta de leitura.'
  }));

  resultados.push(curriculo.complementar('m3-2', {
    analogia: [
      'É a diferença entre o regulamento que todos leem ao chegar e o manual de um procedimento, que você tira da estante só quando vai fazê-lo. Um trabalho barulhento pode ser feito na sala ao lado, e de lá volta apenas o relatório.'
    ],
    exemplos: [
      'Um comando de projeto /release-notes recebe em $ARGUMENTS o ponto de partida dos commits.',
      'Uma skill de mapeamento de dependências roda com context: fork e devolve à conversa só o resumo com arquivo e linha.',
      'Alguém que prefere outro estilo de commit cria /meu-commit em ~/.claude/skills/, sem mexer na skill do time.'
    ],
    caso: {
      situacao: 'O passo a passo de revisar migrações ocupa boa parte do CLAUDE.md, embora seja usado de vez em quando, e a análise associada enche a conversa.',
      decisao: 'O time move o procedimento para uma skill de projeto, autossuficiente, com context: fork, argument-hint e proibição de Bash, e deixa no CLAUDE.md só os padrões universais.',
      resultado: 'As sessões comuns deixam de carregar o procedimento, e a revisão devolve apenas o resultado quando invocada.'
    },
    esquema: {
      titulo: 'Empacotando um procedimento',
      legenda: 'Decida se é sempre ou sob demanda, para quem vale e o que pode fazer.',
      passos: [
        { rotulo: 'Sempre ou não', texto: 'Padrão universal no CLAUDE.md; procedimento vira skill.' },
        { rotulo: 'Para quem', texto: '.claude/ no repositório para o time; ~/.claude/ só para você.' },
        { rotulo: 'Descrever', texto: 'description diz quando usar; argument-hint diz o que informar.' },
        { rotulo: 'Isolar', texto: 'context: fork para tarefa de saída volumosa e autossuficiente.' },
        { rotulo: 'Restringir', texto: 'disallowed-tools ou deny removem; allowed-tools pré-aprova.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'Quando o corpo de uma skill entra no contexto?', resposta: 'Quando ela é invocada, por você ou pelo Claude quando a descrição combina com o pedido.' },
      { cena: 3, pergunta: 'O subagente de uma skill com context: fork conhece a conversa anterior?', resposta: 'Não. A skill precisa ser autossuficiente e conter uma tarefa.' },
      { cena: 4, pergunta: 'allowed-tools impede o uso das outras ferramentas na versão atual?', resposta: 'Não. Pré-aprova; para remover use disallowed-tools, e para proibir com firmeza use permissions.deny.' }
    ],
    dicas: [
      'O exame trata allowed-tools como restrição da skill; saiba também o que a documentação atual diz.',
      'Palavras como "todo o time" apontam para o repositório; "só para mim" aponta para a pasta do usuário.',
      'Saída verbosa que polui a conversa é o sinal para context: fork.'
    ],
    pratique: 'Crie em .claude/skills/ uma skill com argument-hint, context: fork e disallowed-tools: Bash que mapeie dependências de um módulo. Pronto quando invocá-la por /nome devolver só o resumo com arquivo e linha, sem executar comando de shell.'
  }));

  resultados.push(curriculo.complementar('m3-3', {
    analogia: [
      'É como o aviso colado em um tipo de equipamento: onde quer que o equipamento esteja, o aviso vai junto, e quem não está mexendo nele não precisa lê-lo.'
    ],
    exemplos: [
      'Uma regra com paths **/*.spec.ts define o padrão de testes para arquivos espalhados por muitas pastas.',
      'Uma regra para terraform/**/* exige as tags obrigatórias e não aparece quando o trabalho é no frontend.',
      'Uma convenção que vale só para a pasta de relatórios fica em um CLAUDE.md dentro dela, sem glob.'
    ],
    caso: {
      situacao: 'O padrão de testes foi copiado em CLAUDE.md de várias pastas, e as cópias começaram a divergir.',
      decisao: 'O time junta tudo em uma única regra em .claude/rules/ com paths para os arquivos de teste e remove as cópias.',
      resultado: 'Há um só texto para manter, carregado quando um arquivo de teste entra em cena, em qualquer pasta.'
    },
    esquema: {
      titulo: 'Criando uma regra por caminho',
      legenda: 'Escolha o mecanismo, escreva o glob e confira se a regra realmente carregou.',
      passos: [
        { rotulo: 'Escolher lugar', texto: 'Tipo de arquivo em várias pastas: regra. Uma pasta só: CLAUDE.md.' },
        { rotulo: 'Escrever paths', texto: 'Frontmatter com globs relativos ao projeto.' },
        { rotulo: 'Testar arquivo', texto: 'Peça para abrir um arquivo que deveria casar.' },
        { rotulo: 'Conferir carga', texto: 'Veja o que entrou e revise o YAML se a regra carregar sempre.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'Uma orientação precisa valer antes de qualquer arquivo ser tocado. Serve uma regra com paths?', resposta: 'Não. Ela ainda não estaria carregada; o lugar é o CLAUDE.md.' },
      { cena: 3, pergunta: 'Por que um glob é melhor que CLAUDE.md de subpasta para testes espalhados?', resposta: 'Um arquivo cobre todas as pastas; o CLAUDE.md de diretório exigiria cópias.' },
      { cena: 4, pergunta: 'O que acontece com frontmatter YAML inválido?', resposta: 'A regra carrega como se não tivesse paths.' }
    ],
    dicas: [
      'Se o enunciado diz "arquivos de um tipo em muitas pastas", pense em regra com glob.',
      'Confira o alcance do glob: src/*.ts não desce em subpastas.',
      'paths controla quando a instrução carrega, não bloqueia ações.'
    ],
    pratique: 'Crie em .claude/rules/ uma regra com paths para seus arquivos de teste. Pronto quando ela não aparecer no contexto ao iniciar a sessão e aparecer depois que o Claude ler um arquivo que casa com o glob.'
  }));

  resultados.push(curriculo.complementar('m3-4', {
    analogia: [
      'Antes de derrubar paredes em uma reforma, faz-se a planta. Para trocar uma lâmpada, ninguém desenha planta: troca-se a lâmpada.'
    ],
    exemplos: [
      'Trocar a biblioteca de datas usada em muitos arquivos começa em plan mode, para mapear usos e escolher a ordem.',
      'Um erro com stack trace que aponta a linha é corrigido em execução direta.',
      'Em uma base desconhecida, o subagente Explore faz a varredura e devolve um resumo antes do desenho.'
    ],
    caso: {
      situacao: 'Um time precisa separar o envio de notificações do restante da aplicação, podendo usar fila ou webhook.',
      decisao: 'Começa em plan mode, delega a descoberta ao Explore, compara as duas abordagens, lê e aprova um plano em etapas salvo em arquivo.',
      resultado: 'A escolha de arquitetura é feita antes de editar os fontes, e cada etapa é executada e testada em seguida.'
    },
    esquema: {
      titulo: 'Planejar ou executar',
      legenda: 'Se o diff cabe em uma frase, execute; se há escolhas e muitos arquivos, planeje antes.',
      passos: [
        { rotulo: 'Medir escopo', texto: 'Muitos arquivos, várias abordagens ou arquitetura pedem plano.' },
        { rotulo: 'Explorar', texto: 'O Explore lê no contexto dele e devolve um resumo.' },
        { rotulo: 'Planejar', texto: 'Arquivos, riscos e ordem, em etapas verificáveis.' },
        { rotulo: 'Aprovar', texto: 'Leia o plano e confira as premissas.' },
        { rotulo: 'Executar', texto: 'Uma etapa por vez, com testes.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'A complexidade já está no enunciado. Devo começar executando e planejar se complicar?', resposta: 'Não. Planeje desde o início.' },
      { cena: 3, pergunta: 'Qual critério prático indica execução direta?', resposta: 'Conseguir descrever o diff em uma frase, com escopo claro e conhecido.' },
      { cena: 4, pergunta: 'Para que usar o Explore na descoberta?', resposta: 'Para isolar a leitura volumosa e preservar a janela de contexto para as fases seguintes.' }
    ],
    dicas: [
      'Procure sinais no cenário: número de arquivos, abordagens possíveis e impacto de arquitetura.',
      'A combinação planejar, aprovar e executar costuma responder a mudanças amplas.'
    ],
    pratique: 'Rode claude --permission-mode plan e peça o plano de uma refatoração que toque vários arquivos. Pronto quando o plano listar arquivos, riscos e ordem em etapas testáveis, sem edição nos fontes antes da sua aprovação.'
  }));

  resultados.push(curriculo.complementar('m3-5', {
    analogia: [
      'Ao pedir um corte de cabelo, uma foto diz mais que "um pouco mais curto". E se a primeira tentativa não agradar, apontar o lado que ficou torto ajuda mais do que dizer que não ficou bom.'
    ],
    exemplos: [
      'Para normalizar datas digitadas de várias formas, três pares de entrada e saída incluem um caso vazio e um ambíguo.',
      'Uma função de cálculo de multa ganha testes de borda antes da implementação, e cada falha é colada de volta.',
      'Antes de criar uma fila de reprocessamento, o desenvolvedor pede uma entrevista sobre falhas e duplicidade.'
    ],
    caso: {
      situacao: 'Um script de importação gera resultados diferentes a cada tentativa porque o pedido dizia apenas para tratar campos nulos.',
      decisao: 'O desenvolvedor mostra a linha de entrada, a saída esperada e o erro atual, transforma isso em teste e declara que os testes são o contrato.',
      resultado: 'A regra para nulos fica explícita e verificável, e as correções seguintes partem de falhas concretas.'
    },
    esquema: {
      titulo: 'Fazendo o resultado convergir',
      legenda: 'Torne o esperado concreto, verifique e devolva a falha real.',
      passos: [
        { rotulo: 'Dar exemplos', texto: 'Dois ou três pares entrada e saída, com um caso difícil.' },
        { rotulo: 'Entrevistar', texto: 'Em domínio novo, peça perguntas antes de implementar.' },
        { rotulo: 'Escrever testes', texto: 'Comportamento, bordas e desempenho antes do código.' },
        { rotulo: 'Colar falhas', texto: 'Junte problemas que interagem; separe os independentes.' },
        { rotulo: 'Recomeçar', texto: 'Duas falhas no mesmo ponto: limpe o contexto e reescreva.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'A prosa está sendo interpretada de formas diferentes. O que fazer?', resposta: 'Dar dois ou três exemplos de entrada e saída, incluindo um caso difícil.' },
      { cena: 3, pergunta: 'Quando usar o padrão de entrevista?', resposta: 'Em domínio que você não domina, para trazer decisões de desenho antes de implementar.' },
      { cena: 5, pergunta: 'Dois problemas afetam um ao outro. Envio juntos ou separados?', resposta: 'Juntos, em uma mensagem detalhada, para a solução considerar os dois.' }
    ],
    dicas: [
      'Alternativas que só acrescentam adjetivos à descrição raramente resolvem ambiguidade.',
      'Relacione a técnica ao sintoma: ambiguidade pede exemplos, erro de comportamento pede teste, domínio novo pede entrevista.'
    ],
    pratique: 'Escolha uma função de normalização, escreva três exemplos e uma suíte pequena antes de pedir o código ao Claude Code. Pronto quando todos os testes passarem sem que nenhum teste tenha sido alterado para isso.'
  }));

  resultados.push(curriculo.complementar('m3-6', {
    analogia: [
      'Um turno da noite sem supervisor precisa de ordem de serviço clara, formulário padronizado para o relatório, limite de horas e de gasto, e um conferente que não seja quem fez o trabalho.'
    ],
    exemplos: [
      'Um job de revisão envia o diff para claude -p liberando apenas Read, Grep e Glob.',
      'Outro pede JSON validado por schema para um script publicar um comentário por achado.',
      'Após um novo commit, a revisão recebe os achados anteriores e relata só o que é novo ou continua aberto.'
    ],
    caso: {
      situacao: 'O pipeline fica parado esperando entrada e, depois de ajustado, passa a repetir os mesmos comentários a cada commit.',
      decisao: 'A equipe roda com -p, pede saída com --json-schema, define limites de turnos e gasto, inclui os achados anteriores e documenta os critérios de review no CLAUDE.md.',
      resultado: 'O job termina sozinho, a saída é lida por script sem adivinhar texto livre e a revisão evita duplicar o que já foi apontado.'
    },
    esquema: {
      titulo: 'Revisão no pipeline',
      legenda: 'Rodar sem interação, com contexto certo, saída validada, limites e revisor independente.',
      passos: [
        { rotulo: 'Sem interação', texto: '-p e --allowedTools apenas com o necessário.' },
        { rotulo: 'Dar contexto', texto: 'CLAUDE.md para padrões e critérios; REVIEW.md é do Code Review.' },
        { rotulo: 'Limitar', texto: '--max-turns, --max-budget-usd e timeout do job.' },
        { rotulo: 'Estruturar saída', texto: '--output-format json com --json-schema.' },
        { rotulo: 'Publicar', texto: 'Cheque is_error e structured_output antes de comentar.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'O job trava esperando entrada. Qual a causa provável?', resposta: 'Falta -p (ou --print) na chamada.' },
      { cena: 3, pergunta: '--max-budget-usd é um teto exato?', resposta: 'Não. Baseia-se em estimativa e pode ser um pouco ultrapassado; deixe folga.' },
      { cena: 6, pergunta: 'Por que revisar em uma instância nova?', resposta: 'A sessão que gerou o código carrega as próprias justificativas e tende a confirmá-las.' }
    ],
    dicas: [
      'Associe sintoma e solução: trava é -p; parse frágil é schema; custo é limite; repetição é achado anterior no contexto.',
      '--append-system-prompt acrescenta; --system-prompt substitui o prompt padrão.',
      'Lembre que --bare pula o CLAUDE.md: o contexto precisa ir por flags.'
    ],
    pratique: 'Passe um diff pequeno com um defeito plantado para claude -p com --output-format json, --json-schema e --max-turns. Pronto quando o comando encerrar sozinho e um script ler de structured_output o arquivo, a linha e o problema.'
  }));

  var r = { ok: resultados.every(function (x) { return x.ok; }), problemas: [].concat.apply([], resultados.map(function (x) { return x.problemas; })) };
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
