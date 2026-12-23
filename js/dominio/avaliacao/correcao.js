// Avaliação: Correção de uma tentativa (nota, domínios, erradas e módulos a rever).
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var criterio = node ? require('./criterio') : g.CCARF.criterio;
  var curriculo = node ? require('../curriculo/curriculo') : g.CCARF.curriculo;

  // buscar(id) devolve a questão registrada; a alternativa original 0 é a certa.
  function corrigir(p, buscar, cfg) {
    var acertos = 0;
    var porDominio = {};
    var erradas = [];
    var acertadas = [];
    var rever = [];
    p.itens.forEach(function (item) {
      var q = buscar(item.id);
      var pos = p.respostas[item.id];
      var original = pos === undefined ? null : item.ordem[pos];
      var d = porDominio[q.dominio] = porDominio[q.dominio] || { acertos: 0, total: 0 };
      d.total++;
      if (original === 0) { acertos++; d.acertos++; acertadas.push(q.id); return; }
      var modulo = curriculo.idDe(q.ts);
      erradas.push({ id: q.id, escolhida: original, modulo: modulo });
      if (rever.indexOf(modulo) < 0) { rever.push(modulo); }
    });
    var total = p.itens.length;
    return { modeloId: p.modeloId, total: total, acertos: acertos, nota: criterio.nota(acertos, total, cfg),
      minimo: criterio.minimoDeAcertos(total, cfg), aprovado: criterio.aprovado(acertos, total, cfg),
      porDominio: porDominio, erradas: erradas, acertadas: acertadas, rever: rever.sort() };
  }

  var api = { corrigir: corrigir };
  if (node) { module.exports = api; } else { g.CCARF.correcao = api; }
})(typeof window !== 'undefined' ? window : globalThis);
