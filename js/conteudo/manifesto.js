// Lista fixa dos arquivos de conteúdo, na ordem de carga. As páginas e as ferramentas usam esta lista.
(function (g) {
  'use strict';
  var TS = { t1: '4.1 4.2 4.3 4.4 4.5 4.6', t2: '2.1 2.2 2.3 2.4 2.5', t3: '1.1 1.2 1.3 1.4 1.5 1.6 1.7',
    t4: '5.1 5.2 5.3 5.4 5.5 5.6', t5: '3.1 3.2 3.3 3.4 3.5 3.6' };
  var arquivos = ['t0/aula-orientacao.js'];
  Object.keys(TS).forEach(function (t) {
    TS[t].split(' ').forEach(function (ts) {
      var m = 'm' + ts.replace('.', '-');
      arquivos.push(t + '/aula-' + m + '.js', t + '/banco-' + m + '.js');
    });
  });
  // Um arquivo de recursos de trilha por trilha de estudo, depois das aulas.
  Object.keys(TS).forEach(function (t) { arquivos.push(t + '/extra.js'); });
  [1, 2, 3, 4, 5, 6].forEach(function (n) { arquivos.push('t6/aula-cenario-' + n + '.js', 'exame/banco-c' + n + '.js'); });
  if (typeof module === 'object' && module.exports) { module.exports = arquivos; } else { (g.CCARF = g.CCARF || {}).manifesto = arquivos; }
})(typeof window !== 'undefined' ? window : globalThis);
