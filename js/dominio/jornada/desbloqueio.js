// Jornada: Desbloqueio da prova final e direito ao certificado.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var modelos = node ? require('../avaliacao/modelos') : g.CCARF.modelos;
  var progresso = node ? require('./progresso') : g.CCARF.progresso;

  // Exige os cinco simulados de trilha e o cumulativo (ou a liberação geral na configuração).
  function finalLiberada(pr, cfg) {
    var pendentes = modelos.listar(cfg).filter(function (m) {
      return (m.tipo === 'simulado' || m.tipo === 'cumulativo') && !progresso.aprovado(pr, m.id);
    });
    return { liberada: !!cfg.liberarProvaFinal || !pendentes.length,
      pendentes: pendentes.map(function (m) { return { id: m.id, titulo: m.titulo }; }) };
  }
  function certificado(pr) {
    var r = progresso.resultado(pr, 'final');
    return r && r.aprovado ? { nota: r.melhor, em: r.aprovadoEm } : null;
  }

  var api = { finalLiberada: finalLiberada, certificado: certificado };
  if (node) { module.exports = api; } else { g.CCARF.desbloqueio = api; }
})(typeof window !== 'undefined' ? window : globalThis);
