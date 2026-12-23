(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m5-4', [
    {
      "id": "q-5.4-01",
      "ts": "5.4",
      "enunciado": "Depois de duas horas explorando um monólito, o Claude descreve \"o repositório padrão deste tipo de sistema\" em vez da classe que havia analisado. O que isso indica e o que fazer?",
      "certa": {
        "texto": "Contexto degradado: registrar achados em arquivo, compactar e reler as notas",
        "porque": "Os fatos concretos voltam a estar disponíveis de forma confiável."
      },
      "erradas": [
        {
          "texto": "O modelo não domina a linguagem: reescrever o módulo antes de analisar",
          "porque": "Ele já havia analisado a classe corretamente."
        },
        {
          "texto": "Falta de permissão de leitura: liberar mais ferramentas",
          "porque": "Nada indica bloqueio de leitura."
        },
        {
          "texto": "Alucinação aleatória: repetir a mesma pergunta até acertar",
          "porque": "Não recupera o que se perdeu do contexto."
        }
      ]
    },
    {
      "id": "q-5.4-02",
      "ts": "5.4",
      "enunciado": "Você precisa saber todos os pontos que publicam na fila de faturamento em um repositório grande, sem encher a sessão de resultados de busca. Qual abordagem?",
      "certa": {
        "texto": "Delegar a um subagente e receber de volta um resumo com os locais",
        "porque": "A saída verbosa fica no contexto isolado."
      },
      "erradas": [
        {
          "texto": "Ler todos os arquivos do diretório de serviços na sessão principal",
          "porque": "Consome o contexto com conteúdo irrelevante."
        },
        {
          "texto": "Rodar /clear antes de cada busca na sessão principal",
          "porque": "Apaga também as decisões já tomadas."
        },
        {
          "texto": "Perguntar ao modelo quais arquivos costumam publicar em filas",
          "porque": "Responde por padrão, não pelo seu código."
        }
      ]
    },
    {
      "id": "q-5.4-03",
      "ts": "5.4",
      "enunciado": "A fase 1 mostrou que há dois módulos de autenticação, um deles morto. Os subagentes da fase 2 gastam turnos no módulo morto. O que faltou?",
      "certa": {
        "texto": "Incluir o resumo da fase 1 no prompt inicial dos subagentes",
        "porque": "Eles não herdam o histórico do coordenador."
      },
      "erradas": [
        {
          "texto": "Dar aos subagentes um limite maior de turnos",
          "porque": "Continuariam explorando o lugar errado."
        },
        {
          "texto": "Rodar a fase 2 com um único subagente",
          "porque": "Não transmite o conhecimento."
        },
        {
          "texto": "Ativar /compact dentro de cada subagente antes de começar",
          "porque": "Não há o que compactar num contexto novo."
        }
      ]
    },
    {
      "id": "q-5.4-04",
      "ts": "5.4",
      "enunciado": "No meio de uma investigação, o contexto está cheio de listagens de arquivos, mas a linha de raciocínio atual vale a pena manter. Qual comando usar?",
      "certa": {
        "texto": "/compact, indicando o que preservar",
        "porque": "Reduz o volume e mantém o fio do trabalho."
      },
      "erradas": [
        {
          "texto": "/clear, para recomeçar do zero",
          "porque": "Descarta também o raciocínio que se quer manter."
        },
        {
          "texto": "/memory, para abrir as instruções",
          "porque": "Abre arquivos de instrução; não reduz o histórico."
        },
        {
          "texto": "/init, para gerar um CLAUDE.md",
          "porque": "Gera CLAUDE.md; não trata o contexto da sessão."
        }
      ]
    },
    {
      "id": "q-5.4-05",
      "ts": "5.4",
      "enunciado": "Um orquestrador de análise roda por horas e às vezes o processo cai. Retomar do zero é caro. Qual desenho resolve?",
      "certa": {
        "texto": "Cada agente grava seu estado e o coordenador lê um manifesto ao reiniciar",
        "porque": "O progresso é reconstruído e injetado onde necessário."
      },
      "erradas": [
        {
          "texto": "Guardar o progresso apenas no histórico do coordenador",
          "porque": "É o que se perde na queda."
        },
        {
          "texto": "Aumentar a janela de contexto do coordenador para que a execução inteira caiba no histórico",
          "porque": "Janela não sobrevive a processo morto."
        },
        {
          "texto": "Pedir aos agentes que respondam mais rápido",
          "porque": "Não cria nenhum estado recuperável."
        }
      ]
    },
    {
      "id": "q-5.4-06",
      "ts": "5.4",
      "enunciado": "Uma exploração terá várias sessões ao longo da semana. Onde registrar os fatos descobertos para que cada sessão os aproveite?",
      "certa": {
        "texto": "Em um arquivo de notas com locais, decisões e pendências",
        "porque": "Persiste fora do contexto e pode ser lido quando preciso."
      },
      "erradas": [
        {
          "texto": "Em uma mensagem longa que você recola de memória a cada sessão",
          "porque": "Frágil e sujeita a erro humano."
        },
        {
          "texto": "Somente no histórico de uma sessão que nunca é encerrada",
          "porque": "Cresce e degrada, além de ser compactado."
        },
        {
          "texto": "No nome da sessão salva",
          "porque": "Não comporta os fatos."
        }
      ]
    },
    {
      "id": "q-5.4-07",
      "ts": "5.4",
      "enunciado": "Após /compact, uma convenção que estava só em uma regra com paths parece ter sumido da conversa. Qual explicação é correta?",
      "certa": {
        "texto": "A regra com paths volta a carregar quando um arquivo correspondente é tocado",
        "porque": "Regras condicionais são recarregadas sob demanda."
      },
      "erradas": [
        {
          "texto": "A compaction apaga o arquivo da regra do disco",
          "porque": "Arquivos não são removidos."
        },
        {
          "texto": "Regras com paths só valem na primeira hora de sessão",
          "porque": "Não existe essa validade."
        },
        {
          "texto": "Regras com paths só são lidas no início, então é preciso abrir uma sessão nova para recuperá-las",
          "porque": "O recarregamento é automático ao tocar o arquivo."
        }
      ]
    },
    {
      "id": "q-5.4-08",
      "ts": "5.4",
      "enunciado": "Qual tarefa mais justifica criar um subagente em vez de fazer na conversa principal?",
      "certa": {
        "texto": "Rastrear todas as dependências do fluxo de reembolso em 300 arquivos",
        "porque": "Gera muita saída e o resumo basta para coordenar."
      },
      "erradas": [
        {
          "texto": "Renomear uma variável local em uma única função que já está aberta na conversa principal",
          "porque": "Delegar custa mais que fazer."
        },
        {
          "texto": "Responder qual é o nome do branch atual",
          "porque": "Uma única consulta trivial."
        },
        {
          "texto": "Decidir com o usuário entre duas opções de arquitetura",
          "porque": "A decisão precisa do contexto da conversa."
        }
      ]
    },
    {
      "id": "q-5.4-09",
      "ts": "5.4",
      "enunciado": "Um agente mantém notas, mas responde perguntas de acompanhamento sem consultá-las e erra. O que ajustar?",
      "certa": {
        "texto": "Instruir a ler as notas antes de responder sobre pontos já investigados",
        "porque": "As notas só combatem a degradação se forem usadas."
      },
      "erradas": [
        {
          "texto": "Parar de gravar notas, já que não ajudaram",
          "porque": "O problema é o uso, não a gravação."
        },
        {
          "texto": "Passar a gravar nas notas a transcrição completa da sessão, para nada ficar de fora",
          "porque": "Recria o volume que se queria evitar."
        },
        {
          "texto": "Compactar depois de cada resposta",
          "porque": "Aumenta a perda de detalhes."
        }
      ]
    },
    {
      "id": "q-5.4-10",
      "ts": "5.4",
      "enunciado": "Qual afirmação sobre o subagente Explore está correta?",
      "certa": {
        "texto": "É somente leitura e devolve à conversa principal o que encontrou",
        "porque": "Serve para descoberta verbosa com contexto isolado."
      },
      "erradas": [
        {
          "texto": "Edita os arquivos que encontra para poupar turnos do agente principal",
          "porque": "Ele não tem ferramentas de edição."
        },
        {
          "texto": "Compartilha a janela de contexto da conversa principal",
          "porque": "Tem janela própria."
        },
        {
          "texto": "Exige um arquivo .claude/agents/explore.md criado pelo time",
          "porque": "É um subagente embutido."
        }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
