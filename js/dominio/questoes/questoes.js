// Questões: agregado Banco. Escolha única, 4 alternativas, 1 certa, 4 justificativas, 1 task statement.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var cat = node ? require('../curriculo/catalogo') : g.CCARF.catalogo;
  var bancos = {};
  var ids = {};
  var enunciados = {};

  function texto(v) { return typeof v === 'string' && v.trim() !== ''; }
  function chave(s) { return s.toLowerCase().replace(/\s+/g, ' ').trim(); }
  function alternativa(a) { return !!a && texto(a.texto) && texto(a.porque); }

  // bancoId: 'm4-1' (módulo) ou 'c1'..'c6' (prova final, por cenário).
  function validar(bancoId, q) {
    var p = [];
    if (!q || typeof q !== 'object') { return ['Questão ausente.']; }
    if (!texto(q.id) || !/^[a-z0-9.-]+$/.test(q.id)) { p.push('Id inválido.'); }
    var ts = cat.TASK_STATEMENTS.filter(function (t) { return t.id === q.ts; })[0];
    if (!ts) { p.push('Task statement inexistente.'); }
    if (/^m/.test(bancoId) && bancoId !== 'm' + String(q.ts).replace('.', '-')) { p.push('Task statement não é o do módulo.'); }
    if (!/^m\d-\d$/.test(bancoId) && !cat.CENARIOS.some(function (c) { return c.id === bancoId; })) { p.push('Banco inexistente.'); }
    if (!texto(q.enunciado)) { p.push('Enunciado ausente.'); }
    if (!alternativa(q.certa)) { p.push('Precisa de "certa" com texto e porquê.'); }
    if (!Array.isArray(q.erradas) || q.erradas.length !== 3 || !q.erradas.every(alternativa)) { p.push('Precisa de 3 "erradas" com texto e porquê.'); }
    else if (q.certa && new Set([q.certa].concat(q.erradas).map(function (a) { return chave(String(a.texto)); })).size !== 4) { p.push('Alternativas repetidas.'); }
    return p;
  }

  // Tudo ou nada: um banco com qualquer questão inválida não entra.
  function registrar(bancoId, lista) {
    var p = [];
    if (bancos[bancoId]) { p.push('Banco repetido.'); }
    if (!Array.isArray(lista) || !lista.length) { p.push('Banco vazio.'); }
    var novosIds = {}; var novosEnunciados = {};
    (Array.isArray(lista) ? lista : []).forEach(function (q, i) {
      var nome = (q && q.id) || '#' + (i + 1);
      validar(bancoId, q).forEach(function (x) { p.push(nome + ': ' + x); });
      if (!q || !texto(q.enunciado)) { return; }
      if (ids[q.id] || novosIds[q.id]) { p.push(nome + ': id repetido.'); }
      var e = chave(q.enunciado);
      if (enunciados[e] || novosEnunciados[e]) { p.push(nome + ': enunciado repetido.'); }
      novosIds[q.id] = true; novosEnunciados[e] = true;
    });
    if (!p.length) {
      var cenario = /^c/.test(bancoId) ? bancoId : null;
      bancos[bancoId] = lista.map(function (q) {
        var dominio = Number(q.ts.split('.')[0]);
        ids[q.id] = true; enunciados[chave(q.enunciado)] = true;
        // Na questão registrada, a alternativa de índice 0 é sempre a certa; a tela embaralha.
        return { id: q.id, ts: q.ts, dominio: dominio, banco: bancoId, cenario: cenario, enunciado: q.enunciado,
          alternativas: [q.certa].concat(q.erradas).map(function (a, i) { return { texto: a.texto, porque: a.porque, correta: i === 0 }; }) };
      });
    }
    return { ok: !p.length, problemas: p };
  }

  function obter(bancoId) { return bancos[bancoId] ? bancos[bancoId].slice() : []; }
  function bancoIds() { return Object.keys(bancos); }
  function porId(id) {
    var achada = null;
    bancoIds().some(function (b) { return bancos[b].some(function (q) { if (q.id === id) { achada = q; return true; } return false; }); });
    return achada;
  }
  function limpar() { bancos = {}; ids = {}; enunciados = {}; }

  var api = { validar: validar, registrar: registrar, obter: obter, bancoIds: bancoIds, porId: porId, limpar: limpar };
  if (node) { module.exports = api; } else { g.CCARF.questoes = api; }
})(typeof window !== 'undefined' ? window : globalThis);
