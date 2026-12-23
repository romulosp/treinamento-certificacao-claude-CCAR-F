'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const roteiro = require('../js/ui/roteiro');
const narrador = require('../js/ui/narrador');
const midia = require('../js/ui/midia-narracao');
const explicar = require('../js/ui/explicacoes');
const { storageFalso } = require('./fakedom');

function aula() {
  return { id: 'm4-1', titulo: 'Claude e MCP', resumo: 'Resumo', cenas: [
    { titulo: 'Uma cena', paragrafos: ['Texto'], codigo: { linguagem: 'python', texto: 'print(1)' } },
    { titulo: 'Outra cena', paragrafos: ['Fim'], codigo: { linguagem: 'text', texto: 'Sugira alternativas.' } }
  ], noExame: 'Exame', naDocumentacaoAtual: 'Documentação', armadilhas: ['Atenção'],
  cartoes: [{ pergunta: 'Pergunta?', resposta: 'Cartão.' }], fontes: [{ titulo: 'Fonte' }],
  complemento: { analogia: ['Como um mapa'], exemplos: ['Exemplo 1'], pratique: 'Pratique',
    confira: [{ cena: 1, pergunta: 'Confira?', resposta: 'Resposta.' }], dicas: ['Dica'],
    caso: { situacao: 'A', decisao: 'B', resultado: 'C' },
    esquema: { titulo: 'Esquema', passos: [{ rotulo: 'Passo', texto: 'Ação' }], legenda: 'Nota' } }
  };
}

test('roteiro organiza cenas, perguntas, revisão e pronúncia', () => {
  const blocos = roteiro.criar(aula(), explicar);
  const ids = blocos.map(b => b.id);
  assert(ids.indexOf('confira-0-resposta') < ids.indexOf('cena-1-titulo'));
  assert(ids.indexOf('cartao-0-resposta') < ids.indexOf('pratique-titulo'));
  assert.equal(roteiro.fala('Claude, API, MCP. https://example.test'), 'Clód, a pê i, eme cê pê. endereço na tela');
  assert.equal(blocos.find(b => b.id === 'cena-1-codigo').texto, 'Sugira alternativas.');
  assert.match(blocos.find(b => b.id === 'cena-0-codigo').texto, /Python/);
  assert.match(explicar('m4-1', 3, {}), /severidade/);
  const rapida = narrador.fila(blocos, { modo: 'rapido' });
  assert(rapida.some(b => b.tipo === 'resposta'));
  assert(!rapida.some(b => b.cena !== null));
  assert.equal(narrador.alvoSeguro(rapida, rapida.findIndex(b => b.tipo === 'resposta')),
    rapida.findIndex(b => b.tipo === 'pergunta'));
});

test('marcas de MP3 acompanham a fila e recusam texto alterado', () => {
  const blocos = [{ id: 'a', texto: 'A' }, { id: 'b', texto: 'B' }];
  const manifesto = { faixas: [
    { audio: 'a.mp3', marcas: [{ id: 'a', texto: 'A', inicio: 0, fim: 1.5 }] },
    { audio: 'b.mp3', marcas: [{ id: 'b', texto: 'Outro', inicio: 0, fim: 2 }] }
  ] };
  const m = narrador.midias(manifesto, blocos);
  assert.equal(m.total, 1.5);
  assert.equal(m.dados.get('a').inicio, 0);
  assert.equal(m.dados.get('b'), undefined);
});

test('mídia posiciona no bloco e cancela callbacks antigos', async () => {
  const eventos = [], falas = [];
  const audio = { pause() {}, play() { return Promise.resolve(); }, currentTime: 0, readyState: 1, getAttribute() { return this.src; } };
  const win = { document: { createElement: () => audio }, SpeechSynthesisUtterance: function (texto) { this.texto = texto; },
    speechSynthesis: { getVoices: () => [{ lang: 'pt-BR', localService: true }], speak: u => falas.push(u), cancel() {} } };
  const motor = midia.montar(win, 'assets/', (...ev) => eventos.push(ev));
  motor.reproduzir({ id: '2' }, { audio: 'a.mp3', marcas: [
    { id: '1', inicio: 0, fim: 3 }, { id: '2', inicio: 3, fim: 6 }
  ] }, '', 1.5, 1);
  assert.equal(audio.currentTime, 4);
  assert.equal(audio.playbackRate, 1.5);
  motor.taxa(2);
  audio.ontimeupdate();
  assert.deepEqual(eventos.at(-1), ['tempo', '2', 1]);
  const encerrar = audio.onended;
  motor.reproduzir({ id: '3' }, null, 'Exemplo', 1, 0);
  encerrar();
  assert.deepEqual(eventos.at(-1), ['inicio', '3']);
  assert.equal(falas[0].lang, 'pt-BR');
  falas[0].onend();
  assert.deepEqual(eventos.at(-1), ['fim']);
  win.speechSynthesis.getVoices = () => [{ lang: 'pt-BR', localService: false }];
  motor.reproduzir({ id: '4' }, null, 'Outro exemplo', 1, 0);
  assert.equal(eventos.at(-1)[0], 'erro');
});

test('revisão espera cinco segundos, congela a contagem e revela só uma vez', () => {
  let ui, enviar, espera, ms, agora = 0;
  const estado = [], falados = [];
  const par = { el: { addEventListener() {} }, abrir: v => estado.push(v) };
  const controles = { selecionar() {} };
  const doc = { addEventListener() {}, querySelector() { return null; } };
  const win = { localStorage: storageFalso(), addEventListener() {}, performance: { now: () => agora },
    setTimeout: (fn,t) => { espera = fn; ms = t; return 1; }, clearTimeout: () => { espera = null; } };
  const ponto = { querySelectorAll: () => [] };
  narrador.montar({ doc, win, narracao: {
    alvosNarracao: { montar: () => ({ cenas: { controles }, passos: { controles }, alvos: new Map(),
      interativos: new Map([['confira-0', par]]) }) },
    playerNarracao: { montar: () => (ui = { mostrar() {}, atualizar() {}, resume() {}, ouvir: { focus() {} } }) },
    midiaNarracao: { montar: (w, p, cb) => {
      enviar = cb;
      return { parar() {}, taxa() {}, reproduzir(b) { falados.push(b.id); cb('inicio', b.id); } };
    } }
  } }, ponto, aula());
  ui.preferir('voz', 'local');
  ui.acao('iniciar');
  while (falados.at(-1) !== 'confira-0-pergunta') enviar('fim');
  enviar('fim');
  assert.equal(ms, 5000);
  assert.deepEqual(estado, [false]);
  agora = 2000;
  ui.acao('pausar');
  assert.equal(espera, null);
  ui.acao('pausar');
  assert.equal(ms, 3000);
  espera();
  ui.acao('revelar');
  assert.deepEqual(estado, [false, true]);
  assert.equal(falados.at(-1), 'confira-0-resposta');
  ui.preferir('taxa', '1.5');
  ui.preferir('perguntas', 'manual');
  ui.preferir('modo', 'rapido');
  while (falados.at(-1) !== 'cartao-0-pergunta') enviar('fim');
  enviar('fim');
  assert.equal(espera, null);
  ui.acao('revelar');
  assert.equal(falados.at(-1), 'cartao-0-resposta');
  enviar('fim');
  assert.equal(falados.at(-1), 'encerramento');
  enviar('fim');
  ui.acao('fechar');
  assert.equal(espera, null);
});

test('barra exibe controles de espera e esconde busca para voz local', () => {
  const { Doc, No } = require('./fakedom');
  const doc = new Doc('aula'), ponto = new No('div'), sumario = new No('nav');
  ponto.appendChild(sumario);
  sumario.before = e => ponto.appendChild(e);
  ponto.querySelector = () => sumario;
  ponto.append = n => ponto.appendChild(n);
  ponto.classList = { toggle() {} };
  const criar = doc.createElement.bind(doc);
  doc.createElement = tag => {
    const el = criar(tag);
    el.classList = { toggle() {} };
    el.querySelector = sel => el.porTag(sel)[0];
    return el;
  };
  const ui = require('../js/ui/player-narracao').montar(doc, ponto, { voz: 'audio',
    taxa: 1, perguntas: 'tempo', modo: 'completo', rolar: true });
  let comando;
  ui.acao = cmd => { comando = cmd; };
  ui.ouvir.disparar('click');
  assert.equal(comando, 'iniciar');
  ui.resume(true);
  assert.equal(ui.ouvir.textContent, 'Continuar de onde parei');
  ui.mostrar(true);
  ui.compacto();
  const ctrl = txt => ponto.porTag('button').find(b => b.textContent === txt);
  ui.atualizar('esperando', { texto: 'Pensando', manual: true });
  assert.equal(ctrl('Revelar resposta').hidden, false);
  assert.equal(ctrl('Pausar').disabled, true);
  assert.equal(ctrl('+15 s').hidden, true);
  ui.atualizar('narrando', { texto: 'Narrando', duracao: 150, t: 70, deslocado: true });
  assert.equal(ponto.porClasse('narracao-tempo')[0].textContent, '1:10 de 2:30');
  assert.equal(ctrl('Voltar ao trecho narrado').hidden, false);
  ui.atualizar('pausado', { texto: 'Pausado' });
  assert(ctrl('Continuar'));
});

test('associa a pergunta e a resposta ao elemento que será revelado', () => {
  const filhos = new Map();
  const no = () => ({
    textContent: 'No exame', id: 'exemplos', dataset: { narracaoIndice: '2' },
    querySelectorAll: () => [{ id: 'paragrafo' }],
    querySelector(sel) {
      const chave = this.id + ':' + sel;
      if (!filhos.has(chave)) filhos.set(chave, { get textContent() { return 'No exame'; } });
      return filhos.get(chave);
    },
    setAttribute(k, v) { this[k] = v; }
  });
  const cenas = no(), revisao = no(), compare = no(), cartao = no(), secao = no();
  cenas.querySelectorAll = () => [no()];
  secao.firstElementChild = {};
  const alvos = require('../js/ui/alvos-narracao').montar({
    querySelector: s => s === '.grupo-cenas' ? cenas : s === '#revisao .passos' ? revisao : no(),
    querySelectorAll: s => ({ '.secao': [secao], '.confira': [compare], '#revisao .virar': [cartao],
      '#aula .nota-exame': [no()] }[s] || [no(), no(), no()])
  });
  assert(alvos.alvos.get('cena-0-p-0'));
  assert(alvos.alvos.get('confira-2-resposta'));
  alvos.interativos.get('confira-2').abrir(true);
  alvos.interativos.get('cartao-0').abrir(true);
  assert.equal(compare.open, true);
  assert.equal(cartao['aria-pressed'], 'true');
});
