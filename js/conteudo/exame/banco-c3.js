(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('c3', [
    {
      id: 'x-c3-01',
      ts: '1.1',
      enunciado: 'No sistema de pesquisa multiagente, o subagente de busca encerra após a primeira consulta porque o código para quando há qualquer texto na resposta. O que corrigir?',
      certa: { texto: 'Repetir enquanto stop_reason for "tool_use", devolvendo cada resultado.', porque: 'Segue o sinal estruturado.' },
      erradas: [
        { texto: 'Exigir no prompt que o subagente nunca escreva texto antes de terminar.', porque: 'Não garante e mantém o erro.' },
        { texto: 'Executar sempre dez consultas, independentemente do que for encontrado.', porque: 'Número arbitrário.' },
        { texto: 'Encerrar quando o texto mencionar que a pesquisa já parece suficiente.', porque: 'Linguagem natural não é sinal.' }
      ]
    },
    {
      id: 'x-c3-02',
      ts: '1.2',
      enunciado: 'No sistema de pesquisa multiagente, o relatório sobre transição energética ficou sem a parte de armazenamento, que constava no pedido. O que o coordenador deve fazer?',
      certa: { texto: 'Avaliar a cobertura, delegar buscas sobre a lacuna e refazer a síntese.', porque: 'Refinamento iterativo dirigido.' },
      erradas: [
        { texto: 'Pedir à redação que escreva sobre armazenamento com conhecimento próprio.', porque: 'Sem fontes em um relatório citado.' },
        { texto: 'Entregar o relatório e sugerir que o leitor pesquise o tema que faltou.', porque: 'Não atende ao pedido.' },
        { texto: 'Reiniciar todos os subagentes com as mesmas instruções usadas antes.', porque: 'Repete a omissão.' }
      ]
    },
    {
      id: 'x-c3-03',
      ts: '1.2',
      enunciado: 'No sistema de pesquisa multiagente, pedidos factuais simples levam vários minutos porque sempre passam pelos quatro subagentes. Qual ajuste é mais proporcional?',
      certa: { texto: 'O coordenador escolher quais subagentes acionar conforme a complexidade.', porque: 'Roteamento dinâmico.' },
      erradas: [
        { texto: 'Fixar um limite de tempo que interrompa o pipeline no meio de uma etapa.', porque: 'Entrega incompleta.' },
        { texto: 'Fundir os quatro subagentes em um só com todas as ferramentas disponíveis.', porque: 'Perde especialização.' },
        { texto: 'Rodar o pipeline completo duas vezes e devolver o resultado mais rápido.', porque: 'Dobra o custo.' }
      ]
    },
    {
      id: 'x-c3-04',
      ts: '1.3',
      enunciado: 'No sistema de pesquisa multiagente, três frentes independentes de busca são delegadas uma por turno. Como reduzir a latência sem perder isolamento?',
      certa: { texto: 'Fazer o coordenador emitir as três delegações em uma única resposta.', porque: 'Execução paralela.' },
      erradas: [
        { texto: 'Delegar as três frentes a um único subagente com uma lista de temas.', porque: 'Continua em série no mesmo contexto.' },
        { texto: 'Encadear os subagentes para que um chame o próximo ao terminar a busca.', porque: 'Serializa e foge do coordenador.' },
        { texto: 'Reduzir pela metade o número de fontes que cada busca pode consultar.', porque: 'Sacrifica cobertura.' }
      ]
    },
    {
      id: 'x-c3-05',
      ts: '1.4',
      enunciado: 'No sistema de pesquisa multiagente, a publicação já exige registro de verificação de citações, mas o redator às vezes altera o relatório depois de verificado. O que o gate precisa conferir?',
      certa: { texto: 'Que o registro se refira à mesma versão que será publicada.', porque: 'Qualquer alteração posterior invalida a verificação anterior.' },
      erradas: [
        { texto: 'Que exista algum registro de verificação feito nesta sessão.', porque: 'Aceita a verificação de um texto que já mudou.' },
        { texto: 'Que o redator declare não ter mexido em nenhuma das citações.', porque: 'Declaração não comprova o conteúdo publicado.' },
        { texto: 'Que o coordenador tenha pedido a verificação no seu prompt.', porque: 'Pedido não mostra que o texto final foi verificado.' }
      ]
    },
    {
      id: 'x-c3-06',
      ts: '1.5',
      enunciado: 'No sistema de pesquisa multiagente, as fontes trazem datas em formatos variados e a síntese ordena eventos errado. Qual solução é determinística?',
      certa: { texto: 'Hook PostToolUse que padroniza as datas antes de o subagente lê-las.', porque: 'Normalização no código.' },
      erradas: [
        { texto: 'Instrução pedindo que a síntese tenha cuidado redobrado com as datas.', porque: 'Não garante.' },
        { texto: 'Hook PreToolUse que rejeita buscas cujo resultado possa conter datas.', porque: 'Inviabiliza a pesquisa.' },
        { texto: 'Ordenar os parágrafos finais pelo comprimento para manter um padrão.', porque: 'Não tem relação com o tempo.' }
      ]
    },
    {
      id: 'x-c3-07',
      ts: '1.6',
      enunciado: 'No sistema de pesquisa multiagente, o tema é pouco conhecido e não se sabe quais subtemas existem até ler as primeiras fontes. Qual estratégia de decomposição?',
      certa: { texto: 'Explorar primeiro e criar subtarefas conforme os achados forem surgindo.', porque: 'Decomposição adaptativa.' },
      erradas: [
        { texto: 'Definir de antemão dez subtemas genéricos e nunca alterar essa lista.', porque: 'Pode errar o mapa do tema.' },
        { texto: 'Encadear etapas fixas idênticas às usadas em temas já bem conhecidos.', porque: 'Supõe previsibilidade que não há.' },
        { texto: 'Pedir a um único subagente o relatório final em uma só chamada direta.', porque: 'Cobertura fraca.' }
      ]
    },
    {
      id: 'x-c3-08',
      ts: '1.7',
      enunciado: 'No sistema de pesquisa multiagente, após reunir as fontes, a equipe quer produzir duas sínteses com enquadramentos diferentes para comparar. O que fazer?',
      certa: { texto: 'Ramificar a sessão a partir da coleta, uma ramificação por enquadramento.', porque: 'Mesma base, evolução independente.' },
      erradas: [
        { texto: 'Pedir a segunda síntese logo após a primeira, na mesma conversa contínua.', porque: 'A primeira influencia a segunda.' },
        { texto: 'Refazer toda a coleta de fontes duas vezes em sessões sem relação entre si.', porque: 'Custo e bases diferentes.' },
        { texto: 'Compactar a sessão e pedir as duas sínteses em uma única resposta longa.', porque: 'Não isola os enquadramentos.' }
      ]
    },
    {
      id: 'x-c3-09',
      ts: '2.1',
      enunciado: 'No sistema de pesquisa multiagente, "analisar_fonte" e "analisar_texto" têm descrições quase iguais e são trocadas. Qual mudança é mais eficaz?',
      certa: { texto: 'Renomear e descrever cada uma pelo propósito e formato próprio de entrada.', porque: 'Elimina a sobreposição.' },
      erradas: [
        { texto: 'Manter os nomes e pedir ao modelo que alterne entre as duas ao chamar.', porque: 'Não resolve a ambiguidade.' },
        { texto: 'Registrar uma terceira ferramenta que decida qual das duas deve ser usada.', porque: 'Mais uma fonte de confusão.' },
        { texto: 'Colocar as duas em ordem alfabética na lista de ferramentas do agente.', porque: 'A ordem não diferencia.' }
      ]
    },
    {
      id: 'x-c3-10',
      ts: '2.2',
      enunciado: 'No sistema de pesquisa multiagente, a ferramenta de repositório acadêmico retorna erro de assinatura expirada. Como deve sinalizar?',
      certa: { texto: 'Erro de permissão, não retentável, com descrição que permita buscar outra via.', porque: 'Evita repetições inúteis.' },
      erradas: [
        { texto: 'Erro transitório, retentável, para o agente insistir até conseguir o acesso.', porque: 'Repetir não renova assinatura.' },
        { texto: 'Sucesso com zero artigos, para a pesquisa seguir sem interrupções visíveis.', porque: 'Falsifica a cobertura.' },
        { texto: 'Erro genérico sem categoria, deixando o agente decidir como quiser agir.', porque: 'Sem base para decidir.' }
      ]
    },
    {
      id: 'x-c3-11',
      ts: '2.3',
      enunciado: 'No sistema de pesquisa multiagente, o subagente de síntese passou a fazer buscas próprias e a ignorar o material recebido. Qual correção?',
      certa: { texto: 'Retirar dele as ferramentas de busca, que ficam fora do seu papel.', porque: 'Acesso limitado ao papel.' },
      erradas: [
        { texto: 'Pedir com mais firmeza que ele prefira o material já fornecido no prompt.', porque: 'A tentação continua disponível.' },
        { texto: 'Dar a ele mais ferramentas de busca para que encontre fontes melhores.', porque: 'Agrava o desvio.' },
        { texto: 'Forçar com tool_choice que ele pesquise antes de qualquer outra coisa.', porque: 'Faz o oposto do desejado.' }
      ]
    },
    {
      id: 'x-c3-12',
      ts: '2.3',
      enunciado: 'No sistema de pesquisa multiagente, numa chamada de extração, a primeira etapa precisa obrigatoriamente chamar "registrar_metadados" antes do enriquecimento. Na lógica do exame, como garantir?',
      certa: { texto: 'tool_choice com o nome da ferramenta e seguir nos turnos posteriores.', porque: 'Seleção forçada.' },
      erradas: [
        { texto: 'tool_choice "auto" com um pedido para o modelo começar pelos metadados.', porque: 'Pode responder em texto ou escolher outra.' },
        { texto: 'tool_choice "any" com todas as ferramentas de enriquecimento disponíveis.', porque: 'Garante uma chamada, não qual.' },
        { texto: 'Listar a ferramenta de metadados em primeiro lugar entre as definidas.', porque: 'A ordem não obriga.' }
      ]
    },
    {
      id: 'x-c3-13',
      ts: '2.4',
      enunciado: 'No sistema de pesquisa multiagente, o agente vive chamando ferramentas de listagem para descobrir quais relatórios internos existem. O que reduz essas chamadas?',
      certa: { texto: 'Expor o catálogo de relatórios como resources do servidor MCP.', porque: 'Visibilidade sem exploração.' },
      erradas: [
        { texto: 'Aumentar o limite de turnos para que a listagem caiba em cada tarefa.', porque: 'Mantém o desperdício.' },
        { texto: 'Colar o conteúdo integral de todos os relatórios no system prompt.', porque: 'Estoura o contexto.' },
        { texto: 'Criar uma ferramenta de listagem adicional para cada ano do acervo.', porque: 'Mais ferramentas e mais chamadas.' }
      ]
    },
    {
      id: 'x-c3-14',
      ts: '2.5',
      enunciado: 'No sistema de pesquisa multiagente, o analista de documentos precisa encontrar todos os arquivos "*-anual.pdf" em um acervo local. Qual ferramenta nativa?',
      certa: { texto: 'Glob, que localiza arquivos por padrão de nome e caminho.', porque: 'Correspondência de nomes.' },
      erradas: [
        { texto: 'Grep, que procura expressões dentro do conteúdo de cada arquivo.', porque: 'Busca conteúdo, não nomes.' },
        { texto: 'Edit, que altera trechos identificados por um texto âncora único.', porque: 'Não localiza arquivos.' },
        { texto: 'Write, que grava um arquivo novo com a lista que o modelo imaginar.', porque: 'Não descobre nada.' }
      ]
    },
    {
      id: 'x-c3-15',
      ts: '3.1',
      enunciado: 'No sistema de pesquisa multiagente, o repositório do projeto tem um CLAUDE.md enorme com padrões de citação, testes e implantação. Como organizá-lo?',
      certa: { texto: 'Separar por tema em arquivos de .claude/rules/ com nomes descritivos.', porque: 'Modular e fácil de manter.' },
      erradas: [
        { texto: 'Mover tudo para o ~/.claude/CLAUDE.md de um dos mantenedores do projeto.', porque: 'Deixa de ser compartilhado.' },
        { texto: 'Repetir o conteúdo inteiro em um CLAUDE.md dentro de cada subpasta.', porque: 'Duplicação e divergência.' },
        { texto: 'Apagar o arquivo e explicar os padrões no prompt de cada nova sessão.', porque: 'Trabalho manual e inconsistente.' }
      ]
    },
    {
      id: 'x-c3-16',
      ts: '3.2',
      enunciado: 'No sistema de pesquisa multiagente, há uma skill de auditoria de citações que despeja centenas de linhas na conversa principal. Que ajuste no SKILL.md?',
      certa: { texto: 'Adicionar context: fork para rodar em um subagente e devolver o resumo.', porque: 'Isola a saída volumosa.' },
      erradas: [
        { texto: 'Adicionar argument-hint descrevendo que a saída costuma ser muito longa.', porque: 'Só dica de argumento.' },
        { texto: 'Renomear a skill para indicar que o resultado dela deve ser ignorado.', porque: 'Não muda o contexto.' },
        { texto: 'Transferir o texto da skill para o CLAUDE.md para carregar uma vez só.', porque: 'Passa a pesar em toda sessão.' }
      ]
    },
    {
      id: 'x-c3-17',
      ts: '3.3',
      enunciado: 'No sistema de pesquisa multiagente, a regra de retry dos conectores usa paths "src/connectors/*.py" e não é aplicada aos arquivos "*.connector.py" criados em outros módulos. O que ajustar?',
      certa: { texto: 'Trocar o padrão de paths para **/*.connector.py.', porque: 'O padrão passa a alcançar o sufixo em qualquer pasta.' },
      erradas: [
        { texto: 'Retirar o campo paths para a regra valer sempre.', porque: 'Passa a ocupar contexto em tarefas sem conectores.' },
        { texto: 'Criar uma cópia da regra para cada módulo novo.', porque: 'Duplica o texto e deixa lacunas a cada pasta criada.' },
        { texto: 'Escrever no texto que ela vale a todo conector.', porque: 'O corpo não altera o casamento de caminhos.' }
      ]
    },
    {
      id: 'x-c3-18',
      ts: '3.4',
      enunciado: 'No sistema de pesquisa multiagente, o plano para trocar a camada de armazenamento das citações foi explorado em plan mode e aprovado. Como seguir?',
      certa: { texto: 'Sair do plan mode e implementar o plano aprovado, verificando cada etapa.', porque: 'O planejamento já cumpriu seu papel; agora é execução.' },
      erradas: [
        { texto: 'Permanecer em plan mode durante toda a implementação, por segurança.', porque: 'Plan mode serve para analisar, não para editar os arquivos.' },
        { texto: 'Abrir uma sessão nova sem o plano, para a implementação não ter viés.', porque: 'Descarta as decisões e o entendimento construídos.' },
        { texto: 'Voltar a explorar o sistema inteiro antes de editar cada um dos arquivos.', porque: 'Repete trabalho e gasta contexto sem informação nova.' }
      ]
    },
    {
      id: 'x-c3-19',
      ts: '3.5',
      enunciado: 'No sistema de pesquisa multiagente, o desenvolvedor não sabe que problemas considerar ao pedir um cache de resultados de busca. Qual técnica usar primeiro?',
      certa: { texto: 'Pedir que o Claude o entreviste sobre invalidação, falhas e requisitos.', porque: 'Revela decisões não previstas.' },
      erradas: [
        { texto: 'Pedir a implementação imediata e corrigir os defeitos que forem surgindo.', porque: 'Pode embutir decisões erradas.' },
        { texto: 'Fornecer exemplos de saída de um cache de outro tipo de aplicação.', porque: 'Não revela os requisitos deste.' },
        { texto: 'Pedir o código três vezes e ficar com a versão mais curta das três.', porque: 'Tamanho não mede adequação.' }
      ]
    },
    {
      id: 'x-c3-20',
      ts: '3.6',
      enunciado: 'No sistema de pesquisa multiagente, o CI gera testes para os subagentes e repete cenários que a suíte já cobre. Que mudança ajuda?',
      certa: { texto: 'Fornecer os arquivos de teste existentes no contexto da geração.', porque: 'O modelo evita duplicar.' },
      erradas: [
        { texto: 'Aumentar --max-turns para que a geração produza mais casos de teste.', porque: 'Gera mais, inclusive repetidos.' },
        { texto: 'Trocar --output-format para json mantendo o mesmo contexto de entrada.', porque: 'Muda o formato, não o conteúdo.' },
        { texto: 'Pedir apenas que os testes sejam criativos e diferentes dos comuns.', porque: 'Sem saber o que existe.' }
      ]
    },
    {
      id: 'x-c3-21',
      ts: '4.1',
      enunciado: 'No sistema de pesquisa multiagente, o verificador de afirmações marca como "sem suporte" paráfrases corretas. Qual instrução melhora a precisão?',
      certa: { texto: 'Marcar só quando o trecho citado contradiz ou não sustenta o número ou fato.', porque: 'Critério concreto e verificável.' },
      erradas: [
        { texto: 'Marcar apenas quando o modelo estiver muito seguro de que há um problema.', porque: 'Vago.' },
        { texto: 'Marcar qualquer diferença de palavras entre afirmação e trecho original.', porque: 'Aumenta falsos positivos.' },
        { texto: 'Marcar menos, sendo tolerante com o que os outros subagentes escreveram.', porque: 'Sem critério.' }
      ]
    },
    {
      id: 'x-c3-22',
      ts: '4.2',
      enunciado: 'No sistema de pesquisa multiagente, a extração falha em artigos que citam em nota de rodapé, em vez de lista de referências, e deixa o campo vazio. O que fazer?',
      certa: { texto: 'Incluir exemplos de extração correta nas duas estruturas de citação.', porque: 'Ensina a lidar com a variação.' },
      erradas: [
        { texto: 'Tornar o campo obrigatório para que nunca mais volte sem preenchimento.', porque: 'Convida à invenção.' },
        { texto: 'Descartar os artigos com notas de rodapé para manter a taxa de sucesso.', porque: 'Perde fontes válidas.' },
        { texto: 'Repetir no prompt que todas as citações são importantes para o relatório.', porque: 'Não mostra como achá-las.' }
      ]
    },
    {
      id: 'x-c3-23',
      ts: '4.3',
      enunciado: 'No sistema de pesquisa multiagente, as fontes podem ser artigo, relatório, norma ou algo ainda não previsto. Como definir o campo de tipo no esquema?',
      certa: { texto: 'Enum com as categorias, a opção "other" e um campo de detalhe textual.', porque: 'Extensível sem perder consistência.' },
      erradas: [
        { texto: 'Enum fechado com três categorias, forçando cada fonte a caber em uma delas.', porque: 'Classifica errado o imprevisto.' },
        { texto: 'Texto livre sem restrição, para aceitar qualquer rótulo que o modelo criar.', porque: 'Rótulos inconsistentes.' },
        { texto: 'Campo booleano indicando apenas se a fonte é ou não um artigo científico.', porque: 'Perde informação.' }
      ]
    },
    {
      id: 'x-c3-24',
      ts: '4.4',
      enunciado: 'No sistema de pesquisa multiagente, o esquema pede o tamanho da amostra, mas o documento apenas remete a um anexo que não foi enviado. O que fazer?',
      certa: { texto: 'Registrar o campo como ausente e sinalizar que o anexo é necessário.', porque: 'Retry não cria informação.' },
      erradas: [
        { texto: 'Repetir a extração com o erro de validação até surgir algum número.', porque: 'Induz fabricação.' },
        { texto: 'Estimar o valor a partir de estudos parecidos presentes na pesquisa.', porque: 'Inventa dado.' },
        { texto: 'Preencher com zero para que o registro passe na validação do esquema.', porque: 'Dado falso.' }
      ]
    },
    {
      id: 'x-c3-25',
      ts: '4.5',
      enunciado: 'No sistema de pesquisa multiagente, cada noite 3.000 documentos são resumidos e alguns falham por exceder o contexto. Como tratar o lote?',
      certa: { texto: 'Reenviar só os falhos, pelo custom_id, dividindo os documentos grandes.', porque: 'Evita reprocessar o que deu certo.' },
      erradas: [
        { texto: 'Reenviar o lote inteiro sem mudanças na noite seguinte para completar.', porque: 'Repete custo e falha.' },
        { texto: 'Abandonar o processamento em lote e usar chamadas síncronas para tudo.', porque: 'Não resolve o tamanho.' },
        { texto: 'Cortar o final de todos os documentos para que nenhum passe do limite.', porque: 'Perde conteúdo dos que cabiam.' }
      ]
    },
    {
      id: 'x-c3-26',
      ts: '4.6',
      enunciado: 'No sistema de pesquisa multiagente, o redator relê o próprio relatório na mesma sessão e não percebe afirmações que as fontes não sustentam. Qual mudança na revisão é mais eficaz?',
      certa: { texto: 'Uma instância independente conferir o texto contra as fontes.', porque: 'Sem o raciocínio de quem redigiu, há menos tendência a confirmá-lo.' },
      erradas: [
        { texto: 'Pedir ao redator três releituras seguidas na mesma sessão.', porque: 'Mantém o mesmo contexto e o mesmo viés.' },
        { texto: 'Pedir ao redator uma nota de confiança para cada afirmação.', porque: 'Autoavaliação não confronta o texto com as fontes.' },
        { texto: 'Ampliar o raciocínio estendido do redator ao reler o texto.', porque: 'Pensar mais no mesmo contexto não traz olhar novo.' }
      ]
    },
    {
      id: 'x-c3-27',
      ts: '5.1',
      enunciado: 'No sistema de pesquisa multiagente, a síntese ignora achados que ficam no meio de um agregado muito longo. Que organização ajuda?',
      certa: { texto: 'Colocar um resumo dos pontos-chave no início e usar seções com títulos.', porque: 'Mitiga efeitos de posição.' },
      erradas: [
        { texto: 'Juntar tudo em um parágrafo único para o modelo ler sem interrupções.', porque: 'Piora a localização.' },
        { texto: 'Enviar os achados em ordem aleatória a cada nova tentativa de síntese.', porque: 'Perdas aleatórias continuam.' },
        { texto: 'Repetir todo o agregado duas vezes dentro do mesmo prompt de síntese.', porque: 'Dobra o contexto.' }
      ]
    },
    {
      id: 'x-c3-28',
      ts: '5.2',
      enunciado: 'No sistema de pesquisa multiagente, o pedido "avalie o impacto da norma" admite duas normas de mesmo apelido. O que o coordenador deve fazer?',
      certa: { texto: 'Pedir ao solicitante que indique qual norma antes de delegar a pesquisa.', porque: 'Ambiguidade se resolve perguntando.' },
      erradas: [
        { texto: 'Escolher a mais citada na web e seguir a pesquisa sem mencionar a outra.', porque: 'Heurística pode errar o alvo.' },
        { texto: 'Pesquisar a primeira que aparecer e corrigir depois se houver reclamação.', porque: 'Desperdício provável.' },
        { texto: 'Escalar a um humano da equipe toda pesquisa que citar alguma norma.', porque: 'Desproporcional.' }
      ]
    },
    {
      id: 'x-c3-29',
      ts: '5.3',
      enunciado: 'No sistema de pesquisa multiagente, um subagente teve um timeout, repetiu a consulta com espera e obteve a resposta completa. O que deve chegar ao coordenador?',
      certa: { texto: 'O resultado normal, pois a falha transitória foi resolvida no próprio subagente.', porque: 'Recuperação local evita ruído; só o não resolvido sobe.' },
      erradas: [
        { texto: 'Um erro, para o coordenador decidir se a consulta deve ser refeita por outro.', porque: 'A consulta já foi concluída com sucesso.' },
        { texto: 'Um resultado parcial marcado como lacuna de cobertura no relatório final.', porque: 'Não há lacuna.' },
        { texto: 'Um pedido de aprovação para usar os dados obtidos depois de uma repetição.', porque: 'Repetição bem-sucedida não exige aprovação.' }
      ]
    },
    {
      id: 'x-c3-30',
      ts: '5.4',
      enunciado: 'No sistema de pesquisa multiagente, a coleta de horas pode cair no meio. Como permitir retomada sem refazer tudo?',
      certa: { texto: 'Cada agente gravar seu estado e o coordenador ler um manifesto ao voltar.', porque: 'Recuperação estruturada.' },
      erradas: [
        { texto: 'Manter todo o estado somente no contexto do coordenador durante a execução.', porque: 'Perde-se na queda.' },
        { texto: 'Pedir ao modelo que se lembre do ponto em que parou quando for reiniciado.', porque: 'Não há lembrança.' },
        { texto: 'Reiniciar do começo sempre, para garantir que nada fique desatualizado.', porque: 'Custo desnecessário.' }
      ]
    },
    {
      id: 'x-c3-31',
      ts: '5.5',
      enunciado: 'No sistema de pesquisa multiagente, as extrações de alta confiança nunca são revistas e surgiu um novo tipo de documento. Como detectar erros novos?',
      certa: { texto: 'Revisar amostras estratificadas também entre as de alta confiança.', porque: 'Mede erro e descobre padrões.' },
      erradas: [
        { texto: 'Revisar somente as de baixa confiança, onde os erros devem se concentrar.', porque: 'Cego para erro confiante.' },
        { texto: 'Elevar o limiar de confiança e considerar o restante como sempre correto.', porque: 'Sem medição.' },
        { texto: 'Pedir ao modelo que confirme as próprias extrações antes de liberá-las.', porque: 'Autoconfirmação não mede.' }
      ]
    },
    {
      id: 'x-c3-32',
      ts: '5.6',
      enunciado: 'No sistema de pesquisa multiagente, duas fontes confiáveis dão 12% e 19% para o mesmo indicador, medidos em anos diferentes. Como relatar?',
      certa: { texto: 'Apresentar os dois com fonte e ano, apontando que medem períodos distintos.', porque: 'Preserva proveniência e tempo.' },
      erradas: [
        { texto: 'Apresentar a média dos dois valores para evitar confundir o leitor final.', porque: 'Cria número que ninguém mediu.' },
        { texto: 'Escolher o valor mais recente e omitir o outro do relatório entregue.', porque: 'Apaga informação relevante.' },
        { texto: 'Declarar as fontes contraditórias e retirar o indicador do relatório.', porque: 'Diferença temporal não é contradição.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
