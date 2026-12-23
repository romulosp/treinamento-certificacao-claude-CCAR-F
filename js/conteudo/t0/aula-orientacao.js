(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'orientacao', trilha: 't0', tipo: 'orientacao',
    titulo: 'Comece aqui: o exame, o curso e o glossário',
    resumo: 'O que o Claude Certified Architect - Foundations (CCAR-F) mede, como funciona a prova e como estudar neste curso não oficial.',
    cenas: [
      { titulo: 'O que este exame mede', paragrafos: [
        'O CCAR-F avalia julgamento de arquitetura: escolher entre alternativas plausíveis ao construir soluções com a Claude API, o Claude Agent SDK, o Claude Code e o Model Context Protocol (MCP). Saber o nome de um parâmetro ajuda, mas o que decide a questão é o tradeoff: garantia contra flexibilidade, custo contra latência, simplicidade contra cobertura.',
        'Os cinco domínios e seus pesos aproximados: Agentic Architecture & Orchestration 27%, Tool Design & MCP Integration 18%, Claude Code Configuration & Workflows 20%, Prompt Engineering & Structured Output 20%, Context Management & Reliability 15%.',
        'O perfil esperado é um solution architect com cerca de 6 meses ou mais de prática. Este curso é preparatório e não oficial: as questões são originais e não reproduzem a prova.'
      ] },
      { titulo: 'Formato da prova', paragrafos: [
        'São 60 questões de múltipla escolha baseadas em cenários, em 120 minutos, o que dá 2 minutos por questão. Cada prova apresenta 4 cenários sorteados de um conjunto de 6.',
        'Os seis cenários: Customer Support Resolution Agent; Code Generation with Claude Code; Multi-Agent Research System; Developer Productivity with Claude; Claude Code for Continuous Integration; Structured Data Extraction. Como o sorteio é desconhecido, prepare os seis.',
        'A aplicação é supervisionada (proctored), online ou em centro de testes, pela Pearson VUE, com documento oficial com foto. A taxa informada no guia é de 125 dólares, sujeita a descontos de parceiro e a mudanças.'
      ] },
      { titulo: 'Nota, resultado, validade e nova tentativa', paragrafos: [
        'A nota é escalada de 100 a 1.000 e o corte oficial é 720. O relatório traz aprovado ou reprovado, a nota escalada e o percentual por domínio, que serve de diagnóstico e não decide a aprovação.',
        'A Anthropic não publica a conversão de acertos para a escala. Portanto 720 não significa 72% de acertos, e qualquer conta desse tipo é aproximação.',
        'A credencial vale 12 meses. A renovação em dia é feita por uma avaliação gratuita e não supervisionada no Anthropic Partner Academy; se vencer, é preciso refazer o exame completo e pagar a taxa.',
        'Em caso de reprovação há espera de 14 dias após a primeira tentativa, 30 após a segunda e 90 após a terceira, com no máximo 4 tentativas em 12 meses corridos. A taxa é cobrada a cada tentativa.'
      ] },
      { titulo: 'Como se inscrever', paragrafos: [
        'A inscrição é restrita a organizações da Claude Partner Network: você usa o e-mail corporativo de uma empresa parceira (e-mail pessoal não serve), entra no Anthropic Partner Academy, registra-se no exame e segue para a Pearson VUE para agendar.',
        'O nome do cadastro precisa ser igual ao do documento apresentado. Confira antes de agendar, porque a troca de nome é limitada.',
        'Considere o exame disponível em inglês e japonês, sem português. Por isso este curso mantém os termos técnicos em inglês. Idiomas e regras de inscrição mudam: confirme no FAQ oficial de certificações (anthropic-partners.skilljar.com/page/faq-certifications) antes de pagar.'
      ] },
      { titulo: 'Como estudar com este curso', paragrafos: [
        'Siga as trilhas na ordem: T1 (prompt e saída estruturada), T2 (ferramentas e MCP), T3 (arquitetura agêntica), T4 (contexto e confiabilidade), T5 (Claude Code) e T6 (os seis cenários). A ordem vai do alicerce para a composição.',
        'Em cada módulo: leia as cenas, revise as armadilhas e os cartões, faça o teste de 5 questões. Ao fim de cada trilha há um simulado de 20 questões; depois da T3, um cumulativo de 30. A prova final tem 60 questões, 120 minutos e 4 cenários, e abre quando os simulados estiverem aprovados.',
        'Errou? O caderno de erros traz a questão de volta em 1, 3 e 7 dias. Leia a justificativa de todas as alternativas, inclusive quando acertar. O progresso fica só no navegador: exporte um backup de vez em quando.'
      ] },
      { titulo: 'A régua deste curso: 792', paragrafos: [
        'Para aprovar aqui exige-se 792 em 1.000, ou seja, 720 mais 10%. Na prática: 4 de 5 no teste, 16 de 20 no simulado, 24 de 30 no cumulativo e 48 de 60 na prova final.',
        'A conta usa proporção direta entre acertos e nota. É uma aproximação nossa, não a fórmula da Anthropic: serve de margem de segurança, não de garantia de aprovação.'
      ] },
      { titulo: 'Glossário: agentes e orquestração', paragrafos: [
        'agentic loop: ciclo de agente (modelo pede ferramenta, código executa, resultado volta). stop_reason: motivo de parada da resposta. tool use: uso de ferramenta. coordinator: coordenador. subagent: subagente. hook: gancho determinístico no ciclo de vida. handoff: passagem de bastão, em geral para um humano.',
        'escalation: escalonamento. session: sessão. resume: retomar. fork: ramificar. prompt chaining: encadeamento de prompts. task decomposition: decomposição de tarefa. guardrail: barreira de proteção.'
      ] },
      { titulo: 'Glossário: ferramentas, saída e contexto', paragrafos: [
        'tool description: descrição da ferramenta. tool_choice: controle de escolha de ferramenta. structured output: saída estruturada. JSON schema: esquema que define o formato. few-shot: poucos exemplos no prompt. false positive: falso positivo. batch: processamento em lote. retry: nova tentativa.',
        'context window: janela de contexto. progressive summarization: resumo progressivo. scratchpad: arquivo de rascunho e memória de trabalho. provenance: proveniência, a origem de cada afirmação. confidence calibration: calibração de confiança. human-in-the-loop: humano no circuito. plan mode: modo de planejamento. path-specific rules: regras por caminho de arquivo.'
      ] }
    ],
    armadilhas: [
      'Ler 720 como 72% de acertos: a nota é escalada e a conversão não é publicada.',
      'Estudar só os cenários do seu dia a dia: 4 dos 6 são sorteados.',
      'Decorar nomes de parâmetros sem entender quando cada opção é a errada.',
      'Deixar a inscrição para a véspera sem ter e-mail corporativo de parceiro e nome conferido.'
    ],
    cartoes: [
      { pergunta: 'Quantas questões, quanto tempo e quantos cenários?', resposta: '60 questões, 120 minutos, 4 cenários sorteados de 6.' },
      { pergunta: 'Qual o corte oficial e a validade?', resposta: '720 na escala de 100 a 1.000; a credencial vale 12 meses.' },
      { pergunta: 'Quais as esperas para refazer o exame?', resposta: '14, 30 e 90 dias; no máximo 4 tentativas em 12 meses.' },
      { pergunta: 'Qual a régua deste curso?', resposta: '792 (720 mais 10%), por proporção direta de acertos: uma aproximação.' },
      { pergunta: 'O que é stop_reason?', resposta: 'O campo da resposta que informa por que o modelo parou; no loop, decide se há ferramenta a executar.' },
      { pergunta: 'O que é provenance?', resposta: 'A ligação entre cada afirmação e sua fonte.' },
      { pergunta: 'O que é scratchpad?', resposta: 'Arquivo onde o agente registra descobertas para não depender só do contexto.' },
      { pergunta: 'O que é handoff?', resposta: 'A passagem estruturada do caso para outro agente ou para um humano.' }
    ],
    fontes: [
      { titulo: 'Claude Certification Program (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/anthropic.html', consultadoEm: '2026-12-21' },
      { titulo: 'Four role-based Claude certifications (blog)', url: 'https://claude.com/blog/four-role-based-claude-certifications', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
