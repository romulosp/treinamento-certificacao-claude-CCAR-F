'use strict';
const test = require('node:test');
const assert = require('node:assert');
const F = require('./fixtures');
const pagina = require('../js/ui/pagina');
const armazenamento = require('../js/infra/armazenamento');
const xp = require('../js/dominio/jornada/xp');
const leitura = require('../js/dominio/curriculo/leitura');
const carregar = require('../tools/validar-conteudo').carregar;
const curriculoReal = require('../js/dominio/curriculo/curriculo');
const { storageFalso } = require('./fakedom');
const { clicar, botoes } = F;

const complemento = () => ({ analogia: ['como um mapa'], exemplos: ['um', 'dois'],
  caso: { situacao: 's', decisao: 'd', resultado: 'r' }, dicas: ['d1', 'd2'], pratique: 'faça',
  esquema: { titulo: 'Fluxo', legenda: 'legenda', passos: [{ rotulo: 'A', texto: 'a' }, { rotulo: 'B', texto: 'b' }, { rotulo: 'C', texto: 'c' }] },
  confira: [{ cena: 1, pergunta: 'q1', resposta: 'r1' }, { cena: 2, pergunta: 'q2', resposta: 'r2' }] });

function abrir(nome, busca, storage) {
  const win = F.pagina(nome, busca, storage);
  const r = pagina.iniciar(win, { repositorio: armazenamento.criar({ storage }) });
  return { win, tela: win.document.getElementById('tela'), ctx: r.ctx };
}

test('A12: complemento é validado contra o módulo', () => {
  F.popular();
  const c = F.curriculo;
  assert.equal(c.complementar('orientacao', complemento()).ok, false);
  assert.equal(c.complementar('m4-1', null).ok, false);
  assert.equal(c.complementar('m4-1', {}).problemas.length, 7);
  const fora = complemento();
  fora.confira[0].cena = 9;
  assert.equal(c.complementar('m4-1', fora).ok, false);
  assert.equal(c.complementar('m4-1', complemento()).ok, true);
  assert.match(c.complementar('m4-1', complemento()).problemas[0], /repetido/);
});

test('A12: aula mostra sumário, recursos, passos e esquema animado', () => {
  F.popular();
  F.curriculo.complementar('m4-1', complemento());
  const { tela, win } = abrir('aula', '?m=m4-1', storageFalso());
  ['Nesta aula', 'min de leitura', 'como um mapa', 'Estudo de caso', 'Dicas de exame', 'Pratique',
    'Confira se entendeu', 'Passo 1 de 4', 'Fluxo'].forEach((t) => assert.ok(tela.textContent.includes(t), t));
  clicar(tela, 'Próximo');
  assert.match(tela.textContent, /Passo 2 de 4/);
  clicar(tela, 'Voltar');
  ['Próximo', 'Próximo', 'Próximo'].forEach((b) => clicar(tela, b));
  clicar(tela, 'Recomeçar');
  assert.match(tela.textContent, /Passo 1 de 4/);
  const fila = [];
  win.setTimeout = (fn) => fila.push(fn);
  win.clearTimeout = () => {};
  const vistos = () => tela.porClasse('no').filter((n) => n.getAttribute('data-visivel') === 'sim').length;
  assert.equal(vistos(), 3);
  clicar(tela, 'Ver animação');
  assert.equal(vistos(), 1);
  fila.shift()();
  fila.shift()();
  assert.equal(vistos(), 3);
  clicar(tela, 'Ver de novo');
  clicar(tela, 'Animando…');
  win.matchMedia = () => ({ matches: true });
  clicar(tela, 'Animando…');
  assert.equal(vistos(), 3);
  assert.equal(botoes(tela, 'Ver de novo').length, 1);
});

test('A12: página de trilha com situação, continuar e progresso', () => {
  F.popular();
  const s = storageFalso();
  const um = abrir('trilha', '?t=t1', s);
  assert.match(um.tela.textContent, /0% concluído · 0 de 6 módulos/);
  assert.match(um.tela.textContent, /Continuar/);
  abrir('aula', '?m=m4-1', s).ctx.estudo.marcarLida('m4-1');
  assert.match(abrir('trilha', '?t=t1', s).tela.textContent, /Lida/);
  const w = F.mundo({ storage: s });
  const r = w.provas.iniciar('teste-m4-1');
  F.resolver(w.provas, r.prova, 5);
  w.provas.entregar();
  const dois = abrir('trilha', '?t=t1', s).tela.textContent;
  assert.match(dois, /1 de 6 módulos/);
  assert.match(dois, /Aprovado/);
  assert.match(abrir('trilha', '?t=t0', s).tela.textContent, /A ler/);
  assert.match(abrir('trilha', '?t=zz', s).tela.textContent, /não encontrada/);
  assert.match(abrir('inicio', '', s).tela.textContent, /Continuar na trilha/);
  assert.match(abrir('progresso', '', s).tela.textContent, /Faixa branca · 150 XP/);
});

test('A12: XP e faixas nos limites', () => {
  const pr = (lista) => ({ resultados: Object.fromEntries(lista.map(([a, m], i) => ['p' + i, { aprovado: a, melhor: m }])) });
  assert.equal(xp.total(pr([[true, 899], [true, 900], [false, 1000]])), 250);
  assert.equal(xp.faixa(0).nome, 'Faixa branca');
  assert.equal(xp.faixa(199).falta, 1);
  assert.equal(xp.faixa(200).nome, 'Faixa amarela');
  assert.equal(xp.faixa(2799).nome, 'Faixa roxa');
  assert.equal(xp.faixa(2800).proxima, null);
});

test('A12: repetir uma avaliação aprovada não soma XP', () => {
  F.popular();
  const w = F.mundo();
  const fazer = () => { const r = w.provas.iniciar('teste-m4-1'); F.resolver(w.provas, r.prova, 5); w.provas.entregar(); return w.estudo.faixa().xp; };
  assert.equal(fazer(), 150);
  assert.equal(fazer(), 150);
});

test('tempo de leitura: teto de palavras sobre 200, no mínimo 1', () => {
  assert.equal(leitura.minutos({ resumo: 'a' }), 1);
  assert.equal(leitura.minutos({ resumo: 'a '.repeat(201) }), 2);
});

test('A12: os 30 módulos de estudo reais têm os recursos de trilha', () => {
  curriculoReal.limpar(); F.questoes.limpar();
  const r = carregar([]);
  assert.deepEqual(r.problemas, []);
  const estudo = curriculoReal.todos().filter((m) => m.tipo === 'estudo');
  assert.equal(estudo.length, 30);
  estudo.forEach((m) => assert.ok(m.complemento, m.id));
});

test('A7: cada questão usa o próprio grupo de opções e módulo inexistente não quebra', () => {
  const Q = require('../js/ui/questao');
  const curriculo = require('../js/dominio/curriculo/curriculo');
  const doc = require('./fixtures').pagina('caderno', '').document;
  const q = (id) => ({ id, enunciado: 'e', alternativas: [{ texto: 'a' }, { texto: 'b' }] });
  const nomes = ['x', 'y'].map((id) => Q.campo(doc, q(id), [0, 1], null, () => {}).porTag('input')[0].getAttribute('name'));
  assert.notEqual(nomes[0], nomes[1]);
  assert.equal(curriculo.obter('constructor'), null);
});

test('vídeos: um por cena de todas as aulas, em dia com a narração', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const raiz = path.join(__dirname, '..');
  const videos = require('../js/config/videos');
  const curriculo = require('../js/dominio/curriculo/curriculo');
  const conteudo = path.join(raiz, 'js/conteudo');
  const ids = [];
  fs.readdirSync(conteudo).filter((t) => /^t\d$/.test(t)).forEach((t) => {
    fs.readdirSync(path.join(conteudo, t)).filter((f) => /^aula-.*\.js$/.test(f)).forEach((f) => {
      require(path.join(conteudo, t, f));
      ids.push(f.slice(5, -3));
    });
  });
  assert.deepEqual(Object.keys(videos).sort(), ids.sort());
  ids.forEach((id) => {
    const audio = fs.readFileSync(path.join(raiz, 'assets/audio/pt-BR/' + id + '/manifesto.js'), 'utf8');
    const faixas = JSON.parse(audio.match(/registrarAudio\((.*)\);/s)[1]).faixas;
    assert.equal(videos[id].length, curriculo.obter(id).cenas.length, id);
    videos[id].forEach((v, n) => {
      assert.ok(fs.statSync(path.join(raiz, v.arquivo)).size > 100000, v.arquivo);
      const esperado = faixas.filter((f) => f.marcas[0].id.startsWith('cena-' + n + '-')).map((f) => f.audio);
      assert.deepEqual(v.audios, esperado, 'vídeo desatualizado: ' + v.arquivo);
    });
  });
});
