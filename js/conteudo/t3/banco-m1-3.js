(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m1-3', [
    {
      id: 'q-1.3-01',
      ts: '1.3',
      enunciado: 'No SDK, o coordenador tem os agentes definidos, mas roda com permissionMode "dontAsk" e a equipe quer pré-aprovar a delegação. Pela nomenclatura do exame, o que deve constar em allowedTools?',
      certa: { texto: 'A ferramenta Task, que é o mecanismo de criação de subagentes (hoje chamada Agent).', porque: 'É a ferramenta de delegação.' },
      erradas: [
        { texto: 'O nome de cada subagente definido em agents, um item para cada tipo existente.', porque: 'Os tipos são escolhidos como parâmetro da delegação.' },
        { texto: 'A ferramenta Bash, pois cada subagente é iniciado como um processo do sistema.', porque: 'A delegação não passa por shell.' },
        { texto: 'Somente Read, já que os subagentes herdam a delegação a partir das leituras.', porque: 'Read não cria agentes.' }
      ]
    },
    {
      id: 'q-1.3-02',
      ts: '1.3',
      enunciado: 'O subagente de síntese devolveu um texto genérico porque recebeu apenas "sintetize os resultados da pesquisa". Qual a correção?',
      certa: { texto: 'Incluir no prompt de delegação os achados completos da busca e da análise.', porque: 'O subagente só tem o que lhe é passado.' },
      erradas: [
        { texto: 'Usar o mesmo nome de sessão para que a síntese enxergue os outros agentes.', porque: 'Nome de sessão não compartilha contexto entre subagentes.' },
        { texto: 'Aumentar max_tokens da síntese para que ela consiga recuperar os dados.', porque: 'Limite de saída não traz informação.' },
        { texto: 'Definir na descrição do agente que ele sempre lembra das pesquisas anteriores.', porque: 'Descrição não cria memória.' }
      ]
    },
    {
      id: 'q-1.3-03',
      ts: '1.3',
      enunciado: 'Os relatórios perdem a origem das afirmações quando os achados passam de um agente a outro em parágrafos corridos. O que resolve melhor?',
      certa: { texto: 'Passar registros estruturados com claim, trecho, fonte, página e data separados.', porque: 'Metadados separados sobrevivem ao repasse.' },
      erradas: [
        { texto: 'Pedir à redação que tente reconhecer a fonte pelo estilo de cada parágrafo.', porque: 'Adivinhação produz citações falsas.' },
        { texto: 'Listar no fim do relatório todas as URLs visitadas, sem ligar a cada afirmação.', porque: 'Não há mapeamento entre afirmação e fonte.' },
        { texto: 'Solicitar que cada agente escreva textos mais curtos antes de encaminhar adiante.', porque: 'Encurtar tende a perder ainda mais origem.' }
      ]
    },
    {
      id: 'q-1.3-04',
      ts: '1.3',
      enunciado: 'Quatro análises independentes estão sendo pedidas uma por turno, e o total leva quatro vezes o tempo de uma. O que fazer?',
      certa: { texto: 'Emitir as quatro chamadas de delegação na mesma resposta do coordenador.', porque: 'Permite execução paralela.' },
      erradas: [
        { texto: 'Juntar as quatro análises em um único subagente com um prompt bem maior.', porque: 'Continua sequencial e mistura contextos.' },
        { texto: 'Reduzir o número de arquivos que cada análise tem permissão para consultar.', porque: 'Troca qualidade por tempo sem paralelizar.' },
        { texto: 'Criar um segundo coordenador que peça as análises na ordem inversa da atual.', porque: 'Não muda a serialização.' }
      ]
    },
    {
      id: 'q-1.3-05',
      ts: '1.3',
      enunciado: 'Um prompt de delegação lista 12 passos rígidos de busca. Quando a primeira fonte está fora do ar, o subagente desiste. Qual reescrita é melhor?',
      certa: { texto: 'Declarar objetivo, escopo e critérios de qualidade, deixando o método livre.', porque: 'Permite adaptação mantendo o que importa.' },
      erradas: [
        { texto: 'Acrescentar mais passos prevendo cada falha possível de cada uma das fontes.', porque: 'Não há como enumerar tudo; aumenta a rigidez.' },
        { texto: 'Remover o objetivo e deixar apenas o nome do tema para o subagente explorar.', porque: 'Sem critérios o resultado fica imprevisível.' },
        { texto: 'Repetir os mesmos passos três vezes para reforçar a ordem que deve seguir.', porque: 'Ênfase não dá capacidade de adaptação.' }
      ]
    },
    {
      id: 'q-1.3-06',
      ts: '1.3',
      enunciado: 'Um subagente de revisão só deve ler o código. Onde restringir isso?',
      certa: { texto: 'No campo tools do AgentDefinition, listando apenas ferramentas de leitura.', porque: 'Restrição efetiva por tipo de agente.' },
      erradas: [
        { texto: 'No campo description, avisando que o agente prefere não modificar arquivos.', porque: 'A descrição orienta a escolha do agente, não restringe.' },
        { texto: 'No prompt do coordenador, pedindo que confira o trabalho depois de concluído.', porque: 'Conferir depois não impede a escrita.' },
        { texto: 'No allowedTools do coordenador, listando apenas as ferramentas de leitura.', porque: 'Essa lista pré-aprova; não remove ferramentas do subagente.' }
      ]
    },
    {
      id: 'q-1.3-07',
      ts: '1.3',
      enunciado: 'Após uma longa análise de um módulo, a equipe quer comparar duas refatorações sem que uma influencie a outra. Qual recurso usar?',
      certa: { texto: 'Ramificar a sessão da análise com fork_session, um ramo para cada abordagem.', porque: 'Base comum e evolução independente.' },
      erradas: [
        { texto: 'Pedir as duas refatorações em sequência na mesma sessão que fez a análise.', porque: 'A primeira contamina a segunda.' },
        { texto: 'Iniciar duas sessões vazias e repetir a análise completa em cada uma delas.', porque: 'Repete custo e pode divergir na base.' },
        { texto: 'Compactar a sessão entre uma refatoração e outra para apagar a primeira.', porque: 'Compactar resume, não isola nem garante remoção.' }
      ]
    },
    {
      id: 'q-1.3-08',
      ts: '1.3',
      enunciado: 'Qual informação tende a ser desnecessária no prompt de um subagente que investigará uma falha?',
      certa: { texto: 'A transcrição integral de todas as conversas anteriores do coordenador.', porque: 'Excesso irrelevante consome contexto; basta o que é pertinente.' },
      erradas: [
        { texto: 'As mensagens de erro observadas e os caminhos dos arquivos já suspeitos.', porque: 'Dados essenciais para começar.' },
        { texto: 'As hipóteses já descartadas e a evidência que levou a descartar cada uma.', porque: 'Evita repetir trabalho.' },
        { texto: 'O formato esperado do relatório e o critério para considerar a causa achada.', porque: 'Define o que entregar.' }
      ]
    },
    {
      id: 'q-1.3-09',
      ts: '1.3',
      enunciado: 'Qual é a finalidade do campo description em um AgentDefinition?',
      certa: { texto: 'Orientar o coordenador sobre quando delegar a esse tipo de subagente.', porque: 'É lido pelo modelo na escolha.' },
      erradas: [
        { texto: 'Servir de system prompt completo que o subagente seguirá na sua execução.', porque: 'Esse é o campo prompt.' },
        { texto: 'Definir quais ferramentas o subagente poderá usar durante a sua execução.', porque: 'Isso é o campo tools.' },
        { texto: 'Registrar para auditoria o histórico das delegações feitas ao subagente.', porque: 'Não é um registro.' }
      ]
    },
    {
      id: 'q-1.3-10',
      ts: '1.3',
      enunciado: 'Um fork de sessão criado para testar uma abordagem editou arquivos no repositório. O que esperar no ramo original?',
      certa: { texto: 'Ele verá os arquivos alterados, pois o fork copia a conversa e não o disco.', porque: 'O sistema de arquivos é compartilhado.' },
      erradas: [
        { texto: 'Ele permanece com os arquivos antigos, pois cada ramo tem cópia do projeto.', porque: 'O fork não cria cópia do projeto.' },
        { texto: 'Ele receberá no histórico as mensagens do ramo com a explicação das edições.', porque: 'Os históricos divergem.' },
        { texto: 'Ele é encerrado automaticamente para evitar conflito entre os dois ramos.', porque: 'Os dois ramos continuam utilizáveis.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
