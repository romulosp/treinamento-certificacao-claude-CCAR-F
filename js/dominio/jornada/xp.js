// Jornada: XP e faixas, calculados dos resultados. Não liberam nem bloqueiam nada.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var APROVACAO = 100;
  var BONUS = 50;
  var NOTA_BONUS = 900;
  var FAIXAS = [
    { nome: 'Faixa branca', xp: 0 }, { nome: 'Faixa amarela', xp: 200 }, { nome: 'Faixa verde', xp: 500 },
    { nome: 'Faixa azul', xp: 1000 }, { nome: 'Faixa roxa', xp: 1800 }, { nome: 'Faixa preta', xp: 2800 }
  ];

  function total(progresso) {
    return Object.keys(progresso.resultados).reduce(function (soma, id) {
      var r = progresso.resultados[id];
      return r.aprovado ? soma + APROVACAO + (r.melhor >= NOTA_BONUS ? BONUS : 0) : soma;
    }, 0);
  }
  function faixa(xp) {
    var i = 0;
    while (i + 1 < FAIXAS.length && xp >= FAIXAS[i + 1].xp) { i++; }
    var prox = FAIXAS[i + 1] || null;
    return { nome: FAIXAS[i].nome, xp: xp, proxima: prox ? prox.nome : null, falta: prox ? prox.xp - xp : 0 };
  }

  var api = { total: total, faixa: faixa, FAIXAS: FAIXAS };
  if (node) { module.exports = api; } else { g.CCARF.xp = api; }
})(typeof window !== 'undefined' ? window : globalThis);
