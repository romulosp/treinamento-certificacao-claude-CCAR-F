// Avaliação: CritérioDeAprovação. O corte vem só da configuração (nota oficial mais a margem).
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;

  function nota(acertos, total, cfg) {
    return Math.max(cfg.escalaMinima, Math.floor(cfg.escalaMaxima * acertos / total));
  }
  // Teto de total x corte, só com inteiros (a margem entra em pontos-base).
  function minimoDeAcertos(total, cfg) {
    var num = total * cfg.notaOficial * (10000 + Math.round(cfg.margem * 10000));
    var den = cfg.escalaMaxima * 10000;
    return Math.floor((num + den - 1) / den);
  }
  function notaDeCorte(cfg) {
    return cfg.notaOficial * (10000 + Math.round(cfg.margem * 10000)) / 10000;
  }
  function aprovado(acertos, total, cfg) { return total > 0 && acertos >= minimoDeAcertos(total, cfg); }

  var api = { nota: nota, minimoDeAcertos: minimoDeAcertos, notaDeCorte: notaDeCorte, aprovado: aprovado };
  if (node) { module.exports = api; } else { g.CCARF.criterio = api; }
})(typeof window !== 'undefined' ? window : globalThis);
