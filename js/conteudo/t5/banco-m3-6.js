(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m3-6', [
  {
    "id": "q-3.6-01",
    "ts": "3.6",
    "enunciado": "Um job noturno de geração de documentação às vezes entra em ciclos e consome muito. Que ajuste faz o próprio Claude Code encerrar a execução?",
    "certa": {
      "texto": "Definir --max-turns e --max-budget-usd",
      "porque": "Limitam turnos e gasto da execução."
    },
    "erradas": [
      {
        "texto": "Acrescentar ao prompt \"não demore e não gaste muito\"",
        "porque": "Instrução não impõe limite."
      },
      {
        "texto": "Aumentar o timeout do runner",
        "porque": "Permite gastar ainda mais."
      },
      {
        "texto": "Usar --output-format json",
        "porque": "Muda o formato, não o consumo."
      }
    ]
  },
  {
    "id": "q-3.6-02",
    "ts": "3.6",
    "enunciado": "Um script precisa publicar cada achado da revisão como comentário na linha certa do PR. Qual configuração dá saída confiável?",
    "certa": {
      "texto": "-p com --output-format json e --json-schema descrevendo os achados",
      "porque": "Entrega campos validados para o script."
    },
    "erradas": [
      {
        "texto": "-p com um pedido de \"responda em JSON\" no prompt e extração dos campos por expressão regular",
        "porque": "Sem validação; quebra com variações."
      },
      {
        "texto": "Modo interativo com captura de tela do terminal",
        "porque": "Inviável em pipeline."
      },
      {
        "texto": "-p com saída em texto e um comentário único no PR",
        "porque": "Perde a associação com linhas."
      }
    ]
  },
  {
    "id": "q-3.6-03",
    "ts": "3.6",
    "enunciado": "A cada push, o bot repete os mesmos comentários no PR. O que mudar na nova execução?",
    "certa": {
      "texto": "Incluir os achados anteriores e pedir só os novos ou ainda abertos",
      "porque": "Evita duplicação mantendo a cobertura."
    },
    "erradas": [
      {
        "texto": "Revisar somente o diff do último commit a cada push, ignorando o restante do pull request",
        "porque": "Pode perder efeitos sobre o conjunto."
      },
      {
        "texto": "Apagar os comentários antigos antes de rodar de novo",
        "porque": "Perde histórico e discussões."
      },
      {
        "texto": "Rodar a revisão somente no primeiro push",
        "porque": "Commits seguintes ficam sem revisão."
      }
    ]
  },
  {
    "id": "q-3.6-04",
    "ts": "3.6",
    "enunciado": "Os testes gerados no CI repetem cenários que já existem. Qual a correção mais direta?",
    "certa": {
      "texto": "Fornecer os testes atuais no contexto e pedir apenas lacunas",
      "porque": "O modelo passa a saber o que já está coberto."
    },
    "erradas": [
      {
        "texto": "Aumentar --max-turns para que haja espaço de gerar uma quantidade maior de testes",
        "porque": "Mais volume, mesma duplicação."
      },
      {
        "texto": "Apagar os testes antigos antes de gerar",
        "porque": "Destrói cobertura existente."
      },
      {
        "texto": "Pedir que os nomes dos testes sejam únicos",
        "porque": "Nome diferente não é cenário diferente."
      }
    ]
  },
  {
    "id": "q-3.6-05",
    "ts": "3.6",
    "enunciado": "Os testes gerados verificam getters e recriam dados que já existem como fixtures. Onde informar os critérios para o Claude do pipeline?",
    "certa": {
      "texto": "No CLAUDE.md do projeto, com padrões e fixtures disponíveis",
      "porque": "É o contexto de projeto lido na execução."
    },
    "erradas": [
      {
        "texto": "No ~/.claude/CLAUDE.md do autor do pipeline",
        "porque": "O runner não tem esse arquivo."
      },
      {
        "texto": "No nome do job do pipeline",
        "porque": "Não chega ao modelo."
      },
      {
        "texto": "Em um documento na wiki, sem referência no repositório",
        "porque": "Não entra no contexto."
      }
    ]
  },
  {
    "id": "q-3.6-06",
    "ts": "3.6",
    "enunciado": "O mesmo passo do pipeline gera o código e, na mesma sessão, o revisa. Bugs sutis passam. Qual mudança?",
    "certa": {
      "texto": "Revisar em uma instância independente, sem o histórico da geração",
      "porque": "Sem o raciocínio anterior, questiona mais."
    },
    "erradas": [
      {
        "texto": "Pedir, na mesma sessão, que assuma o papel de um revisor muito crítico do próprio código",
        "porque": "O viés das próprias decisões permanece."
      },
      {
        "texto": "Ativar raciocínio estendido na mesma sessão",
        "porque": "Pensa mais sobre as mesmas premissas."
      },
      {
        "texto": "Rodar a autorrevisão três vezes seguidas",
        "porque": "Repete o mesmo ponto de vista."
      }
    ]
  },
  {
    "id": "q-3.6-07",
    "ts": "3.6",
    "enunciado": "Você quer acrescentar ao pipeline \"foque em segurança\" sem perder o comportamento padrão do agente. Qual flag?",
    "certa": {
      "texto": "--append-system-prompt",
      "porque": "Estende o prompt padrão."
    },
    "erradas": [
      {
        "texto": "--system-prompt",
        "porque": "Substitui o prompt padrão inteiro."
      },
      {
        "texto": "--output-format",
        "porque": "Controla o formato da saída."
      },
      {
        "texto": "--permission-mode",
        "porque": "Controla aprovações, não instruções."
      }
    ]
  },
  {
    "id": "q-3.6-08",
    "ts": "3.6",
    "enunciado": "O code review automático comenta em código gerado e em itens que o linter já cobre. Onde ajustar isso sem afetar as demais tarefas do Claude?",
    "certa": {
      "texto": "Em um REVIEW.md com o que ignorar e o que priorizar",
      "porque": "Vale só para revisão."
    },
    "erradas": [
      {
        "texto": "No CLAUDE.md, pedindo que o Claude nunca abra arquivos de código gerado",
        "porque": "Afeta todas as tarefas."
      },
      {
        "texto": "Em .mcp.json, removendo o servidor do repositório",
        "porque": "Não trata critérios de review."
      },
      {
        "texto": "Em ~/.claude/settings.json de um mantenedor",
        "porque": "Não é instrução de revisão compartilhada."
      }
    ]
  },
  {
    "id": "q-3.6-09",
    "ts": "3.6",
    "enunciado": "Um job com claude -p precisa rodar os testes e é bloqueado por falta de aprovação. Qual a correção adequada?",
    "certa": {
      "texto": "Liberar o comando de teste com --allowedTools",
      "porque": "Autoriza o necessário sem abrir tudo."
    },
    "erradas": [
      {
        "texto": "Remover o -p para alguém aprovar",
        "porque": "O job volta a travar."
      },
      {
        "texto": "Ignorar todas as permissões no runner compartilhado",
        "porque": "Abre muito mais que o necessário."
      },
      {
        "texto": "Reduzir --max-turns",
        "porque": "Não concede permissão."
      }
    ]
  },
  {
    "id": "q-3.6-10",
    "ts": "3.6",
    "enunciado": "Ao ler a saída de --output-format json com --json-schema, o que o script deve fazer antes de publicar?",
    "certa": {
      "texto": "Checar is_error e se structured_output está presente",
      "porque": "A execução pode terminar sem saída válida."
    },
    "erradas": [
      {
        "texto": "Assumir que o código de saída zero garante os achados",
        "porque": "Não garante a presença do campo."
      },
      {
        "texto": "Ler sempre o campo result como JSON",
        "porque": "O dado validado vem em structured_output."
      },
      {
        "texto": "Publicar o envelope inteiro no PR",
        "porque": "Expõe metadados e não são achados."
      }
    ]
  }
]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
