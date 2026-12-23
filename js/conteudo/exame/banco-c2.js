(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('c2', [
    {
      "id": "x-c2-01",
      "ts": "1.1",
      "enunciado": "Seu time criou, com o Agent SDK, um assistente interno de refatoração. Em alguns casos ele para após anunciar \"agora vou rodar os testes\", sem rodá-los. O loop encerra quando a resposta contém texto. Como corrigir?",
      "certa": {
        "texto": "Continuar enquanto stop_reason for tool_use e encerrar em end_turn",
        "porque": "O sinal estruturado indica se há tool a executar."
      },
      "erradas": [
        {
          "texto": "Procurar no texto da resposta expressões como \"vou\" ou \"agora\" para decidir se o loop continua",
          "porque": "Interpretar linguagem natural é frágil."
        },
        {
          "texto": "Fixar oito iterações para toda tarefa",
          "porque": "Limite arbitrário não reflete o término."
        },
        {
          "texto": "Pedir ao modelo que não escreva texto antes de chamar tools",
          "porque": "O defeito está no controle do loop."
        }
      ]
    },
    {
      "id": "x-c2-02",
      "ts": "1.2",
      "enunciado": "No seu time, um coordenador de agentes atende pedidos sobre o código e sempre aciona os quatro subagentes (busca, testes, segurança, documentação), mesmo para \"onde essa constante é definida?\". Qual melhoria?",
      "certa": {
        "texto": "Fazer o coordenador escolher os subagentes conforme o pedido",
        "porque": "Delegação proporcional à complexidade."
      },
      "erradas": [
        {
          "texto": "Manter os quatro e reduzir o max_tokens de cada um",
          "porque": "Continua havendo trabalho desnecessário."
        },
        {
          "texto": "Deixar os subagentes decidirem entre si quem responde",
          "porque": "Perde o controle central."
        },
        {
          "texto": "Trocar o coordenador por uma sequência fixa de quatro etapas",
          "porque": "Cristaliza o desperdício."
        }
      ]
    },
    {
      "id": "x-c2-03",
      "ts": "1.3",
      "enunciado": "Ao investigar um bug de cobrança com um agente de código, o coordenador já achou a causa e manda um subagente \"escrever o teste de regressão\". O teste sai genérico. O que faltou?",
      "certa": {
        "texto": "Passar no prompt os arquivos, a causa encontrada e o critério do teste",
        "porque": "Subagente não herda o contexto do coordenador."
      },
      "erradas": [
        {
          "texto": "Conceder mais ferramentas ao subagente de testes",
          "porque": "Ele ainda não saberia o que o coordenador sabe."
        },
        {
          "texto": "Ativar a memória compartilhada automática para o subagente herdar a conversa do coordenador",
          "porque": "Ela não existe por padrão no modelo de subagentes."
        },
        {
          "texto": "Rodar dois subagentes de teste em paralelo",
          "porque": "Dois sem contexto produzem o mesmo problema."
        }
      ]
    },
    {
      "id": "x-c2-04",
      "ts": "1.4",
      "enunciado": "Seu agente de código publica pacotes no registro interno. Publicações só podem sair de um commit com o pipeline aprovado, e já saiu uma de commit reprovado, apesar do prompt. Qual mudança resolve?",
      "certa": {
        "texto": "A tool de publicar consultar o status do commit e recusar quando não houver aprovação",
        "porque": "A checagem usa o estado real e não depende do modelo."
      },
      "erradas": [
        {
          "texto": "O agente informar no chat o resultado do pipeline antes de pedir cada publicação",
          "porque": "É um relato do modelo, sem verificação."
        },
        {
          "texto": "Um arquivo de regras descrevendo o processo de publicação em mais detalhes",
          "porque": "Mais detalhe continua sendo orientação."
        },
        {
          "texto": "Um subagente revisor opinar sobre a publicação depois de o pacote estar no registro",
          "porque": "Age tarde e não bloqueia."
        }
      ]
    },
    {
      "id": "x-c2-05",
      "ts": "1.5",
      "enunciado": "No seu pipeline de desenvolvimento, três servidores MCP devolvem datas de build em formatos diferentes (epoch, ISO 8601, texto local), e o agente erra comparações. Onde normalizar?",
      "certa": {
        "texto": "Em um hook PostToolUse que converta os resultados",
        "porque": "O modelo recebe um formato único."
      },
      "erradas": [
        {
          "texto": "No prompt, explicando os três formatos ao agente",
          "porque": "A conversão fica por conta do modelo a cada vez."
        },
        {
          "texto": "Em um hook PreToolUse sobre os argumentos das chamadas",
          "porque": "Atua antes do resultado existir."
        },
        {
          "texto": "Em um subagente que só converte datas quando chamado",
          "porque": "Custo e dependência de ser acionado."
        }
      ]
    },
    {
      "id": "x-c2-06",
      "ts": "1.6",
      "enunciado": "Você pede ao agente que descubra por que o build ficou 3 vezes mais lento; ninguém sabe se é dependência, teste ou configuração. Qual decomposição?",
      "certa": {
        "texto": "Adaptativa: medir, formar hipóteses e criar subtarefas pelo que aparecer",
        "porque": "A investigação é aberta."
      },
      "erradas": [
        {
          "texto": "Pipeline fixo: dependências, depois testes, depois configuração, sem desvios",
          "porque": "Ignora o que os achados indicarem."
        },
        {
          "texto": "Um único prompt pedindo a causa e a correção de uma vez",
          "porque": "Não investiga com evidência."
        },
        {
          "texto": "Três agentes aplicando correções em paralelo desde o início",
          "porque": "Altera antes de diagnosticar."
        }
      ]
    },
    {
      "id": "x-c2-07",
      "ts": "1.7",
      "enunciado": "Ontem, numa sessão de Claude Code, você analisou um módulo. Hoje um colega reescreveu dois dos arquivos e você quer continuar. O que fazer?",
      "certa": {
        "texto": "Retomar a sessão e avisar quais arquivos mudaram para reanálise",
        "porque": "Aproveita o contexto válido e atualiza o que ficou velho."
      },
      "erradas": [
        {
          "texto": "Retomar e seguir sem mencionar as mudanças",
          "porque": "O agente confiaria em leituras antigas."
        },
        {
          "texto": "Começar do zero e reler o repositório inteiro",
          "porque": "Desperdiça análise ainda válida."
        },
        {
          "texto": "Criar um fork da sessão de ontem para que o agente seja forçado a reler os arquivos",
          "porque": "O fork copia o histórico antigo."
        }
      ]
    },
    {
      "id": "x-c2-08",
      "ts": "1.4",
      "enunciado": "Um desenvolvedor pede ao agente três coisas num só ticket: corrigir um bug de login, atualizar uma dependência e revisar um log sensível. Qual condução?",
      "certa": {
        "texto": "Separar os três itens, investigar cada um e entregar um resumo único",
        "porque": "Nada se perde e a resposta é coesa."
      },
      "erradas": [
        {
          "texto": "Resolver o primeiro item e encerrar o ticket",
          "porque": "Ignora parte do pedido."
        },
        {
          "texto": "Tratar tudo como um problema só de autenticação",
          "porque": "Mistura causas diferentes."
        },
        {
          "texto": "Devolver o ticket ao solicitante pedindo que abra três tickets separados, um por assunto",
          "porque": "Transfere trabalho sem necessidade."
        }
      ]
    },
    {
      "id": "x-c2-09",
      "ts": "2.1",
      "enunciado": "No seu servidor MCP, get_build devolve um resumo e get_build_log o log completo. O agente pede o log até para saber se o build passou. Onde mexer primeiro?",
      "certa": {
        "texto": "Nas descrições: dizer o que cada uma devolve, o custo e quando preferir a outra",
        "porque": "O modelo precisa dessa fronteira para escolher bem."
      },
      "erradas": [
        {
          "texto": "Na tool de log: passar a devolver erro sempre que o build tiver sido aprovado",
          "porque": "Bloqueia usos legítimos do log e não explica a escolha."
        },
        {
          "texto": "No agente: limitar a uma chamada de tool por pergunta feita pelo desenvolvedor",
          "porque": "Não muda qual ferramenta é escolhida."
        },
        {
          "texto": "No modelo: trocar por um maior para que infira a diferença pelos nomes",
          "porque": "Os nomes não informam conteúdo nem custo."
        }
      ]
    },
    {
      "id": "x-c2-10",
      "ts": "2.2",
      "enunciado": "Uma tool MCP de deploy devolve sempre \"Operação falhou\", e o agente repete chamadas negadas por falta de permissão. Qual resposta de erro ajuda?",
      "certa": {
        "texto": "isError com categoria, isRetryable e descrição legível",
        "porque": "O agente distingue o que vale repetir."
      },
      "erradas": [
        {
          "texto": "Sucesso com corpo vazio para o agente seguir",
          "porque": "Esconde a falha."
        },
        {
          "texto": "A mesma informação em uma mensagem mais longa, educada e com pedido de desculpas",
          "porque": "Continua sem informação de decisão."
        },
        {
          "texto": "Encerrar a sessão do agente no primeiro erro",
          "porque": "Impede recuperação legítima."
        }
      ]
    },
    {
      "id": "x-c2-11",
      "ts": "2.3",
      "enunciado": "Um subagente que só deveria revisar código vem editando arquivos, porque herdou todas as ferramentas da sessão. O que fazer?",
      "certa": {
        "texto": "Declarar na definição dele apenas ferramentas de leitura",
        "porque": "Acesso restrito ao papel."
      },
      "erradas": [
        {
          "texto": "Pedir no prompt do subagente que evite editar arquivos sempre que for possível",
          "porque": "Orientação frágil."
        },
        {
          "texto": "Rodar o revisor depois de um git stash",
          "porque": "Não impede as edições."
        },
        {
          "texto": "Dar mais ferramentas para ele ter alternativas",
          "porque": "Aumenta o desvio de papel."
        }
      ]
    },
    {
      "id": "x-c2-12",
      "ts": "2.4",
      "enunciado": "O time quer o mesmo servidor MCP do rastreador de issues para todos no repositório, cada um com seu próprio token. Como configurar?",
      "certa": {
        "texto": ".mcp.json no repositório com o token em ${VARIAVEL} de ambiente",
        "porque": "Compartilha a configuração sem segredo no git."
      },
      "erradas": [
        {
          "texto": ".mcp.json no repositório com o token de um usuário de serviço escrito",
          "porque": "Versiona credencial."
        },
        {
          "texto": "~/.claude.json de cada dev, configurado à mão por cada um",
          "porque": "Não é compartilhado nem padronizado."
        },
        {
          "texto": "O token e a URL descritos no CLAUDE.md",
          "porque": "CLAUDE.md não configura servidores e exporia o segredo."
        }
      ]
    },
    {
      "id": "x-c2-13",
      "ts": "2.5",
      "enunciado": "Numa refatoração, o agente precisa achar todos os chamadores de uma função e depois todos os arquivos *.config.ts. Quais ferramentas nativas?",
      "certa": {
        "texto": "Grep para os chamadores e Glob para os arquivos por nome",
        "porque": "Conteúdo com Grep, caminhos com Glob."
      },
      "erradas": [
        {
          "texto": "Glob para os chamadores e Grep para os nomes de arquivo",
          "porque": "Inverte as funções."
        },
        {
          "texto": "Read em todos os arquivos e filtragem pelo modelo",
          "porque": "Consome contexto à toa."
        },
        {
          "texto": "Edit com um padrão amplo para localizar as ocorrências",
          "porque": "Edit modifica; não é busca."
        }
      ]
    },
    {
      "id": "x-c2-14",
      "ts": "2.5",
      "enunciado": "Ao aplicar uma correção, Edit falha porque o trecho alvo aparece cinco vezes iguais no arquivo, e só a terceira deve mudar. O que o agente faz se não conseguir ampliar o trecho para torná-lo único?",
      "certa": {
        "texto": "Ler o arquivo com Read e regravá-lo com Write",
        "porque": "Alternativa confiável quando não há âncora única."
      },
      "erradas": [
        {
          "texto": "Trocar de uma só vez as cinco ocorrências do trecho",
          "porque": "Altera o que não deve."
        },
        {
          "texto": "Repetir o Edit até acertar a terceira",
          "porque": "O resultado não muda."
        },
        {
          "texto": "Usar Glob para apontar a linha exata",
          "porque": "Glob casa caminhos de arquivo."
        }
      ]
    },
    {
      "id": "x-c2-15",
      "ts": "3.1",
      "enunciado": "Uma dev nova clona o repositório e o Claude Code dela não segue o padrão de commits que o resto do time vê. O padrão está no ~/.claude/CLAUDE.md de quem o criou. Qual correção?",
      "certa": {
        "texto": "Mover o padrão para o CLAUDE.md do projeto e versionar",
        "porque": "Passa a chegar a todos pelo git."
      },
      "erradas": [
        {
          "texto": "Pedir à dev que rode /memory para sincronizar",
          "porque": "/memory não copia arquivos entre máquinas."
        },
        {
          "texto": "Adicionar o padrão a permissions.allow",
          "porque": "Permissão não transmite convenção."
        },
        {
          "texto": "Enviar o arquivo pessoal por chat para cada novo integrante copiar na máquina",
          "porque": "Cópias manuais divergem."
        }
      ]
    },
    {
      "id": "x-c2-16",
      "ts": "3.2",
      "enunciado": "Sua skill de análise de impacto produz uma saída extensa e, depois dela, o Claude perde o foco na implementação. O que mudar na skill?",
      "certa": {
        "texto": "Adicionar context: fork ao frontmatter",
        "porque": "A análise roda isolada e volta resumida."
      },
      "erradas": [
        {
          "texto": "Adicionar argument-hint ao frontmatter",
          "porque": "Só orienta a chamada."
        },
        {
          "texto": "Mover o conteúdo da skill para o CLAUDE.md",
          "porque": "Passa a carregar sempre."
        },
        {
          "texto": "Renomear a skill para indicar que é longa",
          "porque": "Não altera o contexto."
        }
      ]
    },
    {
      "id": "x-c2-17",
      "ts": "3.3",
      "enunciado": "Uma regra de nomes para operações GraphQL usa paths: [\"src/api/*.graphql\"]. Ao editar src/pages/cart/query.graphql, ela não entra no contexto. O que corrigir?",
      "certa": {
        "texto": "Trocar o padrão para **/*.graphql",
        "porque": "O padrão passa a casar o tipo de arquivo em qualquer pasta."
      },
      "erradas": [
        {
          "texto": "Repetir a regra no CLAUDE.md da raiz",
          "porque": "Passa a carregar em toda sessão, inclusive sem GraphQL."
        },
        {
          "texto": "Retirar o campo paths do arquivo da regra",
          "porque": "Sem paths a regra carrega sempre, o que perde o carregamento condicional."
        },
        {
          "texto": "Mover a regra para ~/.claude/rules/",
          "porque": "Muda quem recebe a regra, não os arquivos que o padrão alcança."
        }
      ]
    },
    {
      "id": "x-c2-18",
      "ts": "3.4",
      "enunciado": "É preciso passar um identificador de correlação em 30 chamadas HTTP do serviço. O helper já existe, há um exemplo aplicado e os testes cobrem as chamadas. Como conduzir no Claude Code?",
      "certa": {
        "texto": "Executar direto, apontando o exemplo, e conferir com os testes",
        "porque": "A mudança é conhecida e repetitiva; o número de arquivos não cria decisão em aberto."
      },
      "erradas": [
        {
          "texto": "Abrir plan mode para comparar arquiteturas antes de cada chamada",
          "porque": "Não há alternativas de desenho a comparar."
        },
        {
          "texto": "Delegar a um subagente Explore que faça as trinta alterações",
          "porque": "O Explore serve para investigar, não para editar arquivos."
        },
        {
          "texto": "Criar uma skill com context: fork para cada chamada a alterar",
          "porque": "Acrescenta estrutura sem ganho para uma tarefa única."
        }
      ]
    },
    {
      "id": "x-c2-19",
      "ts": "3.5",
      "enunciado": "Ao gerar um parser de arquivos de retorno bancário, as descrições em texto produzem tratamentos diferentes para linhas de rodapé. O que mais ajuda?",
      "certa": {
        "texto": "Mostrar linhas reais anonimizadas com a saída esperada de cada uma",
        "porque": "Define o comportamento sem ambiguidade."
      },
      "erradas": [
        {
          "texto": "Descrever o rodapé com mais adjetivos",
          "porque": "Continua interpretável."
        },
        {
          "texto": "Pedir um parser tolerante, que aceite qualquer linha e ignore as que não reconhecer",
          "porque": "Mascara o requisito."
        },
        {
          "texto": "Aumentar o limite de turnos da sessão",
          "porque": "Não esclarece a regra."
        }
      ]
    },
    {
      "id": "x-c2-20",
      "ts": "3.6",
      "enunciado": "Um job roda claude -p para gerar o changelog. O passo seguinte precisa do texto final, do custo e do identificador da sessão, sem interpretar texto livre. O que acrescentar à chamada?",
      "certa": {
        "texto": "--output-format json",
        "porque": "A resposta vem em um objeto com o resultado e os metadados da execução."
      },
      "erradas": [
        {
          "texto": "Um pedido no prompt para terminar com o custo e a sessão",
          "porque": "O modelo não é a fonte confiável desses metadados."
        },
        {
          "texto": "--verbose, lendo os valores no log",
          "porque": "O log detalhado não é um contrato estável para o script."
        },
        {
          "texto": "--max-turns 1, para a saída vir curta",
          "porque": "Limita os turnos, sem estruturar a saída."
        }
      ]
    },
    {
      "id": "x-c2-21",
      "ts": "4.1",
      "enunciado": "O review gerado pelo seu time aponta muito estilo e poucos bugs, e os devs passaram a ignorá-lo. O prompt diz \"seja criterioso\". O que mudar?",
      "certa": {
        "texto": "Definir categorias a reportar e a ignorar, com exemplos de severidade",
        "porque": "Critérios explícitos aumentam a precisão."
      },
      "erradas": [
        {
          "texto": "Pedir que reporte somente os achados em que tiver alta confiança de estar certo",
          "porque": "Instrução vaga que não define categorias."
        },
        {
          "texto": "Reportar tudo e deixar o dev filtrar",
          "porque": "Mantém o ruído que causou o abandono."
        },
        {
          "texto": "Limitar a resposta a três comentários",
          "porque": "Corta quantidade sem melhorar a escolha."
        }
      ]
    },
    {
      "id": "x-c2-22",
      "ts": "4.2",
      "enunciado": "O Claude do seu time escreve achados de revisão em formatos variados, apesar de instruções detalhadas. Qual técnica tende a resolver?",
      "certa": {
        "texto": "Incluir poucos exemplos completos no formato local, problema, severidade e correção",
        "porque": "Exemplos fixam o formato."
      },
      "erradas": [
        {
          "texto": "Repetir a descrição textual do formato três vezes, em pontos diferentes do prompt",
          "porque": "A prosa já se mostrou insuficiente."
        },
        {
          "texto": "Pedir ao modelo que mantenha consistência",
          "porque": "Não mostra o que é consistente."
        },
        {
          "texto": "Converter a saída manualmente depois",
          "porque": "Não corrige a geração."
        }
      ]
    },
    {
      "id": "x-c2-23",
      "ts": "4.3",
      "enunciado": "Uma ferramenta do time extrai de PRs um JSON de metadados, em um modelo que aceita uso forçado de ferramenta. Com tool_choice \"auto\", às vezes volta texto livre. O tipo de PR não é conhecido e há um schema por tipo. O que usar?",
      "certa": {
        "texto": "tool_choice: {\"type\": \"any\"}",
        "porque": "Obriga uma tool e deixa escolher o schema."
      },
      "erradas": [
        {
          "texto": "tool_choice forçando o schema de bugfix",
          "porque": "Impõe o tipo errado nos demais."
        },
        {
          "texto": "Uma frase pedindo \"somente JSON\" mantendo \"auto\"",
          "porque": "Sem garantia de chamada."
        },
        {
          "texto": "tool_choice: {\"type\": \"none\"}",
          "porque": "Impede o uso de tools."
        }
      ]
    },
    {
      "id": "x-c2-24",
      "ts": "4.4",
      "enunciado": "O gerador de notas de versão valida a saída e repete quando falha. Um campo \"número do incidente\" falha sempre: a informação só existe num sistema não consultado. O que fazer?",
      "certa": {
        "texto": "Parar de repetir e fornecer a fonte ou permitir nulo",
        "porque": "Retry não cria dado ausente."
      },
      "erradas": [
        {
          "texto": "Repetir dez vezes com a mesma entrada",
          "porque": "Gasta sem mudar o resultado."
        },
        {
          "texto": "Exigir no prompt de retry que o campo venha obrigatoriamente preenchido",
          "porque": "Induz invenção."
        },
        {
          "texto": "Trocar o nome do campo no schema",
          "porque": "A informação continua ausente."
        }
      ]
    },
    {
      "id": "x-c2-25",
      "ts": "4.5",
      "enunciado": "O time quer gerar testes para 3.000 módulos durante o fim de semana, pagando menos, sem urgência. Qual abordagem?",
      "certa": {
        "texto": "Message Batches API, com custom_id por módulo e reenvio das falhas",
        "porque": "Trabalho tolerante a latência, com correlação."
      },
      "erradas": [
        {
          "texto": "Chamadas síncronas em sequência durante a semana",
          "porque": "Custo cheio sem necessidade."
        },
        {
          "texto": "Message Batches API, com o loop de execução de tools dentro de cada requisição do lote",
          "porque": "O batch não executa tools no meio da requisição."
        },
        {
          "texto": "Batch para um check que bloqueia cada merge",
          "porque": "Não há garantia de latência."
        }
      ]
    },
    {
      "id": "x-c2-26",
      "ts": "4.6",
      "enunciado": "Uma sessão do Claude Code implementou um módulo de criptografia e disse tê-lo revisado. Você quer uma segunda checagem útil. Qual?",
      "certa": {
        "texto": "Outra instância revisando o código sem o histórico da implementação",
        "porque": "Não carrega as justificativas do autor."
      },
      "erradas": [
        {
          "texto": "Pedir à mesma sessão que releia o módulo linha a linha com atenção redobrada",
          "porque": "Tende a confirmar as próprias decisões."
        },
        {
          "texto": "Pedir à mesma sessão uma nota de confiança",
          "porque": "Autoavaliação não é revisão."
        },
        {
          "texto": "Ativar raciocínio estendido na mesma sessão",
          "porque": "Parte das mesmas premissas."
        }
      ]
    },
    {
      "id": "x-c2-27",
      "ts": "5.1",
      "enunciado": "Numa longa sessão de depuração, após a compaction o Claude esquece os valores de timeout e os códigos de erro observados. O que teria protegido esses dados?",
      "certa": {
        "texto": "Registrá-los em um arquivo de notas consultado depois",
        "porque": "Ficam fora do histórico que é resumido."
      },
      "erradas": [
        {
          "texto": "Citá-los uma única vez no meio de uma mensagem longa enviada ao Claude",
          "porque": "Sujeitos ao resumo e ao efeito de posição."
        },
        {
          "texto": "Usar um modelo mais rápido na sessão",
          "porque": "Não preserva dados."
        },
        {
          "texto": "Desativar a leitura de arquivos grandes",
          "porque": "Não guarda o que já foi observado."
        }
      ]
    },
    {
      "id": "x-c2-28",
      "ts": "5.2",
      "enunciado": "Um dev pede ao Claude Code \"remova o código antigo de pagamento\" e há dois módulos que poderiam ser esse. Qual comportamento esperar de um bom fluxo?",
      "certa": {
        "texto": "Perguntar qual dos dois, mostrando a diferença entre eles",
        "porque": "Ambiguidade em ação destrutiva pede esclarecimento."
      },
      "erradas": [
        {
          "texto": "Remover o que tem menos referências",
          "porque": "Heurística numa ação arriscada."
        },
        {
          "texto": "Remover os dois e confiar no git para recuperar",
          "porque": "Faz mais que o pedido."
        },
        {
          "texto": "Remover o módulo que estiver há mais tempo sem commits, por ser o provável legado",
          "porque": "Data não define intenção."
        }
      ]
    },
    {
      "id": "x-c2-29",
      "ts": "5.3",
      "enunciado": "No seu orquestrador, o subagente de licenças não tem permissão para ler o registro de pacotes e o coordenador concluiu que \"nenhuma licença é problemática\". O que o subagente deveria ter feito?",
      "certa": {
        "texto": "Informar acesso negado, o que ficou sem checar e que repetir não resolve",
        "porque": "O coordenador não confunde falta de análise com aprovação."
      },
      "erradas": [
        {
          "texto": "Repetir a leitura com intervalos crescentes até o registro aceitar o acesso",
          "porque": "Erro de permissão não é transitório."
        },
        {
          "texto": "Devolver a lista de problemas vazia e registrar a falha só no log interno",
          "porque": "O coordenador continua concluindo o mesmo."
        },
        {
          "texto": "Estimar as licenças pelos nomes dos pacotes e devolver como verificadas",
          "porque": "Fabrica resultado no lugar da checagem."
        }
      ]
    },
    {
      "id": "x-c2-30",
      "ts": "5.4",
      "enunciado": "Você vai entender um repositório legado de 2 mil arquivos antes de corrigir um bug de estoque. Qual estratégia preserva o contexto?",
      "certa": {
        "texto": "Subagentes para perguntas específicas e notas com os achados",
        "porque": "Isola a saída verbosa e persiste o essencial."
      },
      "erradas": [
        {
          "texto": "Ler os 2 mil arquivos na sessão principal para ter a visão completa antes de começar",
          "porque": "Esgota a janela."
        },
        {
          "texto": "Perguntar sobre a arquitetura sem abrir arquivos",
          "porque": "Resposta genérica."
        },
        {
          "texto": "Rodar /clear após cada arquivo lido",
          "porque": "Perde a compreensão acumulada."
        }
      ]
    },
    {
      "id": "x-c2-31",
      "ts": "5.5",
      "enunciado": "Seu gerador de correções automáticas acerta 95% no geral e a gestão quer fazer merge sem revisão. O que exigir primeiro?",
      "certa": {
        "texto": "Taxa de acerto por tipo de mudança e linguagem, com amostragem contínua",
        "porque": "O geral pode esconder categorias arriscadas."
      },
      "erradas": [
        {
          "texto": "Que o modelo declare confiança alta em cada PR antes de o merge automático acontecer",
          "porque": "Sem calibração não vale como filtro."
        },
        {
          "texto": "Mais uma semana medindo só o número geral",
          "porque": "Continua agregado."
        },
        {
          "texto": "Merge automático dos PRs com poucas linhas",
          "porque": "Tamanho não mede correção."
        }
      ]
    },
    {
      "id": "x-c2-32",
      "ts": "5.6",
      "enunciado": "Um agente prepara um relatório técnico para escolher uma biblioteca a partir de benchmarks divergentes de datas diferentes. O que o relatório deve trazer?",
      "certa": {
        "texto": "Cada número com fonte, data e método, e a divergência anotada",
        "porque": "Permite julgar o conflito e o contexto."
      },
      "erradas": [
        {
          "texto": "A média dos benchmarks como valor oficial",
          "porque": "Mistura métodos e épocas."
        },
        {
          "texto": "Somente o benchmark mais recente que favorece a biblioteca recomendada no relatório",
          "porque": "Omite evidência contrária."
        },
        {
          "texto": "A conclusão sem números para simplificar",
          "porque": "Não há como verificar."
        }
      ]
    }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
