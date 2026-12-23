// Apresentação: uma questão de escolha única e a explicação das quatro alternativas.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var LETRAS = ['A', 'B', 'C', 'D'];

  // ordem[posição exibida] = índice original da alternativa.
  function campo(doc, q, ordem, marcada, aoEscolher) {
    var fs = D.el(doc, 'fieldset', { class: 'questao' }, [D.el(doc, 'legend', { texto: q.enunciado })]);
    ordem.forEach(function (original, pos) {
      var radio = D.el(doc, 'input', { type: 'radio', name: 'q-' + q.id, value: pos, checked: marcada === pos });
      radio.addEventListener('change', function () { aoEscolher(pos); });
      fs.appendChild(D.el(doc, 'label', { class: 'opcao' }, [radio,
        D.el(doc, 'span', { class: 'letra', texto: LETRAS[pos] }), D.el(doc, 'span', { texto: q.alternativas[original].texto })]));
    });
    return fs;
  }

  function explicacao(doc, q, ordem, escolhida) {
    return D.el(doc, 'ul', { class: 'explicacao' }, ordem.map(function (original, pos) {
      var a = q.alternativas[original];
      var marcas = (a.correta ? ' (correta)' : '') + (escolhida === original ? ' (sua resposta)' : '');
      return D.el(doc, 'li', {}, [
        D.el(doc, 'strong', { class: a.correta ? 'certa' : null, texto: LETRAS[pos] + '. ' + a.texto + marcas }),
        D.el(doc, 'div', { texto: a.porque })
      ]);
    }));
  }

  var api = { LETRAS: LETRAS, campo: campo, explicacao: explicacao };
  if (node) { module.exports = api; } else { g.CCARF.questaoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);
