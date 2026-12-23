'use strict';
const test = require('node:test');
const assert = require('node:assert');
const F = require('./fixtures');
const criterio = require('../js/dominio/avaliacao/criterio');
const modelos = require('../js/dominio/avaliacao/modelos');
const sorteio = require('../js/dominio/avaliacao/sorteio');
const Prova = require('../js/dominio/avaliacao/prova');
const correcao = require('../js/dominio/avaliacao/correcao');
const ambiente = require('../js/infra/ambiente');

F.popular();
const cfg = F.cfg;
const bancos = (m) => Object.fromEntries(m.bancos.map((b) => [b, F.questoes.obter(b)]));
const unicas = (l) => new Set(l.map((q) => q.id)).size;

test('A5: corte de 79,2% nos limites e margem zero', () => {
  assert.equal(criterio.notaDeCorte(cfg), 792);
  assert.deepEqual([5, 20, 30, 60].map((t) => criterio.minimoDeAcertos(t, cfg)), [4, 16, 24, 48]);
  assert.equal(criterio.aprovado(47, 60, cfg), false);
  assert.equal(criterio.aprovado(48, 60, cfg), true);
  assert.equal(criterio.aprovado(0, 0, cfg), false);
  const zero = Object.assign({}, cfg, { margem: 0 });
  assert.equal(criterio.notaDeCorte(zero), 720);
  assert.equal(criterio.minimoDeAcertos(100, zero), 72);
  assert.equal(criterio.nota(0, 60, cfg), 100);
  assert.equal(criterio.nota(47, 60, cfg), 783);
  assert.equal(criterio.nota(60, 60, cfg), 1000);
});

test('A2: modelos e tamanhos', () => {
  const l = modelos.listar(cfg);
  assert.equal(l.filter((m) => m.tipo === 'teste').length, 30);
  assert.equal(l.filter((m) => m.tipo === 'simulado').length, 5);
  assert.equal(modelos.obter('cumulativo', cfg).bancos.length, 18);
  assert.equal(modelos.obter('final', cfg).segundos, 7200);
  assert.equal(modelos.obter('nada', cfg), null);
  assert.deepEqual(modelos.modulosDaTrilha('t0'), []);
  assert.deepEqual(modelos.modulosDaTrilha('t9'), []);
});

test('A2: teste de módulo não repete entre tentativas seguidas e prioriza não vistas', () => {
  const m = modelos.obter('teste-m4-1', cfg);
  const rng = ambiente.gerador(3);
  const vistas = {};
  let seq = 0;
  let anterior = [];
  for (let t = 0; t < 6; t++) {
    const r = sorteio.sortear(m, bancos(m), vistas, rng);
    assert.equal(unicas(r.questoes), 5);
    const ids = r.questoes.map((q) => q.id);
    assert.equal(ids.filter((i) => anterior.includes(i)).length, 0);
    if (t === 1) { assert.equal(Object.keys(vistas).length, 5); assert.ok(ids.every((i) => !vistas[i])); }
    ids.forEach((i) => { vistas[i] = ++seq; });
    anterior = ids;
    r.itens.forEach((i) => assert.deepEqual([...i.ordem].sort(), [0, 1, 2, 3]));
  }
});

test('A2: simulados cobrem cada módulo', () => {
  modelos.listar(cfg).filter((m) => m.tipo === 'simulado' || m.tipo === 'cumulativo').forEach((m) => {
    for (let s = 1; s < 20; s++) {
      const r = sorteio.sortear(m, bancos(m), {}, ambiente.gerador(s));
      assert.equal(r.questoes.length, m.questoes);
      assert.equal(unicas(r.questoes), m.questoes);
      m.bancos.forEach((b) => assert.ok(r.questoes.some((q) => q.banco === b), m.id + ' ' + b));
    }
  });
});

test('A3: 15 combinações de cenários dão 60 únicas, 15 por cenário e 16/11/12/12/9', () => {
  const m = modelos.obter('final', cfg);
  const todos = m.bancos;
  let combos = 0;
  for (let a = 0; a < 6; a++) {
    for (let b = a + 1; b < 6; b++) {
      const quatro = todos.filter((_, i) => i !== a && i !== b);
      combos++;
      const r = sorteio.sortear(Object.assign({}, m, { bancos: quatro }), bancos(m), undefined, ambiente.gerador(combos));
      assert.equal(unicas(r.questoes), 60);
      quatro.forEach((c) => assert.equal(r.questoes.filter((q) => q.cenario === c).length, 15));
      assert.deepEqual([1, 2, 3, 4, 5].map((d) => r.questoes.filter((q) => q.dominio === d).length), [16, 11, 12, 12, 9]);
    }
  }
  assert.equal(combos, 15);
});

test('A3: segunda prova final com os mesmos cenários não repete questões', () => {
  const m = modelos.obter('final', cfg);
  const quatro = Object.assign({}, m, { bancos: m.bancos.slice(0, 4) });
  const um = sorteio.sortear(quatro, bancos(m), {}, ambiente.gerador(1));
  const vistas = Object.fromEntries(um.questoes.map((q, i) => [q.id, i + 1]));
  const dois = sorteio.sortear(quatro, bancos(m), vistas, ambiente.gerador(2));
  const repetidas = dois.questoes.filter((q) => vistas[q.id]).length;
  assert.ok(repetidas < 20, String(repetidas));
});

test('sorteio recusa banco ausente ou insuficiente', () => {
  const teste = modelos.obter('teste-m4-1', cfg);
  assert.equal(sorteio.sortear(teste, {}, {}, Math.random).ok, false);
  assert.equal(sorteio.sortear(teste, { 'm4-1': F.questoes.obter('m4-1').slice(0, 3) }, {}, Math.random).ok, false);
  const fim = modelos.obter('final', cfg);
  assert.match(sorteio.sortear(fim, {}, {}, Math.random).problemas[0], /ausente/);
  const curtos = Object.fromEntries(fim.bancos.map((b) => [b, F.questoes.obter(b).slice(0, 5)]));
  assert.match(sorteio.sortear(fim, curtos, {}, Math.random).problemas[0], /insuficientes/);
});

test('prova interrompida: o relógio conta do início; respostas e correção', () => {
  const m = modelos.obter('teste-m4-1', cfg);
  const s = sorteio.sortear(m, bancos(m), {}, ambiente.gerador(9));
  const p = Prova.criar(m, s, 1000);
  assert.equal(Prova.restante(p, 1000 + 100 * 1000), m.segundos - 100);
  assert.equal(Prova.restante(p, 1e12), 0);
  const [a, b] = p.itens;
  assert.equal(Prova.responder(p, a.id, a.ordem.indexOf(0), 2000), true);
  assert.equal(Prova.responder(p, b.id, (b.ordem.indexOf(0) + 1) % 4, 2000), true);
  assert.equal(Prova.responder(p, 'x', 0, 2000), false);
  assert.equal(Prova.responder(p, a.id, 7, 2000), false);
  assert.equal(Prova.responder(p, a.id, 0, 1e12), false);
  assert.equal(Prova.marcar(p, 'x'), false);
  Prova.marcar(p, a.id); assert.ok(p.marcadas[a.id]);
  Prova.marcar(p, a.id); assert.ok(!p.marcadas[a.id]);
  assert.equal(Prova.irPara(p, 99), 4);
  assert.equal(Prova.irPara(p, -1), 0);
  assert.equal(Prova.respondidas(p), 2);
  const buscar = (id) => F.questoes.porId(id);
  assert.equal(Prova.validar(p, buscar), true);
  assert.equal(Prova.validar(null, buscar), false);
  assert.equal(Prova.validar(Object.assign({}, p, { itens: [{ id: 'x', ordem: [0, 1, 2, 3] }] }), buscar), false);
  assert.equal(Prova.validar(Object.assign({}, p, { atual: 9 }), buscar), false);
  const r = correcao.corrigir(p, buscar, cfg);
  assert.deepEqual([r.acertos, r.total, r.minimo, r.aprovado], [1, 5, 4, false]);
  assert.equal(r.erradas.length, 4);
  assert.equal(r.erradas.filter((e) => e.escolhida === null).length, 3);
  assert.deepEqual(r.rever, ['m4-1']);
  assert.deepEqual(r.porDominio[4], { acertos: 1, total: 5 });
});
