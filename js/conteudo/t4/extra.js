(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var resultados = [];

  resultados.push(curriculo.complementar('m5-1', {
    analogia: [
      'Pense em um plantão com troca de turno em que quem chega não viu nada do que aconteceu. A cada visita é preciso entregar a pasta inteira, porque ninguém guarda o caso de cabeça.',
      'Para a pasta não virar um calhamaço, a equipe resume as anotações antigas. Os dados que não podem errar, porém, ficam na ficha da capa, copiados exatamente como são e nunca reescritos de memória.'
    ],
    exemplos: [
      'Atendimento de cobrança com muitos turnos: o backend extrai número do pedido, valor, data e a expectativa de prazo para um bloco de fatos do caso e o inclui em toda requisição, enquanto o histórico antigo é resumido.',
      'Agente de devoluções cuja consulta de pedido devolve dezenas de campos: um hook PostToolUse deixa passar apenas status, data de entrega, total e fim da janela de devolução antes de o resultado entrar no histórico.',
      'Síntese alimentada por vários subagentes de pesquisa: cada um devolve achados com fonte, data e relevância, e o agregador abre com um resumo dos principais antes das seções detalhadas.'
    ],
    caso: {
      situacao: 'Em um assistente de suporte fictício, o cliente informa no primeiro turno o pedido cobrado em duplicidade e o prazo que espera para o estorno. Depois de uma longa troca de mensagens e de um resumo automático, o agente passa a falar apenas em problema de cobrança.',
      decisao: 'A equipe separa pedido, valor, data e expectativa em um bloco de fatos atualizado pelo código, mantém o resumo só para a narrativa e enxuga o resultado das tools na entrada.',
      resultado: 'O agente volta a citar o pedido e o valor corretos mesmo com o histórico encolhido. Em troca, a equipe passa a manter um extrator e um schema.'
    },
    esquema: {
      titulo: 'O que entra em cada requisição',
      legenda: 'Fatos críticos seguem íntegros, a narrativa pode encolher e o resultado de tool entra enxuto.',
      passos: [
        { rotulo: 'Extrair fatos', texto: 'O código separa valores, datas e identificadores em um bloco próprio.' },
        { rotulo: 'Enxugar tools', texto: 'Só os campos usados na decisão entram no histórico.' },
        { rotulo: 'Resumir narrativa', texto: 'Turnos antigos são condensados sem passar os fatos pelo resumidor.' },
        { rotulo: 'Ordenar entrada', texto: 'Documentos longos no topo, achados rotulados e a pergunta no final.' },
        { rotulo: 'Enviar tudo', texto: 'A Messages API é stateless: o histórico vai inteiro a cada chamada.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Por que um backend que guarda só a última pergunta produz respostas desconexas?', resposta: 'Porque a Messages API não guarda estado. O que não for reenviado em messages não existe para o modelo naquela requisição.' },
      { cena: 2, pergunta: 'Por que pedir cuidado com os números no prompt de resumo não basta?', resposta: 'Porque o resumo continua condensando. O confiável é não deixar esses dados passarem pelo resumidor e mantê-los em um bloco separado.' },
      { cena: 4, pergunta: 'Qual o risco de uma sliding window sem bloco de fatos?', resposta: 'Ela corta por idade, então um dado essencial dito no início, como o número do pedido, sai da janela.' }
    ],
    dicas: [
      'Quando o cenário fala em valores ou datas que sumiram, procure a opção que os tira do histórico resumido em vez da que aumenta a janela.',
      'Saída volumosa de tool se corta na origem: no tool, no servidor MCP ou em um hook PostToolUse.',
      'Informação enterrada no meio de uma entrada longa pede resumo no início e seções rotuladas.'
    ],
    pratique: 'Na API, simule um atendimento em que o primeiro turno traz número de pedido, valor e prazo. Substitua os turnos antigos por um resumo curto e pergunte o valor, primeiro sem e depois com um bloco de fatos do caso no system prompt. Pronto quando você comparar as duas respostas e o bloco for montado pelo seu código, não pelo resumidor.'
  }));

  resultados.push(curriculo.complementar('m5-2', {
    analogia: [
      'Um atendente de balcão experiente resolve sozinho o que está no regulamento, mesmo com o cliente de cara fechada. Ele chama o gerente quando pedem o gerente, quando o regulamento não diz nada sobre o caso ou quando não consegue ir adiante.',
      'Se dois clientes têm o mesmo nome, ele não adivinha qual ficha abrir: pergunta um documento.'
    ],
    exemplos: [
      'O cliente escreve que quer falar com uma pessoa logo na primeira mensagem: o agente chama a tool de escalação na hora, sem rodar consultas antes.',
      'O cliente reclama, irritado, que recebeu o item errado e a troca está prevista nas regras: o agente reconhece o incômodo, oferece a troca e só escala se ele insistir em um humano.',
      'A busca por nome devolve três cadastros: o agente pede e-mail ou número do pedido antes de abrir qualquer um.'
    ],
    caso: {
      situacao: 'Uma loja fictícia tem política de ajuste de preço apenas para o próprio site. Um cliente pede que cubram a oferta vista em outra loja, e o agente às vezes nega e às vezes concede.',
      decisao: 'A equipe escreve no system prompt os critérios de escalação e alguns exemplos de fronteira, incluindo o do preço de concorrente com o motivo: a política não trata dele.',
      resultado: 'O agente passa a encaminhar o caso ao humano com o contexto, sem inventar política. A equipe revisa os exemplos quando surgem novas fronteiras.'
    },
    esquema: {
      titulo: 'Decidir entre agir, perguntar ou escalar',
      legenda: 'Pedido de humano escala na hora; dúvida de identidade pede dado; lacuna de política sobe.',
      passos: [
        { rotulo: 'Pediu humano', texto: 'Escale imediatamente, sem investigar antes.' },
        { rotulo: 'Vários cadastros', texto: 'Peça um identificador adicional antes de agir.' },
        { rotulo: 'Política cobre', texto: 'Resolva sozinho, mesmo que o cliente esteja irritado.' },
        { rotulo: 'Lacuna ou exceção', texto: 'Escale com o contexto, sem conceder nem negar por conta própria.' },
        { rotulo: 'Sem avanço', texto: 'Se não há como progredir, passe para um humano.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Um caso tem vários passos, todos previstos na política. Deve escalar?', resposta: 'Não. Complexidade sozinha não é gatilho: passos previstos na política são trabalho do agente.' },
      { cena: 3, pergunta: 'Por que sentimento negativo e confiança autodeclarada são roteadores ruins?', resposta: 'Um mede humor e não dificuldade; a outra não é calibrada e pode estar alta justamente onde o modelo erra.' },
      { cena: 4, pergunta: 'O que fazer com uma regra de escalação que não pode falhar nunca?', resposta: 'Impô-la por código, com um hook ou gate na tool, porque o prompt é apenas orientação.' }
    ],
    dicas: [
      'Antes de escolher classificador ou nota de confiança, procure a opção de critérios explícitos com exemplos no system prompt.',
      'Frustração não é o mesmo que pedido de humano: leia o que o cliente realmente pediu.',
      'Diante de vários registros, a resposta que escolhe por heurística está errada; a que pede identificador costuma ser a proporcional.'
    ],
    pratique: 'Na API, escreva um system prompt de suporte com critérios de escalar e resolver e de 2 a 4 exemplos de fronteira, e defina uma tool escalate_to_human. Teste quatro mensagens suas: pedido de humano, cliente irritado com caso simples, lacuna de política e nome ambíguo. Pronto quando as quatro tiverem a ação esperada e a justificativa bater com os critérios.'
  }));

  resultados.push(curriculo.complementar('m5-3', {
    analogia: [
      'Um entregador que só avisa que deu problema obriga a central a adivinhar. Se ele diz que o portão estava trancado, que tocou duas vezes e que o vizinho pode receber, a central decide na hora.',
      'E há diferença entre bater e constatar que não mora ninguém e não ter conseguido chegar à rua.'
    ],
    exemplos: [
      'Um subagente de busca sofre timeout: tenta de novo poucas vezes com backoff e, sem sucesso, devolve o tipo de falha, a consulta tentada, os parciais e uma alternativa.',
      'Uma consulta de contratos roda com sucesso e não encontra nada: o status é de sucesso com lista vazia, e o relatório pode afirmar o que foi pesquisado.',
      'Uma entre várias fontes de um relatório fica indisponível: o fluxo segue e a síntese marca a cobertura daquele tema como parcial.'
    ],
    caso: {
      situacao: 'Em um pipeline fictício de pesquisa, o conector de uma base legislativa captura qualquer exceção e devolve lista vazia como sucesso. O relatório afirma que não há regulação sobre o tema.',
      decisao: 'A equipe passa a distinguir status de sucesso e de erro, exige tipo de falha e consulta tentada, limita o retry dentro do subagente e inclui uma tabela de cobertura na síntese.',
      resultado: 'Quando a base falha de novo, o coordenador escolhe outra fonte e o relatório declara a lacuna em vez de afirmar ausência.'
    },
    esquema: {
      titulo: 'Caminho de uma falha',
      legenda: 'Recupera-se onde aconteceu, sobe o que sobrar com contexto e a lacuna aparece no produto.',
      passos: [
        { rotulo: 'Classificar', texto: 'Separe resultado vazio válido de falha de acesso.' },
        { rotulo: 'Tentar localmente', texto: 'Falha transitória recebe poucas tentativas com backoff.' },
        { rotulo: 'Propagar contexto', texto: 'Tipo, tentativa, parciais e alternativas vão ao coordenador.' },
        { rotulo: 'Coordenar decisão', texto: 'Repetir, redirecionar, seguir ou parar se o dado for obrigatório.' },
        { rotulo: 'Declarar cobertura', texto: 'A síntese diz o que ficou sustentado e o que ficou com lacuna.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'Qual a diferença prática entre uma lista vazia com sucesso e um permission denied?', resposta: 'Na primeira a consulta rodou e não há correspondências. No segundo ninguém sabe se há, então não se pode afirmar ausência.' },
      { cena: 3, pergunta: 'O que sobe ao coordenador depois do retry local falhar?', resposta: 'O registro do que foi tentado, os resultados parciais, o tipo de falha e alternativas.' },
      { cena: 4, pergunta: 'Quando interromper todo o fluxo é o correto?', resposta: 'Quando o dado que falhou é obrigatório, como a verificação de identidade antes de um pagamento.' }
    ],
    dicas: [
      'Desconfie de opções que devolvem sucesso com lista vazia após uma exceção ou que derrubam o fluxo por uma única fonte.',
      'Status genérico como serviço indisponível perde para erro estruturado que permite ao coordenador decidir.'
    ],
    pratique: 'Na API ou no Claude Code, crie uma ferramenta simulada de busca com três modos: sucesso com resultados, sucesso vazio e timeout. Faça-a retornar status, failure_type, attempted_query, partial_results e alternatives. Pronto quando a resposta final do agente nunca afirmar ausência no modo timeout e declarar a lacuna.'
  }));

  resultados.push(curriculo.complementar('m5-4', {
    analogia: [
      'Quem investiga um prédio antigo não guarda cada cano na memória. Manda um ajudante olhar o porão e voltar com o essencial, e anota na prancheta onde fica cada registro.',
      'Se o dia acaba no meio, a prancheta permite a qualquer pessoa retomar de onde parou.'
    ],
    exemplos: [
      'Antes de mudar uma regra de estorno, a sessão principal pede a um subagente Explore que liste quem chama a função e quais testes existem, recebendo só o resumo com arquivo e linha.',
      'Em uma investigação de vários dias, o agente mantém um arquivo de notas com pontos de entrada, decisões e perguntas em aberto e o consulta antes de responder.',
      'Terminada a fase de descoberta, o desenvolvedor usa /compact indicando o foco antes de começar a implementação.'
    ],
    caso: {
      situacao: 'Em um repositório fictício grande, após uma longa exploração o agente passa a descrever o padrão típico de serviços de pagamento e esquece a classe que havia lido.',
      decisao: 'A equipe grava os achados em um scratchpad, delega as buscas verbosas a subagentes com o resumo da fase anterior no prompt e compacta entre as fases.',
      resultado: 'As respostas voltam a citar arquivos e classes reais. As notas precisam ser corrigidas quando o código muda.'
    },
    esquema: {
      titulo: 'Ciclo de exploração',
      legenda: 'Delegar o verboso, anotar o confirmado, compactar entre fases e retomar pelo estado salvo.',
      passos: [
        { rotulo: 'Delegar busca', texto: 'O subagente gasta o próprio contexto e devolve um resumo.' },
        { rotulo: 'Anotar achados', texto: 'Grave fatos com arquivo e linha, decisões e dúvidas.' },
        { rotulo: 'Compactar fase', texto: 'Use /compact com foco antes de iniciar a próxima etapa.' },
        { rotulo: 'Repassar resumo', texto: 'Inclua o que já se sabe no prompt dos próximos subagentes.' },
        { rotulo: 'Exportar estado', texto: 'Um manifesto permite retomar mesmo sem a conversa antiga.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'O que indica que o contexto de exploração degradou?', resposta: 'Contradições e referência a padrões genéricos no lugar das classes que foram de fato lidas.' },
      { cena: 2, pergunta: 'Por que incluir o resumo da fase 1 no prompt de um subagente da fase 2?', resposta: 'Porque o subagente não herda a conversa principal e repetiria a descoberta ou partiria de premissas erradas.' },
      { cena: 4, pergunta: 'O que pode se perder após /compact?', resposta: 'Detalhes que só existem na conversa. Além disso, regras com paths e CLAUDE.md de subdiretório só voltam quando um arquivo correspondente é tocado.' }
    ],
    dicas: [
      'Saída de descoberta muito verbosa aponta para subagente; achado que precisa durar aponta para arquivo de notas.',
      'Não confunda /compact, que resume e continua, com /clear, que começa do zero.',
      'Para recuperação após queda em um orquestrador, procure o estado exportado por agente e um manifesto lido na retomada.'
    ],
    pratique: 'No Claude Code, em um repositório seu, peça a um subagente para rastrear um fluxo e devolver arquivo e linha, grave os achados em um arquivo de notas, rode /context, depois /compact com foco e faça uma pergunta sobre o fluxo. Pronto quando a resposta citar os locais corretos apoiada no arquivo de notas.'
  }));

  resultados.push(curriculo.complementar('m5-5', {
    analogia: [
      'A média de notas de uma turma pode ser ótima enquanto uma matéria vai muito mal. Olhar só o boletim geral esconde onde está o problema.',
      'O controle de qualidade de uma fábrica também não inspeciona apenas as peças que parecem tortas: sorteia peças aprovadas de cada linha.'
    ],
    exemplos: [
      'Antes de dispensar revisão em uma extração de documentos, a equipe separa o acerto por tipo de documento e por campo e automatiza só os segmentos que atingem o nível exigido.',
      'Toda semana uma amostra de extrações de alta confiança é sorteada dentro de cada tipo de documento e revisada às cegas.',
      'Um documento com dois valores totais diferentes vai para a fila humana mesmo que o modelo declare confiança alta.'
    ],
    caso: {
      situacao: 'Uma área fictícia quer parar de revisar extrações porque o acerto global parece alto, mas contratos digitalizados são uma fração pequena do volume.',
      decisao: 'A equipe mede por tipo e campo com um conjunto rotulado, define limiares por campo, mantém a revisão onde o segmento não sustenta o nível e cria amostragem estratificada do restante.',
      resultado: 'Aparece um campo de vigência com desempenho fraco, que continua revisado, enquanto os segmentos bons são automatizados. As correções alimentam a recalibração.'
    },
    esquema: {
      titulo: 'Da medição à automação',
      legenda: 'Medir por segmento, calibrar, rotear por risco, auditar e devolver as correções ao ciclo.',
      passos: [
        { rotulo: 'Segmentar métrica', texto: 'Meça o acerto por tipo de documento e por campo.' },
        { rotulo: 'Calibrar limiares', texto: 'Compare a confiança com rótulos e defina cortes por campo.' },
        { rotulo: 'Rotear risco', texto: 'Baixa confiança e fonte contraditória vão para revisão.' },
        { rotulo: 'Auditar amostra', texto: 'Sorteie por estrato também o que parece certo.' },
        { rotulo: 'Fechar ciclo', texto: 'Correções viram dados para recalibrar e ajustar o prompt.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'Por que uma amostra aleatória simples não basta?', resposta: 'Porque quase não sorteia os estratos pequenos. Estratificar mede o erro onde o volume é baixo.' },
      { cena: 3, pergunta: 'Quando é preciso recalibrar os limiares?', resposta: 'Quando mudam o modelo, o prompt ou a composição dos documentos.' },
      { cena: 4, pergunta: 'Como ordenar a fila de um revisor com pouco tempo?', resposta: 'Por risco: baixa confiança e fontes ambíguas, com campos que disparam ações críticas antes dos descritivos.' }
    ],
    dicas: [
      'Um número único de acurácia nunca justifica sozinho reduzir a revisão: busque validação por tipo e campo.',
      'Confiança declarada só vira critério depois de comparada com um conjunto rotulado.'
    ],
    pratique: 'Na API, extraia alguns campos de um pequeno conjunto de documentos fictícios que você mesmo rotulou, pedindo confiança por campo. Monte uma tabela de acerto por tipo e campo e escolha um limiar para cada um. Pronto quando a tabela mostrar quais segmentos seguem para revisão e por quê.'
  }));

  resultados.push(curriculo.complementar('m5-6', {
    analogia: [
      'Um bom repórter não diz apenas que os números subiram: diz quem informou, quando e como mediu. Se duas fontes divergem, publica as duas com o nome de cada uma.',
      'Sem essas etiquetas, o leitor não tem como conferir nada.'
    ],
    exemplos: [
      'Cada subagente de pesquisa devolve afirmação, documento, trecho, página, data e método, e a síntese funde a lista sem descartar as origens.',
      'Duas fontes dão crescimentos diferentes para o mesmo ano: o relatório apresenta os dois em uma seção de pontos contestados e anota que um mede faturamento e o outro volume.',
      'Uma fonte não informa a data de coleta: o campo fica marcado como não informado em vez de estimado.'
    ],
    caso: {
      situacao: 'Um relatório fictício de mercado chega ao leitor em parágrafos corridos, e ninguém consegue dizer de onde saiu um percentual nem por que outro trecho traz valor diferente.',
      decisao: 'A equipe passa a exigir mapeamento entre afirmação e fonte com data em cada etapa, pede que o coordenador reconcilie ou exponha os conflitos e separa o estabelecido do contestado.',
      resultado: 'Cada número pode ser conferido na origem. Parte da divergência se revela diferença de período e a outra permanece anotada.'
    },
    esquema: {
      titulo: 'Cadeia de proveniência',
      legenda: 'A ligação entre afirmação e fonte atravessa cada etapa e chega visível ao relatório.',
      passos: [
        { rotulo: 'Coletar claims', texto: 'Cada achado leva fonte, trecho, localização, data e método.' },
        { rotulo: 'Fundir listas', texto: 'A síntese preserva e junta os mapeamentos sem virar prosa solta.' },
        { rotulo: 'Anotar conflitos', texto: 'Mantenha os dois valores atribuídos e a possível causa.' },
        { rotulo: 'Graduar certeza', texto: 'Separe estabelecido, contestado e sem base suficiente.' },
        { rotulo: 'Escolher formato', texto: 'Tabela para finanças, prosa para notícias, lista para técnica.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Por que tratar o vínculo afirmação e fonte como dado estruturado?', resposta: 'Porque resumos em texto livre misturam frases de origens diferentes e a ligação se perde.' },
      { cena: 2, pergunta: 'Dois valores confiáveis divergem. Por que não tirar a média?', resposta: 'A média é um número que nenhuma fonte afirmou e esconde o conflito. Mantenha os dois com atribuição e a possível causa.' },
      { cena: 3, pergunta: 'O que a data evita na comparação de números?', resposta: 'Que uma evolução ao longo do tempo seja lida como contradição.' }
    ],
    dicas: [
      'Para atribuição perdida, procure a opção que propaga mapeamentos estruturados entre as etapas, não a que só pede à síntese para citar.',
      'Conflito entre fontes confiáveis se anota com os dois valores; escolher um em silêncio está errado.',
      'O recurso de citations aponta trechos de documentos fornecidos, mas em multiagentes o mapeamento ainda precisa ser propagado.'
    ],
    pratique: 'Na API, forneça dois textos curtos fictícios com números divergentes e datas, peça uma lista de claims em JSON e depois uma síntese a partir dela. Pronto quando cada número tiver fonte e data, o conflito aparecer com os dois valores e nada faltante for preenchido pelo modelo.'
  }));

  var r = { ok: resultados.every(function (x) { return x.ok; }), problemas: [].concat.apply([], resultados.map(function (x) { return x.problemas; })) };
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
