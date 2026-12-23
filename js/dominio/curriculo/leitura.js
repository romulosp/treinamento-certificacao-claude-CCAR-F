// Currículo: tempo estimado de leitura de um módulo, a 200 palavras por minuto.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var POR_MINUTO = 200;

  function contar(v) {
    if (typeof v === 'string') { return v.split(/\s+/).filter(Boolean).length; }
    if (!v || typeof v !== 'object') { return 0; }
    return Object.keys(v).reduce(function (n, k) { return n + contar(v[k]); }, 0);
  }
  function minutos(m) {
    var lido = [m.resumo, m.cenas, m.armadilhas, m.cartoes, m.noExame, m.naDocumentacaoAtual, m.complemento];
    return Math.max(1, Math.ceil(contar(lido) / POR_MINUTO));
  }

  var api = { minutos: minutos, POR_MINUTO: POR_MINUTO };
  if (node) { module.exports = api; } else { g.CCARF.leitura = api; }
})(typeof window !== 'undefined' ? window : globalThis);
