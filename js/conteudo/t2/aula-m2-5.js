(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm2-5', trilha: 't2', tipo: 'estudo', taskStatement: '2.5',
    titulo: 'Ferramentas nativas: Read, Write, Edit, Bash, Grep e Glob',
    resumo: 'Escolher a ferramenta certa para procurar, ler e alterar, e explorar uma base de código sem encher o contexto.',
    cenas: [
      { titulo: 'Conteúdo ou nome?', paragrafos: [
        'Grep procura dentro dos arquivos: quem chama calcularFrete, onde nasce a mensagem "saldo insuficiente", quem importa o módulo antigo. Glob procura por caminho e nome: todos os **/*.test.tsx, os arquivos de migração. Usar Glob para achar chamadas, ou Grep para listar arquivos por extensão, é o erro clássico.',
        'Read abre o conteúdo de um arquivo cujo caminho você já conhece; ele não lista pastas nem procura. Grep e Glob apenas localizam e não alteram nada.',
        'Nas versões atuais do Claude Code em Linux, macOS e WSL, Grep e Glob não vêm no conjunto padrão. Isso não é defeito de instalação e não exige servidor MCP: o Claude faz as mesmas buscas com os comandos grep e find por meio do Bash. A diferença entre procurar no conteúdo e procurar por nome continua valendo.'
      ], codigo: { linguagem: 'text', texto: `Grep  pattern: "calcularFrete\\("      glob: "src/**/*.ts"
Grep  pattern: "saldo insuficiente"
Glob  pattern: "**/*.test.tsx"` } },
      { titulo: 'Alterar: Edit primeiro', paragrafos: [
        'Edit troca um trecho exato e exige que ele seja único no arquivo. É barato e não toca no resto. Se o trecho se repete, amplie-o com contexto vizinho até ficar único. Quando não houver âncora única, o caminho que o exame espera é Read do arquivo inteiro seguido de Write.',
        'Write substitui o arquivo todo: ótimo para arquivo novo; perigoso se você não leu o conteúdo atual. Bash fica para executar: testes, build, git.',
        'Edit tem a opção de substituir todas as ocorrências, chamada replace_all. Ela serve quando todas devem mudar; se só uma deve mudar, usá-la estraga as demais. Repetir o mesmo Edit ambíguo dá a mesma falha.'
      ], codigo: { linguagem: 'text', texto: `Edit  old_string: "timeout: 30"        -> falha: aparece 4 vezes
Edit  old_string: "pagamento:\\n  timeout: 30"  -> único
Read + Write                               -> fallback confiável` } },
      { titulo: 'Explorar aos poucos', paragrafos: [
        'Ler cinquenta arquivos de saída para "entender o projeto" gasta o contexto antes da primeira conclusão. Comece por Grep para achar pontos de entrada (rotas, handlers, o texto do erro), leia esses arquivos, siga os imports e repita. Cada leitura responde a uma pergunta.'
      ], codigo: { linguagem: 'text', texto: `Grep "POST /estornos" -> routes.ts
Read routes.ts        -> EstornoController
Grep "class EstornoController" -> Read -> chama RefundService
Grep "RefundService"  -> quem mais usa` } },
      { titulo: 'Rastrear através de wrappers', paragrafos: [
        'Um barrel ou wrapper reexporta a função com outro nome. Procurar só o nome original subestima o uso. Primeiro identifique todos os nomes exportados no módulo e nos reexports; depois procure cada um na base inteira.'
      ], codigo: { linguagem: 'typescript', texto: `// pagamentos/index.ts
export { cobrar as chargeCustomer } from './gateway';
export const cobrarComRetry = comRetry(cobrar);
// buscar: cobrar, chargeCustomer, cobrarComRetry` } }
    ],
    cobertura: { K1: [1], K2: [1], K3: [2], K4: [2], S1: [1], S2: [1], S3: [2], S4: [3], S5: [4] },
    armadilhas: [
      'Ler a base inteira antes de saber o que procurar.',
      'Usar Glob para procurar texto dentro de arquivos.',
      'Reescrever com Write sem ter lido o conteúdo atual.',
      'Procurar só o nome original e ignorar aliases de reexport.'
    ],
    cartoes: [
      { pergunta: 'Grep ou Glob para achar chamadores?', resposta: 'Grep, que busca no conteúdo.' },
      { pergunta: 'Edit falhou por texto repetido?', resposta: 'Ampliar a âncora; sem âncora única, Read e Write.' },
      { pergunta: 'Primeiro passo numa base desconhecida?', resposta: 'Grep por pontos de entrada e Read seguindo imports.' },
      { pergunta: 'Como rastrear uso via wrappers?', resposta: 'Listar os nomes exportados e procurar cada um.' }
    ],
    naDocumentacaoAtual: 'No Claude Code atual, Grep e Glob vêm no conjunto padrão no Windows; em macOS, Linux e WSL ficam de fora e o Claude busca com find e grep via Bash. Edit também tem replace_all, e modelos novos podem editar sem um Read prévio em certas condições. Para o exame, Grep busca conteúdo e Glob busca caminhos.',
    fontes: [
      { titulo: 'Claude Code: Tools reference', url: 'https://code.claude.com/docs/en/tools-reference', consultadoEm: '2026-12-21' }
    ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
