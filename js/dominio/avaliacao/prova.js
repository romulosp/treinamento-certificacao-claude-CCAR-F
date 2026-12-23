// Avaliação: agregado Prova (uma Tentativa em andamento). O instante "agora" é injetado.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;

  function criar(modelo, sorteada, agora) {
    return { modeloId: modelo.id, inicio: agora, segundos: modelo.segundos, itens: sorteada.itens,
      cenarios: sorteada.cenarios, respostas: {}, marcadas: {}, atual: 0 };
  }
  function temItem(p, id) { return p.itens.some(function (i) { return i.id === id; }); }
  // O relógio conta a partir do início gravado, mesmo se a página foi fechada.
  function restante(p, agora) { return Math.max(0, p.segundos - Math.floor((agora - p.inicio) / 1000)); }
  function esgotado(p, agora) { return restante(p, agora) === 0; }

  function responder(p, id, posicao, agora) {
    if (!temItem(p, id) || [0, 1, 2, 3].indexOf(posicao) < 0 || esgotado(p, agora)) { return false; }
    p.respostas[id] = posicao;
    return true;
  }
  function marcar(p, id) {
    if (!temItem(p, id)) { return false; }
    if (p.marcadas[id]) { delete p.marcadas[id]; } else { p.marcadas[id] = true; }
    return true;
  }
  function irPara(p, n) { p.atual = Math.min(p.itens.length - 1, Math.max(0, n)); return p.atual; }
  function respondidas(p) { return p.itens.filter(function (i) { return p.respostas[i.id] !== undefined; }).length; }

  // Aceita um estado gravado só se estiver íntegro e as questões ainda existirem.
  function validar(p, buscar) {
    return !!p && typeof p === 'object' && typeof p.modeloId === 'string' && Number.isFinite(p.inicio) &&
      Number.isFinite(p.segundos) && Array.isArray(p.itens) && p.itens.length > 0 &&
      Array.isArray(p.cenarios) && !!p.respostas && typeof p.respostas === 'object' &&
      !!p.marcadas && typeof p.marcadas === 'object' && Number.isInteger(p.atual) && p.atual >= 0 && p.atual < p.itens.length &&
      p.itens.every(function (i) {
        return i && !!buscar(i.id) && Array.isArray(i.ordem) && i.ordem.length === 4 &&
          [0, 1, 2, 3].every(function (n) { return i.ordem.indexOf(n) >= 0; });
      });
  }

  var api = { criar: criar, restante: restante, esgotado: esgotado, responder: responder, marcar: marcar,
    irPara: irPara, respondidas: respondidas, validar: validar };
  if (node) { module.exports = api; } else { g.CCARF.prova = api; }
})(typeof window !== 'undefined' ? window : globalThis);
