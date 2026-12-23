// Jornada: agregado Progresso. Uma aprovação conquistada nunca regride.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var caderno = node ? require('./caderno') : g.CCARF.caderno;

  function vazio() { return { v: 1, seq: 0, nome: '', vistas: {}, lidas: {}, resultados: {}, caderno: {} }; }

  function marcarVistas(pr, ids) {
    ids.forEach(function (id) { pr.seq++; pr.vistas[id] = pr.seq; });
    return pr;
  }
  function marcarLida(pr, moduloId) { pr.lidas[moduloId] = true; return pr; }

  function registrarResultado(pr, r, agora) {
    var a = Object.prototype.hasOwnProperty.call(pr.resultados, r.modeloId) ? pr.resultados[r.modeloId] : null;
    var passou = !!(a && a.aprovado) || r.aprovado;
    pr.resultados[r.modeloId] = {
      aprovado: passou,
      melhor: Math.max(a ? a.melhor : 0, r.nota),
      ultima: r.nota,
      tentativas: (a ? a.tentativas : 0) + 1,
      aprovadoEm: a && a.aprovadoEm ? a.aprovadoEm : (r.aprovado ? agora : 0),
      ultimaEm: agora
    };
    caderno.registrarErros(pr.caderno, r.erradas.map(function (e) { return e.id; }), agora);
    return pr;
  }
  function resultado(pr, modeloId) {
    return Object.prototype.hasOwnProperty.call(pr.resultados, modeloId) ? pr.resultados[modeloId] : null;
  }
  function aprovado(pr, modeloId) { var r = resultado(pr, modeloId); return !!(r && r.aprovado); }

  var api = { vazio: vazio, marcarVistas: marcarVistas, marcarLida: marcarLida, registrarResultado: registrarResultado,
    resultado: resultado, aprovado: aprovado };
  if (node) { module.exports = api; } else { g.CCARF.progresso = api; }
})(typeof window !== 'undefined' ? window : globalThis);
