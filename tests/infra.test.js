'use strict';
const test = require('node:test');
const assert = require('node:assert');
const armazenamento = require('../js/infra/armazenamento');
const ambiente = require('../js/infra/ambiente');
const carregador = require('../js/infra/carregador');
const tema = require('../js/ui/tema');
const manifesto = require('../js/conteudo/manifesto');
const fs = require('node:fs');
const path = require('node:path');
const { Doc, janela, storageFalso } = require('./fakedom');

test('armazenamento usa o prefixo ccarf.v1.', () => {
  const s = storageFalso();
  const a = armazenamento.criar({ storage: s });
  assert.equal(a.gravar('tema', { x: 1 }), true);
  assert.ok(s.bruto.has('ccarf.v1.tema'));
  assert.deepEqual(a.ler('tema'), { x: 1 });
  a.remover('tema');
  assert.equal(a.ler('tema'), null);
  assert.equal(a.emMemoria(), false);
  s.setItem('ccarf.v1.ruim', '{');
  assert.equal(a.ler('ruim'), null);
});

test('localStorage indisponível ou cheio: segue em memória', () => {
  for (const storage of [null, storageFalso({ cheio: true })]) {
    const a = armazenamento.criar({ storage });
    assert.equal(a.gravar('progresso', [1]), false);
    assert.deepEqual(a.ler('progresso'), [1]);
    assert.equal(a.emMemoria(), true);
    a.remover('progresso');
    assert.equal(a.ler('progresso'), null);
  }
  const quebrado = armazenamento.criar({ storage: { getItem() { throw new Error(); }, removeItem() { throw new Error(); } } });
  assert.equal(quebrado.ler('a'), null);
  quebrado.remover('a');
  assert.equal(quebrado.emMemoria(), true);
  assert.equal(armazenamento.criar().emMemoria(), true);
});

test('armazenamento detecta o localStorage global', () => {
  globalThis.localStorage = storageFalso();
  try { assert.equal(armazenamento.criar().emMemoria(), false); } finally { delete globalThis.localStorage; }
});

test('relógio, sorte e arquivo', () => {
  assert.ok(ambiente.relogio() > 0);
  assert.equal(ambiente.gerador(5)(), ambiente.gerador(5)());
  const r = ambiente.rng()();
  assert.ok(r >= 0 && r < 1);
  const log = [];
  const doc = new Doc();
  const win = { document: doc, Blob: class { constructor(p) { log.push(p[0]); } },
    URL: { createObjectURL: () => 'blob:x', revokeObjectURL: (u) => log.push(u) },
    FileReader: class { readAsText(f) { if (f.erro) { this.onerror(); } else { this.result = f.texto; this.onload(); } } } };
  const criar = doc.createElement.bind(doc);
  doc.createElement = (t) => Object.assign(criar(t), { click: () => log.push('clique') });
  doc.body.removeChild = () => log.push('removido');
  ambiente.baixar(win, 'a.json', '{}');
  assert.deepEqual(log, ['{}', 'clique', 'removido', 'blob:x']);
  ambiente.lerArquivo(win, { texto: 'oi' }, (t) => log.push(t));
  ambiente.lerArquivo(win, { erro: true }, (t) => log.push('vazio' + t));
  assert.deepEqual(log.slice(-2), ['oi', 'vazio']);
});

test('carregador insere o manifesto antes do aplicativo e tolera arquivos ausentes', () => {
  const doc = new Doc();
  let faltas = null;
  const n = carregador.carregar(janela(doc), manifesto, (f) => { faltas = f; });
  assert.equal(n, manifesto.length + carregador.APP.length);
  const s = doc.body.filhos;
  assert.equal(s[0].src, 'js/conteudo/' + manifesto[0]);
  assert.equal(s[s.length - 1].src, 'js/ui/pagina.js');
  assert.ok(s.every((x) => x.async === false));
  s.forEach((x, i) => (i === 0 ? x.onerror() : x.onload()));
  assert.deepEqual(faltas, ['js/conteudo/t0/aula-orientacao.js']);
  carregador.APP.forEach((a) => assert.ok(fs.existsSync(path.join(__dirname, '..', a)), a));
});

test('tema: cinco temas, preferência salva e falha de armazenamento', () => {
  assert.equal(tema.TEMAS.length, 5);
  const doc = new Doc();
  const win = janela(doc);
  win.localStorage = storageFalso();
  assert.equal(tema.aplicar(win), 'dark-saas');
  win.matchMedia = () => ({ matches: true });
  assert.equal(tema.escolhido(win), 'light-suave');
  assert.equal(tema.alterar(win, 'neon'), true);
  assert.equal(tema.escolhido(win), 'neon');
  assert.equal(tema.alterar(win, 'x'), false);
  win.localStorage = { getItem() { throw new Error(); }, setItem() { throw new Error(); } };
  assert.equal(tema.escolhido(win), 'light-suave');
  assert.equal(tema.alterar(win, 'neon'), true);
});
