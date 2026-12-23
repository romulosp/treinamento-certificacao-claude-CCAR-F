(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
  "id": "m3-4",
  "trilha": "t5",
  "tipo": "estudo",
  "taskStatement": "3.4",
  "titulo": "Plan mode ou execução direta",
  "resumo": "Quando vale investigar e desenhar antes de tocar no código e quando isso é só atraso.",
  "cenas": [
    {
      "titulo": "O que o plan mode faz",
      "paragrafos": [
        "Em plan mode o Claude lê, busca e propõe um plano sem editar os fontes até você aprovar. É o lugar de descobrir dependências e comparar abordagens quando errar custaria retrabalho.",
        "Entra-se com Shift+Tab, prefixando o pedido com /plan ou iniciando com a flag."
      ],
      "codigo": {
        "linguagem": "bash",
        "texto": "claude --permission-mode plan"
      }
    },
    {
      "titulo": "Sinais de que pede plano",
      "paragrafos": [
        "Mudança em muitos arquivos, várias abordagens válidas, decisão de arquitetura: separar um serviço, migrar uma biblioteca usada em dezenas de arquivos, escolher entre fila e webhook com impactos de infraestrutura diferentes.",
        "Se a complexidade já está no enunciado, não espere \"aparecer algo difícil\" para planejar."
      ]
    },
    {
      "titulo": "Sinais de execução direta",
      "paragrafos": [
        "Escopo claro e conhecido: corrigir um bug com stack trace apontando a linha, adicionar uma validação de data, ajustar uma mensagem. Planejar isso gasta tempo e não muda o resultado.",
        "Um critério prático: se você consegue descrever o diff em uma frase, execute."
      ]
    },
    {
      "titulo": "Explore para a descoberta",
      "paragrafos": [
        "A fase de descoberta gera muita leitura. O subagente Explore, somente leitura, faz a varredura no contexto dele e devolve um resumo, preservando a janela para as fases seguintes."
      ]
    },
    {
      "titulo": "Planejar e depois executar",
      "paragrafos": [
        "O padrão mais usado combina os dois: plan mode para mapear e decidir, aprovação, e execução direta seguindo o plano, com testes como verificação a cada passo.",
        "Para mudanças grandes, peça o plano em etapas verificáveis e salve-o em arquivo, para sobreviver a um contexto novo."
      ],
      "codigo": {
        "linguagem": "text",
        "texto": "/plan migre o cliente HTTP antigo para o novo; liste arquivos, riscos e ordem\n(aprovar)\nExecute a etapa 1 e rode os testes antes de seguir."
      }
    },
    {
      "titulo": "O que de fato cria a necessidade de plano",
      "paragrafos": [
        "O sinal mais forte é haver decisão em aberto. Muitos arquivos com escolhas de desenho pedem plano. Muitos arquivos com uma mudança repetitiva, já conhecida, com um exemplo aplicado e testes cobrindo tudo, podem ser executados direto, apontando o exemplo.",
        "Exemplos de decisão: isolar os dados de vários clientes em uma mesma aplicação, o que se chama multi-tenancy, ou escolher entre webhook, em que o outro sistema avisa quando algo acontece, e polling, em que o seu sistema pergunta de tempos em tempos.",
        "Atalhos costumam sair caro. Um codemod, que é um script de reescrita automática de código, troca a sintaxe mas não entende diferenças de comportamento, e erros de compilação também não as mostram. Editar primeiro e descobrir depois, fazer todas as alternativas para comparar, ou repartir a mudança entre sessões paralelas que decidem cada uma por si gera retrabalho e incoerência.",
        "No extremo oposto, tarefa localizada dispensa entrevista, exploração ampla ou uma sessão só para planejar."
      ]
    },
    {
      "titulo": "Cuidando do contexto entre as fases",
      "paragrafos": [
        "O Explore serve para investigar e não edita arquivos. Delegue a ele a leitura volumosa. Pedir para esquecer o que já foi lido, dividir a mesma saída em várias mensagens, reler em outra ordem ou aumentar o limite de turnos não libera espaço. Uma skill com context: fork, que roda em subagente, também não transforma uma mudança simples em algo melhor.",
        "Aprovado o plano, saia do plan mode e execute, conferindo cada etapa. Continuar planejando, voltar a explorar tudo, descartar o plano ou começar outra sessão sem ele joga fora as decisões. O comando /clear apaga o histórico da conversa: use-o entre fases só depois de salvar o plano em arquivo, porque o arquivo sobrevive e a conversa não. Registrar uma meta no CLAUDE.md tampouco substitui escolher o desenho."
      ]
    }
  ],
  "cobertura": {
    "K1": [
      2
    ],
    "K2": [
      3
    ],
    "K3": [
      1
    ],
    "K4": [
      4
    ],
    "S1": [
      2
    ],
    "S2": [
      3
    ],
    "S3": [
      4
    ],
    "S4": [
      5
    ]
  },
  "armadilhas": [
    "Planejar uma correção de uma linha.",
    "Começar uma migração ampla em execução direta e só planejar quando quebrar.",
    "Fazer toda a descoberta na conversa principal até esgotar o contexto.",
    "Aprovar um plano sem ler e descobrir a premissa errada na metade."
  ],
  "cartoes": [
    {
      "pergunta": "Quando usar plan mode?",
      "resposta": "Mudanças amplas, várias abordagens, decisão arquitetural."
    },
    {
      "pergunta": "Quando executar direto?",
      "resposta": "Mudança pequena, clara e bem entendida."
    },
    {
      "pergunta": "Para que serve o Explore?",
      "resposta": "Isolar a descoberta verbosa e devolver um resumo."
    },
    {
      "pergunta": "Como combinar os dois?",
      "resposta": "Planejar, aprovar e executar o plano."
    }
  ],
  "naDocumentacaoAtual": "Sessões interativas hoje podem iniciar em auto mode; o plan mode continua disponível por Shift+Tab, /plan e --permission-mode plan. Em algumas versões /plan abre um painel lateral sem trocar o modo, e comandos de shell no planejamento ainda podem alterar arquivos.",
  "fontes": [
    {
      "titulo": "Claude Code Docs: Permission modes",
      "url": "https://code.claude.com/docs/en/permission-modes",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: Subagents",
      "url": "https://code.claude.com/docs/en/sub-agents",
      "consultadoEm": "2026-12-21"
    },
    {
      "titulo": "Claude Code Docs: Best practices",
      "url": "https://code.claude.com/docs/en/best-practices",
      "consultadoEm": "2026-12-21"
    }
  ]
});
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
