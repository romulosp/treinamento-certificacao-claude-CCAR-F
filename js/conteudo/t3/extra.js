(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var resultados = [];

  resultados.push(curriculo.complementar('m1-1', {
    analogia: [
      'Pense em um médico que pede exames. Ele não colhe o sangue: escreve o pedido, alguém executa, o laudo volta e só então ele decide o próximo passo. O Claude faz o mesmo com ferramentas: pede, espera o resultado e decide.',
      'O prontuário é o histórico. Se o pedido ou o laudo sumirem da pasta, a consulta seguinte começa às cegas.'
    ],
    exemplos: [
      'Um assistente de suporte consulta o pedido, vê que está atrasado e só então decide consultar a transportadora. O caminho dependeu do que foi descoberto.',
      'Um agente que investiga um teste quebrado lê o erro, abre o arquivo citado e roda o teste de novo. Cada passo volta ao histórico como tool_result.',
      'Uma resposta chega com stop_reason "max_tokens" e um tool_use pela metade. O código repete a chamada com limite maior em vez de tratar o turno como concluído.'
    ],
    caso: {
      situacao: 'Um agente de triagem encerrava o trabalho quando o texto da resposta continha a palavra "concluído", e às vezes parava antes de executar a última ferramenta.',
      decisao: 'A equipe passou a continuar enquanto stop_reason for "tool_use", tratar os demais valores um a um e manter o teto de iterações apenas como segurança, com registro quando dispara.',
      resultado: 'O término deixou de depender da redação do modelo, e respostas cortadas ou recusadas passaram a aparecer como falha em vez de sucesso.'
    },
    esquema: {
      titulo: 'O ciclo do loop agêntico',
      legenda: 'Pedir, executar, devolver e repetir até stop_reason deixar de ser "tool_use".',
      passos: [
        { rotulo: 'Enviar', texto: 'Mandar histórico e definições de ferramentas à Messages API.' },
        { rotulo: 'Ler sinal', texto: 'Conferir stop_reason antes de qualquer outra decisão.' },
        { rotulo: 'Executar', texto: 'Se for "tool_use", seu código autoriza, executa e registra a chamada.' },
        { rotulo: 'Devolver', texto: 'Anexar a resposta do assistant e todos os tool_result numa só mensagem.' },
        { rotulo: 'Encerrar', texto: 'Com "end_turn" o turno acaba; outros valores pedem tratamento próprio.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'Uma resposta pede três ferramentas. Como os resultados voltam?', resposta: 'Os três blocos tool_result, cada um com seu tool_use_id, vão juntos em uma única mensagem de usuário, sem texto antes deles.' },
      { cena: 3, pergunta: 'A ferramenta falhou. O que devolver?', resposta: 'Um tool_result com is_error verdadeiro e uma mensagem útil, para o modelo decidir o próximo passo.' },
      { cena: 5, pergunta: 'O teto de iterações disparou. A tarefa terminou com sucesso?', resposta: 'Não. O teto é rede de segurança: trate como falha e registre.' }
    ],
    dicas: [
      'Alternativas que leem o texto do assistant para detectar o fim costumam ser distratores: procure a que usa stop_reason.',
      'Se o enunciado diz que o modelo repete chamadas, verifique se a resposta com tool_use e o tool_result estão sendo anexados ao histórico.'
    ],
    pratique: 'Escreva um loop na API com uma ferramenta falsa de consulta de pedido que falha para um id específico. Pronto quando o loop continua só em "tool_use", devolve is_error na falha, termina em "end_turn" e registra erro ao atingir o teto.'
  }));

  resultados.push(curriculo.complementar('m1-2', {
    analogia: [
      'É como uma editora que encomenda uma reportagem: divide a pauta, entrega a cada repórter um recorte com instruções escritas, junta os textos e cobra o que ficou faltando. Os repórteres não combinam nada entre si.',
      'Quem não recebeu a informação na pauta não a conhece, mesmo que ela tenha sido discutida na reunião da editora.'
    ],
    exemplos: [
      'Uma pesquisa sobre um tema amplo: um subagente cobre artigos acadêmicos, outro a documentação de fornecedores, cada um sabendo o que ficou fora do seu escopo.',
      'O usuário pergunta algo que está em um documento já fornecido. O coordenador consulta o documento e não aciona o pipeline de busca, análise e redação.'
    ],
    caso: {
      situacao: 'Um relatório sobre impactos de uma tecnologia saiu cego para áreas inteiras, embora todos os subagentes tivessem terminado bem as suas partes.',
      decisao: 'O coordenador passou a enumerar primeiro as dimensões do tema, distribuir depois, declarar o que não seria coberto e revisar lacunas após a síntese, com limite de rodadas.',
      resultado: 'As lacunas passaram a ser visíveis no plano e puderam virar delegações dirigidas, em vez de serem atribuídas a quem executou.'
    },
    esquema: {
      titulo: 'Coordenador no centro',
      legenda: 'O coordenador decompõe, delega, sintetiza e volta às lacunas até a cobertura bastar.',
      passos: [
        { rotulo: 'Analisar', texto: 'Entender o pedido e decidir se vale dividir o trabalho.' },
        { rotulo: 'Decompor', texto: 'Enumerar dimensões e dar recortes distintos a cada subagente.' },
        { rotulo: 'Delegar', texto: 'Escrever no prompt tudo o que o subagente precisa saber.' },
        { rotulo: 'Sintetizar', texto: 'Juntar os relatórios finais, a única coisa que volta ao coordenador.' },
        { rotulo: 'Refinar', texto: 'Buscar lacunas pelos critérios do pedido, com limite de rodadas.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'O coordenador combinou uma restrição com o usuário. O subagente a conhece?', resposta: 'Só se ela estiver escrita na delegação (ou no que ele carrega por configuração): ele não recebe o histórico do coordenador.' },
      { cena: 4, pergunta: 'Todos os subagentes tiveram sucesso e o relatório ignora uma área. Onde está o defeito?', resposta: 'Na decomposição feita pelo coordenador, que foi estreita demais.' },
      { cena: 6, pergunta: 'Por que evitar canais diretos entre subagentes?', resposta: 'Eles criam fluxo invisível, sem registro nem política única de erro, e falhas difíceis de reproduzir.' }
    ],
    dicas: [
      'Para lacunas no resultado com subagentes bem-sucedidos, olhe o plano do coordenador antes de mexer em quem executou.',
      'Desconfie da alternativa que aciona todos os subagentes para qualquer pergunta.'
    ],
    pratique: 'No Claude Code, peça uma investigação de um repositório com dois subagentes de recortes distintos, depois de pedir a lista de dimensões. Pronto quando cada delegação traz escopo e exclusões por escrito e a resposta final diz o que não foi coberto.'
  }));

  resultados.push(curriculo.complementar('m1-3', {
    analogia: [
      'Delegar é como passar uma tarefa a um prestador de fora: ele não esteve nas suas reuniões. Você entrega objetivo, material, critérios e o formato da entrega, e limita as chaves que ele recebe.',
      'O fork é como fotocopiar um caderno de anotações para testar duas ideias: os cadernos divergem, mas a mesa de trabalho continua sendo a mesma.'
    ],
    exemplos: [
      'Um analista de documentos recebe apenas Read, Grep e Glob, porque sua tarefa é ler e extrair afirmações com fonte.',
      'Três fontes independentes são consultadas com três chamadas de delegação na mesma resposta do coordenador.',
      'Depois de mapear um módulo, a equipe ramifica a sessão para comparar duas direções de refatoração a partir da mesma análise.'
    ],
    caso: {
      situacao: 'A etapa de síntese recebia apenas o pedido "use o que já foi encontrado" e produzia um relatório sem fontes.',
      decisao: 'O coordenador passou a incluir no prompt os achados em formato estruturado, separando afirmação, evidência, fonte e data.',
      resultado: 'A síntese pôde atribuir cada afirmação à sua origem até o relatório final.'
    },
    esquema: {
      titulo: 'Uma delegação completa',
      legenda: 'Liberar a ferramenta, definir o agente e entregar contexto explícito.',
      passos: [
        { rotulo: 'Liberar', texto: 'Incluir Task (hoje Agent) em allowedTools.' },
        { rotulo: 'Definir', texto: 'AgentDefinition com description, prompt e tools restritas.' },
        { rotulo: 'Instruir', texto: 'Objetivo, escopo, critérios, formato e o que já se sabe.' },
        { rotulo: 'Paralelizar', texto: 'Várias delegações independentes na mesma resposta.' },
        { rotulo: 'Ramificar', texto: 'fork_session para testar direções a partir da mesma base.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Uma ferramenta não está em allowedTools. O modelo fica impedido de usá-la?', resposta: 'Não necessariamente: allowedTools é aprovação automática. Para tirar do alcance, use disallowedTools ou restrinja tools.' },
      { cena: 4, pergunta: 'Quando não paralelizar subagentes?', resposta: 'Quando uma subtarefa depende do resultado de outra ou quando editariam os mesmos arquivos.' },
      { cena: 6, pergunta: 'O fork da sessão isola as edições de arquivos?', resposta: 'Não. Ele ramifica a conversa; no mesmo diretório, as edições de um ramo aparecem para o outro.' }
    ],
    dicas: [
      'No exame a ferramenta aparece como Task; na documentação atual ela se chama Agent.',
      'Entre um prompt por objetivo e um roteiro passo a passo, prefira o objetivo, salvo quando a ordem é obrigatória, caso em que se impõe por código.'
    ],
    pratique: 'Com o Agent SDK, defina um subagente somente leitura e delegue duas análises independentes. Pronto quando as duas delegações saem na mesma resposta e cada retorno traz afirmação, trecho, fonte e data.'
  }));

  resultados.push(curriculo.complementar('m1-4', {
    analogia: [
      'Um aviso "confira o documento antes de entregar a chave" ajuda, mas pode ser esquecido. Um cofre que só abre depois da conferência registrada não depende de memória. O prompt é o aviso, o gate é o cofre.',
      'E o handoff é a passagem de plantão: quem chega não viu nada e precisa entender o caso só pela folha.'
    ],
    exemplos: [
      'Um crédito em conta só é emitido se a sessão registrar que o contrato foi conferido por uma ferramenta; caso contrário, o agente recebe um erro que explica o que falta.',
      'A sugestão de cumprimentar o cliente pelo nome fica no system prompt: errar uma vez não causa dano sério.',
      'Uma mensagem com cobrança duplicada, mudança de endereço e dúvida de garantia vira três itens, respondidos juntos com o estado de cada um.'
    ],
    caso: {
      situacao: 'O agente emitia estornos sem verificar a identidade em uma pequena parte das conversas, apesar de instruções enfáticas no prompt.',
      decisao: 'Foi criado um gate que consulta o estado gravado a partir do resultado real da verificação, com caminho de escalonamento quando o dado não pode ser obtido.',
      resultado: 'O estorno sem verificação deixou de ser possível por aquela ferramenta, e os casos legítimos bloqueados passaram a chegar a um humano com resumo completo.'
    },
    esquema: {
      titulo: 'Gate antes da ação sensível',
      legenda: 'Verificar por código, explicar o bloqueio e escalar com resumo autossuficiente.',
      passos: [
        { rotulo: 'Verificar', texto: 'Gravar o estado a partir do resultado real de uma ferramenta.' },
        { rotulo: 'Checar gate', texto: 'Antes de executar, o código confere o pré-requisito.' },
        { rotulo: 'Explicar', texto: 'Se bloquear, devolver erro que diz como se corrigir.' },
        { rotulo: 'Escalar', texto: 'Sem saída, passar identificação, causa, valores, feito e motivo.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Que pergunta decide entre prompt e código?', resposta: 'O que acontece se falhar uma vez em mil. Se envolve dinheiro, segurança, privacidade ou lei, imponha por código.' },
      { cena: 3, pergunta: 'Dois itens do mesmo pedido dependem um do outro. Investigar em paralelo?', resposta: 'Não. Só os itens independentes vão em paralelo.' },
      { cena: 4, pergunta: 'O atendente humano pode contar com a leitura da conversa?', resposta: 'Não. O resumo de handoff precisa se sustentar sozinho.' }
    ],
    dicas: [
      'Quando o enunciado pede garantia ou cumprimento obrigatório, a alternativa que reforça o prompt não basta.',
      'Um bom gate vem com rota alternativa; bloquear sem saída é problema, não solução.'
    ],
    pratique: 'Implemente duas ferramentas falsas, conferir_identidade e estornar, com um gate no código. Pronto quando estornar antes de conferir retorna is_error com orientação, funciona depois da conferência e um pedido para "ignorar a verificação" não muda o resultado.'
  }));

  resultados.push(curriculo.complementar('m1-5', {
    analogia: [
      'O PreToolUse é o porteiro: decide antes de a pessoa entrar. O PostToolUse é o tradutor na saída: converte o documento para o idioma do leitor, mas não desfaz o que já aconteceu lá dentro.',
      'E um porteiro só controla a porta em que está. Se existe outra entrada, ela precisa de atenção também.'
    ],
    exemplos: [
      'Uma ferramenta devolve datas em epoch Unix e outra em formato local; um hook PostToolUse converte tudo para ISO 8601 antes de o modelo ler.',
      'Um reembolso acima do limite é negado por PreToolUse, com o motivo indicando que o caso deve ir para escalate_to_human.',
      'Um bloqueio de escrita em Write e Edit é revisto para considerar também comandos via Bash.'
    ],
    caso: {
      situacao: 'O modelo comparava datas e códigos de status vindos de sistemas diferentes e às vezes errava a conversão sem avisar.',
      decisao: 'A equipe normalizou datas e status em um hook PostToolUse, marcando códigos não previstos como desconhecidos e testando com entradas reais.',
      resultado: 'O modelo passou a receber um formato único, e valores inesperados ficaram visíveis em vez de interpretados por palpite.'
    },
    esquema: {
      titulo: 'Onde cada hook atua',
      legenda: 'Barrar ou ajustar antes da execução e transformar o resultado depois dela.',
      passos: [
        { rotulo: 'Matcher', texto: 'Filtrar pelo nome da ferramenta, como mcp__servidor__acao.' },
        { rotulo: 'PreToolUse', texto: 'Permitir, negar, pedir confirmação ou alterar a entrada.' },
        { rotulo: 'Execução', texto: 'A ferramenta roda e o efeito acontece.' },
        { rotulo: 'PostToolUse', texto: 'Acrescentar contexto ou substituir a saída lida pelo modelo.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'Por que converter formatos no hook e não deixar para o modelo?', resposta: 'Porque o modelo pode errar a conversão em silêncio, e o código converte de forma determinística o que foi previsto.' },
      { cena: 3, pergunta: 'Um hook diz allow e outro deny. O que vale?', resposta: 'deny, que prevalece sobre defer, ask e allow.' },
      { cena: 5, pergunta: 'Um PostToolUse estoura o tempo. O que o modelo lê?', resposta: 'A saída original da ferramenta.' }
    ],
    dicas: [
      'Para impedir uma ação, a resposta é PreToolUse; PostToolUse chega depois do efeito.',
      'Regra verificável e obrigatória pede hook; tom e julgamento pedem prompt.'
    ],
    pratique: 'No Agent SDK, crie um PreToolUse que nega uma ferramenta de reembolso acima de um limite e um PostToolUse que converte datas. Pronto quando o valor acima do limite não executa, o motivo chega ao modelo e a data lida por ele está em ISO 8601.'
  }));

  resultados.push(curriculo.complementar('m1-6', {
    analogia: [
      'Uma receita serve quando o prato é conhecido: os passos estão escritos antes. Um diagnóstico de defeito é diferente: o que o mecânico testa depois depende do que acabou de ver.',
      'Revisar um livro grande de uma vez cansa o olhar. Ler capítulo por capítulo e depois conferir a coerência entre eles rende mais.'
    ],
    exemplos: [
      'Extrair campos de um documento e depois validá-los é uma cadeia fixa, com verificação entre as etapas.',
      'Investigar uma lentidão de causa desconhecida pede plano adaptativo: cada medição sugere a próxima.',
      'Uma mudança que toca muitos arquivos é revista arquivo por arquivo e depois em um passe só de contratos e fluxo de dados.'
    ],
    caso: {
      situacao: 'Uma revisão automática de uma mudança grande, feita em um único passe, comentava alguns arquivos a fundo, outros por alto, e se contradizia.',
      decisao: 'A equipe dividiu em passes locais por arquivo, seguidos de um passe de integração, sem trocar de modelo.',
      resultado: 'A atenção ficou mais uniforme e os problemas que cruzam arquivos passaram a ter uma etapa própria.'
    },
    esquema: {
      titulo: 'Escolher a decomposição',
      legenda: 'A previsibilidade dos passos decide entre uma chamada, cadeia ou plano adaptativo.',
      passos: [
        { rotulo: 'Simples', texto: 'Se uma chamada resolve, não decomponha.' },
        { rotulo: 'Previsível', texto: 'Passos conhecidos antes de ver o material: use prompt chaining.' },
        { rotulo: 'Incerto', texto: 'Mapeie, priorize por impacto e revise o plano ao descobrir algo.' },
        { rotulo: 'Parar', texto: 'No plano adaptativo, defina um critério de parada.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'Por que a cadeia fixa é ruim para um bug de causa desconhecida?', resposta: 'Porque segue o roteiro mesmo quando a evidência aponta para outro lado.' },
      { cena: 3, pergunta: 'O que só o passe de integração enxerga?', resposta: 'O que cruza arquivos: contratos, fluxo de dados e efeitos colaterais.' },
      { cena: 4, pergunta: 'Qual o primeiro passo para adicionar testes a um sistema legado?', resposta: 'Mapear a estrutura e identificar as áreas de alto impacto antes de escrever testes.' }
    ],
    dicas: [
      'Diante de revisão grande com profundidade desigual, procure a alternativa de passes separados, não a de modelo maior.',
      'Pergunte se os passos podem ser escritos de antemão; a resposta indica cadeia ou plano adaptativo.'
    ],
    pratique: 'No Claude Code, revise uma mudança com vários arquivos: um passe por arquivo e um passe só de integração. Pronto quando há achados separados por arquivo e uma lista à parte de problemas entre arquivos, mesmo que vazia e justificada.'
  }));

  resultados.push(curriculo.complementar('m1-7', {
    analogia: [
      'A sessão é como as anotações de uma vistoria: registram o que você viu naquele dia. Se o prédio passou por obra, a anotação continua igual, mas o prédio não.',
      'Se mudou pouco, você atualiza os pontos alterados. Se mudou muito, vale escrever um resumo limpo e vistoriar de novo a partir dele.'
    ],
    exemplos: [
      'Uma investigação de vazamento de memória que dura vários dias é nomeada e retomada com claude --resume.',
      'Depois de alterar dois arquivos fora da sessão, o usuário avisa quais foram e pede a releitura só deles.',
      'Duas estratégias de teste são comparadas em ramos criados com fork, cada um em sua própria worktree porque ambos editam código.'
    ],
    caso: {
      situacao: 'Uma sessão retomada após uma grande reorganização do código continuava propondo mudanças em funções que já não existiam.',
      decisao: 'O desenvolvedor abriu uma sessão nova com um resumo de objetivo, decisões, achados confirmados, hipóteses descartadas e próximos passos, sem os dumps antigos.',
      resultado: 'O agente voltou a ler o código atual sem resultados obsoletos competindo com os novos.'
    },
    esquema: {
      titulo: 'Retomar, ramificar ou recomeçar',
      legenda: 'Conferir o que mudou antes de decidir como continuar o trabalho.',
      passos: [
        { rotulo: 'Comparar', texto: 'Ver o quanto do histórico ainda é verdadeiro.' },
        { rotulo: 'Retomar', texto: 'Mudou pouco: retome e diga quais arquivos reler.' },
        { rotulo: 'Ramificar', texto: 'Quer testar duas direções: use fork e isole os arquivos.' },
        { rotulo: 'Recomeçar', texto: 'Mudou muito: nova sessão com resumo estruturado.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Um Read antigo no histórico reflete o arquivo atual?', resposta: 'Não necessariamente: a sessão guarda a conversa, não o sistema de arquivos.' },
      { cena: 3, pergunta: 'Dois ramos vão editar o mesmo projeto. O fork basta?', resposta: 'Não. Isole os arquivos, por exemplo com worktrees separados.' },
      { cena: 5, pergunta: 'O que dizer ao retomar depois de alterações?', resposta: 'Quais arquivos mudaram e como, pedindo a releitura apenas deles.' }
    ],
    dicas: [
      'Resultados de ferramentas desatualizados apontam para sessão nova com resumo estruturado.',
      'Para comparar abordagens a partir da mesma análise, a ideia é fork, não retomar a mesma sessão duas vezes em sequência.'
    ],
    pratique: 'Nomeie uma sessão no Claude Code, peça a leitura de um arquivo, altere-o fora dela, retome avisando a mudança e depois ramifique com --fork-session. Pronto quando o agente relê o arquivo, cita o conteúdo novo e a sessão original continua intacta.'
  }));

  var r = { ok: resultados.every(function (x) { return x.ok; }), problemas: [].concat.apply([], resultados.map(function (x) { return x.problemas; })) };
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
