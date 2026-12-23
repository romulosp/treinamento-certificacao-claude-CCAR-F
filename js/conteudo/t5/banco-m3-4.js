(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m3-4', [
    {
      "id": "q-3.4-01",
      "ts": "3.4",
      "enunciado": "É preciso trocar a biblioteca de ORM usada em cerca de 60 arquivos, com diferenças de transação entre as duas. Como começar?",
      "certa": {
        "texto": "Em plan mode, mapeando usos e riscos antes de editar",
        "porque": "Mudança ampla com decisões que afetam o desenho."
      },
      "erradas": [
        {
          "texto": "Gerando um codemod a partir da documentação da nova biblioteca",
          "porque": "Ignora como o seu código usa transações."
        },
        {
          "texto": "Trocando a dependência e deixando os erros de compilação guiarem",
          "porque": "Diferenças de comportamento não aparecem na compilação."
        },
        {
          "texto": "Dividindo os arquivos entre várias sessões que editam em paralelo",
          "porque": "Cada sessão decidiria transações de um jeito."
        }
      ]
    },
    {
      "id": "q-3.4-02",
      "ts": "3.4",
      "enunciado": "Um stack trace aponta NullPointerException na linha 88 de um único serviço, por falta de checagem. Qual modo?",
      "certa": {
        "texto": "Execução direta",
        "porque": "Escopo pequeno e causa conhecida."
      },
      "erradas": [
        {
          "texto": "Plan mode, para avaliar a arquitetura de tratamento de nulos",
          "porque": "Amplia um problema que é local."
        },
        {
          "texto": "Um subagente Explore para varrer o repositório antes",
          "porque": "Não há descoberta a fazer."
        },
        {
          "texto": "Uma sessão separada só de planejamento, depois outra de execução",
          "porque": "Cerimônia sem ganho."
        }
      ]
    },
    {
      "id": "q-3.4-03",
      "ts": "3.4",
      "enunciado": "A tarefa é escolher entre integrar pagamentos por webhook ou por polling, o que muda filas, deploy e custo. Qual abordagem?",
      "certa": {
        "texto": "Plan mode para comparar as opções contra o código e decidir",
        "porque": "Há várias abordagens válidas com infraestrutura diferente."
      },
      "erradas": [
        {
          "texto": "Implementar a primeira em execução direta e trocar se não servir",
          "porque": "Retrabalho caro."
        },
        {
          "texto": "Implementar as duas em execução direta e apagar a pior",
          "porque": "Dobra o custo antes de decidir."
        },
        {
          "texto": "Execução direta, pois pagamento é um domínio conhecido",
          "porque": "A decisão depende do seu contexto."
        }
      ]
    },
    {
      "id": "q-3.4-04",
      "ts": "3.4",
      "enunciado": "Numa tarefa de várias fases, a descoberta inicial enche a janela antes de a implementação começar. O que fazer?",
      "certa": {
        "texto": "Delegar a descoberta ao Explore e seguir com o resumo",
        "porque": "A saída verbosa fica fora da conversa principal."
      },
      "erradas": [
        {
          "texto": "Pular a descoberta e implementar pelo conhecimento geral",
          "porque": "Gera código desalinhado."
        },
        {
          "texto": "Rodar /clear no meio da implementação sempre que encher",
          "porque": "Perde decisões já tomadas."
        },
        {
          "texto": "Ler os arquivos duas vezes para fixar melhor",
          "porque": "Consome ainda mais contexto."
        }
      ]
    },
    {
      "id": "q-3.4-05",
      "ts": "3.4",
      "enunciado": "O plano de uma migração foi aprovado e está detalhado. Qual o próximo passo mais eficiente?",
      "certa": {
        "texto": "Executar seguindo o plano, verificando cada etapa",
        "porque": "Planejamento e execução se complementam."
      },
      "erradas": [
        {
          "texto": "Refazer o plan mode antes de cada arquivo editado",
          "porque": "Repete análise sem informação nova."
        },
        {
          "texto": "Descartar o plano para o modelo ter liberdade",
          "porque": "Perde as decisões aprovadas."
        },
        {
          "texto": "Pedir outro plano a uma segunda sessão antes de começar",
          "porque": "Adia sem necessidade."
        }
      ]
    },
    {
      "id": "q-3.4-06",
      "ts": "3.4",
      "enunciado": "Acrescentar ao formulário a validação de que a data final não é anterior à inicial. Qual é a escolha?",
      "certa": {
        "texto": "Execução direta",
        "porque": "Mudança localizada e bem definida."
      },
      "erradas": [
        {
          "texto": "Plan mode, por envolver regras de negócio",
          "porque": "Uma condicional simples não pede desenho."
        },
        {
          "texto": "Plan mode com Explore para mapear todos os formulários",
          "porque": "O pedido é um formulário."
        },
        {
          "texto": "Entrevista longa sobre requisitos de calendário",
          "porque": "Desproporcional ao pedido."
        }
      ]
    },
    {
      "id": "q-3.4-07",
      "ts": "3.4",
      "enunciado": "Durante o plan mode, o que se espera do Claude?",
      "certa": {
        "texto": "Investigar e propor, sem alterar os fontes até a aprovação",
        "porque": "É a finalidade do modo."
      },
      "erradas": [
        {
          "texto": "Editar em um branch e pedir revisão depois",
          "porque": "Isso já é execução."
        },
        {
          "texto": "Conversar sobre o desenho, sem ler nenhum arquivo do repositório",
          "porque": "Ler é parte do planejamento."
        },
        {
          "texto": "Aplicar as mudanças pequenas e planejar só as grandes",
          "porque": "As edições aguardam aprovação."
        }
      ]
    },
    {
      "id": "q-3.4-08",
      "ts": "3.4",
      "enunciado": "Um dev quer acrescentar isolamento por cliente a uma aplicação. Há três desenhos possíveis, e a escolha afeta esquema, autenticação e implantação. Ele pede sua recomendação de fluxo.",
      "certa": {
        "texto": "Investigar em plan mode, comparar os desenhos e só então implementar o escolhido",
        "porque": "Há várias abordagens e o custo de desfazer é alto."
      },
      "erradas": [
        {
          "texto": "Implementar o desenho mais simples em um módulo e estender se os testes passarem",
          "porque": "Testes de um módulo não validam a escolha para o sistema."
        },
        {
          "texto": "Pedir a implementação dos três desenhos e manter o que gerar o menor diff",
          "porque": "Custa caro e o tamanho não mede adequação."
        },
        {
          "texto": "Descrever o isolamento no CLAUDE.md e executar direto, arquivo por arquivo",
          "porque": "Registrar a meta não substitui escolher o desenho."
        }
      ]
    },
    {
      "id": "q-3.4-09",
      "ts": "3.4",
      "enunciado": "Qual situação menos se beneficia de plan mode?",
      "certa": {
        "texto": "Renomear um texto de botão em um arquivo conhecido",
        "porque": "Não há decisão nem descoberta."
      },
      "erradas": [
        {
          "texto": "Introduzir multi-tenancy em uma aplicação existente",
          "porque": "Afeta dados, segurança e várias camadas."
        },
        {
          "texto": "Extrair o módulo de notificações para um serviço",
          "porque": "Decisão arquitetural."
        },
        {
          "texto": "Adotar um novo framework de autenticação",
          "porque": "Muitos arquivos e abordagens."
        }
      ]
    },
    {
      "id": "q-3.4-10",
      "ts": "3.4",
      "enunciado": "Por que salvar o plano aprovado em um arquivo em um trabalho longo?",
      "certa": {
        "texto": "Para que etapas e decisões resistam a um contexto novo",
        "porque": "O arquivo não depende do histórico."
      },
      "erradas": [
        {
          "texto": "Porque o plan mode só funciona com arquivo criado antes",
          "porque": "Não é requisito."
        },
        {
          "texto": "Para que o Claude deixe de ler o código",
          "porque": "O código continua sendo a fonte."
        },
        {
          "texto": "Para transformar o plano em regra de permissão",
          "porque": "Plano não é permissão."
        }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
