(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m3-2', [
    {
      "id": "q-3.2-01",
      "ts": "3.2",
      "enunciado": "Uma skill /publicar-homologacao faz deploy. Numa conversa sobre um bug, o Claude a acionou sozinho. O time quer que ela só rode quando alguém a digitar. O que declarar no frontmatter?",
      "certa": {
        "texto": "disable-model-invocation: true",
        "porque": "A skill continua disponível pelo comando, mas o modelo não a aciona por conta própria."
      },
      "erradas": [
        {
          "texto": "user-invocable: false",
          "porque": "Faz o contrário: esconde o comando do usuário e deixa a invocação com o modelo."
        },
        {
          "texto": "allowed-tools sem o Bash",
          "porque": "allowed-tools só pré-aprova ferramentas; não controla quem aciona a skill."
        },
        {
          "texto": "context: fork",
          "porque": "Isola o contexto da execução, mas o Claude ainda pode acionar a skill."
        }
      ]
    },
    {
      "id": "q-3.2-02",
      "ts": "3.2",
      "enunciado": "Uma skill de auditoria de dependências despeja milhares de linhas na conversa e atrapalha o trabalho seguinte. Qual ajuste no frontmatter resolve?",
      "certa": {
        "texto": "context: fork",
        "porque": "Roda em contexto isolado e devolve o resultado."
      },
      "erradas": [
        {
          "texto": "argument-hint",
          "porque": "Só orienta argumentos."
        },
        {
          "texto": "allowed-tools",
          "porque": "Trata de permissão de ferramentas, não de onde a saída fica."
        },
        {
          "texto": "user-invocable: false",
          "porque": "Só a esconde do menu."
        }
      ]
    },
    {
      "id": "q-3.2-03",
      "ts": "3.2",
      "enunciado": "Desenvolvedores chamam /gerar-crud sem informar a entidade e a skill inventa uma. Qual recurso do frontmatter melhor os orienta?",
      "certa": {
        "texto": "argument-hint descrevendo o parâmetro esperado",
        "porque": "O hint aparece ao invocar e indica o que falta."
      },
      "erradas": [
        {
          "texto": "context: fork para a skill pensar isoladamente",
          "porque": "Não informa o parâmetro a ninguém."
        },
        {
          "texto": "allowed-tools restrito a leitura",
          "porque": "Não trata o argumento ausente."
        },
        {
          "texto": "model apontando para um modelo maior",
          "porque": "Adivinharia melhor, ainda adivinhando."
        }
      ]
    },
    {
      "id": "q-3.2-04",
      "ts": "3.2",
      "enunciado": "Uma skill de documentação deve rodar sem nunca executar comandos de shell enquanto ativa, na versão atual do Claude Code. O que declarar?",
      "certa": {
        "texto": "disallowed-tools: Bash no frontmatter",
        "porque": "Remove a ferramenta enquanto a skill está ativa."
      },
      "erradas": [
        {
          "texto": "Uma frase no corpo pedindo para não usar o terminal",
          "porque": "É orientação sem garantia."
        },
        {
          "texto": "argument-hint: \"[sem-shell]\"",
          "porque": "É só texto de autocomplete."
        },
        {
          "texto": "context: fork sem outras mudanças",
          "porque": "Isola o contexto, mas o subagente ainda pode ter Bash."
        }
      ]
    },
    {
      "id": "q-3.2-05",
      "ts": "3.2",
      "enunciado": "Você quer testar uma versão mais rígida da skill de review do time sem alterar o comportamento dos colegas. Qual caminho é recomendado?",
      "certa": {
        "texto": "Criar em ~/.claude/skills/ uma variante com outro nome",
        "porque": "Fica pessoal e não confunde com a do time."
      },
      "erradas": [
        {
          "texto": "Editar a skill do projeto e não fazer commit",
          "porque": "O estado local pode vazar num commit e conflita com atualizações."
        },
        {
          "texto": "Acrescentar as regras ao CLAUDE.md do projeto",
          "porque": "Afeta todos."
        },
        {
          "texto": "Criar outra skill em .claude/skills/ e versioná-la",
          "porque": "Passa a aparecer para o time."
        }
      ]
    },
    {
      "id": "q-3.2-06",
      "ts": "3.2",
      "enunciado": "Padrões de tratamento de erro que valem para todo código gerado estão numa skill, e muitas vezes não são aplicados. Onde devem estar?",
      "certa": {
        "texto": "No CLAUDE.md do projeto, carregado em toda sessão",
        "porque": "Padrão universal não pode depender de invocação."
      },
      "erradas": [
        {
          "texto": "Em outra skill com descrição mais longa",
          "porque": "Continua sob demanda."
        },
        {
          "texto": "Num comando que o dev roda ao final",
          "porque": "Depende de lembrança e age tarde."
        },
        {
          "texto": "No README, para o Claude encontrar se precisar",
          "porque": "Não é carregado como instrução."
        }
      ]
    },
    {
      "id": "q-3.2-07",
      "ts": "3.2",
      "enunciado": "Um checklist de publicação de 200 linhas, usado uma vez por sprint, está no CLAUDE.md. Qual a melhor mudança?",
      "certa": {
        "texto": "Transformar em skill invocada na hora da publicação",
        "porque": "Só consome contexto quando usada."
      },
      "erradas": [
        {
          "texto": "Mantê-lo e importar o mesmo texto com @",
          "porque": "Carrega o mesmo volume."
        },
        {
          "texto": "Movê-lo para o CLAUDE.md de usuário do responsável",
          "porque": "Some para o restante do time."
        },
        {
          "texto": "Converter em regra sem paths em .claude/rules/",
          "porque": "Também carrega sempre."
        }
      ]
    },
    {
      "id": "q-3.2-08",
      "ts": "3.2",
      "enunciado": "Uma skill com context: fork contém apenas \"siga nossas convenções de API\" e volta sem nada útil. Por quê?",
      "certa": {
        "texto": "O subagente recebe diretrizes sem tarefa e não tem o histórico",
        "porque": "Fork precisa de instrução acionável e autossuficiente."
      },
      "erradas": [
        {
          "texto": "context: fork exige que a skill esteja em ~/.claude/skills/",
          "porque": "Não há essa exigência."
        },
        {
          "texto": "Skills isoladas não podem ler arquivos do projeto",
          "porque": "Podem, conforme as ferramentas do agente."
        },
        {
          "texto": "Faltou argument-hint, sem o qual o fork não executa",
          "porque": "O hint é opcional."
        }
      ]
    },
    {
      "id": "q-3.2-09",
      "ts": "3.2",
      "enunciado": "Como passar o número de uma issue para um comando personalizado /corrigir?",
      "certa": {
        "texto": "Usar $ARGUMENTS no corpo e chamar /corrigir 431",
        "porque": "O texto após o nome é substituído no prompt."
      },
      "erradas": [
        {
          "texto": "Definir a issue no frontmatter antes de cada uso",
          "porque": "Exigiria editar o arquivo a cada vez."
        },
        {
          "texto": "Criar um arquivo de comando por issue",
          "porque": "Não escala."
        },
        {
          "texto": "Colocar o número no CLAUDE.md antes de chamar",
          "porque": "Mistura estado temporário com instruções permanentes."
        }
      ]
    },
    {
      "id": "q-3.2-10",
      "ts": "3.2",
      "enunciado": "Qual caso pede uma skill em vez de instrução no CLAUDE.md?",
      "certa": {
        "texto": "Um fluxo de geração de ADR com modelo e passos próprios",
        "porque": "É tarefa específica, acionada quando necessário."
      },
      "erradas": [
        {
          "texto": "A linguagem de programação e a versão usadas no projeto",
          "porque": "Contexto que vale sempre."
        },
        {
          "texto": "O comando para rodar os testes",
          "porque": "Útil em qualquer sessão."
        },
        {
          "texto": "A regra de nomear variáveis em inglês",
          "porque": "Padrão universal."
        }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
