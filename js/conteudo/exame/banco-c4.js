(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('c4', [
    {
      id: 'x-c4-01',
      ts: '1.1',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o agente para após ler o primeiro arquivo, pois o código só faz uma chamada e mostra o resultado da ferramenta. O que falta?',
      certa: { texto: 'Devolver o tool_result ao modelo e repetir enquanto stop_reason for "tool_use".', porque: 'Fecha o ciclo agêntico.' },
      erradas: [
        { texto: 'Chamar a ferramenta duas vezes seguidas antes de mostrar qualquer resposta.', porque: 'O modelo continua sem ver o resultado.' },
        { texto: 'Mostrar o conteúdo do arquivo junto de um convite para o usuário continuar.', porque: 'Transfere o raciocínio ao usuário.' },
        { texto: 'Incluir no prompt o pedido para o modelo executar o loop por conta própria.', porque: 'Quem executa o loop é o código.' }
      ]
    },
    {
      id: 'x-c4-02',
      ts: '1.2',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, entender um sistema legado exige examinar faturamento, autenticação e relatórios, que são independentes e verbosos. Qual arranjo é indicado?',
      certa: { texto: 'Um coordenador com um subagente por área, cada um devolvendo um resumo.', porque: 'Paraleliza e isola a exploração.' },
      erradas: [
        { texto: 'Um único agente lendo todas as áreas em sequência dentro do mesmo contexto.', porque: 'Contexto satura.' },
        { texto: 'Três subagentes recebendo a mesma instrução para analisar o sistema todo.', porque: 'Redundância.' },
        { texto: 'Subagentes que trocam mensagens entre si até concordarem sobre o sistema.', porque: 'Fluxo sem controle central.' }
      ]
    },
    {
      id: 'x-c4-03',
      ts: '1.3',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um subagente investigador deve analisar código sem jamais alterá-lo. Como configurar?',
      certa: { texto: 'AgentDefinition com tools limitado a Read, Grep e Glob.', porque: 'Restrição por configuração.' },
      erradas: [
        { texto: 'AgentDefinition sem o campo tools e com um aviso de cautela na description.', porque: 'Herda todas as ferramentas.' },
        { texto: 'Coordenador com allowedTools contendo apenas as ferramentas de leitura.', porque: 'Pré-aprova, não restringe o subagente.' },
        { texto: 'Prompt do subagente pedindo que só altere arquivos quando for necessário.', porque: 'Permite alteração.' }
      ]
    },
    {
      id: 'x-c4-04',
      ts: '1.4',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um hook PreToolUse deve impedir migrações de banco sem backup concluído, sem exceção. O que ele deve verificar?',
      certa: { texto: 'O estado do job de backup no sistema, negando sem sucesso recente.', porque: 'A decisão se apoia em fato verificável, fora do modelo.' },
      erradas: [
        { texto: 'Um campo backup_ok que o modelo preenche ao chamar a migração.', porque: 'É autodeclaração com aparência de parâmetro.' },
        { texto: 'A existência, na conversa, de uma menção a um backup já feito.', porque: 'Texto na conversa não prova que o job terminou.' },
        { texto: 'Depois de migrar, se havia backup, registrando para auditoria.', porque: 'Verificar depois não impede a operação.' }
      ]
    },
    {
      id: 'x-c4-05',
      ts: '1.5',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, duas ferramentas MCP devolvem status de build como número em uma e texto em outra, e o agente os confunde. Qual solução?',
      certa: { texto: 'Hook PostToolUse que converte ambos para o mesmo vocabulário textual.', porque: 'Normaliza antes do raciocínio.' },
      erradas: [
        { texto: 'Hook PreToolUse que impede chamar as duas ferramentas na mesma sessão.', porque: 'Perde informação.' },
        { texto: 'Tabela de conversão no prompt para o modelo consultar quando se lembrar.', porque: 'Sujeito a erro.' },
        { texto: 'Pedir ao desenvolvedor que interprete os números ao ler o relatório final.', porque: 'Não resolve no agente.' }
      ]
    },
    {
      id: 'x-c4-06',
      ts: '1.6',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o pedido é documentar APIs de um serviço: inventariar rotas, gerar descrição por rota e montar o índice. Qual estratégia?',
      certa: { texto: 'Cadeia fixa: inventário, geração por rota e consolidação com verificação.', porque: 'Passos previsíveis.' },
      erradas: [
        { texto: 'Plano totalmente aberto em que o agente decide o que documentar a cada vez.', porque: 'Variação sem benefício.' },
        { texto: 'Uma única chamada com o repositório inteiro pedindo a documentação pronta.', porque: 'Diluição e sem controle.' },
        { texto: 'Três agentes concorrentes escrevendo o mesmo índice ao mesmo tempo.', porque: 'Conflito e redundância.' }
      ]
    },
    {
      id: 'x-c4-07',
      ts: '1.7',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um engenheiro quer continuar amanhã a análise nomeada "mapa-pagamentos"; o código não terá mudado. O que usar?',
      certa: { texto: 'claude --resume mapa-pagamentos, aproveitando o contexto já construído.', porque: 'Contexto ainda válido.' },
      erradas: [
        { texto: 'Uma sessão nova repetindo toda a exploração feita no dia anterior.', porque: 'Retrabalho.' },
        { texto: 'claude --continue após abrir outras sessões no mesmo diretório de trabalho.', porque: 'Pegaria a mais recente.' },
        { texto: 'Copiar a saída do terminal para o primeiro prompt de uma nova sessão.', porque: 'Perde estrutura e infla.' }
      ]
    },
    {
      id: 'x-c4-08',
      ts: '1.7',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, depois de um refactor, três arquivos analisados ontem mudaram de interface. A sessão antiga ainda tem boas conclusões sobre o resto. O que fazer?',
      certa: { texto: 'Retomar, informar os três arquivos alterados e pedir a releitura deles.', porque: 'Reanálise dirigida.' },
      erradas: [
        { texto: 'Retomar sem avisar, pois o agente detecta mudanças no disco sozinho.', porque: 'Não detecta.' },
        { texto: 'Descartar a sessão e as conclusões, começando sem qualquer resumo.', porque: 'Perde o que vale.' },
        { texto: 'Ramificar a sessão, o que atualiza o conteúdo dos arquivos lidos nela.', porque: 'Fork copia o histórico.' }
      ]
    },
    {
      id: 'x-c4-09',
      ts: '2.1',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o system prompt diz "para qualquer coisa sobre usuários, consulte o diretório", e o agente ignora a busca no código mesmo para a classe User. Qual é o ajuste?',
      certa: { texto: 'Rever a instrução baseada em palavra-chave e delimitar quando o diretório vale.', porque: 'O prompt está criando a associação.' },
      erradas: [
        { texto: 'Remover a ferramenta de diretório de todos os agentes do projeto de vez.', porque: 'Perde função legítima.' },
        { texto: 'Renomear a classe User no código para não coincidir com a instrução dada.', porque: 'Adaptar o código ao prompt é errado.' },
        { texto: 'Acrescentar a descrição da busca no código mais uma ferramenta duplicada.', porque: 'A instrução continua.' }
      ]
    },
    {
      id: 'x-c4-10',
      ts: '2.2',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, a ferramenta de deploy recusa um lançamento fora da janela permitida. Que resposta ajuda o agente?',
      certa: { texto: 'Erro de regra de negócio, não retentável, explicando a janela permitida.', porque: 'Ele pode informar e agendar.' },
      erradas: [
        { texto: 'Erro transitório, retentável, para insistir até a janela enfim abrir.', porque: 'Gasta tentativas inúteis.' },
        { texto: 'Sucesso com aviso escondido no corpo de texto de que nada foi implantado.', porque: 'Sinal enganoso.' },
        { texto: 'Mensagem "operação falhou" sem categoria nem indicação sobre repetir.', porque: 'Sem base para agir.' }
      ]
    },
    {
      id: 'x-c4-11',
      ts: '2.3',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um classificador precisa sempre devolver uma chamada de ferramenta, sem texto solto, entre três esquemas possíveis. Na lógica do exame, qual configuração?',
      certa: { texto: 'tool_choice "any", deixando o modelo escolher qual das três chamar.', porque: 'Garante chamada.' },
      erradas: [
        { texto: 'tool_choice "auto" com os três esquemas descritos em detalhes no prompt.', porque: 'Pode responder em texto.' },
        { texto: 'tool_choice forçando o primeiro esquema para todos os documentos recebidos.', porque: 'Ignora os outros dois.' },
        { texto: 'Nenhuma ferramenta, pedindo JSON em texto no formato de um dos três.', porque: 'Sem garantia.' }
      ]
    },
    {
      id: 'x-c4-12',
      ts: '2.4',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um engenheiro quer testar um servidor MCP experimental sem afetar os colegas. Onde configurar?',
      certa: { texto: 'No escopo de usuário, em ~/.claude.json, fora do repositório.', porque: 'Pessoal.' },
      erradas: [
        { texto: 'No .mcp.json da raiz, com um comentário avisando que é experimental.', porque: 'Compartilhado com todos.' },
        { texto: 'No CLAUDE.md do projeto, descrevendo o endereço do servidor novo.', porque: 'Não configura servidor.' },
        { texto: 'Em um hook de sessão que instale o servidor em quem abrir o projeto.', porque: 'Afeta a todos.' }
      ]
    },
    {
      id: 'x-c4-13',
      ts: '2.5',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um Edit falha porque o trecho a alterar aparece cinco vezes no arquivo e não há contexto único por perto. Qual é a alternativa confiável?',
      certa: { texto: 'Read do arquivo completo seguido de Write com a versão corrigida.', porque: 'Caminho de recuperação confiável.' },
      erradas: [
        { texto: 'Repetir o mesmo Edit até que uma das ocorrências seja finalmente aceita.', porque: 'Continua ambíguo.' },
        { texto: 'Glob com o trecho para descobrir qual das ocorrências é a desejada.', porque: 'Glob procura nomes.' },
        { texto: 'Apagar o arquivo pelo Bash e pedir ao modelo que o reescreva de memória.', porque: 'Destrutivo e sujeito a perda.' }
      ]
    },
    {
      id: 'x-c4-14',
      ts: '2.5',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, é preciso achar quem chama uma função reexportada por módulos intermediários com outros nomes. Como proceder?',
      certa: { texto: 'Listar os nomes exportados e fazer Grep por cada um deles no código.', porque: 'Cobre os aliases.' },
      erradas: [
        { texto: 'Fazer um único Grep pelo nome original e considerar a lista completa.', porque: 'Perde chamadas pelos aliases.' },
        { texto: 'Ler todos os arquivos do repositório em ordem até encontrar as chamadas.', porque: 'Desperdiça contexto.' },
        { texto: 'Fazer Glob pelo nome da função para localizar os arquivos que a usam.', porque: 'Nome de arquivo não indica uso.' }
      ]
    },
    {
      id: 'x-c4-15',
      ts: '3.1',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um novo integrante não recebe as convenções que todos os outros veem. Os veteranos as tinham em ~/.claude/CLAUDE.md. Qual é a correção?',
      certa: { texto: 'Mover as convenções para o CLAUDE.md do projeto e versioná-lo.', porque: 'Passam a ser compartilhadas.' },
      erradas: [
        { texto: 'Pedir ao novato que repita as convenções no início de cada sessão dele.', porque: 'Manual e frágil.' },
        { texto: 'Copiar o arquivo pessoal de um veterano para a máquina do novo integrante.', porque: 'Cópias divergem.' },
        { texto: 'Criar um CLAUDE.md local e ignorado pelo controle de versão no repositório.', porque: 'Continua não compartilhado.' }
      ]
    },
    {
      id: 'x-c4-16',
      ts: '3.2',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o comando de migração precisa de um nome de tabela, e as pessoas o invocam sem informar. O que acrescentar na skill?',
      certa: { texto: 'argument-hint indicando o parâmetro esperado na invocação.', porque: 'Orienta no momento de chamar.' },
      erradas: [
        { texto: 'context: fork para que a falta do parâmetro não apareça na conversa.', porque: 'Isolamento não pede parâmetro.' },
        { texto: 'Uma nota no CLAUDE.md lembrando que o comando exige nome de tabela.', porque: 'Longe do ponto de uso.' },
        { texto: 'Um valor padrão apontando para a maior tabela do banco em produção.', porque: 'Perigoso.' }
      ]
    },
    {
      id: 'x-c4-17',
      ts: '3.3',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, uma regra tem paths "terraform/**/*". No início da sessão, o engenheiro não a encontra no contexto carregado. Isso é um defeito?',
      certa: { texto: 'Não: ela entra quando o Claude trabalha com um arquivo que casa com o padrão.', porque: 'Regras com paths são carregadas sob demanda.' },
      erradas: [
        { texto: 'Sim: falta importá-la no CLAUDE.md da raiz com a sintaxe de @caminho.', porque: 'Arquivos em .claude/rules/ são descobertos sem importação.' },
        { texto: 'Sim: toda regra precisa ser listada no settings.json do projeto para valer.', porque: 'Não há esse registro para regras.' },
        { texto: 'Não: com paths ela só entra quando alguém a invoca por um comando de barra.', porque: 'Invocação manual é característica de skills e comandos.' }
      ]
    },
    {
      id: 'x-c4-18',
      ts: '3.4',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, antes de planejar uma migração, a descoberta gera milhares de linhas de saída. Como preservar o contexto principal?',
      certa: { texto: 'Delegar a descoberta ao subagente Explore e receber um resumo.', porque: 'Isola o volume.' },
      erradas: [
        { texto: 'Executar a descoberta na conversa principal e depois pedir para esquecer.', porque: 'O contexto já foi ocupado.' },
        { texto: 'Pular a descoberta e planejar com base no que o modelo já costuma ver.', porque: 'Plano sem fatos.' },
        { texto: 'Dividir a saída em várias mensagens na própria conversa principal.', porque: 'Mesmo volume.' }
      ]
    },
    {
      id: 'x-c4-19',
      ts: '3.5',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um script de conversão erra quando há valores nulos, e a descrição em prosa não resolveu. O que enviar ao Claude?',
      certa: { texto: 'Casos de teste com entrada e saída esperada para os nulos.', porque: 'Precisão sobre o comportamento.' },
      erradas: [
        { texto: 'O pedido para tratar melhor todos os casos especiais que possam existir.', porque: 'Vago.' },
        { texto: 'O script inteiro novamente, sem indicar onde ou como ele falha na prática.', porque: 'Sem informação nova.' },
        { texto: 'Uma explicação mais longa sobre a importância da qualidade dos dados.', porque: 'Não define o esperado.' }
      ]
    },
    {
      id: 'x-c4-20',
      ts: '3.6',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um job noturno que roda claude -p às vezes consome muito mais que o previsto. Que proteção o próprio Claude Code oferece?',
      certa: { texto: 'Definir --max-turns e --max-budget-usd na invocação do job.', porque: 'Limita turnos e gasto.' },
      erradas: [
        { texto: 'Acrescentar no prompt que ele deve economizar e terminar rapidamente.', porque: 'Sem garantia.' },
        { texto: 'Usar --output-format json para que o gasto apareça e pare o processo.', porque: 'Informa custo, não limita.' },
        { texto: 'Executar sem -p para que alguém possa interromper quando achar caro.', porque: 'Trava a automação.' }
      ]
    },
    {
      id: 'x-c4-21',
      ts: '4.1',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o revisor interno classifica a mesma falha ora como crítica, ora como baixa. O que melhora a consistência?',
      certa: { texto: 'Definir cada severidade com critérios e um exemplo de código por nível.', porque: 'Referência concreta.' },
      erradas: [
        { texto: 'Pedir que ele seja mais rigoroso em todas as classificações que fizer.', porque: 'Sem critério.' },
        { texto: 'Reduzir a escala a um único nível para que não existam divergências.', porque: 'Perde utilidade.' },
        { texto: 'Fazer três classificações e escolher sempre a mais grave entre elas.', porque: 'Infla severidade.' }
      ]
    },
    {
      id: 'x-c4-22',
      ts: '4.2',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o gerador de achados alterna entre parágrafos e listas, sem indicar linha. Instruções longas não resolveram. O que fazer?',
      certa: { texto: 'Mostrar exemplos no formato desejado: local, problema, severidade e correção.', porque: 'Exemplos fixam o formato.' },
      erradas: [
        { texto: 'Repetir a instrução de formato no início e no fim do prompt usado.', porque: 'Já se mostrou insuficiente.' },
        { texto: 'Converter a saída por expressões regulares depois de cada uma das respostas.', porque: 'Não cria a linha ausente.' },
        { texto: 'Pedir respostas mais curtas para que o formato varie menos entre elas.', porque: 'Não define formato.' }
      ]
    },
    {
      id: 'x-c4-23',
      ts: '4.3',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, a extração de dependências com esquema estrito devolve JSON válido, mas põe a versão no campo do nome. O que isso mostra?',
      certa: { texto: 'O esquema evita erro de sintaxe, e a semântica ainda precisa ser validada.', porque: 'Distinção central.' },
      erradas: [
        { texto: 'O esquema estrito falhou e deve ser trocado por texto livre com parsing.', porque: 'Piora.' },
        { texto: 'Basta tornar todos os campos obrigatórios para acabar com a troca de valores.', porque: 'Obrigatoriedade não corrige posição.' },
        { texto: 'O erro é de sintaxe e some ao aumentar o limite de tokens da resposta.', porque: 'Não é sintaxe.' }
      ]
    },
    {
      id: 'x-c4-24',
      ts: '4.4',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, desenvolvedores descartam muitos alertas do analisador e ninguém sabe quais padrões de código os provocam. O que adicionar?',
      certa: { texto: 'Um campo detected_pattern em cada achado para analisar os descartes.', porque: 'Fecha o ciclo de feedback.' },
      erradas: [
        { texto: 'Um campo com o comprimento da mensagem para filtrar as mais longas.', porque: 'Sem relação com a causa.' },
        { texto: 'Um retry automático de todo alerta que o desenvolvedor tiver descartado.', porque: 'Repete o falso positivo.' },
        { texto: 'Um contador total de alertas por dia exibido no painel da equipe.', porque: 'Não identifica o padrão.' }
      ]
    },
    {
      id: 'x-c4-25',
      ts: '4.5',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, um time quer gerar testes para 800 arquivos durante a noite, e cada geração precisa rodar os testes e corrigir em vários turnos. Vale usar Message Batches?',
      certa: { texto: 'Não para o ciclo com ferramentas: a requisição em lote não executa turnos.', porque: 'Precisa de loop síncrono ou agente.' },
      erradas: [
        { texto: 'Sim, pois o lote executa os testes no servidor e devolve a versão corrigida.', porque: 'Não executa suas ferramentas.' },
        { texto: 'Sim, desde que cada requisição tenha um custom_id único e bem descritivo.', porque: 'custom_id só correlaciona.' },
        { texto: 'Não, porque o processamento em lote não aceita definições de ferramentas.', porque: 'Aceita ferramentas; o limite é o multi-turno.' }
      ]
    },
    {
      id: 'x-c4-26',
      ts: '4.6',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o agente gera um módulo e, na mesma sessão, revisa e aprova um erro de concorrência. O que mudaria o resultado com mais chance?',
      certa: { texto: 'Revisar em uma instância nova, só com o código e os critérios.', porque: 'Sem o raciocínio do autor.' },
      erradas: [
        { texto: 'Pedir na mesma sessão que ele duvide de si mesmo antes de aprovar.', porque: 'Contexto permanece.' },
        { texto: 'Aumentar o raciocínio estendido da sessão que escreveu o módulo agora.', porque: 'Mesmo viés.' },
        { texto: 'Aprovar apenas quando o autor declarar confiança alta no código escrito.', porque: 'Autoconfiança não é revisão.' }
      ]
    },
    {
      id: 'x-c4-27',
      ts: '5.1',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, cada consulta ao rastreador de issues devolve 50 campos, e após algumas o agente se perde. O que fazer?',
      certa: { texto: 'Reduzir o retorno aos campos relevantes antes de entrar no contexto.', porque: 'Economiza e foca.' },
      erradas: [
        { texto: 'Manter o retorno integral e pedir que o modelo ignore o que não precisar.', porque: 'O contexto continua cheio.' },
        { texto: 'Fazer menos consultas, mesmo que faltem dados para responder ao pedido.', porque: 'Perde informação necessária.' },
        { texto: 'Apagar do histórico as mensagens do usuário para abrir espaço às issues.', porque: 'Quebra a conversa.' }
      ]
    },
    {
      id: 'x-c4-28',
      ts: '5.2',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o desenvolvedor pede "apague a branch antiga" e há três com esse perfil. O que o agente deve fazer?',
      certa: { texto: 'Listar as candidatas e pedir que o usuário identifique a correta.', porque: 'Não adivinha em ação destrutiva.' },
      erradas: [
        { texto: 'Apagar a de commit mais antigo, por ser a escolha mais provável no caso.', porque: 'Heurística arriscada.' },
        { texto: 'Apagar as três para assegurar que a desejada esteja entre as removidas.', porque: 'Destrutivo.' },
        { texto: 'Recusar a tarefa e encaminhar o pedido ao administrador do repositório.', porque: 'Basta perguntar.' }
      ]
    },
    {
      id: 'x-c4-29',
      ts: '5.3',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o subagente consultou dois servidores de log: um respondeu sem nenhuma ocorrência e o outro negou o acesso. Como registrar?',
      certa: { texto: 'O primeiro como busca sem resultados e o segundo como não verificado.', porque: 'Vazio válido e falha de acesso levam a decisões diferentes.' },
      erradas: [
        { texto: 'Os dois como sem ocorrências, já que nenhum devolveu linha de log.', porque: 'Afirma ausência onde nada foi examinado.' },
        { texto: 'Os dois como falha, repetindo ambas as consultas até haver linhas.', porque: 'O vazio do primeiro é uma resposta legítima.' },
        { texto: 'Apenas o primeiro, omitindo o segundo para não confundir o leitor.', porque: 'Esconde a lacuna de cobertura.' }
      ]
    },
    {
      id: 'x-c4-30',
      ts: '5.4',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, numa exploração longa, a janela se enche de saídas e o engenheiro quer seguir na mesma tarefa. O que fazer?',
      certa: { texto: 'Salvar os achados em um arquivo de notas e usar /compact.', porque: 'Preserva o essencial.' },
      erradas: [
        { texto: 'Usar /clear sem anotar nada e perguntar de novo o que já foi descoberto.', porque: 'Perde os achados.' },
        { texto: 'Continuar sem mudanças, confiando que o modelo priorize o que importa.', porque: 'Degradação.' },
        { texto: 'Reimprimir todos os arquivos lidos para que fiquem no fim do contexto.', porque: 'Agrava o volume.' }
      ]
    },
    {
      id: 'x-c4-31',
      ts: '5.5',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, a ferramenta auto-aplica correções com confiança alta declarada pelo modelo. Como definir o limiar com base sólida?',
      certa: { texto: 'Calibrar as pontuações com um conjunto rotulado, por tipo de correção.', porque: 'Liga pontuação a acerto real.' },
      erradas: [
        { texto: 'Adotar 0,9 como limiar padrão, por ser um valor usual em muitos sistemas.', porque: 'Arbitrário.' },
        { texto: 'Perguntar ao modelo qual limiar ele considera seguro para as correções.', porque: 'Não é medição.' },
        { texto: 'Ajustar o limiar até que o número de revisões humanas caiba na agenda.', porque: 'Capacidade não mede risco.' }
      ]
    },
    {
      id: 'x-c4-32',
      ts: '5.6',
      enunciado: 'Na ferramenta de produtividade para desenvolvedores, o agente resume decisões a partir de ADRs, tickets e commits de anos diferentes, que divergem. Como apresentar?',
      certa: { texto: 'Cada afirmação com a fonte e a data, marcando o que está em conflito.', porque: 'Proveniência e tempo.' },
      erradas: [
        { texto: 'Uma narrativa única e fluida, sem citar documentos, para facilitar a leitura.', porque: 'Perde a origem.' },
        { texto: 'Somente o que aparece nos commits, por serem o registro mais técnico.', porque: 'Descarta fontes sem critério.' },
        { texto: 'A versão que mais documentos repetem, tratada como decisão vigente.', porque: 'Repetição não indica vigência.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
