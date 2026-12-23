(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm2-4', trilha: 't2', tipo: 'estudo', taskStatement: '2.4',
    titulo: 'Integrar MCP servers no Claude Code e em agentes',
    resumo: 'Escopo certo, segredos fora do repositório, resources como catálogo e servidor pronto antes de construir um.',
    cenas: [
      { titulo: 'Do time ou só seu?', paragrafos: [
        'O servidor do time vai em .mcp.json na raiz do repositório, versionado: quem clona recebe. O servidor pessoal ou experimental fica no escopo de usuário, em ~/.claude.json, e vale em todos os seus projetos. Em sessões interativas, servidores de projeto pedem aprovação antes de serem usados.',
        'O que registra um servidor é essa configuração, feita no arquivo ou com o comando claude mcp add. O CLAUDE.md é um texto de instruções para o modelo: escrever nele o endereço de um servidor não conecta nada.'
      ], codigo: { linguagem: 'bash', texto: `claude mcp add --transport http jira --scope project https://mcp.exemplo.com/jira
claude mcp add --transport stdio rascunho --scope user -- node ~/mcp/rascunho.js` } },
      { titulo: 'Segredo não entra no Git', paragrafos: [
        '.mcp.json aceita expansão de variáveis: \${VAR} e \${VAR:-padrão}, em command, args, env, url e headers. O arquivo versionado cita o nome; cada pessoa e o CI fornecem o valor. Token colado no arquivo é vazamento, mesmo em repositório privado.',
        'Codificar o token em base64 não protege, porque qualquer pessoa decodifica. Também não coloque segredo no CLAUDE.md nem no texto do prompt: o CLAUDE.md é versionado junto com o projeto, e o que vai no prompt entra no contexto do modelo e pode aparecer em registros da execução.',
        'Se a variável citada não existir e não houver valor padrão, o Claude Code ainda carrega o servidor, avisa que a variável está faltando e usa o texto da referência sem expandir, o que faz a conexão falhar. Defina a variável no pipeline ou escreva um padrão com a forma \${VAR:-valor}. E o arquivo de projeto carregado é o .mcp.json: uma cópia com outro nome não é lida automaticamente.'
      ], codigo: { linguagem: 'json', texto: `{ "mcpServers": {
  "github": {
    "type": "http",
    "url": "\${GITHUB_MCP_URL:-https://api.githubcopilot.com/mcp/}",
    "headers": { "Authorization": "Bearer \${GITHUB_TOKEN}" }
  } } }` } },
      { titulo: 'Tudo disponível junto', paragrafos: [
        'As ferramentas de todos os servidores configurados são descobertas na conexão e ficam disponíveis ao mesmo tempo. Isso dá composição (ler o ticket e consultar o banco), mas também concorrência entre ferramentas parecidas. Configure só o que o projeto usa.',
        'Se o agente insiste em Grep quando há uma busca semântica de código no MCP, a description provavelmente é fraca. Diga o que ela devolve que o Grep não devolve, quando preferi-la e dê exemplos.'
      ], codigo: { linguagem: 'text', texto: `search_code: "Busca referências por símbolo em todos os repositórios,
resolvendo aliases e re-exports. Retorna arquivo, linha e quem chama.
Prefira a busca textual apenas para strings literais no repositório atual."` } },
      { titulo: 'Resources como catálogo', paragrafos: [
        'Sem um mapa, o agente gasta chamadas listando tabelas e abrindo tickets para descobrir o que existe. Exponha catálogos como MCP resources (resumo de issues, árvore de documentação, schema do banco): a aplicação traz o mapa e as ferramentas fazem as ações. No Claude Code, referencie com @servidor:protocolo://caminho.',
        'Resource é conteúdo para contexto; não use para operações com efeito, e não publique um catálogo gigante que ocupa a janela inteira.'
      ], codigo: { linguagem: 'text', texto: `> Compare @db:schema://vendas com @docs:file://api/pedidos` } },
      { titulo: 'Construir ou adotar', paragrafos: [
        'Para integração padrão (Jira, GitHub, Slack), prefira um servidor existente e mantido, avaliando a origem e as permissões, porque ele roda com seus dados. Reserve servidor próprio para fluxos específicos do time, como publicar no seu portal de releases com as suas regras.',
        'Servidores de terceiros que seguem o protocolo MCP funcionam tanto no Claude Code quanto em agentes feitos com o Agent SDK. Não é preciso reescrevê-los para usá-los, e criar ferramentas próprias que só repetem o que Read e Grep já fazem não justifica um servidor.'
      ] }
    ],
    cobertura: { K1: [1], K2: [2], K3: [3], K4: [4], S1: [2], S2: [1], S3: [3], S4: [5], S5: [4] },
    armadilhas: [
      'Colocar servidor experimental em .mcp.json e impô-lo ao time.',
      'Commitar token em vez de usar expansão de variável.',
      'Escrever um servidor de Jira do zero para o caso padrão.',
      'Description curta que faz o agente preferir Grep à ferramenta melhor.'
    ],
    cartoes: [
      { pergunta: 'Onde fica o servidor compartilhado?', resposta: '.mcp.json na raiz do projeto, versionado.' },
      { pergunta: 'E o pessoal?', resposta: 'Escopo de usuário, em ~/.claude.json.' },
      { pergunta: 'Como tratar tokens?', resposta: 'Expansão como \${GITHUB_TOKEN}, com o valor no ambiente.' },
      { pergunta: 'Para que servem resources?', resposta: 'Expor catálogos e conteúdo, reduzindo chamadas exploratórias.' }
    ],
    naDocumentacaoAtual: 'Há três escopos: local (padrão do claude mcp add, só neste projeto, em ~/.claude.json), project (.mcp.json) e user (~/.claude.json). Com tool search, ligado por padrão, só nomes e instruções do servidor carregam no início e as definições são buscadas sob demanda. Em claude -p e no Agent SDK, servidores de projeto carregam sem pedir aprovação.',
    fontes: [
      { titulo: 'Claude Code: MCP', url: 'https://code.claude.com/docs/en/mcp', consultadoEm: '2026-12-22' },
      { titulo: 'Claude Agent SDK: MCP', url: 'https://code.claude.com/docs/en/agent-sdk/mcp', consultadoEm: '2026-12-22' },
      { titulo: 'MCP specification: Resources', url: 'https://modelcontextprotocol.io/specification/2025-11-25/server/resources', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
