// Avaliação: Sorteio. Atende as cotas do modelo, sem repetir questão, não vistas primeiro.
// O gerador aleatório (rng) é injetado. "vistas" guarda a ordem em que cada questão apareceu.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;

  function embaralhar(rng, lista) {
    var c = lista.slice();
    for (var i = c.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = c[i]; c[i] = c[j]; c[j] = t;
    }
    return c;
  }
  // Nunca vistas (0) antes; entre vistas, a mais antiga antes; empate ao acaso.
  function priorizar(rng, lista, vistas) {
    return embaralhar(rng, lista).sort(function (a, b) { return (vistas[a.id] || 0) - (vistas[b.id] || 0); });
  }
  function falha(p) { return { ok: false, problemas: [p], questoes: [], cenarios: [] }; }

  function porBancos(modelo, bancos, vistas, rng) {
    var escolhidas = [];
    var resto = [];
    var faltando = [];
    modelo.bancos.forEach(function (b) {
      var l = priorizar(rng, bancos[b] || [], vistas);
      if (!l.length) { faltando.push(b); return; }
      escolhidas.push(l[0]);
      resto = resto.concat(l.slice(1));
    });
    if (faltando.length) { return falha('Banco ausente ou inválido: ' + faltando.join(', ') + '.'); }
    escolhidas = escolhidas.concat(priorizar(rng, resto, vistas).slice(0, modelo.questoes - escolhidas.length));
    if (escolhidas.length !== modelo.questoes) { return falha('Questões insuficientes para este modelo.'); }
    return { ok: true, problemas: [], questoes: embaralhar(rng, escolhidas), cenarios: [] };
  }

  function final(modelo, bancos, vistas, rng) {
    var faltando = modelo.bancos.filter(function (b) { return !(bancos[b] && bancos[b].length); });
    if (faltando.length) { return falha('Banco ausente ou inválido: ' + faltando.join(', ') + '.'); }
    var cenarios = embaralhar(rng, modelo.bancos).slice(0, modelo.cenarios);
    var cotas = embaralhar(rng, modelo.cotas);
    var questoes = [];
    var curto = [];
    cenarios.forEach(function (c, i) {
      var grupo = [];
      cotas[i].forEach(function (quantas, d) {
        var l = priorizar(rng, bancos[c].filter(function (q) { return q.dominio === d + 1; }), vistas).slice(0, quantas);
        if (l.length < quantas) { curto.push(c + ' domínio ' + (d + 1)); }
        grupo = grupo.concat(l);
      });
      questoes = questoes.concat(embaralhar(rng, grupo));
    });
    if (curto.length) { return falha('Questões insuficientes em ' + curto.join(', ') + '.'); }
    return { ok: true, problemas: [], questoes: questoes, cenarios: cenarios };
  }

  // Retorna também, para cada questão, a ordem em que as alternativas serão exibidas.
  function sortear(modelo, bancos, vistas, rng) {
    var r = modelo.tipo === 'final' ? final(modelo, bancos, vistas || {}, rng) : porBancos(modelo, bancos, vistas || {}, rng);
    r.itens = r.questoes.map(function (q) { return { id: q.id, ordem: embaralhar(rng, [0, 1, 2, 3]) }; });
    return r;
  }

  var api = { sortear: sortear, embaralhar: embaralhar, priorizar: priorizar };
  if (node) { module.exports = api; } else { g.CCARF.sorteio = api; }
})(typeof window !== 'undefined' ? window : globalThis);
