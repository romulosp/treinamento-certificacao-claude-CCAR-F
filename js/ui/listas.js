// Apresentação: lista de simulados e prova final, e créditos.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var E = node ? require('./estrutura') : g.CCARF.estrutura;
  var inicio = node ? require('./inicio') : g.CCARF.inicio;

  function simulados(ctx, ponto) {
    var doc = ctx.doc;
    D.limpar(ponto);
    D.juntar(ponto, [D.el(doc, 'h1', { texto: 'Simulados e prova final' }), D.el(doc, 'p', { class: 'suave', texto: E.CORTE })]);
    var pendentes = ctx.estudo.finalLiberada().pendentes;
    ctx.estudo.avaliacoes().forEach(function (a) {
      var m = a.modelo;
      ponto.appendChild(D.el(doc, 'article', { class: 'cartao trilha' }, [
        D.el(doc, 'h2', { texto: m.titulo }),
        D.el(doc, 'p', { texto: m.questoes + ' questões · ' + Math.round(m.segundos / 60) + ' minutos' }),
        D.el(doc, 'p', { texto: a.resultado ? inicio.estado(a.resultado) : 'Ainda não feito' }),
        a.liberada
          ? D.el(doc, 'a', { class: 'botao', href: 'prova.html?p=' + m.id, texto: 'Abrir' })
          : D.el(doc, 'p', { class: 'ambar', texto: 'Bloqueada. Falta aprovar: ' + pendentes.map(function (p) { return p.titulo; }).join('; ') + '.' })
      ]));
    });
    return 'simulados';
  }

  function creditos(ctx, ponto) {
    var doc = ctx.doc;
    D.limpar(ponto);
    D.juntar(ponto, [
      D.el(doc, 'h1', { texto: 'Créditos e licença' }),
      D.el(doc, 'p', { texto: E.AVISO }),
      D.el(doc, 'p', { texto: E.CORTE }),
      D.el(doc, 'p', { texto: 'Interface adaptada do projeto de treinamento em qualidade de software do mesmo autor. Fontes Inter e JetBrains Mono.' }),
      D.el(doc, 'p', {}, [D.el(doc, 'a', { href: 'LICENSE.txt', texto: 'Licença MIT' }), ' · ',
        D.el(doc, 'a', { href: 'THIRD-PARTY-NOTICES.md', texto: 'Avisos de terceiros' })])
    ]);
    return 'creditos';
  }

  var api = { simulados: simulados, creditos: creditos };
  if (node) { module.exports = api; } else { g.CCARF.listas = api; }
})(typeof window !== 'undefined' ? window : globalThis);
