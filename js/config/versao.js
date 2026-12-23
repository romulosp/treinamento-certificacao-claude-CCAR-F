// Versão semântica única do aplicativo. Ao mudar, registre em CHANGELOG.md.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var VERSAO = { numero: '0.4.0', data: '2026-12-22' };
  if (node) { module.exports = VERSAO; } else { g.CCARF = g.CCARF || {}; g.CCARF.versao = VERSAO; }
})(typeof window !== 'undefined' ? window : globalThis);
