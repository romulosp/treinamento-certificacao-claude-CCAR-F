// Apresentação: monta as dependências e a tela da página atual.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  function usar(n, c) { return node ? require(c) : g.CCARF[n]; }
  var D = usar('dom', './dom');
  var E = usar('estrutura', './estrutura');
  var armazenamento = usar('armazenamento', '../infra/armazenamento');
  var ambiente = usar('ambiente', '../infra/ambiente');
  var Estudo = usar('estudo', '../aplicacao/estudo');
  var Provas = usar('provas', '../aplicacao/provas');
  var telas = {
    inicio: function (c, p) { return usar('inicio', './inicio').tela(c, p); },
    aula: function (c, p) { return usar('aula', './aula').tela(c, p, c.params.m); },
    trilha: function (c, p) { return usar('trilhaUi', './trilha').tela(c, p, c.params.t); },
    prova: function (c, p) { return usar('provaUi', './prova').tela(c, p, c.params.p); },
    simulados: function (c, p) { return usar('listas', './listas').simulados(c, p); },
    creditos: function (c, p) { return usar('listas', './listas').creditos(c, p); },
    caderno: function (c, p) { return usar('cadernoUi', './caderno').tela(c, p); },
    progresso: function (c, p) { return usar('progressoUi', './progresso').tela(c, p); },
    certificado: function (c, p) { return usar('progressoUi', './progresso').certificado(c, p); }
  };

  function parametros(busca) {
    var r = {};
    String(busca || '').replace(/^\?/, '').split('&').forEach(function (par) {
      var m = par.match(/^([a-z]+)=([a-z0-9.-]+)$/);
      if (m) { r[m[1]] = m[2]; }
    });
    return r;
  }

  function dependencias(win, opc) {
    return {
      config: usar('config', '../config/exame'),
      curriculo: usar('curriculo', '../dominio/curriculo/curriculo'),
      questoes: usar('questoes', '../dominio/questoes/questoes'),
      repositorio: (opc && opc.repositorio) || armazenamento.criar(),
      relogio: (opc && opc.relogio) || ambiente.relogio,
      rng: (opc && opc.rng) || ambiente.rng()
    };
  }

  function iniciar(win, opc) {
    var doc = win.document;
    var deps = dependencias(win, opc);
    var estudo = Estudo.criar(deps);
    var pagina = doc.body.getAttribute('data-pagina');
    var ctx = { doc: doc, win: win, estudo: estudo, provas: Provas.criar(deps, estudo), ambiente: ambiente,
      params: parametros(win.location.search) };
    var topo = doc.getElementById('cabecalho');
    if (topo) { E.cabecalho(doc, win, topo, pagina); }
    var base = doc.getElementById('rodape');
    if (base) { E.rodape(doc, base); }
    var avisos = doc.getElementById('avisos');
    if (avisos && estudo.memoria()) {
      D.limpar(avisos).appendChild(D.el(doc, 'p', { class: 'avisos', role: 'alert',
        texto: 'O armazenamento do navegador está indisponível: o progresso não será salvo depois de fechar a página.' }));
    }
    var ponto = doc.getElementById('tela');
    var tela = Object.prototype.hasOwnProperty.call(telas, pagina) && ponto ? telas[pagina](ctx, ponto) : null;
    return { tela: tela, ctx: ctx };
  }

  var api = { iniciar: iniciar, parametros: parametros };
  if (node) { module.exports = api; } else { g.CCARF.pagina = api; }
})(typeof window !== 'undefined' ? window : globalThis);
