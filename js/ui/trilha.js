// Apresentação: página de uma trilha, com linha do tempo dos módulos.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var inicio = node ? require('./inicio') : g.CCARF.inicio;

  function situacao(m) {
    if (m.teste && m.teste.aprovado) { return { texto: 'Aprovado', classe: 'chip verde' }; }
    if (m.lida) { return { texto: 'Lida', classe: 'chip azul' }; }
    return { texto: 'A ler', classe: 'chip suave' };
  }

  function etapa(doc, m, atual) {
    var s = situacao(m);
    return D.el(doc, 'li', { class: 'cartao etapa' + (m.concluido ? ' feita' : '') + (atual ? ' atual' : '') }, [
      D.el(doc, 'div', { class: 'entre' }, [D.el(doc, 'h2', { texto: m.titulo }), D.el(doc, 'span', { class: s.classe, texto: s.texto })]),
      D.el(doc, 'p', { texto: m.resumo }),
      D.el(doc, 'div', { class: 'linha' }, [
        D.el(doc, 'span', { class: 'suave', texto: '≈ ' + m.minutos + ' min' + (m.teste ? ' · melhor nota ' + m.teste.melhor : '') }),
        D.el(doc, 'a', { class: atual ? 'botao' : 'botao secundario', href: 'aula.html?m=' + m.id, texto: atual ? 'Continuar' : 'Ler aula' }),
        m.tipo === 'estudo' ? D.el(doc, 'a', { href: 'prova.html?p=teste-' + m.id, texto: 'Teste do módulo' }) : null
      ])
    ]);
  }

  function tela(ctx, ponto, id) {
    var doc = ctx.doc;
    var t = ctx.estudo.trilhas().filter(function (x) { return x.id === id; })[0];
    D.limpar(ponto);
    if (!t || !t.modulos.length) {
      D.juntar(ponto, [D.el(doc, 'h1', { texto: 'Trilha não encontrada' }),
        D.el(doc, 'a', { class: 'botao', href: 'index.html', texto: 'Voltar às trilhas' })]);
      return 'ausente';
    }
    var proximo = t.modulos.filter(function (m) { return !m.concluido; })[0];
    var r = inicio.resumo(t);
    D.juntar(ponto, [
      D.el(doc, 'p', { class: 'migalhas' }, [D.el(doc, 'a', { href: 'index.html', texto: 'Trilhas' }), ' / ' + t.id.toUpperCase()]),
      D.el(doc, 'h1', { texto: t.titulo }),
      D.el(doc, 'p', { class: 'suave', texto: r.texto }),
      D.el(doc, 'progress', { max: 100, value: r.pct, 'aria-label': 'Progresso da trilha' }),
      D.el(doc, 'ol', { class: 'linha-tempo' }, t.modulos.map(function (m) { return etapa(doc, m, !!proximo && m.id === proximo.id); })),
      t.simulado ? D.el(doc, 'p', {}, [D.el(doc, 'a', { class: 'botao secundario', href: 'prova.html?p=' + t.simulado, texto: 'Simulado da trilha' }),
        t.simuladoFeito ? ' ' + inicio.estado(t.simuladoFeito) : '']) : null
    ]);
    return 'trilha';
  }

  var api = { tela: tela };
  if (node) { module.exports = api; } else { g.CCARF.trilhaUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);
