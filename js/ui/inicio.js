// Apresentação: tela das trilhas.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var E = node ? require('./estrutura') : g.CCARF.estrutura;

  function estado(r) {
    if (!r) { return 'Teste não feito'; }
    return (r.aprovado ? 'Aprovado' : 'Ainda não aprovado') + ' · melhor nota ' + r.melhor;
  }

  function resumo(t) {
    var feitos = t.modulos.filter(function (m) { return m.concluido; }).length;
    var pct = t.modulos.length ? Math.floor(100 * feitos / t.modulos.length) : 0;
    var minutos = t.modulos.reduce(function (n, m) { return n + m.minutos; }, 0);
    return { pct: pct, texto: pct + '% concluído · ' + feitos + ' de ' + t.modulos.length + ' módulos · ≈ ' + minutos + ' min de leitura' };
  }

  function cartao(doc, t) {
    var sec = D.el(doc, 'section', { class: 'cartao trilha' }, [D.el(doc, 'h2', { texto: t.id.toUpperCase() + ' · ' + t.titulo })]);
    if (!t.modulos.length) {
      sec.appendChild(D.el(doc, 'p', { class: 'suave', texto: 'Conteúdo ainda não disponível.' }));
      return sec;
    }
    var r = resumo(t);
    D.juntar(sec, [
      D.el(doc, 'p', { class: 'suave', texto: r.texto }),
      D.el(doc, 'progress', { max: 100, value: r.pct, 'aria-label': 'Progresso da trilha ' + t.id.toUpperCase() }),
      D.el(doc, 'div', { class: 'linha' }, [
        D.el(doc, 'a', { class: 'botao', href: 'trilha.html?t=' + t.id, texto: r.pct ? 'Continuar na trilha' : 'Abrir trilha' }),
        t.simulado ? D.el(doc, 'a', { class: 'botao secundario', href: 'prova.html?p=' + t.simulado, texto: 'Simulado da trilha' }) : null,
        t.simuladoFeito ? D.el(doc, 'span', { class: 'suave', texto: estado(t.simuladoFeito) }) : null
      ])
    ]);
    return sec;
  }

  function tela(ctx, ponto) {
    var doc = ctx.doc;
    D.limpar(ponto);
    ponto.appendChild(D.el(doc, 'div', { class: 'bento pilha' }, [
      D.el(doc, 'p', { texto: E.AVISO }),
      D.el(doc, 'p', { texto: E.CORTE })
    ]));
    ponto.appendChild(D.el(doc, 'div', { class: 'grade trilhas' }, ctx.estudo.trilhas().map(function (t) { return cartao(doc, t); })));
    return 'inicio';
  }

  var api = { tela: tela, estado: estado, resumo: resumo };
  if (node) { module.exports = api; } else { g.CCARF.inicio = api; }
})(typeof window !== 'undefined' ? window : globalThis);
