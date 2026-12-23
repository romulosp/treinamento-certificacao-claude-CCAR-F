// Apresentação: progresso, backup por arquivo e certificado.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var E = node ? require('./estrutura') : g.CCARF.estrutura;
  var inicio = node ? require('./inicio') : g.CCARF.inicio;
  var nuvemUi = node ? require('./nuvem') : g.CCARF.nuvemUi;

  function backup(ctx, ponto) {
    var doc = ctx.doc;
    var retorno = D.el(doc, 'p', { role: 'status' });
    var arquivo = D.el(doc, 'input', { type: 'file', accept: '.json,application/json', 'aria-label': 'Arquivo de backup' });
    arquivo.addEventListener('change', function () {
      var f = arquivo.files && arquivo.files[0];
      if (!f) { return; }
      ctx.ambiente.lerArquivo(ctx.win, f, function (texto) {
        var r = ctx.estudo.importar(texto);
        if (r.ok) { tela(ctx, ponto, 'Backup importado e mesclado.'); } else { retorno.textContent = r.motivo; }
      });
    });
    return D.el(doc, 'section', { class: 'cartao pilha' }, [
      D.el(doc, 'h2', { texto: 'Backup' }),
      D.el(doc, 'p', { texto: 'O arquivo fica com você. A importação mescla os dados e nunca retira uma aprovação.' }),
      D.el(doc, 'div', { class: 'linha' }, [
        D.botao(doc, 'Exportar progresso', 'botao', function () {
          ctx.ambiente.baixar(ctx.win, 'backup-ccarf.json', ctx.estudo.exportar());
          retorno.textContent = 'Backup gerado.';
        }),
        D.el(doc, 'label', {}, ['Importar: ', arquivo])
      ]),
      retorno
    ]);
  }

  function faixa(doc, f) {
    return D.el(doc, 'section', { class: 'cartao pilha' }, [
      D.el(doc, 'h2', { texto: f.nome + ' · ' + f.xp + ' XP' }),
      D.el(doc, 'p', { texto: f.proxima ? 'Faltam ' + f.falta + ' XP para a ' + f.proxima.toLowerCase() + '.' : 'Você chegou à última faixa.' }),
      D.el(doc, 'p', { class: 'suave', texto: '100 XP por avaliação aprovada e mais 50 quando a melhor nota é 900 ou mais.' })
    ]);
  }

  function tela(ctx, ponto, mensagem) {
    var doc = ctx.doc;
    var linhas = [];
    ctx.estudo.trilhas().forEach(function (t) {
      if (!t.modulos.length) { return; }
      var lidas = t.modulos.filter(function (m) { return m.lida; }).length;
      var comTeste = t.modulos.filter(function (m) { return m.tipo === 'estudo'; });
      var ok = comTeste.filter(function (m) { return m.teste && m.teste.aprovado; }).length;
      linhas.push(D.el(doc, 'tr', {}, [D.el(doc, 'td', { texto: t.titulo }),
        D.el(doc, 'td', { texto: lidas + ' de ' + t.modulos.length + ' aulas lidas' }),
        D.el(doc, 'td', { texto: comTeste.length ? ok + ' de ' + comTeste.length + ' testes aprovados' : 'sem teste' })]));
    });
    D.limpar(ponto);
    D.juntar(ponto, [
      D.el(doc, 'h1', { texto: 'Progresso' }),
      mensagem ? D.el(doc, 'p', { class: 'verde', role: 'status', texto: mensagem }) : null,
      faixa(doc, ctx.estudo.faixa()),
      D.el(doc, 'table', { class: 'tabela' }, [D.el(doc, 'tbody', {}, linhas)]),
      D.el(doc, 'h2', { texto: 'Simulados e prova final' }),
      D.el(doc, 'ul', {}, ctx.estudo.avaliacoes().map(function (a) {
        return D.el(doc, 'li', { texto: a.modelo.titulo + ': ' + (a.resultado ? inicio.estado(a.resultado) : 'não feito') });
      })),
      backup(ctx, ponto),
      nuvemUi.painel(ctx, function (texto) { tela(ctx, ponto, texto); })
    ]);
    return 'progresso';
  }

  function certificado(ctx, ponto) {
    var doc = ctx.doc;
    var c = ctx.estudo.certificado();
    D.limpar(ponto);
    if (!c) {
      D.juntar(ponto, [D.el(doc, 'h1', { texto: 'Certificado' }),
        D.el(doc, 'p', { texto: 'O certificado de conclusão é emitido quando a prova final é aprovada.' }),
        D.el(doc, 'a', { class: 'botao', href: 'simulados.html', texto: 'Ver simulados' })]);
      return 'sem-certificado';
    }
    var nome = D.el(doc, 'p', { class: 'nome', texto: c.nome || 'Seu nome' });
    var campo = D.el(doc, 'input', { type: 'text', maxlength: 60, value: c.nome, 'aria-label': 'Nome no certificado' });
    campo.value = c.nome;
    campo.addEventListener('input', function () { nome.textContent = ctx.estudo.definirNome(campo.value) || 'Seu nome'; });
    D.juntar(ponto, [
      D.el(doc, 'div', { class: 'sem-impressao linha' }, [D.el(doc, 'label', {}, ['Nome: ', campo]),
        D.botao(doc, 'Imprimir', 'botao', function () { ctx.win.print(); })]),
      D.el(doc, 'div', { class: 'certificado' }, [
        D.el(doc, 'h1', { texto: 'Certificado de conclusão' }), nome,
        D.el(doc, 'p', { texto: 'concluiu o curso preparatório para o exame Claude Certified Architect - Foundations.' }),
        D.el(doc, 'p', { texto: 'Prova final simulada aprovada em ' + D.data(c.em) + ' · melhor nota ' + c.nota + '.' }),
        D.el(doc, 'p', { class: 'suave', texto: E.AVISO + ' Este documento não é uma certificação da Anthropic.' }),
        D.el(doc, 'p', { class: 'suave', texto: E.CORTE })
      ])
    ]);
    return 'certificado';
  }

  var api = { tela: tela, certificado: certificado };
  if (node) { module.exports = api; } else { g.CCARF.progressoUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);
