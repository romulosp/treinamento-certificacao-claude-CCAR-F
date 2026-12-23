// Apresentação: caderno de erros com revisão em 1, 3 e 7 dias.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var Q = node ? require('./questao') : g.CCARF.questaoUi;

  function cartao(ctx, r) {
    var doc = ctx.doc;
    var q = r.questao;
    var escolhida = null;
    var retorno = D.el(doc, 'div', { role: 'status' });
    var caixa = D.el(doc, 'article', { class: 'cartao revisar-item' }, [
      D.el(doc, 'p', { class: 'rotulo', texto: 'Errada ' + r.erros + ' vez(es) · task statement ' + q.ts })
    ]);
    if (!r.devida) {
      D.juntar(caixa, [D.el(doc, 'h3', { texto: q.enunciado }), D.el(doc, 'p', { class: 'suave', texto: 'Volta em ' + D.data(r.proxima) + '.' })]);
      return caixa;
    }
    var campo = Q.campo(doc, q, r.ordem, null, function (pos) { escolhida = pos; });
    var botao = D.botao(doc, 'Conferir', 'botao', function () {
      if (escolhida === null) { retorno.textContent = 'Escolha uma alternativa.'; return; }
      var acertou = r.ordem[escolhida] === 0;
      botao.setAttribute('disabled', '');
      campo.setAttribute('disabled', '');
      ctx.provas.revisar(q.id, acertou);
      D.limpar(retorno);
      D.juntar(retorno, [D.el(doc, 'p', { class: acertou ? 'verde' : 'vermelho', texto: acertou ? 'Acertou.' : 'Errou: volta amanhã.' }),
        Q.explicacao(doc, q, r.ordem, r.ordem[escolhida]),
        D.el(doc, 'a', { href: 'aula.html?m=m' + q.ts.replace('.', '-'), texto: 'Rever o módulo' })]);
    });
    D.juntar(caixa, [campo, botao, retorno]);
    return caixa;
  }

  function tela(ctx, ponto) {
    var doc = ctx.doc;
    var lista = ctx.provas.revisoes();
    var devidas = lista.filter(function (r) { return r.devida; }).length;
    D.limpar(ponto);
    D.juntar(ponto, [D.el(doc, 'h1', { texto: 'Caderno de erros' }),
      D.el(doc, 'p', { texto: lista.length ? devidas + ' para revisar hoje, de ' + lista.length + ' no caderno.' : 'Nenhum erro registrado.' })]);
    lista.forEach(function (r) { ponto.appendChild(cartao(ctx, r)); });
    return 'caderno';
  }

  var api = { tela: tela };
  if (node) { module.exports = api; } else { g.CCARF.cadernoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);
