// Apresentação: prévia e tela cronometrada da prova.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var Q = node ? require('./questao') : g.CCARF.questaoUi;
  var R = node ? require('./resultado') : g.CCARF.resultado;
  var catalogo = node ? require('../dominio/curriculo/catalogo') : g.CCARF.catalogo;

  function relogio(s) {
    function dois(n) { return (n < 10 ? '0' : '') + n; }
    var h = Math.floor(s / 3600);
    return (h ? h + ':' : '') + dois(Math.floor(s / 60) % 60) + ':' + dois(s % 60);
  }

  function executar(ctx, ponto, prova) {
    var doc = ctx.doc;
    var modelo = ctx.provas.modelo(prova.modeloId);
    var timer = null;
    var encerrada = false;
    var tempo = D.el(doc, 'span', { class: 'relogio mono', role: 'timer' });
    var cartao = D.el(doc, 'section', { class: 'cartao prova-cartao' });
    var grade = D.el(doc, 'div', { class: 'matriz-grade' });
    var contagem = D.el(doc, 'p', { role: 'status' });
    var confirmacao = D.el(doc, 'p', { class: 'ambar', role: 'alert' });
    var confirmar = false;

    function parar() { if (timer !== null) { ctx.win.clearInterval(timer); timer = null; } }
    function entregar() {
      parar();
      encerrada = true;
      var r = ctx.provas.entregar();
      return r ? R.tela(ctx, ponto, r) : tela(ctx, ponto, modelo.id);
    }
    function pedirEntrega() {
      var brancas = prova.itens.filter(function (i) { return prova.respostas[i.id] === undefined; }).length;
      if (brancas && !confirmar) {
        confirmar = true;
        confirmacao.textContent = brancas + ' questão(ões) sem resposta. Clique de novo em "Entregar" para confirmar.';
        return;
      }
      entregar();
    }
    function tique() {
      if (encerrada) { return; }
      var s = ctx.provas.restante(prova);
      tempo.textContent = relogio(s);
      tempo.setAttribute('data-urgente', String(s <= 60));
      if (s === 0) { entregar(); }
    }
    function atualizar(p) { if (p) { prova = p; } else { entregar(); return false; } return true; }
    function ir(n) { confirmar = false; confirmacao.textContent = ''; if (atualizar(ctx.provas.irPara(n))) { desenhar(); } }

    function painel() {
      D.limpar(grade);
      prova.itens.forEach(function (item, n) {
        var feita = prova.respostas[item.id] !== undefined;
        var marcada = !!prova.marcadas[item.id];
        var b = D.botao(doc, String(n + 1), 'matriz-item' + (feita ? ' feita' : '') + (marcada ? ' marcada' : ''), function () { ir(n); });
        b.setAttribute('aria-label', 'Questão ' + (n + 1) + (feita ? ', respondida' : ', sem resposta') + (marcada ? ', sinalizada' : ''));
        if (n === prova.atual) { b.setAttribute('aria-current', 'step'); }
        grade.appendChild(b);
      });
      var feitas = Object.keys(prova.respostas).length;
      contagem.textContent = feitas + ' de ' + prova.itens.length + ' respondidas';
    }

    function desenhar() {
      var item = prova.itens[prova.atual];
      var q = ctx.provas.buscar(item.id);
      var cenario = q.cenario ? catalogo.CENARIOS.filter(function (c) { return c.id === q.cenario; })[0] : null;
      var marcar = D.botao(doc, prova.marcadas[item.id] ? 'Remover sinal' : 'Sinalizar para revisar', 'botao secundario sinalizar', function () {
        if (atualizar(ctx.provas.marcar(item.id))) { desenhar(); }
      });
      marcar.setAttribute('aria-pressed', String(!!prova.marcadas[item.id]));
      D.limpar(cartao);
      D.juntar(cartao, [
        D.el(doc, 'div', { class: 'prova-cab' }, [D.el(doc, 'h2', { texto: 'Questão ' + (prova.atual + 1) + ' de ' + prova.itens.length }),
          cenario ? D.el(doc, 'p', { class: 'suave', texto: 'Cenário: ' + cenario.titulo }) : null]),
        D.el(doc, 'div', { class: 'prova' }, [Q.campo(doc, q, item.ordem, prova.respostas[item.id], function (pos) {
          if (atualizar(ctx.provas.responder(item.id, pos))) { painel(); }
        })]),
        D.el(doc, 'div', { class: 'prova-rod linha' }, [
          D.botao(doc, 'Anterior', 'botao secundario', function () { ir(prova.atual - 1); }),
          marcar,
          D.botao(doc, 'Próxima', 'botao', function () { ir(prova.atual + 1); })
        ])
      ]);
      painel();
    }

    D.limpar(ponto);
    D.juntar(ponto, [
      D.el(doc, 'div', { class: 'cartao prova-topo linha' }, [D.el(doc, 'h1', { texto: modelo.titulo }),
        D.el(doc, 'span', { class: 'prova-tempo' }, ['Tempo restante ', tempo]),
        D.botao(doc, 'Entregar', 'botao', pedirEntrega)]),
      confirmacao,
      D.el(doc, 'div', { class: 'prova-layout' }, [cartao,
        D.el(doc, 'aside', { class: 'cartao prova-status' }, [D.el(doc, 'h2', { texto: 'Andamento' }), contagem]),
        D.el(doc, 'aside', { class: 'cartao prova-matriz', 'data-aberta': 'true' }, [D.el(doc, 'h2', { texto: 'Questões' }), grade])])
    ]);
    desenhar();
    // Prova interrompida cujo tempo acabou é entregue ao voltar.
    if (ctx.provas.restante(prova) === 0) { return entregar(); }
    timer = ctx.win.setInterval(tique, 1000);
    tique();
    return 'prova';
  }

  function previa(ctx, ponto, modelo, andamento) {
    var doc = ctx.doc;
    var corpo = D.el(doc, 'div', { class: 'cartao pilha previa-prova' }, [
      D.el(doc, 'p', { texto: modelo.questoes + ' questões · ' + Math.round(modelo.segundos / 60) + ' minutos. O relógio continua se a página for fechada.' })
    ]);
    function comecar() {
      var r = ctx.provas.iniciar(modelo.id);
      if (r.ok) { executar(ctx, ponto, r.prova); return; }
      D.limpar(corpo);
      D.juntar(corpo, [
        D.el(doc, 'h2', { texto: r.motivo === 'bloqueada' ? 'Prova final bloqueada' : 'A prova não pôde começar' }),
        D.el(doc, 'p', { texto: r.motivo === 'bloqueada' ? 'Aprove antes:' : 'O banco de questões está ausente ou inválido.' }),
        D.el(doc, 'ul', {}, r.problemas.map(function (p) { return D.el(doc, 'li', { texto: p }); })),
        D.botao(doc, 'Tentar de novo', 'botao', function () { ctx.win.location.reload(); })
      ]);
    }
    if (andamento) {
      var outro = ctx.provas.modelo(andamento.modeloId);
      D.juntar(corpo, [
        D.el(doc, 'p', { class: 'ambar', texto: 'Há uma prova em andamento: ' + outro.titulo + '. Começar outra descarta a anterior.' }),
        D.el(doc, 'a', { class: 'botao secundario', href: 'prova.html?p=' + outro.id, texto: 'Continuar a prova em andamento' })
      ]);
    }
    corpo.appendChild(D.botao(doc, 'Começar', 'botao', comecar));
    D.limpar(ponto);
    D.juntar(ponto, [D.el(doc, 'h1', { texto: modelo.titulo }), corpo]);
    return 'previa';
  }

  function tela(ctx, ponto, id) {
    var doc = ctx.doc;
    var modelo = id ? ctx.provas.modelo(id) : null;
    if (!modelo) {
      D.limpar(ponto);
      D.juntar(ponto, [D.el(doc, 'h1', { texto: 'Avaliação não encontrada' }),
        D.el(doc, 'a', { class: 'botao', href: 'simulados.html', texto: 'Ver simulados' })]);
      return 'ausente';
    }
    var andamento = ctx.provas.emAndamento();
    if (andamento && andamento.modeloId === modelo.id) { return executar(ctx, ponto, andamento); }
    return previa(ctx, ponto, modelo, andamento);
  }

  var api = { tela: tela, relogio: relogio };
  if (node) { module.exports = api; } else { g.CCARF.provaUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);
