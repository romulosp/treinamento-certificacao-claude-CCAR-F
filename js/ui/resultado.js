// Apresentação: resultado com nota, domínios, erradas com justificativa e módulos a rever.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var E = node ? require('./estrutura') : g.CCARF.estrutura;
  var Q = node ? require('./questao') : g.CCARF.questaoUi;
  var catalogo = node ? require('../dominio/curriculo/catalogo') : g.CCARF.catalogo;

  function linkModulo(ctx, id) {
    var m = ctx.estudo.modulo(id);
    return D.el(ctx.doc, 'a', { href: 'aula.html?m=' + id, texto: m ? m.titulo : 'Módulo ' + id.slice(1).replace('-', '.') });
  }

  function dominios(doc, porDominio) {
    var linhas = catalogo.DOMINIOS.filter(function (d) { return porDominio[d.id]; }).map(function (d) {
      var x = porDominio[d.id];
      return D.el(doc, 'tr', {}, [D.el(doc, 'td', { texto: d.id + '. ' + d.nome }),
        D.el(doc, 'td', { texto: x.acertos + ' de ' + x.total }),
        D.el(doc, 'td', { texto: Math.round(100 * x.acertos / x.total) + '%' })]);
    });
    return D.el(doc, 'table', { class: 'tabela' }, [D.el(doc, 'tbody', {}, linhas)]);
  }

  function tela(ctx, ponto, r) {
    var doc = ctx.doc;
    var ordens = {};
    r.itens.forEach(function (i) { ordens[i.id] = i.ordem; });
    D.limpar(ponto);
    D.juntar(ponto, [
      D.el(doc, 'h1', { texto: 'Resultado: ' + r.modelo.titulo }),
      D.el(doc, 'div', { class: 'cartao resultado', role: 'status' }, [
        D.el(doc, 'h2', { class: r.aprovado ? 'verde' : 'vermelho', texto: r.aprovado ? 'Aprovado' : 'Não aprovado' }),
        D.el(doc, 'p', { class: 'nota', texto: 'Nota ' + r.nota + ' · ' + r.acertos + ' de ' + r.total + ' acertos · mínimo ' + r.minimo }),
        D.el(doc, 'p', { class: 'suave', texto: E.CORTE })
      ]),
      D.el(doc, 'h2', { texto: 'Acertos por domínio' }),
      dominios(doc, r.porDominio),
      r.rever.length ? D.el(doc, 'h2', { texto: 'Módulos a rever' }) : null,
      r.rever.length ? D.el(doc, 'ul', {}, r.rever.map(function (id) { return D.el(doc, 'li', {}, [linkModulo(ctx, id)]); })) : null,
      D.el(doc, 'h2', { texto: r.erradas.length ? 'Questões erradas' : 'Nenhuma questão errada' })
    ]);
    r.erradas.forEach(function (e) {
      var q = ctx.provas.buscar(e.id);
      ponto.appendChild(D.el(doc, 'article', { class: 'cartao revisar-item' }, [
        D.el(doc, 'h3', { texto: q.enunciado }),
        e.escolhida === null ? D.el(doc, 'p', { class: 'ambar', texto: 'Sem resposta.' }) : null,
        Q.explicacao(doc, q, ordens[e.id], e.escolhida),
        D.el(doc, 'p', {}, ['Rever: ', linkModulo(ctx, e.modulo)])
      ]));
    });
    D.juntar(ponto, [D.el(doc, 'p', {}, [
      D.el(doc, 'a', { class: 'botao', href: 'prova.html?p=' + r.modeloId, texto: 'Nova tentativa' }), ' ',
      D.el(doc, 'a', { class: 'botao secundario', href: 'simulados.html', texto: 'Simulados' }), ' ',
      r.aprovado && r.modeloId === 'final' ? D.el(doc, 'a', { class: 'botao', href: 'certificado.html', texto: 'Ver certificado' }) : null
    ])]);
    return 'resultado';
  }

  var api = { tela: tela };
  if (node) { module.exports = api; } else { g.CCARF.resultado = api; }
})(typeof window !== 'undefined' ? window : globalThis);
