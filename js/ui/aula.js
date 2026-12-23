// Apresentação: aula em cenas, armadilhas, cartões de revisão e fontes.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var R = node ? require('./recursos') : g.CCARF.recursos;
  var leitura = node ? require('../dominio/curriculo/leitura') : g.CCARF.leitura;

  // Vídeo explicativo da cena, quando o módulo tem (hoje, o piloto m4-1). Nunca toca sozinho.
  function video(doc, m, n) {
    var lista = node ? require('../config/videos') : (g.CCARF && g.CCARF.videos) || {};
    var item = lista[m.id] && lista[m.id][n];
    if (!item) { return null; }
    var v = D.el(doc, 'video', { controls: 'controls', preload: 'metadata', playsinline: 'playsinline', src: item.arquivo,
      'aria-label': 'Vídeo explicativo da cena ' + (n + 1) });
    var aviso = D.el(doc, 'figcaption', { class: 'suave', texto: 'Vídeo explicativo desta cena. O texto completo está logo abaixo.' });
    v.addEventListener('error', function () { aviso.textContent = 'O vídeo não pôde ser carregado. A explicação está no texto abaixo.'; });
    return D.el(doc, 'figure', { class: 'video-cena' }, [v, aviso]);
  }

  function cenas(ctx, m) {
    var doc = ctx.doc;
    var i = 0;
    var todas = false;
    var paineis = m.cenas.map(function (c, n) {
      var sec = D.el(doc, 'section', { class: 'cartao cena' }, [
        D.el(doc, 'h2', {}, [D.el(doc, 'span', { class: 'cena-n', texto: 'Cena ' + (n + 1) }), c.titulo])
      ]);
      var figura = video(doc, m, n);
      if (figura) { sec.appendChild(figura); }
      c.paragrafos.forEach(function (p) { sec.appendChild(D.el(doc, 'p', { texto: p })); });
      if (c.codigo) {
        sec.appendChild(D.el(doc, 'pre', { tabindex: '0', 'aria-label': 'Exemplo em ' + c.codigo.linguagem }, [
          D.el(doc, 'code', { texto: c.codigo.texto })]));
      }
      ((m.complemento && m.complemento.confira) || []).forEach(function (q, k) {
        if (q.cena === n + 1) {
          var pergunta = R.confira(doc, q);
          pergunta.setAttribute('data-narracao-indice', String(k));
          sec.appendChild(pergunta);
        }
      });
      return sec;
    });
    var conta = D.el(doc, 'span', { class: 'suave', role: 'status' });
    var barra = D.el(doc, 'progress', { max: m.cenas.length, 'aria-label': 'Cenas vistas' });
    function mostrar() {
      paineis.forEach(function (p, n) {
        if (todas || n === i) { p.removeAttribute('hidden'); return; }
        p.setAttribute('hidden', '');
        var v = p.querySelector && p.querySelector('video');
        if (v && v.pause) { v.pause(); }
      });
      conta.textContent = todas ? 'Todas as cenas' : 'Cena ' + (i + 1) + ' de ' + m.cenas.length;
      barra.setAttribute('value', todas ? m.cenas.length : i + 1);
    }
    function selecionar(n, manual) {
      i = Math.min(m.cenas.length - 1, Math.max(0, n));
      if (manual) { todas = false; }
      mostrar();
      if (manual && controles.aoMudar) { controles.aoMudar(i); }
    }
    function ir(d) { selecionar(i + d, true); }
    var controles = { selecionar: selecionar };
    var acoes = D.el(doc, 'div', { class: 'cenas-acoes' }, [
      D.botao(doc, 'Cena anterior', 'botao secundario', function () { ir(-1); }),
      conta,
      D.botao(doc, 'Ver todas', 'botao secundario', function () { todas = !todas; mostrar(); }),
      D.botao(doc, 'Próxima cena', 'botao', function () { ir(1); })
    ]);
    mostrar();
    var grupo = D.el(doc, 'div', { class: 'grupo-cenas' }, [barra].concat(paineis, [acoes]));
    grupo.controles = controles;
    return grupo;
  }

  function cartoes(doc, lista) {
    return R.passos(doc, lista.map(function (c) {
      var b = D.el(doc, 'button', { type: 'button', class: 'virar', 'aria-pressed': 'false' }, [
        D.el(doc, 'span', { class: 'virar-frente' }, [D.el(doc, 'strong', { texto: c.pergunta }),
          D.el(doc, 'span', { class: 'virar-dica', texto: 'Toque para ver a resposta' })]),
        D.el(doc, 'span', { class: 'virar-verso' }, [D.el(doc, 'span', { class: 'virar-rotulo', texto: 'Resposta' }),
          D.el(doc, 'span', { texto: c.resposta })])
      ]);
      b.addEventListener('click', function () {
        b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      });
      return D.el(doc, 'div', { class: 'cartoes-virar' }, [b]);
    }), 'Cartões de revisão');
  }

  function nota(doc, titulo, texto) {
    return texto ? D.el(doc, 'aside', { class: 'cartao nota-exame' }, [D.el(doc, 'h3', { texto: titulo }), D.el(doc, 'p', { texto: texto })]) : null;
  }

  function tela(ctx, ponto, id) {
    var doc = ctx.doc;
    var m = id ? ctx.estudo.modulo(id) : null;
    D.limpar(ponto);
    if (!m) {
      D.juntar(ponto, [D.el(doc, 'h1', { texto: 'Aula não encontrada' }),
        D.el(doc, 'p', { texto: 'O conteúdo deste módulo não foi carregado.' }),
        D.el(doc, 'a', { class: 'botao', href: 'index.html', texto: 'Voltar às trilhas' })]);
      return 'ausente';
    }
    var x = m.complemento || {};
    var indice = D.el(doc, 'ul', {});
    var partes = [
      D.el(doc, 'p', { class: 'migalhas' }, [D.el(doc, 'a', { href: 'index.html', texto: 'Trilhas' }), ' / ',
        D.el(doc, 'a', { href: 'trilha.html?t=' + m.trilha, texto: m.trilha.toUpperCase() })]),
      D.el(doc, 'h1', { texto: m.titulo }),
      D.el(doc, 'p', { texto: m.resumo }),
      D.el(doc, 'p', { class: 'suave', texto: '≈ ' + leitura.minutos(m) + ' min de leitura' }),
      D.el(doc, 'nav', { class: 'sumario', 'aria-label': 'Sumário' }, [D.el(doc, 'strong', { texto: 'Nesta aula' }), indice])
    ];
    function secao(id, titulo, filhos, classe) {
      indice.appendChild(D.el(doc, 'li', {}, [D.el(doc, 'a', { href: '#' + id, texto: titulo })]));
      partes.push(D.el(doc, 'section', { id: id, class: 'secao' + (classe ? ' ' + classe : '') },
        [D.el(doc, 'h2', { texto: titulo })].concat(filhos)));
    }
    function paragrafos(l) { return l.map(function (p) { return D.el(doc, 'p', { texto: p }); }); }
    function lista(l) { return D.el(doc, 'ul', {}, l.map(function (i) { return D.el(doc, 'li', { texto: i }); })); }

    secao('aula', 'Aula em cenas', [cenas(ctx, m), nota(doc, 'No exame', m.noExame),
      nota(doc, 'Na documentação atual', m.naDocumentacaoAtual)].filter(Boolean));
    if (x.analogia) { secao('analogia', 'Pense assim (analogia)', paragrafos(x.analogia), 'destaque-ideia'); }
    if (x.esquema) { secao('esquema', 'Veja em movimento', [R.esquema(doc, ctx.win, x.esquema)]); }
    if (x.exemplos) { secao('exemplos', 'Exemplos de aplicação', [lista(x.exemplos)]); }
    if (x.caso) {
      secao('caso', 'Estudo de caso', [D.el(doc, 'dl', { class: 'campos' },
        [['situacao', 'Situação'], ['decisao', 'Decisão'], ['resultado', 'Resultado']].reduce(function (l, par) {
          return l.concat([D.el(doc, 'dt', { texto: par[1] }), D.el(doc, 'dd', { texto: x.caso[par[0]] })]);
        }, []))]);
    }
    secao('armadilhas', 'Armadilhas', [lista(m.armadilhas)], 'destaque-alerta');
    if (x.dicas) { secao('dicas', 'Dicas de exame', [lista(x.dicas)]); }
    secao('revisao', 'Revisão em passos', [cartoes(doc, m.cartoes)]);
    if (x.pratique) { secao('pratique', 'Pratique', paragrafos([x.pratique]), 'destaque-pratica'); }
    secao('fontes', 'Fontes', [D.el(doc, 'ul', {}, m.fontes.map(function (f) {
      return D.el(doc, 'li', {}, [D.el(doc, 'a', { href: f.url, texto: f.titulo, rel: 'noopener noreferrer', target: '_blank' }),
        ' (consultado em ' + D.dataIso(f.consultadoEm) + ')']);
    }))]);

    var lida = ctx.estudo.atual().lidas[m.id];
    var concluir = D.botao(doc, lida ? 'Leitura concluída ✓' : 'Concluí a leitura', 'botao secundario', function () {
      ctx.estudo.marcarLida(m.id);
      concluir.textContent = 'Leitura concluída ✓';
    });
    partes.push(D.el(doc, 'div', { class: 'linha' }, [concluir,
      m.tipo === 'estudo' ? D.el(doc, 'a', { class: 'botao', href: 'prova.html?p=teste-' + m.id, texto: 'Fazer o teste do módulo' }) : null,
      D.el(doc, 'a', { href: 'trilha.html?t=' + m.trilha, texto: 'Voltar à trilha' })]));
    D.juntar(ponto, partes);
    if (g.CCARF && g.CCARF.narrador && ponto.querySelector) { g.CCARF.narrador.montar(ctx, ponto, m); }
    return 'aula';
  }

  var api = { tela: tela };
  if (node) { module.exports = api; } else { g.CCARF.aula = api; }
})(typeof window !== 'undefined' ? window : globalThis);
