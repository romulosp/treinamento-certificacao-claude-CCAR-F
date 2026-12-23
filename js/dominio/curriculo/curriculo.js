// Currículo: fábrica e registro do agregado Trilha/Módulo, com seus invariantes.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var cat = node ? require('./catalogo') : g.CCARF.catalogo;
  var modulos = {};

  function texto(v) { return typeof v === 'string' && v.trim() !== ''; }
  function textos(v, min) { return Array.isArray(v) && v.length >= min && v.every(texto); }

  function idDe(ts) { return 'm' + ts.replace('.', '-'); }

  // tipo: 'estudo' (um task statement), 'orientacao' (T0) ou 'cenario' (T6).
  function validar(m) {
    var p = [];
    if (!m || typeof m !== 'object') { return ['Módulo ausente.']; }
    var trilha = cat.TRILHAS.filter(function (t) { return t.id === m.trilha; })[0];
    if (!texto(m.id) || !/^[a-z0-9-]+$/.test(m.id)) { p.push('Id inválido.'); }
    if (!texto(m.titulo)) { p.push('Título ausente.'); }
    if (!trilha) { p.push('Trilha inexistente.'); }
    if (['estudo', 'orientacao', 'cenario'].indexOf(m.tipo) < 0) { p.push('Tipo inválido.'); }
    if (!texto(m.resumo)) { p.push('Resumo ausente.'); }
    var cenas = Array.isArray(m.cenas) ? m.cenas : [];
    if (cenas.length < 3) { p.push('Precisa de 3 cenas ou mais.'); }
    cenas.forEach(function (c, i) {
      if (!c || !texto(c.titulo) || !textos(c.paragrafos, 1)) { p.push('Cena ' + (i + 1) + ' sem título ou parágrafos.'); }
      if (c && c.codigo !== undefined && !(texto(c.codigo.linguagem) && texto(c.codigo.texto))) { p.push('Cena ' + (i + 1) + ' com código inválido.'); }
    });
    if (!Array.isArray(m.cartoes) || m.cartoes.length < 4 || !m.cartoes.every(function (c) { return c && texto(c.pergunta) && texto(c.resposta); })) {
      p.push('Precisa de 4 cartões de revisão ou mais.');
    }
    if (!textos(m.armadilhas, 3)) { p.push('Precisa de 3 armadilhas ou mais.'); }
    if (!Array.isArray(m.fontes) || !m.fontes.length || !m.fontes.every(function (f) {
      return f && texto(f.titulo) && /^https:\/\//.test(f.url || '') && /^\d{4}-\d{2}-\d{2}$/.test(f.consultadoEm || '');
    })) { p.push('Precisa de fonte com título, url https e data AAAA-MM-DD.'); }
    ['noExame', 'naDocumentacaoAtual'].forEach(function (k) {
      if (m[k] !== undefined && !texto(m[k])) { p.push(k + ' inválido.'); }
    });
    if (m.tipo === 'estudo') {
      var ts = cat.TASK_STATEMENTS.filter(function (t) { return t.id === m.taskStatement; })[0];
      if (!ts) { p.push('Task statement inexistente.'); }
      else {
        if (m.id !== idDe(ts.id)) { p.push('Id do módulo de estudo deve ser ' + idDe(ts.id) + '.'); }
        if (trilha && trilha.dominio !== ts.dominio) { p.push('Trilha não é a do domínio do task statement.'); }
      }
      if (!m.cobertura || typeof m.cobertura !== 'object') { p.push('Cobertura do guia ausente.'); }
      else {
        Object.keys(m.cobertura).forEach(function (k) {
          var l = m.cobertura[k];
          if (!/^[KS]\d+$/.test(k) || !Array.isArray(l) || !l.length || !l.every(function (n) { return Number.isInteger(n) && n >= 1 && n <= cenas.length; })) {
            p.push('Cobertura ' + k + ' deve listar números de cena existentes.');
          }
        });
      }
    }
    if (m.tipo === 'cenario' && !cat.CENARIOS.some(function (c) { return c.id === m.cenario; })) { p.push('Cenário inexistente.'); }
    return p;
  }

  // Recursos de trilha de um módulo de estudo (R13c). Valida contra as cenas do módulo.
  function validarComplemento(m, x) {
    if (!m || m.tipo !== 'estudo') { return ['Complemento sem módulo de estudo.']; }
    if (!x || typeof x !== 'object') { return ['Complemento ausente.']; }
    var p = [];
    if (!textos(x.analogia, 1)) { p.push('Precisa de analogia.'); }
    if (!textos(x.exemplos, 2)) { p.push('Precisa de 2 exemplos ou mais.'); }
    if (!x.caso || !['situacao', 'decisao', 'resultado'].every(function (k) { return texto(x.caso[k]); })) { p.push('Estudo de caso incompleto.'); }
    if (!textos(x.dicas, 2)) { p.push('Precisa de 2 dicas de exame ou mais.'); }
    if (!texto(x.pratique)) { p.push('Exercício "Pratique" ausente.'); }
    var e = x.esquema;
    if (!e || !texto(e.titulo) || !texto(e.legenda) || !Array.isArray(e.passos) || e.passos.length < 2 || e.passos.length > 6 ||
        !e.passos.every(function (s) { return s && texto(s.rotulo) && texto(s.texto); })) { p.push('Esquema precisa de título, legenda e 2 a 6 passos.'); }
    if (!Array.isArray(x.confira) || x.confira.length < 2 || !x.confira.every(function (c) {
      return c && Number.isInteger(c.cena) && c.cena >= 1 && c.cena <= m.cenas.length && texto(c.pergunta) && texto(c.resposta);
    })) { p.push('Precisa de 2 perguntas "Confira" ou mais, em cenas existentes.'); }
    return p;
  }
  function complementar(id, x) {
    var m = obter(id);
    var p = validarComplemento(m, x);
    if (!p.length && m.complemento) { p.push('Complemento repetido.'); }
    if (!p.length) { m.complemento = x; }
    return { ok: !p.length, problemas: p.map(function (t) { return id + ': ' + t; }) };
  }

  function registrar(m) {
    var p = validar(m);
    if (!p.length && modulos[m.id]) { p.push('Módulo repetido.'); }
    if (!p.length) { modulos[m.id] = m; }
    return { ok: !p.length, problemas: p };
  }

  function todos() {
    var ordem = cat.TRILHAS.map(function (t) { return t.id; });
    return Object.keys(modulos).map(function (k) { return modulos[k]; }).sort(function (a, b) {
      return ordem.indexOf(a.trilha) - ordem.indexOf(b.trilha) || a.id.localeCompare(b.id, 'en', { numeric: true });
    });
  }
  function daTrilha(id) { return todos().filter(function (m) { return m.trilha === id; }); }
  function obter(id) { return Object.prototype.hasOwnProperty.call(modulos, id) ? modulos[id] : null; }
  function limpar() { modulos = {}; }

  var api = { validar: validar, registrar: registrar, validarComplemento: validarComplemento, complementar: complementar, todos: todos, daTrilha: daTrilha, obter: obter, limpar: limpar, idDe: idDe };
  if (node) { module.exports = api; } else { g.CCARF.curriculo = api; }
})(typeof window !== 'undefined' ? window : globalThis);
