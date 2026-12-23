# Contrato do domínio (interfaces entre os contextos)

Scripts clássicos em UMD: no navegador tudo vive em `window.CCARF`; no Node usa-se `require`. Sem DOM nem armazenamento em `js/dominio`.

## Já prontos (T01)

- `js/config/exame.js` → `CCARF.config`
- `js/dominio/curriculo/catalogo.js` → `CCARF.catalogo` (DOMINIOS, TASK_STATEMENTS, TRILHAS, CENARIOS)
- `js/dominio/curriculo/curriculo.js` → `CCARF.curriculo` (validar, registrar, todos, daTrilha, obter)
- `js/dominio/questoes/questoes.js` → `CCARF.questoes` (registrar, obter(bancoId), bancoIds, porId). Questão registrada: `{id, ts, dominio, banco, cenario, enunciado, alternativas:[{texto, porque, correta}]}`, índice 0 é o certo; a tela embaralha.
- `js/conteudo/manifesto.js` → `CCARF.manifesto`: arquivos de conteúdo, na ordem de carga.

Ordem de carga nas páginas: config, catalogo, curriculo, questoes, guia-matriz, depois todos os arquivos do manifesto.

## Arquivo de aula

```js
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var r = curriculo.registrar({
    id: 'm4-1', trilha: 't1', tipo: 'estudo', taskStatement: '4.1',
    titulo: '...', resumo: 'uma ou duas frases',
    cenas: [ { titulo: '...', paragrafos: ['...'], codigo: { linguagem: 'json', texto: '...' } } ], // 3+; codigo é opcional
    cobertura: { K1: [1], K2: [1, 2], S1: [3] },   // todo item K e S da guia-matriz → números de cena (a partir de 1)
    armadilhas: ['...', '...', '...'],
    cartoes: [ { pergunta: '...', resposta: '...' } ], // 4+
    noExame: 'opcional', naDocumentacaoAtual: 'opcional, quando o produto mudou em relação ao guia',
    fontes: [ { titulo: '...', url: 'https://...', consultadoEm: '2026-12-21' } ]
  });
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
```

Orientação (T0): `id: 'orientacao', trilha: 't0', tipo: 'orientacao'`, sem taskStatement nem cobertura. Cenário (T6): `id: 'cenario-1', trilha: 't6', tipo: 'cenario', cenario: 'c1'`.

K1..Kn e S1..Sn seguem a ordem dos itens "Knowledge of" e "Skills in" do task statement no guia.

## Arquivo de banco

```js
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var questoes = node ? require('../../dominio/questoes/questoes') : g.CCARF.questoes;
  var r = questoes.registrar('m4-1', [
    { id: 'q-4.1-01', ts: '4.1', enunciado: '...',
      certa: { texto: '...', porque: '...' },
      erradas: [ { texto: '...', porque: '...' }, { texto: '...', porque: '...' }, { texto: '...', porque: '...' } ] }
  ]);
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
```

Banco de módulo: 10 questões, ids `q-<ts>-NN`. Banco da prova final: `registrar('c1', ...)`, 32 questões, ids `x-c1-NN`, com 8/6/6/6/6 nos domínios 1 a 5, espalhadas por todos os task statements de cada domínio; o enunciado começa pela situação do cenário.

Validar: `node tools/validar-conteudo.js <prefixos>`.

## A construir (T02)

- `js/dominio/avaliacao`: ModeloDeProva (teste, simulado, cumulativo, final), Sorteio com semente e cotas (≥1 questão por módulo em simulado; final com 4 cenários e cotas da config; não vistas primeiro), Correção, CritérioDeAprovação (`nota = max(100, floor(1000 * acertos / total))`, mínimo de acertos = ceil(total × notaOficial × (1 + margem) / escalaMaxima), sem erro de ponto flutuante).
- `js/dominio/jornada`: Progresso (aprovação não regride), Desbloqueio (final exige os 5 simulados de trilha e o cumulativo), CadernoDeErros (só ids; revisão em 1, 3 e 7 dias), Backup (importação mescla). Certificado com a final aprovada.

## Recursos de trilha (`js/conteudo/tN/extra.js`, um por trilha t1 a t5)

```js
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var resultados = [];
  resultados.push(curriculo.complementar('m4-1', {
    analogia: ['um ou dois parágrafos curtos com uma comparação do cotidiano'],
    exemplos: ['2 ou 3 situações de aplicação, ilustrativas, sem empresas reais'],
    caso: { situacao: '...', decisao: '...', resultado: '...' },
    esquema: { titulo: '...', legenda: 'frase que resume o fluxo', passos: [ { rotulo: 'até 3 palavras', texto: 'até 90 caracteres' } ] }, // 2 a 6 passos
    confira: [ { cena: 1, pergunta: '...', resposta: '...' } ], // 2 ou 3, em cenas diferentes
    dicas: ['2 ou 3 dicas de exame'],
    pratique: 'um exercício que o aluno consegue fazer no Claude Code ou na API, com o critério de "pronto"'
  }));
  var r = { ok: resultados.every(function (x) { return x.ok; }), problemas: [].concat.apply([], resultados.map(function (x) { return x.problemas; })) };
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
```

Ao rodar o validador, o arquivo da aula precisa ser carregado antes: `node tools/validar-conteudo.js t1` cobre aulas, bancos e extra da trilha. Teto de 300 linhas por arquivo de `js/` não vale para `js/conteudo/`.
