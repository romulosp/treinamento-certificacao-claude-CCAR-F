// Quantos itens "Knowledge of" (K) e "Skills in" (S) o guia oficial v1.2 lista em cada task statement.
// Contagem feita sobre o guia; o texto do guia não é reproduzido aqui.
(function (g) {
  'use strict';
  var MATRIZ = {"1.1": {"k": 3, "s": 3}, "1.2": {"k": 4, "s": 4}, "1.3": {"k": 4, "s": 4}, "1.4": {"k": 3, "s": 3}, "1.5": {"k": 3, "s": 3}, "1.6": {"k": 3, "s": 3}, "1.7": {"k": 4, "s": 4}, "2.1": {"k": 4, "s": 4}, "2.2": {"k": 4, "s": 4}, "2.3": {"k": 4, "s": 5}, "2.4": {"k": 4, "s": 5}, "2.5": {"k": 4, "s": 5}, "3.1": {"k": 5, "s": 5}, "3.2": {"k": 4, "s": 5}, "3.3": {"k": 3, "s": 3}, "3.4": {"k": 4, "s": 4}, "3.5": {"k": 4, "s": 5}, "3.6": {"k": 7, "s": 7}, "4.1": {"k": 3, "s": 3}, "4.2": {"k": 4, "s": 5}, "4.3": {"k": 4, "s": 6}, "4.4": {"k": 4, "s": 4}, "4.5": {"k": 4, "s": 4}, "4.6": {"k": 3, "s": 3}, "5.1": {"k": 5, "s": 6}, "5.2": {"k": 4, "s": 5}, "5.3": {"k": 4, "s": 4}, "5.4": {"k": 4, "s": 5}, "5.5": {"k": 4, "s": 4}, "5.6": {"k": 4, "s": 5}};
  if (typeof module === 'object' && module.exports) { module.exports = MATRIZ; } else { (g.CCARF = g.CCARF || {}).guiaMatriz = MATRIZ; }
})(typeof window !== 'undefined' ? window : globalThis);
