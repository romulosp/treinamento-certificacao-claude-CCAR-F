(function (g) {
  'use strict';
  var exemplos = {
    'm4-2:2': 'A primeira chamada registra o erro de uma métrica e segue, pois a métrica é acessória. A segunda está no fluxo de pagamento. Continuar depois da falha pode informar ao cliente que um pedido sem cobrança foi concluído.',
    'm4-2:3': 'Os exemplos mapeiam cada entrada para o mesmo formato de saída. O primeiro extrai quarenta e oito pacientes do corpo do texto. O relato editorial não tem estudo próprio e usa o valor de ausência previsto no formato.',
    'm4-3:0': 'A ferramenta de fatura declara um esquema de entrada com tipos e campos. A opção strict pede validação dos argumentos em conformidade com esse esquema antes de entregá-los ao aplicativo.',
    'm4-3:1': 'A opção any exige uma chamada entre as ferramentas disponíveis. A opção tool obriga a chamar especificamente a ferramenta de extração de metadados.',
    'm4-3:3': 'O esquema permite categorias de incerteza e aceita nulo em campos sem evidência, como detalhe da categoria ou desconto. Assim a resposta não precisa inventar um valor para preencher o campo.',
    'm4-3:4': 'A solicitação informa o esquema no formato da saída. Depois da resposta, o aplicativo verifica o motivo de parada antes de interpretar o conteúdo, pois uma saída interrompida pode estar incompleta.',
    'm4-4:0': 'A função soma e arredonda os valores dos itens, compara com o total declarado e acumula uma mensagem quando há diferença. Essa mensagem pode orientar a correção da extração.',
    'm4-4:2': 'O resultado guarda separadamente o total declarado, mil e duzentos, e o total calculado, mil e oitenta. Um campo confirma o conflito e outro explica que ele está entre rodapé e tabela.',
    'm4-4:3': 'O registro associa o alerta a uma linha, à descrição do problema e ao nome do padrão detectado. O nome do padrão permite agrupar falsos positivos e corrigir a regra que os produz.',
    'm4-5:1': 'A criação do lote atribui a cada contrato um identificador derivado do cadastro. Esse identificador permite juntar cada resposta ao contrato mesmo quando o lote retorna fora de ordem.',
    'm4-6:0': 'A primeira execução implementa o estorno. Na segunda, o diff é enviado a uma nova sessão com a especificação do estorno como critério de revisão.',
    'm4-6:1': 'O laço revisa cada arquivo alterado separadamente e salva o relatório correspondente. Depois, outra chamada usa os diffs e os relatórios para verificar interações entre arquivos.',
    'm4-6:2': 'O achado registra a leitura de saldo fora da transação, aponta a linha onde o saldo é lido e a linha onde a transação começa. Severidade e confiança ficam em campos separados.',
    'm2-1:1': 'A ferramenta declara que consulta um pedido por vez, especifica o formato do número e informa que devolve status, itens, valor e datas. Essa descrição ajuda o agente a escolher a consulta certa.',
    'm2-2:0': 'A ferramenta marca a resposta como erro de entrada e informa ao usuário que a data está no passado. O texto pede uma data futura e inclui o formato esperado.',
    'm2-2:1': 'O retorno classifica a ocorrência como regra de negócio e indica que repetir a mesma chamada não resolve. A mensagem explica que o estorno acima do limite exige aprovação.',
    'm2-2:3': 'A consulta pelo e-mail terminou normalmente e devolveu zero correspondências. A lista vazia é um resultado válido da busca.',
    'm2-2:4': 'A ferramenta identifica a falha temporária, registra que já tentou três vezes e devolve os resultados parciais. O agente pode avaliar se deve tentar de novo.',
    'm2-3:0': 'O agente de pesquisa recebe ferramentas de busca e leitura. O agente de síntese recebe um conjunto separado, adequado para consolidar achados.',
    'm2-3:1': 'A função recebe um endereço e verifica se ele usa o prefixo do portal interno antes de continuar com o download. Caso a verificação falhe, retorna um erro de validação.',
    'm2-3:3': 'A primeira chamada pede explicitamente a ferramenta de extração. O resultado da ferramenta é anexado à conversa para uso na próxima chamada.',
    'm2-4:0': 'O primeiro comando registra o Jira via HTTP no escopo compartilhado pelo projeto. O segundo registra uma ferramenta pessoal no escopo do usuário via entrada e saída padrão.',
    'm2-4:1': 'O arquivo referencia o endereço e o token por variáveis de ambiente. O cabeçalho de autorização é montado pelo ambiente de execução.',
    'm2-5:3': 'A função cobrar recebe um nome diferente ao sair do módulo e também aparece dentro de um wrapper de tentativas. Para rastrear seus usos, considere o nome original e os dois nomes derivados.',
    'm1-1:1': 'O laço envia a conversa ao modelo, preserva o retorno dele e acrescenta as respostas das ferramentas às mensagens. O laço termina quando o modelo para de pedir ferramentas.',
    'm1-2:4': 'O coordenador avalia o primeiro rascunho e só delega novamente se encontrar lacunas. O número máximo de rodadas limita o custo e encerra o ciclo.',
    'm1-3:0': 'As opções dão ao agente acesso à ferramenta de delegação e cadastram um analista de documentos com sua própria descrição e prompt.',
    'm1-3:2': 'O subagente entrega a afirmação de que o cache reduziu a latência. Inclui trecho de evidência, nome do relatório, página e data para que o coordenador possa verificar.',
    'm1-3:5': 'As opções retomam uma sessão de análise e criam uma ramificação. A ramificação pode explorar outra abordagem enquanto a sessão original permanece disponível.',
    'm1-4:1': 'A operação de crédito consulta a lista de contratos já conferidos. Sem a confirmação do contrato da conta, devolve um erro com a ação necessária.',
    'm1-4:3': 'A passagem para o próximo atendente reúne o identificador do cliente, a causa, o valor, as checagens concluídas e a ação recomendada.',
    'm1-5:1': 'O hook de pós-processamento carrega o retorno da ferramenta, normaliza códigos de status e converte a data para um formato consistente.',
    'm1-5:2': 'Antes de executar a ferramenta, o hook compara o valor pedido com o limite de quinhentos. Acima do limite, devolve uma decisão de bloqueio.',
    'm1-6:2': 'A primeira passagem procura problemas em cada arquivo. A segunda recebe as interfaces e os achados locais para verificar problemas de integração.',
    'm1-7:1': 'O primeiro comando nomeia a sessão. O segundo retoma a sessão pelo nome. O terceiro cria uma ramificação a partir da sessão retomada.',
    'm5-1:0': 'Cada chamada leva as regras do sistema, as definições das ferramentas e o histórico enviado. Esses dados ocupam espaço na janela de contexto.',
    'm5-1:1': 'O bloco guarda o número do pedido, valor, data, status de cobrança duplicada e prazo esperado pelo cliente como fatos que o resumo precisa manter.',
    'm5-1:3': 'A função seleciona apenas identificador, status, entrega, total e prazo de devolução. Os demais dados do pedido ficam fora do retorno da ferramenta.',
    'm5-1:5': 'O subagente devolve uma afirmação com fonte, página, data, método, tamanho da amostra e relevância. O agente seguinte consegue avaliar e citar essa evidência.',
    'm5-2:4': 'O resultado marca três correspondências como ambíguas e informa quais dados podem resolver a dúvida, como e-mail ou identificador do pedido.',
    'm5-3:0': 'O relatório de falha informa que a busca expirou, preserva a consulta e devolve o que já foi encontrado junto com opções de continuação.',
    'm5-3:1': 'O primeiro retorno diz que a busca funcionou e a lista ficou vazia. O segundo informa que a permissão falhou antes de executar a busca.',
    'm5-4:4': 'O arquivo de estado registra agentes já concluídos e parciais com seus respectivos arquivos. Uma nova execução pode retomar apenas o que ficou incompleto.',
    'm5-5:2': 'O valor total tem confiança alta e retorna preenchido. A data final retorna nula, com confiança baixa e motivo específico: a página está ilegível.',
    'm5-6:0': 'O registro liga a estimativa de crescimento ao anuário, à página, ao trecho, à data de publicação e ao método de cálculo.',
    'm3-1:4': 'As permissões proíbem operações como ler o arquivo de ambiente. Um hook separado executa uma ação definida depois de edições ou gravações.',
    'm3-2:3': 'A configuração permite leitura e escrita para esta skill e restringe a ferramenta de shell.',
    'm3-3:2': 'Os dois padrões de caminho aplicam a regra a arquivos de teste TypeScript, com e sem JSX.',
    'm3-4:0': 'O comando inicia o Claude Code com o modo de permissões de planejamento, apropriado para investigar e propor mudanças.',
    'm3-5:1': 'O comando executa apenas os testes de importação e usa a saída curta do pytest para mostrar rapidamente o resultado.',
    'm3-6:0': 'O pipeline envia o diff da branch principal para uma execução sem interação. O comando delimita a revisão e lista as ferramentas de leitura que ela pode usar.',
    'm3-6:1': 'A chamada pede saída JSON conforme um esquema de achados. O programa seguinte extrai o campo que contém o resultado estruturado.',
    'm3-6:2': 'A execução de geração de testes tem limite de quinze turnos e orçamento máximo de dois dólares.',
    'm3-6:5': 'A sessão de revisão recebe o diff pela entrada padrão, consulta achados anteriores e é orientada a devolver apenas problemas novos ou ainda abertos.',
    'm4-1:1': 'O bloco separa o que deve ser apontado do que deve ser ignorado. Entre os defeitos que merecem revisão estão perda de dados, falhas de autorização e recursos que ficam abertos após um erro. Importações fora de ordem e formatação ficam de fora.',
    'm4-1:3': 'O exemplo distingue severidade e confiança. A severidade indica o impacto do defeito. A confiança indica quão forte é a evidência de que ele existe.'
  };
  var linguagens = { typescript: 'TypeScript', python: 'Python', bash: 'Bash', json: 'JSON', yaml: 'YAML', xml: 'XML' };
  function explicar(modulo, indice, cena) {
    if (exemplos[modulo + ':' + indice]) { return exemplos[modulo + ':' + indice]; }
    var codigo = cena.codigo;
    var contexto = cena.paragrafos[cena.paragrafos.length - 1];
    return 'Exemplo em ' + (linguagens[codigo.linguagem] || codigo.linguagem) +
      '. Observe no trecho como é aplicada a ideia da cena. ' + contexto;
  }
  if (typeof module === 'object' && module.exports) { module.exports = explicar; } else { g.CCARF.explicarCodigo = explicar; }
})(typeof window !== 'undefined' ? window : globalThis);
