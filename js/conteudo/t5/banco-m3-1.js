(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m3-1', [
  {
    "id": "q-3.1-01",
    "ts": "3.1",
    "enunciado": "A convenção de nomes de branches é seguida pelo Claude na máquina da líder técnica, mas não na de ninguém mais. Ela jura que está \"no CLAUDE.md\". Qual a causa mais provável?",
    "certa": {
      "texto": "A instrução está no ~/.claude/CLAUDE.md dela",
      "porque": "Arquivo de usuário não é versionado nem compartilhado."
    },
    "erradas": [
      {
        "texto": "Os colegas precisam rodar /compact antes de usar a regra",
        "porque": "/compact não carrega instruções de outra máquina."
      },
      {
        "texto": "CLAUDE.md só é lido para quem criou o repositório",
        "porque": "Não existe essa restrição."
      },
      {
        "texto": "A instrução é longa demais para ser carregada em outras máquinas",
        "porque": "O carregamento não depende da máquina."
      }
    ]
  },
  {
    "id": "q-3.1-02",
    "ts": "3.1",
    "enunciado": "Num monorepo, o time de API quer os padrões HTTP e o time de dados quer os de SQL, ambos mantidos em docs/. Como cada pacote deve receber só o que lhe cabe?",
    "certa": {
      "texto": "Um CLAUDE.md por pacote com @import dos padrões pertinentes",
      "porque": "Seleciona por pacote sem duplicar o texto."
    },
    "erradas": [
      {
        "texto": "Um CLAUDE.md raiz que importa todos os padrões para todo mundo",
        "porque": "Carrega o irrelevante em todos os pacotes."
      },
      {
        "texto": "Copiar o texto dos padrões dentro de cada CLAUDE.md",
        "porque": "Cria cópias que divergem."
      },
      {
        "texto": "Cada dev importar os padrões no seu ~/.claude/CLAUDE.md",
        "porque": "Não é compartilhado nem consistente."
      }
    ]
  },
  {
    "id": "q-3.1-03",
    "ts": "3.1",
    "enunciado": "O arquivo .env não pode ser lido pelo Claude em nenhuma hipótese pelas ferramentas de arquivo. Onde definir isso?",
    "certa": {
      "texto": "Regra Read(./.env) em permissions.deny do settings do projeto",
      "porque": "É aplicada pelo cliente, independentemente do modelo."
    },
    "erradas": [
      {
        "texto": "Frase em destaque no CLAUDE.md proibindo a leitura",
        "porque": "Orienta, mas não impede."
      },
      {
        "texto": "Regra em .claude/rules/segredos.md explicando o risco de ler esse tipo de arquivo",
        "porque": "Continua sendo contexto, não bloqueio."
      },
      {
        "texto": "Nada: o Claude não lê arquivos ocultos por padrão",
        "porque": "Não há essa garantia."
      }
    ]
  },
  {
    "id": "q-3.1-04",
    "ts": "3.1",
    "enunciado": "Todo arquivo editado precisa passar pelo formatador, sem exceção. Hoje o CLAUDE.md pede isso e às vezes é esquecido. O que fazer?",
    "certa": {
      "texto": "Criar um hook PostToolUse para Edit|Write que rode o formatador",
      "porque": "Execução determinística no ponto certo."
    },
    "erradas": [
      {
        "texto": "Repetir a instrução no topo e no fim do CLAUDE.md",
        "porque": "Melhora a chance, sem garantir."
      },
      {
        "texto": "Criar uma skill /formatar para o desenvolvedor chamar ao terminar as edições",
        "porque": "Depende de alguém lembrar."
      },
      {
        "texto": "Adicionar o formatador a permissions.allow",
        "porque": "Só autoriza; não executa."
      }
    ]
  },
  {
    "id": "q-3.1-05",
    "ts": "3.1",
    "enunciado": "O CLAUDE.md do projeto tem 900 linhas misturando testes, deploy e API, e a aderência caiu. Qual reorganização é a mais adequada?",
    "certa": {
      "texto": "Dividir por tema em .claude/rules/, com paths onde o tema for localizado",
      "porque": "Modulariza e reduz contexto irrelevante."
    },
    "erradas": [
      {
        "texto": "Quebrar o texto em vários arquivos e importar todos com @ a partir do mesmo CLAUDE.md da raiz",
        "porque": "Organiza, mas continua carregando tudo."
      },
      {
        "texto": "Mover o conteúdo para o ~/.claude/CLAUDE.md de cada dev",
        "porque": "Perde o compartilhamento."
      },
      {
        "texto": "Aumentar a janela de contexto para caber com folga",
        "porque": "Não trata conflito nem relevância."
      }
    ]
  },
  {
    "id": "q-3.1-06",
    "ts": "3.1",
    "enunciado": "Em duas sessões seguidas no mesmo repositório, o Claude aplicou convenções diferentes. Qual o primeiro passo de diagnóstico?",
    "certa": {
      "texto": "Conferir com /memory e /context quais arquivos de memória carregaram",
      "porque": "Mostra de onde vêm as instruções de cada sessão."
    },
    "erradas": [
      {
        "texto": "Reescrever as convenções em letras maiúsculas e marcá-las como obrigatórias no arquivo",
        "porque": "Age sem saber a causa."
      },
      {
        "texto": "Apagar o CLAUDE.md e começar de novo",
        "porque": "Destrutivo e sem diagnóstico."
      },
      {
        "texto": "Trocar de modelo até o comportamento estabilizar",
        "porque": "Não verifica a configuração."
      }
    ]
  },
  {
    "id": "q-3.1-07",
    "ts": "3.1",
    "enunciado": "Um dev quer respostas sempre em tom direto e com explicações curtas, em todos os projetos dele, sem afetar colegas. Onde colocar?",
    "certa": {
      "texto": "~/.claude/CLAUDE.md",
      "porque": "Vale para ele em qualquer projeto e não é compartilhado."
    },
    "erradas": [
      {
        "texto": "CLAUDE.md na raiz de cada repositório",
        "porque": "Imporia a preferência ao time."
      },
      {
        "texto": ".claude/settings.json do projeto",
        "porque": "É compartilhado e não é o lugar de preferências de texto."
      },
      {
        "texto": ".claude/rules/ do repositório principal",
        "porque": "Também vai para o time."
      }
    ]
  },
  {
    "id": "q-3.1-08",
    "ts": "3.1",
    "enunciado": "As regras do módulo legado em legacy/ não valem para o resto do código e todos os arquivos estão naquela pasta. Qual opção é simples e adequada?",
    "certa": {
      "texto": "Um CLAUDE.md dentro de legacy/",
      "porque": "Instruções de diretório entram quando se trabalha ali."
    },
    "erradas": [
      {
        "texto": "Uma seção no CLAUDE.md raiz, carregada em toda sessão",
        "porque": "Carrega contexto irrelevante no restante."
      },
      {
        "texto": "Uma instrução no ~/.claude/CLAUDE.md do mantenedor",
        "porque": "Não chega aos colegas."
      },
      {
        "texto": "Um hook que imprime as regras a cada prompt",
        "porque": "Complexidade sem ganho."
      }
    ]
  },
  {
    "id": "q-3.1-09",
    "ts": "3.1",
    "enunciado": "Qual requisito é adequado para viver apenas no CLAUDE.md?",
    "certa": {
      "texto": "Preferir composição a herança no código novo",
      "porque": "É orientação de julgamento, não regra mecânica."
    },
    "erradas": [
      {
        "texto": "Nunca executar git push em nenhuma circunstância",
        "porque": "Proibição pede regra de permissão."
      },
      {
        "texto": "Rodar o linter depois de cada edição, sempre",
        "porque": "Ação obrigatória pede hook."
      },
      {
        "texto": "Impedir edição da pasta de migrações aplicadas",
        "porque": "Bloqueio pede permissão ou hook."
      }
    ]
  },
  {
    "id": "q-3.1-10",
    "ts": "3.1",
    "enunciado": "Sobre @import no CLAUDE.md, qual afirmação está correta?",
    "certa": {
      "texto": "O caminho relativo parte do arquivo que contém o import",
      "porque": "Assim é resolvido."
    },
    "erradas": [
      {
        "texto": "O arquivo importado só é lido se o usuário o mencionar",
        "porque": "É expandido junto na carga."
      },
      {
        "texto": "Importar reduz os tokens usados em relação a escrever inline",
        "porque": "O conteúdo entra igualmente no contexto."
      },
      {
        "texto": "Apenas um nível de import é permitido",
        "porque": "Há encadeamento com limite de profundidade maior."
      }
    ]
  }
]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
