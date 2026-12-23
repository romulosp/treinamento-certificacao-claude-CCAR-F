// ID de cliente OAuth da Web, público por natureza (não é segredo), o mesmo do treinamento-qa.
// Só funciona em HTTPS, numa origem autorizada no Google Cloud. 'DEFINIR' desativa o recurso.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var CONFIG = { clientId: '715688086076-hr2j3ua3tb92ouq804fb8ohmnjm4ppbp.apps.googleusercontent.com' };
  if (node) { module.exports = CONFIG; } else { g.CCARF = g.CCARF || {}; g.CCARF.google = CONFIG; }
})(typeof window !== 'undefined' ? window : globalThis);
