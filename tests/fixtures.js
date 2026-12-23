'use strict';
// Conteúdo sintético e ambiente falso: a suíte não depende do conteúdo real.
const cfg = require('../js/config/exame');
const cat = require('../js/dominio/curriculo/catalogo');
const curriculo = require('../js/dominio/curriculo/curriculo');
const questoes = require('../js/dominio/questoes/questoes');
const armazenamento = require('../js/infra/armazenamento');
const ambiente = require('../js/infra/ambiente');
const Estudo = require('../js/aplicacao/estudo');
const Provas = require('../js/aplicacao/provas');
const { Doc, janela, storageFalso } = require('./fakedom');

function questao(id, ts) {
  const a = (n) => ({ texto: `alt ${n} ${id}`, porque: `porque ${n} ${id}` });
  return { id, ts, enunciado: `enunciado ${id}`, certa: a(0), erradas: [a(1), a(2), a(3)] };
}
function modulo(extra) {
  return Object.assign({ titulo: 'Título ' + extra.id, resumo: 'Resumo.',
    cenas: [1, 2, 3].map((n) => ({ titulo: 'Cena ' + n, paragrafos: ['<b>texto</b> ' + n] })),
    armadilhas: ['a', 'b', 'c'], cartoes: [1, 2, 3, 4].map((n) => ({ pergunta: 'p' + n, resposta: 'r' + n })),
    fontes: [{ titulo: 'Fonte', url: 'https://exemplo.test/f', consultadoEm: '2026-12-21' }] }, extra);
}

// 30 módulos com 10 questões e 6 cenários com 32 questões (8/6/6/6/6).
function popular() {
  curriculo.limpar(); questoes.limpar();
  curriculo.registrar(modulo({ id: 'orientacao', trilha: 't0', tipo: 'orientacao' }));
  cat.TASK_STATEMENTS.forEach((t) => {
    const id = curriculo.idDe(t.id);
    const extra = { id, trilha: cat.TRILHAS.find((x) => x.dominio === t.dominio).id, tipo: 'estudo',
      taskStatement: t.id, cobertura: { K1: [1] } };
    if (id === 'm4-1') {
      Object.assign(extra, { noExame: 'vale no exame', naDocumentacaoAtual: 'mudou', cenas: [1, 2, 3].map((n) => (
        { titulo: 'C' + n, paragrafos: ['x'], codigo: { linguagem: 'json', texto: '{"a":1}' } })) });
    }
    curriculo.registrar(modulo(extra));
    questoes.registrar(id, Array.from({ length: 10 }, (_, i) => questao(`q-${t.id}-${i}`, t.id)));
  });
  cat.CENARIOS.forEach((c) => {
    const lista = [];
    [8, 6, 6, 6, 6].forEach((quantas, d) => {
      const ts = cat.TASK_STATEMENTS.filter((t) => t.dominio === d + 1);
      for (let i = 0; i < quantas; i++) { lista.push(questao(`x-${c.id}-${d}-${i}`, ts[i % ts.length].id)); }
    });
    questoes.registrar(c.id, lista);
  });
}

function mundo(opc = {}) {
  const relogio = { agora: 1700000000000 };
  const storage = opc.storage === undefined ? storageFalso() : opc.storage;
  const deps = { config: opc.config || cfg, curriculo, questoes,
    repositorio: armazenamento.criar({ storage }), relogio: () => relogio.agora, rng: ambiente.gerador(opc.semente || 7) };
  const estudo = Estudo.criar(deps);
  return { deps, estudo, provas: Provas.criar(deps, estudo), relogio, storage };
}

// Acerta (ou erra) as primeiras n questões da prova em andamento.
function resolver(provas, prova, acertos) {
  prova.itens.forEach((item, i) => {
    const certa = item.ordem.indexOf(0);
    provas.responder(item.id, i < acertos ? certa : (certa + 1) % 4);
  });
}

function aprovarTudo(w) {
  ['t1', 't2', 't3', 't4', 't5'].map((t) => 'simulado-' + t).concat('cumulativo').forEach((id) => {
    const r = w.provas.iniciar(id);
    resolver(w.provas, r.prova, r.prova.itens.length);
    w.provas.entregar();
  });
}

function pagina(nome, search, storage) {
  const doc = new Doc(nome);
  ['cabecalho', 'rodape', 'avisos', 'tela'].forEach((id) => doc.ponto(id));
  const win = janela(doc, 'file:', search);
  win.intervalos = [];
  win.setInterval = (fn) => { win.intervalos.push(fn); return win.intervalos.length; };
  win.clearInterval = (n) => { win.intervalos[n - 1] = null; };
  win.location.reload = () => { win.recarregou = true; };
  win.print = () => { win.imprimiu = true; };
  win.localStorage = storage || storageFalso();
  return win;
}

const botoes = (no, texto) => no.porTag('button').filter((b) => b.textContent === texto);
const clicar = (no, texto) => { const b = botoes(no, texto)[0]; if (!b) { throw new Error('sem botão ' + texto); } b.disparar('click'); return b; };

module.exports = { cfg, cat, curriculo, questoes, popular, questao, mundo, resolver, aprovarTudo, pagina, botoes, clicar };
