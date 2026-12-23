'use strict';
const test = require('node:test');
const assert = require('node:assert');
const F = require('./fixtures');
const progresso = require('../js/dominio/jornada/progresso');
const caderno = require('../js/dominio/jornada/caderno');
const backup = require('../js/dominio/jornada/backup');

F.popular();
const res = (id, nota, aprovado, erradas = []) => ({ modeloId: id, nota, aprovado, erradas: erradas.map((i) => ({ id: i })) });

test('aprovação não regride', () => {
  const p = progresso.vazio();
  progresso.registrarResultado(p, res('final', 900, true), 10);
  progresso.registrarResultado(p, res('final', 200, false), 20);
  assert.deepEqual(progresso.resultado(p, 'final'),
    { aprovado: true, melhor: 900, ultima: 200, tentativas: 2, aprovadoEm: 10, ultimaEm: 20 });
  assert.equal(progresso.resultado(p, 'x'), null);
  assert.equal(progresso.aprovado(p, 'x'), false);
});

test('A9: caderno revisa em 1, 3 e 7 dias e erro volta ao começo', () => {
  const c = {};
  const D = caderno.DIA;
  caderno.registrarErros(c, ['q1'], 0);
  assert.equal(c.q1.proxima, D);
  assert.equal(caderno.devidas(c, D - 1).length, 0);
  assert.equal(caderno.devidas(c, D).length, 1);
  caderno.revisar(c, 'q1', true, D);
  assert.equal(c.q1.proxima, 4 * D);
  caderno.revisar(c, 'q1', true, 4 * D);
  assert.equal(c.q1.proxima, 11 * D);
  caderno.revisar(c, 'q1', false, 11 * D);
  assert.deepEqual([c.q1.nivel, c.q1.erros, c.q1.proxima], [0, 2, 12 * D]);
  [1, 2, 3].forEach(() => caderno.revisar(c, 'q1', true, 12 * D));
  assert.deepEqual(caderno.listar(c), []);
  assert.equal(caderno.revisar(c, 'q1', true, 0), false);
  caderno.registrarErros(c, ['b', 'a'], 0);
  assert.deepEqual(caderno.listar(c).map((e) => e.id), ['a', 'b']);
});

test('A6: simulado pendente bloqueia a final; todos aprovados abrem', () => {
  const w = F.mundo();
  assert.equal(w.provas.iniciar('final').motivo, 'bloqueada');
  F.aprovarTudo(w);
  assert.equal(w.estudo.finalLiberada().liberada, true);
  const p = w.estudo.atual();
  delete p.resultados['simulado-t3'];
  w.deps.repositorio.gravar('progresso', p);
  const t = w.estudo.finalLiberada();
  assert.equal(t.liberada, false);
  assert.deepEqual(t.pendentes.map((x) => x.id), ['simulado-t3']);
  const livre = F.mundo({ config: Object.assign({}, F.cfg, { liberarProvaFinal: true }) });
  assert.equal(livre.provas.iniciar('final').ok, true);
});

test('A5/A6: final com 47 reprova, 48 aprova; certificado e reprovação posterior', () => {
  const w = F.mundo();
  F.aprovarTudo(w);
  const jogar = (n) => { const r = w.provas.iniciar('final'); F.resolver(w.provas, r.prova, n); return w.provas.entregar(); };
  assert.equal(jogar(47).aprovado, false);
  assert.equal(w.estudo.certificado(), null);
  assert.equal(jogar(48).aprovado, true);
  w.estudo.definirNome('  Ana <x> ');
  assert.deepEqual([w.estudo.certificado().nome, w.estudo.certificado().nota], ['Ana x', 800]);
  assert.equal(jogar(0).aprovado, false);
  assert.ok(w.estudo.certificado());
});

test('A9: ida e volta do backup; importação antiga não retira aprovação', () => {
  const a = F.mundo();
  const antigo = a.estudo.exportar();
  F.aprovarTudo(a);
  a.estudo.marcarLida('m4-1');
  const novo = a.estudo.exportar();
  const b = F.mundo();
  assert.equal(b.estudo.importar(novo).ok, true);
  assert.deepEqual(b.estudo.atual(), a.estudo.atual());
  assert.equal(a.estudo.importar(antigo).ok, true);
  assert.equal(a.estudo.atual().resultados['simulado-t1'].aprovado, true);
});

test('A9: erro já dominado não volta ao mesclar um backup antigo', () => {
  const backup = require('../js/dominio/jornada/backup');
  const progresso = require('../js/dominio/jornada/progresso');
  const antigo = progresso.vazio();
  caderno.registrarErros(antigo.caderno, ['q1'], 0);
  const atual = JSON.parse(JSON.stringify(antigo));
  [1, 2, 3].forEach((n) => caderno.revisar(atual.caderno, 'q1', true, n * caderno.DIA));
  const junto = backup.mesclar(atual, antigo);
  assert.deepEqual(caderno.listar(junto.caderno), []);
  assert.equal(backup.valido(junto), true);
  assert.equal(caderno.revisar(junto.caderno, 'q1', true, 0), false);
  caderno.registrarErros(junto.caderno, ['q1'], 5 * caderno.DIA);
  assert.equal(caderno.listar(junto.caderno)[0].erros, 2);
});

test('backup mescla resultados, caderno e nome', () => {
  const a = progresso.vazio();
  const b = progresso.vazio();
  progresso.registrarResultado(a, res('final', 500, false, ['q']), 100);
  progresso.registrarResultado(b, res('final', 900, true, ['q', 'r']), 50);
  b.nome = 'B';
  const m = backup.mesclar(a, b);
  assert.deepEqual(m.resultados.final, { aprovado: true, melhor: 900, ultima: 500, tentativas: 1, aprovadoEm: 50, ultimaEm: 100 });
  assert.equal(m.caderno.q.atualizado, 100);
  assert.ok(m.caderno.r);
  assert.equal(m.nome, 'B');
  assert.equal(backup.mesclar(b, a).resultados.final.ultima, 500);
});

test('backup inválido é recusado sem alterar os dados', () => {
  const w = F.mundo();
  w.estudo.marcarLida('m4-1');
  const antes = w.estudo.atual();
  const ruim = (p) => JSON.stringify({ app: 'ccarf', ver: 1, progresso: p });
  const base = progresso.vazio();
  ['{', 'null', JSON.stringify({ app: 'qa', ver: 1 }), ruim(null), ruim(Object.assign({}, base, { seq: -1 })),
    ruim(Object.assign({}, base, { resultados: { final: { aprovado: 'sim' } } })),
    ruim(Object.assign({}, base, { caderno: { q: { nivel: 'a' } } })),
    ruim(Object.assign({}, base, { lidas: { 'M X': true } })), 'x'.repeat(2000001), 5].forEach((t) => {
    assert.equal(w.estudo.importar(t).ok, false, String(t).slice(0, 80));
  });
  assert.deepEqual(w.estudo.atual(), antes);
});

test('progresso gravado corrompido vira vazio; sessão corrompida é ignorada', () => {
  const w = F.mundo();
  w.deps.repositorio.gravar('progresso', { v: 2 });
  w.deps.repositorio.gravar('sessao', { modeloId: 'final' });
  assert.deepEqual(w.estudo.atual(), progresso.vazio());
  assert.equal(w.provas.emAndamento(), null);
  assert.equal(w.provas.entregar(), null);
  assert.equal(w.provas.responder('q', 0), null);
  assert.equal(w.provas.iniciar('nada').motivo, 'inexistente');
});

test('banco ausente não começa; prova interrompida retoma; revisão pela aplicação', () => {
  const w = F.mundo();
  const r = w.provas.iniciar('teste-m4-1');
  w.provas.marcar(r.prova.itens[0].id);
  w.provas.irPara(2);
  w.relogio.agora += 60000;
  const p = w.provas.emAndamento();
  assert.equal(p.atual, 2);
  assert.equal(w.provas.restante(p), 540);
  w.provas.entregar();
  assert.equal(w.provas.revisoes().filter((x) => x.devida).length, 0);
  w.relogio.agora += 2 * caderno.DIA;
  const l = w.provas.revisoes();
  assert.equal(l.length, 5);
  assert.equal(w.provas.revisar(l[0].questao.id, true), true);
  assert.equal(w.provas.revisar('zzz', true), false);
  F.questoes.limpar();
  assert.equal(w.provas.iniciar('teste-m4-1').motivo, 'banco');
  F.popular();
});
