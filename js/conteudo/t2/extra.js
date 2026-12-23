(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var resultados = [];

  resultados.push(curriculo.complementar('m2-1', {
    analogia: [
      'Pense em uma parede de gavetas em uma oficina. Se duas etiquetas dizem apenas "peças", quem chega de fora abre uma ao acaso. Uma etiqueta que diz o que há dentro, para que serve e o que fica na gaveta ao lado resolve sem precisar perguntar a ninguém.',
      'O modelo é esse visitante: escolhe pelo que está escrito no nome, na description e no schema.'
    ],
    exemplos: [
      'Um agente de biblioteca tem search_catalog e search_loans. Cada description diz o que retorna e, para "o livro está emprestado?", aponta qual das duas usar.',
      'Uma ferramenta genérica manage_report que cria, resume e envia vira três ferramentas, cada uma com entrada e saída próprias.',
      'O system prompt de um assistente escolar manda consultar o cadastro sempre que aparecer a palavra "nota". A frase é reescrita em termos de intenção, para não capturar pedidos sobre nota fiscal.'
    ],
    caso: {
      situacao: 'Um agente de atendimento alterna entre lookup_order e get_customer quando o usuário pergunta por uma compra, porque as duas descriptions dizem só "consulta dados".',
      decisao: 'A equipe expande as duas descriptions com formatos aceitos, exemplos de pedidos e quando não usar, revisa o system prompt em busca de gatilhos por palavra e repete um conjunto de pedidos ambíguos.',
      resultado: 'Cada pedido do conjunto passa a ter uma escolha explicável pelo texto das ferramentas, sem classificador de roteamento na frente do agente.'
    },
    esquema: {
      titulo: 'Corrigindo a seleção errada',
      legenda: 'Primeiro o texto das ferramentas, depois o contrato e o system prompt, sempre medindo.',
      passos: [
        { rotulo: 'Reunir casos', texto: 'Junte pedidos ambíguos e anote a ferramenta esperada para cada um.' },
        { rotulo: 'Expandir descriptions', texto: 'Propósito, entradas, saídas, exemplos, bordas e a alternativa vizinha.' },
        { rotulo: 'Ajustar contratos', texto: 'Renomeie ou divida o que se sobrepõe; consolide o que só muda um verbo.' },
        { rotulo: 'Revisar prompt', texto: 'Troque gatilhos por palavra por instruções baseadas em intenção.' },
        { rotulo: 'Testar de novo', texto: 'Compare as escolhas antes e depois no mesmo conjunto.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Com o que o modelo decide qual ferramenta chamar?', resposta: 'Basicamente com o nome, a description e o schema. Textos mínimos ou quase iguais causam misrouting.' },
      { cena: 3, pergunta: 'Quando dividir uma ferramenta e quando consolidar?', resposta: 'Dividir quando contratos e propósitos diferem; consolidar quando só muda um verbo sobre o mesmo recurso.' },
      { cena: 4, pergunta: 'As descriptions estão boas e o roteamento ainda erra. Onde olhar?', resposta: 'No system prompt, procurando gatilhos por palavra-chave que passam por cima das descriptions.' }
    ],
    dicas: [
      'Se o enunciado mostra descriptions curtas e misrouting, a primeira ação é expandir as descriptions.',
      'Desconfie de alternativas que propõem classificador ou camada de roteamento antes de arrumar o texto das ferramentas.',
      'Procure no cenário uma instrução por palavra-chave no system prompt: ela costuma explicar o erro que sobra.'
    ],
    pratique: 'Na API, defina duas ferramentas com descriptions de uma linha e envie cinco pedidos ambíguos, anotando o tool_use escolhido. Reescreva as descriptions com fronteiras e repita. Pronto quando você tiver a tabela de antes e depois e conseguir justificar cada mudança de escolha.'
  }));

  resultados.push(curriculo.complementar('m2-2', {
    analogia: [
      'Um aviso no balcão que diz só "não foi possível" deixa você sem saber o que fazer. Já "sistema fora do ar, tente em alguns minutos", "falta um documento" e "essa troca precisa do gerente" pedem três atitudes diferentes.',
      'E "não há nada no seu nome" não é defeito do balcão: é uma resposta.'
    ],
    exemplos: [
      'Uma ferramenta de reserva recebe uma data passada e devolve isError com a categoria validation e o formato esperado, para o agente corrigir e chamar de novo.',
      'Uma ferramenta de matrícula recusa uma turma lotada como erro business, com isRetryable false e um texto que pode ser mostrado ao aluno.',
      'Uma busca de documentos roda, não acha nada e devolve sucesso com lista vazia, informando o que foi pesquisado.'
    ],
    caso: {
      situacao: 'Um agente de reembolso recebe sempre "Operation failed". Ele repete pedidos acima do limite e desiste de consultas que só sofreram timeout.',
      decisao: 'A equipe passa a devolver isError com categoria, indicação de retry e mensagem clara, e trata a busca sem correspondência como sucesso com lista vazia.',
      resultado: 'O agente repete apenas o que é transitório, encaminha o que exige aprovação e explica ao cliente sem expor detalhes internos.'
    },
    esquema: {
      titulo: 'O que fazer com uma falha',
      legenda: 'Classifique, recupere localmente o que der e suba só o que sobrar, com contexto.',
      passos: [
        { rotulo: 'Falhou ou vazio', texto: 'Busca sem resultado é sucesso; fonte fora do ar é erro.' },
        { rotulo: 'Marcar erro', texto: 'Falha de execução volta no resultado, com isError: true.' },
        { rotulo: 'Classificar', texto: 'Transient, validation, business ou permission.' },
        { rotulo: 'Agir', texto: 'Repetir com limite, corrigir argumentos, explicar ou pedir acesso.' },
        { rotulo: 'Propagar resto', texto: 'Ao coordenador: categoria, tentativas e resultados parciais.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Qual a diferença entre erro de execução e erro de protocolo no MCP?', resposta: 'Execução volta no resultado com isError: true, para o modelo reagir. Protocolo é erro JSON-RPC, do qual o modelo dificilmente se recupera.' },
      { cena: 2, pergunta: 'errorCategory e isRetryable fazem parte do protocolo MCP?', resposta: 'Não. São uma convenção sua; o valor está em serem consistentes entre ferramentas.' },
      { cena: 4, pergunta: 'O que o agente conclui se o banco fora do ar voltar como lista vazia?', resposta: 'Que não há registros, quando na verdade a consulta não foi feita.' }
    ],
    dicas: [
      'Leia a causa no cenário: regra de negócio e permissão não se resolvem com retry.',
      'Alternativas com mensagem genérica, ou que escondem a falha como resultado vazio, costumam ser a armadilha.',
      'Em arquitetura com subagentes, a recuperação de falha transitória é local; ao coordenador sobe o que não se resolveu.'
    ],
    pratique: 'Escreva em um MCP server, ou simule na API com tool_result e is_error, três respostas: timeout, regra violada e busca vazia. Pronto quando o modelo repetir só no timeout, explicar a regra sem repetir e relatar a busca vazia como ausência de resultados.'
  }));

  resultados.push(curriculo.complementar('m2-3', {
    analogia: [
      'Em uma cozinha, cada estação tem as ferramentas do seu serviço. Quem monta a sobremesa não precisa do cutelo, e se ele estiver à mão alguém vai usar. Para uma tarefa frequente de outra estação, empresta-se um utensílio pequeno, não a bancada inteira.'
    ],
    exemplos: [
      'Em um sistema de pesquisa, o agente de busca recebe ferramentas de web e o de síntese recebe apenas verify_fact para conferências rápidas.',
      'Um agente de contratos troca fetch_url por load_document, que valida no servidor se o endereço pertence ao repositório permitido.',
      'Um fluxo de ingestão força extract_metadata no primeiro turno, em um modelo que aceita tool_choice forçado, e volta a auto depois.'
    ],
    caso: {
      situacao: 'O agente de síntese recebeu todas as ferramentas "para evitar round-trips" e passou a fazer pesquisas próprias na web em vez de consolidar os achados.',
      decisao: 'A equipe retira o acesso amplo, deixa uma ferramenta estreita de verificação para o caso frequente e mantém as investigações longas passando pelo coordenador.',
      resultado: 'Cada agente volta a agir dentro do seu papel, e as conferências simples seguem rápidas sem abrir a web inteira.'
    },
    esquema: {
      titulo: 'Montando o conjunto de ferramentas',
      legenda: 'Do papel do agente à garantia no código, o acesso é o menor que resolve.',
      passos: [
        { rotulo: 'Definir papel', texto: 'Liste o que o agente precisa fazer e só as ferramentas para isso.' },
        { rotulo: 'Restringir genéricas', texto: 'Prefira ferramenta específica que valide a entrada no servidor.' },
        { rotulo: 'Abrir exceção', texto: 'Só para necessidade frequente, com escopo estreito.' },
        { rotulo: 'Escolher tool_choice', texto: 'auto, any ou forçado, conforme o modelo aceite.' },
        { rotulo: 'Verificar código', texto: 'Confira o tool_use e imponha pré-requisitos obrigatórios.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Por que ferramentas demais pioram o agente?', resposta: 'Cada uma é mais uma opção a distinguir, e ferramentas fora do papel acabam sendo usadas.' },
      { cena: 4, pergunta: 'O que acontece se o tool_choice forçado ficar em todos os turnos?', resposta: 'O agente fica preso chamando a mesma ferramenta. Force o primeiro passo e volte a auto.' },
      { cena: 5, pergunta: 'O modelo rejeita any e tool. Como proceder?', resposta: 'Pedir a ferramenta na mensagem do usuário, usar strict: true nos argumentos e verificar no código se o tool_use veio.' }
    ],
    dicas: [
      'No exame, diferencie auto (pode responder em texto), any (alguma ferramenta) e forçado (aquela ferramenta).',
      'Restrição que precisa valer sempre vai no código da ferramenta, não em pedido no prompt.',
      'Entre acesso total e nenhuma exceção, procure a alternativa com uma ferramenta estreita para o caso frequente.'
    ],
    pratique: 'No Agent SDK, ou com subagentes do Claude Code, crie um papel de pesquisa e um de síntese com listas de ferramentas diferentes e peça à síntese algo que exija a web. Pronto quando ela não conseguir buscar por conta própria e devolver o pedido ou a lacuna a quem coordena.'
  }));

  resultados.push(curriculo.complementar('m2-4', {
    analogia: [
      'Na oficina de um grupo há o quadro de ferramentas compartilhado e a caixa pessoal de cada um. O que todos precisam fica no quadro; o experimento de uma pessoa fica na caixa dela. E a chave do armário não vai colada no quadro.',
      'O catálogo na parede (resources) mostra o que existe antes de alguém sair abrindo armário por armário.'
    ],
    exemplos: [
      'Um time registra o servidor do seu sistema de tickets em .mcp.json, com o token citado como variável de ambiente.',
      'Uma desenvolvedora testa um servidor de rascunho no escopo de usuário, sem afetar o repositório dos colegas.',
      'Um servidor de banco de dados expõe o schema como resource, para o agente consultar o mapa antes de montar a consulta.'
    ],
    caso: {
      situacao: 'O agente gasta várias chamadas listando tabelas e, para achar referências no código, insiste em Grep apesar de haver uma busca semântica no MCP.',
      decisao: 'O time publica o schema como resource e reescreve a description da busca, dizendo o que ela devolve que o Grep não devolve e quando preferi-la.',
      resultado: 'O agente parte do mapa em vez de explorar às cegas e passa a ter um critério claro para escolher entre as duas buscas.'
    },
    esquema: {
      titulo: 'Integrando um MCP server',
      legenda: 'Adote antes de construir, escolha o escopo, proteja o segredo e cuide das descriptions.',
      passos: [
        { rotulo: 'Adotar ou construir', texto: 'Integração padrão: servidor mantido. Fluxo próprio: servidor do time.' },
        { rotulo: 'Escolher escopo', texto: 'Time em .mcp.json; pessoal em ~/.claude.json.' },
        { rotulo: 'Proteger segredos', texto: 'Cite a variável no arquivo e forneça o valor pelo ambiente.' },
        { rotulo: 'Expor resources', texto: 'Catálogos e schemas como contexto, sem operações com efeito.' },
        { rotulo: 'Revisar descriptions', texto: 'Explique quando preferir a ferramenta do MCP à nativa.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Onde registrar um servidor que todo o time deve receber?', resposta: 'Em .mcp.json na raiz do repositório, versionado.' },
      { cena: 2, pergunta: 'O repositório é privado. Posso commitar o token no .mcp.json?', resposta: 'Não. Use expansão como ${GITHUB_TOKEN}; o valor vem do ambiente de cada pessoa e do CI.' },
      { cena: 4, pergunta: 'Para que servem MCP resources?', resposta: 'Para expor catálogos e conteúdo como contexto, reduzindo chamadas exploratórias.' }
    ],
    dicas: [
      'Separe as perguntas: quem precisa do servidor define o escopo; onde está o segredo define a expansão de variável.',
      'Para integração comum, construir servidor próprio costuma ser a alternativa errada.',
      'Resource é para ler contexto; ação com efeito é ferramenta.'
    ],
    pratique: 'No Claude Code, adicione um MCP server de teste com --scope project e uma variável de ambiente no lugar do segredo. Pronto quando o .mcp.json versionável não tiver nenhum valor secreto e o servidor funcionar em uma sessão nova com a variável definida.'
  }));

  resultados.push(curriculo.complementar('m2-5', {
    analogia: [
      'Em um arquivo de papéis, procurar uma frase dentro das pastas é diferente de procurar uma pasta pela etiqueta. E para corrigir uma linha de um documento você não datilografa o documento inteiro de novo.'
    ],
    exemplos: [
      'Para saber quem chama calcularJuros, Grep no conteúdo; para listar todos os arquivos de migração, Glob pelo caminho.',
      'Um valor de timeout aparece em vários blocos de configuração: o trecho do Edit é ampliado com o nome do bloco até ficar único.',
      'Antes de concluir que uma função quase não é usada, procura-se também o nome com que um arquivo índice a reexporta.'
    ],
    caso: {
      situacao: 'Um desenvolvedor pede ao agente para mudar a assinatura de uma função de cobrança em um projeto que ele não conhece.',
      decisao: 'O agente usa Grep para achar a definição, lê o arquivo, identifica os nomes reexportados, procura cada um na base e só então altera os pontos com Edit.',
      resultado: 'Os chamadores que usavam o alias entram na mudança, e o contexto não foi gasto lendo arquivos sem relação.'
    },
    esquema: {
      titulo: 'Explorar e alterar',
      legenda: 'Achar, ler o necessário, seguir as ligações e só então mudar e verificar.',
      passos: [
        { rotulo: 'Procurar entrada', texto: 'Grep no conteúdo; Glob quando a pergunta é sobre nome ou caminho.' },
        { rotulo: 'Ler pontual', texto: 'Read nos arquivos encontrados, seguindo os imports.' },
        { rotulo: 'Mapear nomes', texto: 'Liste exports e reexports e procure cada um na base.' },
        { rotulo: 'Alterar trecho', texto: 'Edit com trecho único; sem âncora, Read e depois Write.' },
        { rotulo: 'Verificar', texto: 'Bash para rodar testes e build.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Você quer todos os arquivos de teste do projeto. Grep ou Glob?', resposta: 'Glob, com um padrão como **/*.test.tsx, porque a pergunta é sobre nome de arquivo.' },
      { cena: 2, pergunta: 'O Edit falhou porque o trecho aparece várias vezes. E agora?', resposta: 'Ampliar o trecho com contexto vizinho; sem âncora única, Read do arquivo inteiro e Write.' },
      { cena: 4, pergunta: 'Por que procurar só o nome original pode enganar?', resposta: 'Porque reexports e wrappers usam outros nomes, e o uso fica subestimado.' }
    ],
    dicas: [
      'Regra rápida: Grep busca conteúdo, Glob busca caminhos.',
      'Para base desconhecida, prefira a alternativa incremental à que manda ler tudo antes.',
      'Write sem leitura prévia do arquivo é sinal de risco; para mudança localizada, pense em Edit.'
    ],
    pratique: 'Em um repositório seu, peça ao Claude Code para listar todos os chamadores de uma função, inclusive por alias, mostrando as buscas feitas. Pronto quando cada chamador tiver arquivo e linha e uma busca sua pelos mesmos nomes não achar nenhum a mais.'
  }));

  var r = { ok: resultados.every(function (x) { return x.ok; }), problemas: [].concat.apply([], resultados.map(function (x) { return x.problemas; })) };
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
