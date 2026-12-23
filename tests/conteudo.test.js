'use strict';
// Integridade do conteúdo real: A1, A2, A3 e A4 da SPEC.
const { test } = require('node:test');
const assert = require('node:assert');
const { carregar } = require('../tools/validar-conteudo');
const cat = require('../js/dominio/curriculo/catalogo');
const curriculo = require('../js/dominio/curriculo/curriculo');
const questoes = require('../js/dominio/questoes/questoes');
const modelos = require('../js/dominio/avaliacao/modelos');
const sorteio = require('../js/dominio/avaliacao/sorteio');
const cfg = require('../js/config/exame');

const resultado = carregar([]);
const bancos = () => Object.fromEntries(questoes.bancoIds().map((b) => [b, questoes.obter(b)]));
const todas = () => questoes.bancoIds().flatMap((b) => questoes.obter(b));
function semente(n) { let x = n; return () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }

test('A1: conteúdo válido, 30 módulos de estudo e todo item do guia coberto', () => {
  assert.deepStrictEqual(resultado.problemas, []);
  const estudo = curriculo.todos().filter((m) => m.tipo === 'estudo');
  assert.deepStrictEqual(estudo.map((m) => m.taskStatement).sort(), cat.TASK_STATEMENTS.map((t) => t.id).sort());
  assert.strictEqual(curriculo.daTrilha('t0').length, 1);
  assert.strictEqual(curriculo.daTrilha('t6').length, 6);
});

test('A4: 492 questões, sem enunciado repetido, 2 ou mais por task statement na prova final', () => {
  const lista = todas();
  assert.strictEqual(lista.length, 492);
  assert.strictEqual(new Set(lista.map((q) => q.enunciado.toLowerCase())).size, 492);
  for (const q of lista) {
    assert.strictEqual(q.alternativas.length, 4);
    assert.strictEqual(q.alternativas.filter((a) => a.correta).length, 1);
    assert.strictEqual(q.dominio, cat.TASK_STATEMENTS.find((t) => t.id === q.ts).dominio);
  }
  for (const t of cat.TASK_STATEMENTS) {
    assert.ok(lista.filter((q) => q.cenario && q.ts === t.id).length >= 2, 'prova final sem 2 questões de ' + t.id);
  }
});

test('A2: todo simulado tem 1 questão de cada módulo e o teste não repete na tentativa seguinte', () => {
  for (const m of modelos.listar(cfg).filter((x) => x.tipo !== 'final')) {
    for (let s = 1; s <= 20; s++) {
      const r = sorteio.sortear(m, bancos(), {}, semente(s));
      assert.strictEqual(r.ok, true, m.id + ' ' + r.problemas);
      assert.strictEqual(new Set(r.questoes.map((q) => q.id)).size, m.questoes);
      assert.strictEqual(new Set(r.questoes.map((q) => q.banco)).size, Math.min(m.bancos.length, m.questoes));
      if (m.tipo === 'teste') {
        const vistas = Object.fromEntries(r.questoes.map((q) => [q.id, 1]));
        const outra = sorteio.sortear(m, bancos(), vistas, semente(s + 99));
        assert.ok(outra.questoes.every((q) => !vistas[q.id]), m.id + ' repetiu questão');
      }
    }
  }
});

test('A3: as 15 combinações de cenários dão 60 únicas, 15 por cenário e 16/11/12/12/9', () => {
  const final = modelos.obter('final', cfg);
  const ids = cat.CENARIOS.map((c) => c.id);
  let combinacoes = 0;
  for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) {
    const escolhidos = ids.filter((_, i) => i !== a && i !== b);
    combinacoes++;
    for (let s = 1; s <= 10; s++) {
      const r = sorteio.sortear(Object.assign({}, final, { bancos: escolhidos }), bancos(), {}, semente(s));
      assert.strictEqual(r.ok, true, r.problemas.join());
      assert.strictEqual(new Set(r.questoes.map((q) => q.id)).size, 60);
      for (const c of escolhidos) assert.strictEqual(r.questoes.filter((q) => q.cenario === c).length, 15);
      assert.deepStrictEqual([1, 2, 3, 4, 5].map((d) => r.questoes.filter((q) => q.dominio === d).length), [16, 11, 12, 12, 9]);
    }
  }
  assert.strictEqual(combinacoes, 15);
});
