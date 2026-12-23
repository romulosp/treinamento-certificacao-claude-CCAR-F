(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m3-3', [
    {
      "id": "q-3.3-01",
      "ts": "3.3",
      "enunciado": "As regras de Terraform poluem as sessões de quem só mexe no frontend. Qual mudança resolve mantendo a regra compartilhada?",
      "certa": {
        "texto": "Movê-las para .claude/rules/ com paths: [\"terraform/**/*\"]",
        "porque": "Carregam só quando há arquivo de Terraform em jogo."
      },
      "erradas": [
        {
          "texto": "Movê-las para o ~/.claude/CLAUDE.md do time de infraestrutura",
          "porque": "Deixam de ser versionadas."
        },
        {
          "texto": "Acrescentar \"ignore se não for infra\" no topo da seção",
          "porque": "Os tokens continuam carregados."
        },
        {
          "texto": "Importá-las com @ no CLAUDE.md raiz",
          "porque": "Continuam em toda sessão."
        }
      ]
    },
    {
      "id": "q-3.3-02",
      "ts": "3.3",
      "enunciado": "As regras de acessibilidade valem para arquivos .tsx e .vue, presentes em vários pacotes do monorepo. Como manter um único texto, carregado só quando pertinente?",
      "certa": {
        "texto": "Uma regra em .claude/rules/ com paths: [\"**/*.{tsx,vue}\"]",
        "porque": "Um só arquivo cobre os dois tipos em qualquer pacote."
      },
      "erradas": [
        {
          "texto": "Duas cópias do texto, uma no CLAUDE.md de cada pacote que tem interface",
          "porque": "Duplica o texto e esquece pacotes novos."
        },
        {
          "texto": "Uma regra em .claude/rules/ com paths: [\"*.tsx.vue\"] para os dois tipos",
          "porque": "O padrão não casa nenhum dos dois tipos."
        },
        {
          "texto": "Um @import do texto no CLAUDE.md raiz, para todos os pacotes receberem",
          "porque": "Carrega em toda sessão, mesmo sem interface."
        }
      ]
    },
    {
      "id": "q-3.3-03",
      "ts": "3.3",
      "enunciado": "Uma regra com paths para src/api/**/*.ts não está presente quando o dev pergunta, sem abrir arquivo algum, como desenhar um endpoint novo. Por quê?",
      "certa": {
        "texto": "Regras condicionais só carregam ao trabalhar com um arquivo correspondente",
        "porque": "Sem arquivo, não há gatilho."
      },
      "erradas": [
        {
          "texto": "Regras de .claude/rules/ com paths só são aplicadas quando o projeto está aberto em uma IDE",
          "porque": "O CLI também as carrega."
        },
        {
          "texto": "O glob precisa terminar em uma extensão de teste",
          "porque": "Não há essa exigência."
        },
        {
          "texto": "A regra expirou após o primeiro /compact da sessão",
          "porque": "Ela volta quando um arquivo casa."
        }
      ]
    },
    {
      "id": "q-3.3-04",
      "ts": "3.3",
      "enunciado": "Qual frontmatter aplica convenções a componentes .tsx e hooks .ts somente dentro de web/src?",
      "certa": {
        "texto": "paths: [\"web/src/**/*.{ts,tsx}\"]",
        "porque": "Cobre as duas extensões e limita a árvore."
      },
      "erradas": [
        {
          "texto": "paths: [\"web/src/*.tsx\", \"*.ts\"]",
          "porque": "Não desce nas subpastas de web/src para .tsx e pega arquivos .ts fora dela."
        },
        {
          "texto": "paths: [\"**/*.{ts,tsx}\"]",
          "porque": "Pega TypeScript do repositório inteiro."
        },
        {
          "texto": "applies_to: web/src",
          "porque": "Não é o campo reconhecido."
        }
      ]
    },
    {
      "id": "q-3.3-05",
      "ts": "3.3",
      "enunciado": "Todas as convenções do serviço de cobrança valem apenas para a pasta billing/, mantida por um só time. O que é suficiente?",
      "certa": {
        "texto": "Um CLAUDE.md em billing/",
        "porque": "O escopo coincide com o diretório."
      },
      "erradas": [
        {
          "texto": "Um hook que injeta o texto em toda chamada de tool",
          "porque": "Desproporcional."
        },
        {
          "texto": "Copiar o texto para o CLAUDE.md raiz",
          "porque": "Carrega para quem não precisa."
        },
        {
          "texto": "Um comando /billing que o time roda no início",
          "porque": "Depende de lembrança."
        }
      ]
    },
    {
      "id": "q-3.3-06",
      "ts": "3.3",
      "enunciado": "Qual é o principal benefício de tornar uma convenção condicional por caminho?",
      "certa": {
        "texto": "Ela ocupa contexto apenas quando é relevante",
        "porque": "Menos ruído e menos tokens."
      },
      "erradas": [
        {
          "texto": "Ela passa a ser imposta de forma determinística",
          "porque": "Continua sendo instrução ao modelo."
        },
        {
          "texto": "Ela deixa de precisar de versionamento",
          "porque": "Continua no repositório."
        },
        {
          "texto": "Ela impede o Claude de editar arquivos fora do glob",
          "porque": "Não é permissão."
        }
      ]
    },
    {
      "id": "q-3.3-07",
      "ts": "3.3",
      "enunciado": "Os arquivos *.stories.tsx ficam ao lado de cada componente. A regra de histórias foi posta em stories/CLAUDE.md e nunca é aplicada. Qual o problema?",
      "certa": {
        "texto": "O CLAUDE.md de pasta não alcança arquivos que estão em outros diretórios",
        "porque": "É preciso um glob por tipo de arquivo."
      },
      "erradas": [
        {
          "texto": "CLAUDE.md não pode ficar em subpastas",
          "porque": "Pode; só não cobre outras pastas."
        },
        {
          "texto": "A regra precisa ser registrada no settings.json para ser aplicada a arquivos de outras pastas",
          "porque": "Settings não é lugar de convenção textual."
        },
        {
          "texto": "Arquivos .tsx não são lidos como contexto",
          "porque": "São lidos normalmente."
        }
      ]
    },
    {
      "id": "q-3.3-08",
      "ts": "3.3",
      "enunciado": "Onde deve ficar uma regra com paths para ser compartilhada com o time?",
      "certa": {
        "texto": "Em .claude/rules/ do repositório",
        "porque": "Versionada com o código."
      },
      "erradas": [
        {
          "texto": "Em ~/.claude/rules/ de cada pessoa",
          "porque": "São regras pessoais."
        },
        {
          "texto": "Dentro de .claude/commands/",
          "porque": "Ali ficam comandos."
        },
        {
          "texto": "No campo paths do .mcp.json",
          "porque": ".mcp.json configura servidores MCP."
        }
      ]
    },
    {
      "id": "q-3.3-09",
      "ts": "3.3",
      "enunciado": "Os arquivos de teste se chamam test_*.py e ficam em vários diretórios. A regra com o glob \"tests/*.py\" só alcança alguns. Qual correção?",
      "certa": {
        "texto": "Usar \"**/test_*.py\", pelo padrão de nome em qualquer nível",
        "porque": "Casa arquivos de teste onde estiverem."
      },
      "erradas": [
        {
          "texto": "Trocar o glob para \"tests/**\", sem mover arquivo algum",
          "porque": "Ainda só cobre a pasta tests da raiz."
        },
        {
          "texto": "Remover o campo paths",
          "porque": "Carrega sempre, perdendo a condicionalidade."
        },
        {
          "texto": "Listar cada arquivo de teste individualmente",
          "porque": "Quebra a cada arquivo novo."
        }
      ]
    },
    {
      "id": "q-3.3-10",
      "ts": "3.3",
      "enunciado": "O time quer impedir qualquer edição em vendor/. Alguém propõe uma regra com paths: [\"vendor/**\"] dizendo \"não edite\". Qual a avaliação?",
      "certa": {
        "texto": "É só orientação; o bloqueio pede Edit(./vendor/**) em permissions.deny",
        "porque": "Proibição exige enforcement."
      },
      "erradas": [
        {
          "texto": "Funciona como bloqueio, porque a regra entra no contexto justamente quando vendor/ é tocado",
          "porque": "Carregar o texto não impede a edição."
        },
        {
          "texto": "Funciona se a frase for escrita em maiúsculas",
          "porque": "Ênfase não vira enforcement."
        },
        {
          "texto": "Não é possível proteger pastas no Claude Code",
          "porque": "É possível com permissões."
        }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
