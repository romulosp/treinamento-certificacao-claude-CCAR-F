(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m1-2', [
    {
      id: 'q-1.2-01',
      ts: '1.2',
      enunciado: 'Um assistente de pesquisa envia toda pergunta por busca, análise, síntese e redação, mesmo quando o usuário só pede um fato de um documento anexado. Qual mudança é mais indicada?',
      certa: { texto: 'Fazer o coordenador avaliar o pedido e acionar somente os subagentes necessários.', porque: 'Seleção dinâmica corta latência e custo sem perder capacidade.' },
      erradas: [
        { texto: 'Trocar todos os subagentes por modelos menores, mantendo o mesmo pipeline fixo de etapas.', porque: 'Barateia cada etapa mas continua executando etapas inúteis.' },
        { texto: 'Executar as quatro etapas em paralelo para reduzir o tempo total de resposta.', porque: 'As etapas dependem umas das outras.' },
        { texto: 'Permitir que o subagente de busca decida sozinho quais colegas chamar depois.', porque: 'Retira o controle do coordenador e a observabilidade.' }
      ]
    },
    {
      id: 'q-1.2-02',
      ts: '1.2',
      enunciado: 'Três subagentes de pesquisa sobre segurança de contêineres voltaram com quase as mesmas fontes. O que o coordenador deve melhorar?',
      certa: { texto: 'Particionar o escopo, atribuindo subtemas ou tipos de fonte distintos a cada um.', porque: 'Fronteiras explícitas reduzem duplicação.' },
      erradas: [
        { texto: 'Aumentar para seis subagentes com o mesmo enunciado para obter mais variedade.', porque: 'Multiplica a redundância e o custo.' },
        { texto: 'Dar a cada subagente o histórico inteiro do coordenador para que se coordenem.', porque: 'Não define quem cobre o quê e infla o contexto.' },
        { texto: 'Remover duplicatas apenas na síntese, mantendo as delegações exatamente iguais.', porque: 'O desperdício já ocorreu antes da síntese.' }
      ]
    },
    {
      id: 'q-1.2-03',
      ts: '1.2',
      enunciado: 'A síntese de um estudo chegou sem nada sobre custos, embora o pedido incluísse custo e risco. Qual desenho trata isso de forma sistemática?',
      certa: { texto: 'Coordenador avalia lacunas, delega buscas dirigidas e pede nova síntese até cobrir.', porque: 'Refinamento iterativo com critério de cobertura.' },
      erradas: [
        { texto: 'Instruir a síntese a preencher os temas ausentes com o conhecimento geral que o modelo tem.', porque: 'Produz afirmações sem fonte em um relatório que deve ser citado.' },
        { texto: 'Rodar o pipeline inteiro duas vezes e concatenar os dois relatórios produzidos.', porque: 'Repete as mesmas omissões e duplica conteúdo.' },
        { texto: 'Pedir ao usuário que liste todas as fontes que deveriam ter sido consultadas.', porque: 'Transfere ao usuário o trabalho do sistema.' }
      ]
    },
    {
      id: 'q-1.2-04',
      ts: '1.2',
      enunciado: 'Um arquiteto propõe que subagentes enviem mensagens diretamente entre si para economizar uma ida ao coordenador. Qual é o principal custo dessa escolha?',
      certa: { texto: 'Perda de um ponto único para observar, tratar erros e controlar o fluxo de informação.', porque: 'É a razão do hub-and-spoke.' },
      erradas: [
        { texto: 'Impossibilidade técnica de um modelo ler texto produzido por outro modelo igual.', porque: 'Modelos leem saídas de outros sem problema.' },
        { texto: 'Aumento obrigatório do número de ferramentas disponíveis para o coordenador.', porque: 'Não decorre da comunicação direta.' },
        { texto: 'Fim do isolamento de arquivos entre os subagentes que rodam na mesma máquina.', porque: 'Isolamento de arquivos é outra questão.' }
      ]
    },
    {
      id: 'q-1.2-05',
      ts: '1.2',
      enunciado: 'Um subagente de análise responde "não sei a qual projeto você se refere", embora o coordenador tenha conversado longamente sobre ele. Por quê?',
      certa: { texto: 'Ele tem contexto isolado e não recebeu o nome nem os dados no prompt de delegação.', porque: 'O histórico do pai não é herdado.' },
      erradas: [
        { texto: 'A janela de contexto do coordenador estava cheia e acabou apagando o nome do projeto citado.', porque: 'O sintoma ocorre mesmo com contexto folgado.' },
        { texto: 'Subagentes só enxergam do pai as mensagens enviadas depois de criados.', porque: 'Não há essa visão parcial do histórico do pai.' },
        { texto: 'Faltou habilitar a memória compartilhada automática entre agentes da sessão.', porque: 'Essa herança automática não existe na delegação comum.' }
      ]
    },
    {
      id: 'q-1.2-06',
      ts: '1.2',
      enunciado: 'Para qual caso uma arquitetura com vários subagentes é a escolha menos justificável?',
      certa: { texto: 'Corrigir um erro de digitação em uma mensagem exibida por uma única tela.', porque: 'Tarefa trivial e sequencial não se beneficia de coordenação.' },
      erradas: [
        { texto: 'Comparar três fornecedores, cada um com documentação extensa e independente.', porque: 'Frentes independentes se beneficiam de paralelismo.' },
        { texto: 'Investigar um incidente lendo muitos logs que não precisam ficar no contexto.', porque: 'Isolar exploração ruidosa é um bom uso.' },
        { texto: 'Auditar módulos separados com especialistas de segurança e de desempenho.', porque: 'Especialização e paralelismo se aplicam.' }
      ]
    },
    {
      id: 'q-1.2-07',
      ts: '1.2',
      enunciado: 'Um coordenador dispara busca e análise ao mesmo tempo, e a análise volta dizendo que não recebeu fonte alguma. Que correção aplicar?',
      certa: { texto: 'Delegar a análise só depois da busca, passando os achados no prompt.', porque: 'Há dependência entre as tarefas e o contexto precisa ser entregue.' },
      erradas: [
        { texto: 'Manter o disparo simultâneo e pedir que a análise aguarde a busca.', porque: 'O subagente não vê a busca que roda em outro contexto.' },
        { texto: 'Aumentar o limite de turnos da análise para que as fontes apareçam.', porque: 'Mais turnos não entregam dados que não foram passados.' },
        { texto: 'Pedir à análise que use conhecimento próprio enquanto a busca roda.', porque: 'Produz análise sem base nas fontes pedidas.' }
      ]
    },
    {
      id: 'q-1.2-08',
      ts: '1.2',
      enunciado: 'Uma busca delegada falhou. Qual papel cabe ao coordenador no desenho hub-and-spoke?',
      certa: { texto: 'Decidir entre repetir, mudar de estratégia ou seguir com resultado parcial anotado.', porque: 'O tratamento consistente de erros fica no centro.' },
      erradas: [
        { texto: 'Pedir ao subagente de redação que descubra a falha ao montar o relatório final.', porque: 'Descoberta tardia e sem contexto do erro.' },
        { texto: 'Reiniciar a pesquisa do zero, refazendo também o que já tinha dado certo.', porque: 'Desperdiça resultados válidos.' },
        { texto: 'Passar a coordenação ao subagente de busca até o fim desta pesquisa.', porque: 'O centro perde o controle do fluxo.' }
      ]
    },
    {
      id: 'q-1.2-09',
      ts: '1.2',
      enunciado: 'Quais critérios o coordenador deve usar para decidir quantos subagentes abrir?',
      certa: { texto: 'A complexidade do pedido e o número de frentes realmente independentes nele.', porque: 'Delegação proporcional ao problema.' },
      erradas: [
        { texto: 'O número máximo permitido pela plataforma, para aproveitar toda a capacidade.', porque: 'Capacidade disponível não é necessidade.' },
        { texto: 'Um valor fixo igual para todos os pedidos, a fim de padronizar o custo médio.', porque: 'Desperdiça em casos simples e falta em complexos.' },
        { texto: 'A quantidade de ferramentas registradas no sistema, uma por subagente criado.', porque: 'Ferramentas não definem frentes de trabalho.' }
      ]
    },
    {
      id: 'q-1.2-10',
      ts: '1.2',
      enunciado: 'Em uma revisão de arquitetura, o que melhor descreve a função do coordenador?',
      certa: { texto: 'Decompor, delegar, agregar e julgar se o resultado atende ao objetivo pedido.', porque: 'Resume as quatro responsabilidades.' },
      erradas: [
        { texto: 'Executar ele mesmo cada busca e usar subagentes apenas para formatar o texto.', porque: 'Inverte os papéis e lota o contexto do coordenador.' },
        { texto: 'Repassar o pedido do usuário sem alteração a todos os subagentes existentes.', porque: 'Não há decomposição nem seleção.' },
        { texto: 'Guardar a memória compartilhada que os subagentes consultam quando quiserem.', porque: 'Subagentes não consultam a memória do pai.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
