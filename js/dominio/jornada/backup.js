// Jornada: Backup. Valida o arquivo inteiro e mescla sem nunca retirar uma aprovação.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var progresso = node ? require('./progresso') : g.CCARF.progresso;
  var MAX_TEXTO = 2000000;
  var CHAVE = /^[a-z0-9][a-z0-9.-]{0,79}$/;

  function num(v) { return typeof v === 'number' && Number.isFinite(v) && v >= 0; }
  function objeto(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function mapa(v, ok) {
    return objeto(v) && Object.keys(v).every(function (k) { return CHAVE.test(k) && ok(v[k]); });
  }
  function resultadoOk(r) {
    return objeto(r) && typeof r.aprovado === 'boolean' && [r.melhor, r.ultima, r.tentativas, r.aprovadoEm, r.ultimaEm].every(num);
  }
  function erroOk(e) { return objeto(e) && [e.nivel, e.proxima, e.erros, e.atualizado].every(num); }

  function valido(p) {
    return objeto(p) && p.v === 1 && num(p.seq) && typeof p.nome === 'string' && p.nome.length <= 60 &&
      mapa(p.vistas, num) && mapa(p.lidas, function (v) { return v === true; }) &&
      mapa(p.resultados, resultadoOk) && mapa(p.caderno, erroOk);
  }

  function gerar(pr, agora) { return JSON.stringify({ app: 'ccarf', ver: 1, gerado: agora, progresso: pr }); }

  function ler(texto) {
    if (typeof texto !== 'string' || texto.length > MAX_TEXTO) { return { ok: false, motivo: 'O arquivo é grande demais.' }; }
    var o;
    try { o = JSON.parse(texto); } catch (e) { return { ok: false, motivo: 'Não consegui ler o arquivo.' }; }
    if (!o || o.app !== 'ccarf' || o.ver !== 1) { return { ok: false, motivo: 'Este não parece um backup deste treinamento.' }; }
    if (!valido(o.progresso)) { return { ok: false, motivo: 'O backup tem dados inválidos e não foi aplicado.' }; }
    return { ok: true, progresso: o.progresso };
  }

  function unir(a, b, combinar) {
    var r = Object.assign({}, a);
    Object.keys(b).forEach(function (k) {
      r[k] = Object.prototype.hasOwnProperty.call(r, k) ? combinar(r[k], b[k]) : b[k];
    });
    return r;
  }
  function juntarResultado(a, b) {
    var novo = b.ultimaEm > a.ultimaEm ? b : a;
    var datas = [a.aprovadoEm, b.aprovadoEm].filter(function (d) { return d > 0; });
    return { aprovado: a.aprovado || b.aprovado, melhor: Math.max(a.melhor, b.melhor), ultima: novo.ultima,
      tentativas: Math.max(a.tentativas, b.tentativas), aprovadoEm: datas.length ? Math.min.apply(null, datas) : 0,
      ultimaEm: novo.ultimaEm };
  }

  function mesclar(atual, novo) {
    var r = progresso.vazio();
    r.seq = Math.max(atual.seq, novo.seq);
    r.nome = atual.nome || novo.nome;
    r.vistas = unir(atual.vistas, novo.vistas, Math.max);
    r.lidas = unir(atual.lidas, novo.lidas, function () { return true; });
    r.resultados = unir(atual.resultados, novo.resultados, juntarResultado);
    r.caderno = unir(atual.caderno, novo.caderno, function (a, b) { return b.atualizado > a.atualizado ? b : a; });
    return r;
  }

  var api = { valido: valido, gerar: gerar, ler: ler, mesclar: mesclar };
  if (node) { module.exports = api; } else { g.CCARF.backup = api; }
})(typeof window !== 'undefined' ? window : globalThis);
