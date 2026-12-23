(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m1-7', [
    {
      id: 'q-1.7-01',
      ts: '1.7',
      enunciado: 'Uma investigação de vazamento de memória vai continuar amanhã, e há várias outras sessões no mesmo diretório. Como voltar exatamente a ela?',
      certa: { texto: 'Nomear a sessão e retomá-la com claude --resume seguido do nome escolhido.', porque: 'Aponta para a sessão específica.' },
      erradas: [
        { texto: 'Usar claude --continue, que escolhe a sessão pelo assunto da investigação.', porque: '--continue pega a mais recente.' },
        { texto: 'Abrir uma sessão nova e descrever que ela deve lembrar a investigação anterior.', porque: 'Não há memória do histórico.' },
        { texto: 'Usar fork sem informar sessão alguma para recuperar a análise do dia anterior.', porque: 'Fork parte de uma sessão indicada.' }
      ]
    },
    {
      id: 'q-1.7-02',
      ts: '1.7',
      enunciado: 'Ontem o agente leu vários arquivos; hoje um colega reescreveu quase todo o módulo. Qual é a opção mais confiável?',
      certa: { texto: 'Começar sessão nova com um resumo das decisões e achados ainda válidos.', porque: 'Evita raciocinar sobre leituras obsoletas.' },
      erradas: [
        { texto: 'Retomar a sessão e confiar que o agente perceberá sozinho as alterações.', porque: 'Os resultados antigos continuam no histórico.' },
        { texto: 'Ramificar a sessão antiga, pois o fork atualiza os arquivos já lidos nela.', porque: 'O fork copia o histórico obsoleto.' },
        { texto: 'Retomar e pedir que responda apenas de memória, sem abrir arquivo algum.', porque: 'Garante o uso de dados velhos.' }
      ]
    },
    {
      id: 'q-1.7-03',
      ts: '1.7',
      enunciado: 'Desde a última sessão, apenas um arquivo de validação mudou; o resto da análise continua correto. Como proceder?',
      certa: { texto: 'Retomar e informar o arquivo alterado, pedindo nova leitura só dele.', porque: 'Aproveita o contexto válido com reanálise dirigida.' },
      erradas: [
        { texto: 'Retomar sem comentar a mudança para não influenciar o julgamento do agente.', porque: 'Ele usaria a versão antiga.' },
        { texto: 'Começar do zero e reexplorar todo o projeto antes de qualquer pergunta.', porque: 'Desperdício quando quase tudo vale.' },
        { texto: 'Retomar e pedir releitura de todos os arquivos já abertos anteriormente.', porque: 'Gasta contexto sem necessidade.' }
      ]
    },
    {
      id: 'q-1.7-04',
      ts: '1.7',
      enunciado: 'A equipe quer comparar testes baseados em propriedades com testes por exemplos, partindo do mesmo mapeamento do código. O que usar?',
      certa: { texto: 'fork_session a partir da sessão do mapeamento, um ramo por estratégia.', porque: 'Comparação isolada com base comum.' },
      erradas: [
        { texto: '--continue duas vezes seguidas, uma para cada estratégia a ser testada.', porque: 'Os dois pedidos se acumulam no mesmo histórico.' },
        { texto: 'Uma sessão vazia para cada estratégia, sem reaproveitar o mapeamento feito.', porque: 'Repete a análise e pode divergir.' },
        { texto: 'A mesma sessão, pedindo que esqueça a primeira estratégia antes da segunda.', porque: 'Instrução não remove histórico.' }
      ]
    },
    {
      id: 'q-1.7-05',
      ts: '1.7',
      enunciado: 'Após um fork que seguiu por um caminho ruim, o que acontece com a sessão original?',
      certa: { texto: 'Permanece com o histórico inalterado e pode ser retomada normalmente.', porque: 'O fork é independente.' },
      erradas: [
        { texto: 'Recebe automaticamente as conclusões negativas obtidas no ramo criado.', porque: 'Históricos não se misturam.' },
        { texto: 'É substituída pelo ramo, que passa a usar o mesmo identificador dela.', porque: 'O fork ganha id próprio.' },
        { texto: 'Fica bloqueada até que o ramo seja excluído do armazenamento local.', porque: 'Não há bloqueio.' }
      ]
    },
    {
      id: 'q-1.7-06',
      ts: '1.7',
      enunciado: 'Qual item é mais importante em um resumo que inicia uma sessão nova?',
      certa: { texto: 'Achados confirmados, decisões, hipóteses descartadas e próximos passos.', porque: 'Permite continuar sem arrastar ruído.' },
      erradas: [
        { texto: 'A saída bruta de todos os comandos executados durante a sessão antiga.', porque: 'Traz o volume e a obsolescência de volta.' },
        { texto: 'O horário de cada mensagem trocada ao longo da investigação anterior.', porque: 'Pouco útil para decidir.' },
        { texto: 'Uma ordem para que o agente confie integralmente no que lembrar antes.', porque: 'Não há lembrança a confiar.' }
      ]
    },
    {
      id: 'q-1.7-07',
      ts: '1.7',
      enunciado: 'Em um script do Agent SDK, como retomar uma sessão criando um ramo em vez de estendê-la?',
      certa: { texto: 'Passar resume com o id da sessão junto de fork_session habilitado.', porque: 'Combinação documentada.' },
      erradas: [
        { texto: 'Passar apenas fork_session sem id, que o SDK deduz a sessão pretendida.', porque: 'É preciso dizer de qual partir.' },
        { texto: 'Passar apenas continue, que sempre cria uma cópia antes de prosseguir.', porque: 'Continue acrescenta à sessão existente.' },
        { texto: 'Copiar o prompt inicial em uma nova chamada de query sem outras opções.', porque: 'Cria sessão nova sem histórico.' }
      ]
    },
    {
      id: 'q-1.7-08',
      ts: '1.7',
      enunciado: 'Por que resultados antigos de ferramenta em uma sessão retomada são um risco?',
      certa: { texto: 'Parecem atuais ao modelo e podem sustentar conclusões sobre estado que mudou.', porque: 'O histórico não se atualiza sozinho.' },
      erradas: [
        { texto: 'São apagados na retomada, fazendo o modelo inventar o conteúdo que havia.', porque: 'Eles permanecem.' },
        { texto: 'A API cobra em dobro por cada resultado de ferramenta reenviado na retomada.', porque: 'Não há essa regra.' },
        { texto: 'Impedem novas chamadas de Read sobre arquivos que já foram lidos antes.', porque: 'Não impedem.' }
      ]
    },
    {
      id: 'q-1.7-09',
      ts: '1.7',
      enunciado: 'Uma sessão longa está cheia de dumps de testes, mas as conclusões continuam válidas e o código não mudou. Qual caminho é razoável?',
      certa: { texto: 'Retomar e compactar, preservando as conclusões e reduzindo o volume antigo.', porque: 'O contexto é válido; o problema é tamanho.' },
      erradas: [
        { texto: 'Retomar e reexecutar todos os testes para acumular resultados mais recentes.', porque: 'Aumenta o volume sem necessidade.' },
        { texto: 'Descartar tudo e repetir a investigação desde o início sem resumo algum.', porque: 'Perde conclusões válidas.' },
        { texto: 'Ramificar a sessão, o que elimina os dumps do histórico copiado para o ramo.', porque: 'O fork copia tudo.' }
      ]
    },
    {
      id: 'q-1.7-10',
      ts: '1.7',
      enunciado: 'O que --fork-session faz quando usado com --resume na CLI?',
      certa: { texto: 'Cria um novo id de sessão em vez de continuar gravando na original.', porque: 'Comportamento documentado.' },
      erradas: [
        { texto: 'Cria uma cópia do repositório para que o ramo edite arquivos separados.', porque: 'Isso é papel de worktree.' },
        { texto: 'Apaga a sessão original depois de copiar o histórico para o novo ramo.', porque: 'A original permanece.' },
        { texto: 'Abre um subagente que responde e devolve apenas um resumo ao pai.', porque: 'Isso é delegação, não fork de sessão.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
