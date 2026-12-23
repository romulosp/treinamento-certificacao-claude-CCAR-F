(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('c1', [
    {
      id: 'x-c1-01',
      ts: '1.1',
      enunciado: 'No agente de suporte ao cliente, uma resposta trouxe stop_reason "tool_use" junto do texto "Seu reembolso está a caminho". O que o código deve fazer?',
      certa: { texto: 'Executar a ferramenta pedida, devolver o resultado e só então concluir a resposta.', porque: 'O turno não acabou; o texto é prévia, não confirmação.' },
      erradas: [
        { texto: 'Exibir o texto ao cliente e encerrar, pois a mensagem já confirma o reembolso.', porque: 'Confirmaria algo que ainda não ocorreu.' },
        { texto: 'Descartar a resposta e pedir outra sem ferramentas para evitar a contradição.', porque: 'Impede a ação que o cliente precisa.' },
        { texto: 'Executar a ferramenta em segundo plano e encerrar o loop sem o seu resultado.', porque: 'O modelo não saberia se funcionou.' }
      ]
    },
    {
      id: 'x-c1-02',
      ts: '1.2',
      enunciado: 'No agente de suporte ao cliente, um coordenador delega a especialistas de cobrança, entregas e conta. Um cliente pergunta apenas onde está o pacote. Qual comportamento é desejável?',
      certa: { texto: 'Acionar somente o especialista de entregas com os dados necessários do pedido.', porque: 'Seleção proporcional ao pedido.' },
      erradas: [
        { texto: 'Acionar os três especialistas para garantir que nada relevante fique de fora.', porque: 'Custo e latência sem ganho.' },
        { texto: 'Acionar cobrança antes, pois todo atendimento deve começar pela fatura.', porque: 'Ordem arbitrária sem relação com o pedido.' },
        { texto: 'Deixar o especialista de entregas conversar direto com o de conta, se quiser.', porque: 'Foge do controle central sem necessidade.' }
      ]
    },
    {
      id: 'x-c1-03',
      ts: '1.3',
      enunciado: 'No agente de suporte ao cliente, o subagente que redige a resposta final informa valores errados porque recebeu só o pedido original do cliente. Qual é a correção?',
      certa: { texto: 'Passar no prompt dele os valores e status apurados pelas etapas anteriores.', porque: 'O contexto precisa ser explícito.' },
      erradas: [
        { texto: 'Pedir que ele confie nos dados que os outros agentes guardaram na memória.', porque: 'Não há memória compartilhada.' },
        { texto: 'Dar a ele todas as ferramentas do sistema para que apure tudo novamente.', porque: 'Duplica trabalho e amplia o risco.' },
        { texto: 'Aumentar o número de turnos permitido para que ele pense antes de escrever.', porque: 'Pensar mais não fornece os dados.' }
      ]
    },
    {
      id: 'x-c1-04',
      ts: '1.4',
      enunciado: 'No agente de suporte ao cliente, um gate impede alterar o e-mail sem código enviado ao e-mail antigo, mas o cliente diz que perdeu esse acesso. O que o desenho deve prever?',
      certa: { texto: 'Uma rota de escalonamento com resumo para verificação humana por outro meio.', porque: 'Mantém a garantia e não deixa o caso legítimo sem saída.' },
      erradas: [
        { texto: 'Uma exceção em que o agente libera a troca se o cliente parecer convincente.', porque: 'Recoloca a garantia no julgamento probabilístico.' },
        { texto: 'Repetir o envio do código ao e-mail antigo até o cliente conseguir recebê-lo.', porque: 'Ele não tem acesso; o ciclo não termina.' },
        { texto: 'Desligar o gate para essa conversa e registrar a ocorrência para auditoria.', porque: 'Abre a brecha que o gate existe para fechar.' }
      ]
    },
    {
      id: 'x-c1-05',
      ts: '1.4',
      enunciado: 'No agente de suporte ao cliente, um caso de cobrança contestada será passado a um analista que não vê o chat. Qual resumo é mais útil?',
      certa: { texto: 'Cliente, causa apurada, valor, passos já feitos, recomendação e motivo da escalada.', porque: 'O analista age sem repetir perguntas.' },
      erradas: [
        { texto: 'Saudação, humor do cliente, duração do atendimento e um pedido de prioridade.', porque: 'Não descreve o problema.' },
        { texto: 'Cópia integral do JSON retornado por cada sistema consultado no atendimento.', porque: 'Sem síntese, atrasa a decisão.' },
        { texto: 'Apenas o número do pedido, para o analista investigar o resto por conta própria.', porque: 'Obriga a refazer a apuração.' }
      ]
    },
    {
      id: 'x-c1-06',
      ts: '1.5',
      enunciado: 'No agente de suporte ao cliente, descontos de cortesia acima de um valor exigem supervisor, e o agente às vezes os concede. Qual controle é adequado?',
      certa: { texto: 'Hook antes da ferramenta que nega o excesso e direciona à fila de supervisão.', porque: 'Bloqueia antes do efeito e oferece rota.' },
      erradas: [
        { texto: 'Hook depois da ferramenta que registra o excesso em um relatório gerencial.', porque: 'O desconto já foi aplicado.' },
        { texto: 'Instrução pedindo que o agente seja conservador ao conceder qualquer cortesia.', porque: 'Vago e sem garantia.' },
        { texto: 'Remover a ferramenta de desconto, obrigando a escalar toda e qualquer cortesia.', porque: 'Sacrifica a resolução no primeiro contato.' }
      ]
    },
    {
      id: 'x-c1-07',
      ts: '1.6',
      enunciado: 'No agente de suporte ao cliente, uma reclamação diz que "a assinatura está estranha" e a causa pode estar em cobrança, acesso ou cadastro. Qual abordagem convém?',
      certa: { texto: 'Investigar e escolher os próximos passos conforme o que cada consulta revelar.', porque: 'Problema aberto pede decomposição adaptativa.' },
      erradas: [
        { texto: 'Seguir sempre a sequência cobrança, acesso e cadastro até o fim dos três.', porque: 'Consulta o que talvez não importe.' },
        { texto: 'Pedir ao cliente que classifique o problema em uma das três áreas do sistema.', porque: 'Ele pode não saber; o agente deve apurar.' },
        { texto: 'Responder com o artigo de ajuda mais acessado sobre assinaturas do produto.', porque: 'Não diagnostica o caso.' }
      ]
    },
    {
      id: 'x-c1-08',
      ts: '1.7',
      enunciado: 'No agente de suporte ao cliente, um caso reaberto dois dias depois traz no histórico um status de entrega que já mudou. Qual é o procedimento mais seguro?',
      certa: { texto: 'Iniciar com um resumo do caso e consultar novamente o status atual da entrega.', porque: 'Fatos voláteis devem ser buscados de novo.' },
      erradas: [
        { texto: 'Retomar a conversa e responder com o status registrado na consulta anterior.', porque: 'Informação obsoleta.' },
        { texto: 'Retomar e pedir ao cliente que informe o status atual para economizar chamada.', porque: 'O sistema é a fonte, não o cliente.' },
        { texto: 'Iniciar do zero, sem resumo, para o agente não se influenciar pelo passado.', porque: 'Perde decisões e o que foi prometido.' }
      ]
    },
    {
      id: 'x-c1-09',
      ts: '2.1',
      enunciado: 'No agente de suporte ao cliente, uma ferramenta "gerenciar_conta" recebe a ação em texto livre e o agente envia ações inexistentes ou troca cancelamento por suspensão. O que redesenhar?',
      certa: { texto: 'Dividir em ferramentas por finalidade, cada uma com entradas e saídas definidas.', porque: 'Contratos específicos eliminam a ambiguidade da ação livre.' },
      erradas: [
        { texto: 'Manter o texto livre e validar depois, pedindo ao agente que tente de novo.', porque: 'Gera tentativas às cegas sem esclarecer o contrato.' },
        { texto: 'Listar no system prompt as palavras que o agente não deve usar como ação.', porque: 'Lista negativa não define o que é válido.' },
        { texto: 'Aceitar qualquer texto e deixar o backend adivinhar a intenção pretendida.', porque: 'Transfere a ambiguidade para uma operação sensível.' }
      ]
    },
    {
      id: 'x-c1-10',
      ts: '2.2',
      enunciado: 'No agente de suporte ao cliente, a ferramenta de crédito responde "Falha na operação" tanto para instabilidade quanto para limite de política, e o agente insiste em repetir. O que fazer?',
      certa: { texto: 'Devolver categoria do erro, se é retentável e uma explicação utilizável.', porque: 'Permite decidir entre repetir, corrigir ou explicar.' },
      erradas: [
        { texto: 'Limitar o agente a uma tentativa por ferramenta em qualquer tipo de falha.', porque: 'Perde recuperação de falhas transitórias.' },
        { texto: 'Retornar resposta vazia nas falhas para interromper a sequência de repetições.', porque: 'Esconde o erro.' },
        { texto: 'Instruir o agente a repetir três vezes e então pedir desculpas ao cliente.', porque: 'Repete inutilmente o erro de política.' }
      ]
    },
    {
      id: 'x-c1-11',
      ts: '2.2',
      enunciado: 'No agente de suporte ao cliente, a busca de pedidos retorna zero itens para um cliente válido. Como a ferramenta deve responder?',
      certa: { texto: 'Como sucesso com lista vazia, distinto de uma falha de acesso ao sistema.', porque: 'Consulta bem-sucedida sem resultado.' },
      erradas: [
        { texto: 'Com isError verdadeiro e categoria transitória para forçar nova tentativa.', porque: 'Induz repetição de uma consulta que funcionou.' },
        { texto: 'Com a lista do último cliente consultado para evitar resposta sem conteúdo.', porque: 'Expõe dados de terceiros.' },
        { texto: 'Com isError verdadeiro e uma mensagem genérica de operação não concluída.', porque: 'Confunde ausência com falha.' }
      ]
    },
    {
      id: 'x-c1-12',
      ts: '2.3',
      enunciado: 'No agente de suporte ao cliente, o agente tem 19 ferramentas, muitas de áreas administrativas que o atendimento não usa, e escolhe mal. O que fazer?',
      certa: { texto: 'Restringir o conjunto às ferramentas do papel de atendimento e delegar o resto.', porque: 'Menos opções, escolha mais confiável.' },
      erradas: [
        { texto: 'Manter todas e acrescentar ao prompt a lista das que devem ser evitadas.', porque: 'A complexidade de escolha continua.' },
        { texto: 'Fundir as 19 em uma única ferramenta com um parâmetro de ação em texto.', porque: 'Esconde a complexidade e piora o contrato.' },
        { texto: 'Usar tool_choice "any" para obrigar o agente a escolher alguma delas sempre.', porque: 'Força chamada, não melhora a escolha.' }
      ]
    },
    {
      id: 'x-c1-13',
      ts: '2.4',
      enunciado: 'No agente de suporte ao cliente, a equipe toda deve usar o mesmo servidor MCP do sistema de tickets sem commitar o token. Qual configuração?',
      certa: { texto: '.mcp.json no projeto com o token referenciado por variável de ambiente.', porque: 'Compartilha a configuração e protege o segredo.' },
      erradas: [
        { texto: '~/.claude.json de cada pessoa, com o token escrito direto no arquivo local.', porque: 'Não é compartilhado nem versionado.' },
        { texto: '.mcp.json no projeto com o token em texto e acesso restrito ao repositório.', porque: 'Segredo versionado vaza no histórico.' },
        { texto: 'CLAUDE.md com o endereço do servidor e o token para o agente conectar.', porque: 'CLAUDE.md não configura servidor e exporia o token.' }
      ]
    },
    {
      id: 'x-c1-14',
      ts: '2.5',
      enunciado: 'No agente de suporte ao cliente, um desenvolvedor pede ao Claude Code que localize onde o código de erro "PAY-409" é gerado. Qual ferramenta nativa é a indicada?',
      certa: { texto: 'Grep, que procura o texto dentro do conteúdo dos arquivos do projeto.', porque: 'Busca de conteúdo.' },
      erradas: [
        { texto: 'Glob, que encontra arquivos cujo nome corresponde a um padrão de caminho.', porque: 'Procura nomes, não conteúdo.' },
        { texto: 'Read, abrindo um arquivo após outro até que o código de erro apareça.', porque: 'Desperdiça contexto.' },
        { texto: 'Edit, informando o código como texto âncora para descobrir onde ele está.', porque: 'Edit altera um arquivo já conhecido.' }
      ]
    },
    {
      id: 'x-c1-15',
      ts: '3.1',
      enunciado: 'No agente de suporte ao cliente, a equipe quer que o Claude Code do repositório siga o padrão de logs sem dados pessoais para todos os colaboradores. Onde registrar a orientação?',
      certa: { texto: 'No CLAUDE.md do projeto, versionado junto com o código do repositório.', porque: 'Todos recebem ao clonar ou atualizar.' },
      erradas: [
        { texto: 'No ~/.claude/CLAUDE.md do líder técnico que definiu a regra para o time.', porque: 'Vale só para ele.' },
        { texto: 'Em uma mensagem fixada no canal da equipe para copiar em cada sessão nova.', porque: 'Depende de ação manual.' },
        { texto: 'Na memória automática de um colaborador que já trabalha com a regra ativa.', porque: 'É local e não é compartilhada.' }
      ]
    },
    {
      id: 'x-c1-16',
      ts: '3.2',
      enunciado: 'No agente de suporte ao cliente, o time quer um procedimento de triagem de incidentes, acionado sob demanda e disponível a todos, sem carregar em toda sessão. O que criar?',
      certa: { texto: 'Uma skill de projeto em .claude/skills/ versionada com o repositório.', porque: 'Sob demanda e compartilhada.' },
      erradas: [
        { texto: 'Um trecho longo no CLAUDE.md do projeto descrevendo todo o procedimento.', porque: 'Carrega sempre.' },
        { texto: 'Uma skill em ~/.claude/skills/ na máquina de quem escreveu o procedimento.', porque: 'Fica só para uma pessoa.' },
        { texto: 'Um servidor MCP próprio apenas para devolver o texto do procedimento.', porque: 'Complexidade desnecessária.' }
      ]
    },
    {
      id: 'x-c1-17',
      ts: '3.3',
      enunciado: 'No agente de suporte ao cliente, a regra de PII em .claude/rules/ diz no texto que vale para DTOs, mas ocupa o contexto até em sessões que só editam documentação. O que corrigir?',
      certa: { texto: 'Declarar no frontmatter o campo paths com o padrão dos arquivos DTO.', porque: 'Sem paths a regra é sempre carregada; a frase no corpo não restringe nada.' },
      erradas: [
        { texto: 'Mover o mesmo texto para o CLAUDE.md da raiz, sob um título sobre DTOs.', porque: 'O CLAUDE.md da raiz também é carregado em toda sessão.' },
        { texto: 'Renomear o arquivo da regra para que o nome termine em dto.md.', porque: 'O nome do arquivo não define quando a regra carrega.' },
        { texto: 'Reforçar no corpo da regra que ela só se aplica a arquivos DTO.', porque: 'O texto já teria sido carregado quando fosse lido.' }
      ]
    },
    {
      id: 'x-c1-18',
      ts: '3.4',
      enunciado: 'No agente de suporte ao cliente, é preciso acrescentar uma verificação de CEP vazio em uma função cujo erro e linha já são conhecidos. Como trabalhar no Claude Code?',
      certa: { texto: 'Execução direta, pois o escopo é pequeno, claro e restrito a um ponto.', porque: 'Planejar não agrega aqui.' },
      erradas: [
        { texto: 'Plan mode, pois qualquer mudança em atendimento exige um plano aprovado.', porque: 'Regra desproporcional.' },
        { texto: 'Subagente Explore mapeando o repositório inteiro antes de tocar na função.', porque: 'Exploração desnecessária.' },
        { texto: 'Entrevista longa com o Claude sobre a arquitetura de validação do sistema.', porque: 'Não há ambiguidade a resolver.' }
      ]
    },
    {
      id: 'x-c1-19',
      ts: '3.5',
      enunciado: 'No agente de suporte ao cliente, o texto de resumo de tickets sai cada vez em um formato, apesar de uma descrição detalhada em prosa. O que o desenvolvedor deve fornecer ao Claude?',
      certa: { texto: 'Dois ou três pares concretos de ticket de entrada e resumo esperado.', porque: 'Exemplos reduzem a ambiguidade.' },
      erradas: [
        { texto: 'A mesma descrição em prosa, agora repetida com mais ênfase no formato.', porque: 'A prosa já se mostrou ambígua.' },
        { texto: 'Uma ordem para que o modelo seja consistente em todas as execuções feitas.', porque: 'Não define o formato.' },
        { texto: 'Um arquivo com todos os tickets do ano para que ele descubra o padrão.', porque: 'Volume sem a saída esperada.' }
      ]
    },
    {
      id: 'x-c1-20',
      ts: '3.6',
      enunciado: 'No agente de suporte ao cliente, o repositório roda revisão automática no CI e precisa publicar achados como comentários em linha. Que invocação facilita isso?',
      certa: { texto: 'claude -p com --output-format json e --json-schema descrevendo os achados.', porque: 'Saída validada e legível por máquina.' },
      erradas: [
        { texto: 'claude -p pedindo no texto que a resposta venha em um formato de tabela.', porque: 'Formato não garantido.' },
        { texto: 'claude interativo com a saída redirecionada para um arquivo de texto puro.', porque: 'Modo interativo não serve ao CI.' },
        { texto: 'claude -p com --max-turns 1 para que a resposta saia curta e padronizada.', porque: 'Limita turnos, não define formato.' }
      ]
    },
    {
      id: 'x-c1-21',
      ts: '4.1',
      enunciado: 'No agente de suporte ao cliente, o revisor automático de respostas sinaliza "tom inadequado" com frequência e os atendentes passaram a ignorar todos os alertas. Qual ajuste ataca a causa?',
      certa: { texto: 'Definir critérios por categoria, com o que reportar e o que ignorar, e exemplos.', porque: 'Critério explícito aumenta precisão.' },
      erradas: [
        { texto: 'Pedir que o revisor reporte somente o que considerar com alta confiança.', porque: 'Instrução vaga não melhora precisão.' },
        { texto: 'Exibir menos alertas por dia escolhendo ao acaso entre os que foram gerados.', porque: 'Perde achados reais sem corrigir.' },
        { texto: 'Trocar os rótulos dos alertas por cores para chamar atenção dos atendentes.', porque: 'Não reduz falsos positivos.' }
      ]
    },
    {
      id: 'x-c1-22',
      ts: '4.2',
      enunciado: 'No agente de suporte ao cliente, em pedidos ambíguos como "quero cancelar", o agente ora cancela o pedido, ora a assinatura. Regras em texto não bastaram. O que acrescentar?',
      certa: { texto: 'Poucos exemplos ambíguos mostrando a ação escolhida e por que não a outra.', porque: 'Ensina o julgamento e generaliza.' },
      erradas: [
        { texto: 'Cinquenta exemplos de cancelamentos claros e sem qualquer ambiguidade.', porque: 'Não cobre o caso difícil.' },
        { texto: 'Uma regra dizendo para escolher sempre o cancelamento de menor impacto.', porque: 'Heurística pode errar a intenção.' },
        { texto: 'Um exemplo único com a frase exata "quero cancelar minha assinatura".', porque: 'Ensina correspondência, não julgamento.' }
      ]
    },
    {
      id: 'x-c1-23',
      ts: '4.3',
      enunciado: 'No agente de suporte ao cliente, cada contato precisa virar um registro de CRM em JSON válido, com campos que às vezes o cliente não informa. Qual desenho é o indicado?',
      certa: { texto: 'Ferramenta com JSON schema, com os campos incertos opcionais ou anuláveis.', porque: 'Garante estrutura sem forçar invenção.' },
      erradas: [
        { texto: 'Ferramenta com todos os campos obrigatórios para o registro sair completo.', porque: 'Pressiona a fabricar valores.' },
        { texto: 'Pedir JSON em texto livre e corrigir vírgulas com expressões regulares.', porque: 'Frágil.' },
        { texto: 'Esquema sem tipos, deixando cada campo aceitar qualquer conteúdo devolvido.', porque: 'Não protege o sistema consumidor.' }
      ]
    },
    {
      id: 'x-c1-24',
      ts: '4.4',
      enunciado: 'No agente de suporte ao cliente, o registro extraído falha na validação porque a data veio como "ontem". A conversa traz o carimbo de data de cada mensagem. O que fazer?',
      certa: { texto: 'Reenviar conversa, saída anterior e o erro específico pedindo a data absoluta.', porque: 'O erro é corrigível com o que há na entrada.' },
      erradas: [
        { texto: 'Repetir a mesma requisição, sem alterar nada, até a validação enfim passar.', porque: 'Sem feedback tende a repetir o erro.' },
        { texto: 'Descartar o registro, porque falhas de formato não se resolvem com retry.', porque: 'Formato é justamente o que se resolve.' },
        { texto: 'Tornar o campo texto livre para que qualquer expressão de tempo seja aceita.', porque: 'Transfere o problema adiante.' }
      ]
    },
    {
      id: 'x-c1-25',
      ts: '4.5',
      enunciado: 'No agente de suporte ao cliente, a empresa quer classificar por tema as conversas do mês anterior para um relatório, sem prazo apertado. Qual API usar?',
      certa: { texto: 'Message Batches, com custom_id por conversa para casar os resultados.', porque: 'Carga tolerante a latência e 50% mais barata.' },
      erradas: [
        { texto: 'Chamadas síncronas em paralelo máximo para terminar o quanto antes possível.', porque: 'Paga mais sem necessidade.' },
        { texto: 'Batches em uma única requisição contendo todas as conversas concatenadas.', porque: 'Perde correlação e estoura limites.' },
        { texto: 'Batches com cada requisição executando um loop de ferramentas até concluir.', porque: 'Não há multi-turno dentro da requisição.' }
      ]
    },
    {
      id: 'x-c1-26',
      ts: '4.6',
      enunciado: 'No agente de suporte ao cliente, um prompt de resposta foi gerado pelo Claude e a equipe quer encontrar falhas sutis antes de publicar. Qual revisão é mais eficaz?',
      certa: { texto: 'Uma instância independente, sem o raciocínio de quem escreveu o texto.', porque: 'Não herda as justificativas do autor.' },
      erradas: [
        { texto: 'A mesma sessão pedindo que revise criticamente o que acabou de produzir.', porque: 'Tende a confirmar as próprias escolhas.' },
        { texto: 'A mesma sessão com um orçamento maior de raciocínio para a autorrevisão.', porque: 'O viés do contexto permanece.' },
        { texto: 'Uma verificação ortográfica automática seguida de publicação imediata.', porque: 'Não pega falhas de conteúdo.' }
      ]
    },
    {
      id: 'x-c1-27',
      ts: '5.1',
      enunciado: 'No agente de suporte ao cliente, após o resumo automático de uma conversa longa, o agente passou a falar em "um valor" no lugar de R$ 482,90 prometidos. Como evitar?',
      certa: { texto: 'Manter um bloco de fatos do caso, com valores e datas, fora do resumo.', porque: 'Dados transacionais não se perdem.' },
      erradas: [
        { texto: 'Pedir que o resumo seja mais curto para sobrar espaço às mensagens novas.', porque: 'Resumir mais perde ainda mais detalhe.' },
        { texto: 'Guardar somente a última mensagem do cliente e apagar todo o restante.', porque: 'Quebra a coerência da conversa.' },
        { texto: 'Solicitar ao cliente que repita o valor sempre que o resumo for refeito.', porque: 'Experiência ruim e dado não confiável.' }
      ]
    },
    {
      id: 'x-c1-28',
      ts: '5.2',
      enunciado: 'No agente de suporte ao cliente, o cliente escreve: "Não quero falar com robô, chame um atendente". O problema parece simples. O que o agente deve fazer?',
      certa: { texto: 'Escalar de imediato, levando um resumo do que já se sabe sobre o caso.', porque: 'Pedido explícito deve ser respeitado.' },
      erradas: [
        { texto: 'Resolver primeiro o problema simples e só depois oferecer o atendente.', porque: 'Ignora a escolha do cliente.' },
        { texto: 'Perguntar várias vezes se ele tem certeza antes de fazer a transferência.', porque: 'Cria atrito.' },
        { texto: 'Medir o sentimento da mensagem e escalar apenas se ele for muito negativo.', porque: 'O pedido já é o gatilho.' }
      ]
    },
    {
      id: 'x-c1-29',
      ts: '5.3',
      enunciado: 'No agente de suporte ao cliente, o coordenador sabe o estado do pagamento, mas o especialista de entregas relatou falha de acesso ao rastreio, com o último evento conhecido. Como responder?',
      certa: { texto: 'Informar o confirmado, avisar que o rastreio não foi verificado e propor retorno.', porque: 'Aproveita o parcial sem afirmar o que não se sabe.' },
      erradas: [
        { texto: 'Informar o último evento conhecido como se fosse a posição atual do pacote.', porque: 'Apresenta dado antigo como atual.' },
        { texto: 'Informar que o pacote não tem movimentações registradas desde o envio feito.', porque: 'Confunde falha de acesso com resultado vazio.' },
        { texto: 'Não responder nada sobre o pedido até que o rastreio volte a ficar disponível.', porque: 'Retém informação útil que já foi confirmada.' }
      ]
    },
    {
      id: 'x-c1-30',
      ts: '5.4',
      enunciado: 'No agente de suporte ao cliente, um engenheiro investiga há horas o fluxo de estorno no código e o Claude começa a falar em "padrões comuns" em vez das classes já vistas. O que ajuda?',
      certa: { texto: 'Registrar achados em um arquivo de notas e consultá-lo, compactando o contexto.', porque: 'Combate a degradação.' },
      erradas: [
        { texto: 'Continuar na mesma sessão pedindo que ele se concentre mais nas respostas.', porque: 'Não recupera o que saiu do foco.' },
        { texto: 'Reler todos os arquivos do repositório para refrescar a memória da sessão.', porque: 'Enche o contexto ainda mais.' },
        { texto: 'Trocar de modelo no meio da sessão mantendo o mesmo histórico acumulado.', porque: 'O histórico degradado continua.' }
      ]
    },
    {
      id: 'x-c1-31',
      ts: '5.5',
      enunciado: 'No agente de suporte ao cliente, a triagem automática tem 96% de acerto geral e a gerência quer eliminar a revisão humana. O que verificar antes?',
      certa: { texto: 'O acerto por tipo de caso e por campo, pois a média pode esconder falhas.', porque: 'Agregados mascaram segmentos ruins.' },
      erradas: [
        { texto: 'Se o acerto geral se mantém em 96% por mais uma semana de operação.', porque: 'Continua sendo só a média.' },
        { texto: 'Se o modelo declara alta confiança na maioria das suas classificações.', porque: 'Confiança não calibrada engana.' },
        { texto: 'Se os atendentes estão satisfeitos com a velocidade atual da triagem.', porque: 'Não mede erro.' }
      ]
    },
    {
      id: 'x-c1-32',
      ts: '5.6',
      enunciado: 'No agente de suporte ao cliente, a base de conhecimento tem duas políticas com prazos de devolução diferentes, de datas diferentes. Como o agente deve tratar?',
      certa: { texto: 'Apresentar o conflito com as datas e fontes e escalar se não houver precedência.', porque: 'Não escolhe em silêncio.' },
      erradas: [
        { texto: 'Informar ao cliente o prazo maior, por ser o mais favorável ao atendimento.', porque: 'Decisão arbitrária com efeito financeiro.' },
        { texto: 'Informar a média dos dois prazos como referência aproximada ao cliente.', porque: 'Inventa uma política.' },
        { texto: 'Usar o primeiro documento retornado pela busca e ignorar o segundo deles.', porque: 'A ordem da busca não define validade.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
