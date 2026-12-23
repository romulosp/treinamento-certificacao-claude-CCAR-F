(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m1-6', [
    {
      id: 'q-1.6-01',
      ts: '1.6',
      enunciado: 'Toda semana um agente gera notas de release: coletar commits, classificar, redigir e conferir links. Os passos não mudam. Qual desenho é indicado?',
      certa: { texto: 'Cadeia fixa de prompts, com verificação programática entre as etapas.', porque: 'Previsível, barata de depurar.' },
      erradas: [
        { texto: 'Coordenador que decide a cada execução quais etapas inventar para a tarefa.', porque: 'Adaptação sem necessidade adiciona variação e custo.' },
        { texto: 'Uma única chamada que faça as quatro etapas sem nenhuma verificação no meio.', porque: 'Perde os pontos de controle e tende a errar mais.' },
        { texto: 'Quatro agentes em paralelo, um para cada etapa, iniciados ao mesmo tempo.', porque: 'As etapas dependem das anteriores.' }
      ]
    },
    {
      id: 'q-1.6-02',
      ts: '1.6',
      enunciado: 'Um agente investiga lentidão intermitente de causa desconhecida com um roteiro fixo de cinco passos e frequentemente termina sem pista. O que mudar?',
      certa: { texto: 'Permitir que o plano gere subtarefas conforme os achados de cada etapa.', porque: 'Investigação aberta pede decomposição adaptativa.' },
      erradas: [
        { texto: 'Acrescentar outros cinco passos fixos para cobrir mais causas possíveis.', porque: 'Continua sem seguir a evidência.' },
        { texto: 'Repetir o mesmo roteiro três vezes e escolher o resultado mais frequente.', porque: 'Repete o mesmo ponto cego.' },
        { texto: 'Executar os cinco passos em paralelo para reduzir a duração da análise.', porque: 'Mais rápido, mas igualmente limitado.' }
      ]
    },
    {
      id: 'q-1.6-03',
      ts: '1.6',
      enunciado: 'Uma auditoria analisa cada serviço em um passe local e depois cruza dependências. O que os passes locais devem entregar ao passe de integração?',
      certa: { texto: 'Resumo estruturado com interfaces, dependências e achados de cada serviço.', porque: 'Dá o necessário para cruzar sem recarregar tudo.' },
      erradas: [
        { texto: 'Todo o raciocínio e todos os arquivos lidos durante cada análise local.', porque: 'Reintroduz a diluição que a divisão evitava.' },
        { texto: 'Somente um selo de aprovado ou reprovado para cada serviço analisado.', porque: 'Não permite cruzar contratos nem dependências.' },
        { texto: 'Um texto livre, no formato que cada passe considerar mais conveniente.', porque: 'Formatos diferentes dificultam a comparação.' }
      ]
    },
    {
      id: 'q-1.6-04',
      ts: '1.6',
      enunciado: 'O pedido é "adicione testes a este sistema legado sem cobertura". Qual é o melhor primeiro movimento?',
      certa: { texto: 'Mapear a estrutura e identificar áreas de maior impacto antes de priorizar.', porque: 'Base para um plano que se adapta.' },
      erradas: [
        { texto: 'Gerar testes arquivo por arquivo em ordem alfabética até esgotar o projeto.', porque: 'Esforço sem prioridade.' },
        { texto: 'Escrever um plano detalhado de todos os testes antes de ler qualquer código.', porque: 'Planeja sem informação.' },
        { texto: 'Pedir um teste de ponta a ponta único que percorra todas as funcionalidades.', porque: 'Frágil e pouco diagnóstico.' }
      ]
    },
    {
      id: 'q-1.6-05',
      ts: '1.6',
      enunciado: 'Durante a execução do plano de testes, descobre-se que um módulo prioritário depende de outro não mapeado. O que o agente deve fazer?',
      certa: { texto: 'Revisar o plano, incorporando a dependência e reordenando as prioridades.', porque: 'Plano adaptativo.' },
      erradas: [
        { texto: 'Seguir o plano original e anotar a dependência para uma etapa após o fim.', porque: 'Os testes prioritários ficariam mal fundamentados.' },
        { texto: 'Abandonar a tarefa, pois o mapeamento inicial mostrou estar incompleto.', porque: 'Incompletude é esperada.' },
        { texto: 'Criar um novo agente que repita o mapeamento inteiro desde o começo.', porque: 'Retrabalho desnecessário.' }
      ]
    },
    {
      id: 'q-1.6-06',
      ts: '1.6',
      enunciado: 'Qual é o principal preço pago ao adotar prompt chaining?',
      certa: { texto: 'Maior latência total, em troca de etapas mais simples e verificáveis.', porque: 'Tradeoff declarado do padrão.' },
      erradas: [
        { texto: 'Impossibilidade de usar ferramentas em qualquer uma das etapas da cadeia.', porque: 'Etapas podem usar ferramentas.' },
        { texto: 'Perda obrigatória de contexto, pois uma etapa não pode receber a anterior.', porque: 'A saída alimenta a seguinte.' },
        { texto: 'Dependência de vários modelos diferentes, um para cada etapa da sequência.', porque: 'Pode ser o mesmo modelo.' }
      ]
    },
    {
      id: 'q-1.6-07',
      ts: '1.6',
      enunciado: 'Uma tarefa é converter uma única mensagem de erro em um texto amigável. Que arquitetura usar?',
      certa: { texto: 'Uma chamada simples com instruções claras, sem cadeia nem subagentes.', porque: 'Complexidade sem ganho é custo.' },
      erradas: [
        { texto: 'Cadeia de análise, rascunho, crítica, revisão e aprovação em sequência.', porque: 'Desproporcional.' },
        { texto: 'Coordenador com três subagentes especializados em escrita de mensagens.', porque: 'Desproporcional.' },
        { texto: 'Plano adaptativo que investigue o código antes de cada nova mensagem gerada.', porque: 'Não há investigação a fazer.' }
      ]
    },
    {
      id: 'q-1.6-08',
      ts: '1.6',
      enunciado: 'Entre etapas de uma cadeia de extração e resumo, para que serve uma verificação programática?',
      certa: { texto: 'Barrar uma saída inválida antes que ela contamine as etapas seguintes.', porque: 'É o gate do padrão.' },
      erradas: [
        { texto: 'Permitir que o modelo escolha livremente a ordem das etapas da cadeia.', porque: 'A ordem é fixa.' },
        { texto: 'Reduzir o número de chamadas feitas ao modelo em cada execução completa.', porque: 'Não reduz chamadas.' },
        { texto: 'Substituir a necessidade de definir o formato de saída de cada etapa.', porque: 'Pelo contrário, usa o formato definido.' }
      ]
    },
    {
      id: 'q-1.6-09',
      ts: '1.6',
      enunciado: 'Em uma revisão em passes, o que o passe de integração deve examinar?',
      certa: { texto: 'Contratos e fluxo de dados que atravessam arquivos, com base nos achados locais.', porque: 'Foco no que o passe local não vê.' },
      erradas: [
        { texto: 'Novamente cada linha de cada arquivo, repetindo todo o passe local já feito.', porque: 'Traz de volta a diluição.' },
        { texto: 'Apenas o estilo de nomes e a formatação usada nos arquivos modificados.', porque: 'Não trata integração.' },
        { texto: 'Somente o maior arquivo, por concentrar a maior parte das mudanças feitas.', porque: 'Ignora interações.' }
      ]
    },
    {
      id: 'q-1.6-10',
      ts: '1.6',
      enunciado: 'Que sinal indica que uma decomposição fixa deixou de ser adequada?',
      certa: { texto: 'Os passos úteis passam a depender do que se descobre em cada execução.', porque: 'Previsibilidade é a premissa da cadeia.' },
      erradas: [
        { texto: 'A cadeia leva mais de um minuto para completar todas as suas etapas.', porque: 'Duração não define o padrão.' },
        { texto: 'Uma das etapas passou a exigir um formato de saída em JSON estruturado.', porque: 'Cadeias convivem com JSON.' },
        { texto: 'A equipe decidiu trocar o modelo usado em todas as etapas da cadeia.', porque: 'Não altera a natureza da tarefa.' }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
