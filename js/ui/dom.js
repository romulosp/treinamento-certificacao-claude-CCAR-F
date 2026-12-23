// Apresentação: criação de elementos. Texto sempre por textContent, nunca HTML.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;

  function el(doc, tag, attrs, filhos) {
    var e = doc.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false || /^on/i.test(k)) { return; }
      if (k === 'texto') { e.textContent = String(v); return; }
      if (k === 'href' && /^\s*javascript:/i.test(String(v))) { return; }
      e.setAttribute(k, v === true ? '' : String(v));
    });
    (filhos || []).forEach(function (f) {
      if (f == null || f === false) { return; }
      e.appendChild(typeof f === 'string' ? doc.createTextNode(f) : f);
    });
    return e;
  }
  function botao(doc, texto, classe, aoClicar) {
    var b = el(doc, 'button', { type: 'button', class: classe || 'botao', texto: texto });
    if (aoClicar) { b.addEventListener('click', aoClicar); }
    return b;
  }
  function limpar(e) { e.textContent = ''; return e; }
  function juntar(pai, filhos) { filhos.forEach(function (f) { if (f) { pai.appendChild(f); } }); return pai; }
  function data(ms) {
    var d = new Date(ms);
    function dois(n) { return (n < 10 ? '0' : '') + n; }
    return dois(d.getDate()) + '/' + dois(d.getMonth() + 1) + '/' + d.getFullYear();
  }
  // "2026-12-21" vira "21/12/2026" sem passar por fuso horário.
  function dataIso(s) { return String(s).split('-').reverse().join('/'); }

  var api = { el: el, botao: botao, limpar: limpar, juntar: juntar, data: data, dataIso: dataIso };
  if (node) { module.exports = api; } else { g.CCARF.dom = api; }
})(typeof window !== 'undefined' ? window : globalThis);
