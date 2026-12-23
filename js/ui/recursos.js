// Apresentação: passos da revisão, "Confira se entendeu", esquema animado e seções da aula.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var RITMO = 1100;

  // Um item por vez, com Voltar e Próximo.
  function passos(doc, itens, rotulo) {
    var atual = 0;
    var conta = D.el(doc, 'span', { class: 'suave', role: 'status' });
    var barra = D.el(doc, 'progress', { max: itens.length, 'aria-label': rotulo });
    var controles = { selecionar: ir };
    var voltar = D.botao(doc, 'Voltar', 'botao secundario', function () { ir(atual - 1, true); });
    var proximo = D.botao(doc, 'Próximo', 'botao', function () { ir(atual + 1, true); });
    function ir(i, manual) {
      atual = (i + itens.length) % itens.length;
      itens.forEach(function (el, k) {
        if (k === atual) { el.removeAttribute('hidden'); } else { el.setAttribute('hidden', ''); }
      });
      conta.textContent = 'Passo ' + (atual + 1) + ' de ' + itens.length;
      barra.setAttribute('value', atual + 1);
      if (atual === 0) { voltar.setAttribute('disabled', ''); } else { voltar.removeAttribute('disabled'); }
      proximo.textContent = atual === itens.length - 1 ? 'Recomeçar' : 'Próximo';
      if (manual && controles.aoMudar) { controles.aoMudar(atual); }
    }
    ir(0);
    var grupo = D.el(doc, 'div', { class: 'passos' }, [barra].concat(itens,
      [D.el(doc, 'div', { class: 'cenas-acoes' }, [voltar, conta, proximo])]));
    grupo.controles = controles;
    return grupo;
  }

  function confira(doc, c) {
    return D.el(doc, 'details', { class: 'confira' }, [
      D.el(doc, 'summary', {}, [D.el(doc, 'strong', { texto: 'Confira se entendeu: ' }), c.pergunta]),
      D.el(doc, 'p', { texto: c.resposta })]);
  }

  // Fluxo em passos. Parado no quadro completo; só anima quando o aluno pede.
  function esquema(doc, win, e) {
    var nos = e.passos.map(function (p, i) {
      return D.el(doc, 'li', { class: 'no', 'data-visivel': 'sim' }, [
        D.el(doc, 'span', { class: 'no-n', 'aria-hidden': 'true', texto: String(i + 1) }),
        D.el(doc, 'strong', { texto: p.rotulo }), D.el(doc, 'span', { texto: p.texto })]);
    });
    var timer = null;
    var botao = D.botao(doc, 'Ver animação', 'botao secundario', function () {
      if (timer !== null) { win.clearTimeout(timer); timer = null; }
      if (win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches) { mostrar(nos.length); return; }
      seguir(1);
    });
    function mostrar(k) {
      nos.forEach(function (no, i) { no.setAttribute('data-visivel', i < k ? 'sim' : 'nao'); });
      botao.textContent = k >= nos.length ? 'Ver de novo' : 'Animando…';
    }
    function seguir(k) {
      mostrar(k);
      timer = k < nos.length ? win.setTimeout(function () { seguir(k + 1); }, RITMO) : null;
    }
    var figura = D.el(doc, 'figure', { class: 'cartao esquema' }, [
      D.el(doc, 'figcaption', {}, [D.el(doc, 'strong', { texto: e.titulo })]),
      D.el(doc, 'ol', { class: 'fluxo' }, nos), D.el(doc, 'p', { class: 'suave', texto: e.legenda }), botao]);
    figura.controlarNarracao = function (ativo) {
      if (timer !== null) { win.clearTimeout(timer); timer = null; }
      mostrar(nos.length);
      botao.disabled = ativo;
    };
    return figura;
  }

  var api = { passos: passos, confira: confira, esquema: esquema, RITMO: RITMO };
  if (node) { module.exports = api; } else { g.CCARF.recursos = api; }
})(typeof window !== 'undefined' ? window : globalThis);
