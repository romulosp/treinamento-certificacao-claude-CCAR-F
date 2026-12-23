'use strict';
const test = require('node:test');
const assert = require('node:assert');
const F = require('./fixtures');
const pagina = require('../js/ui/pagina');
const armazenamento = require('../js/infra/armazenamento');
const nuvem = require('../js/infra/nuvem');
const nuvemUi = require('../js/ui/nuvem');
const { Doc, janela, storageFalso } = require('./fakedom');
const { clicar, botoes } = F;

const cfg = { clientId: '1-abc.apps.googleusercontent.com' };

// Drive de mentira: guarda um arquivo só.
function drive() {
  const d = { arquivo: null, status: 200, chamadas: [] };
  d.http = (metodo, url, cab, corpo, cb) => {
    d.chamadas.push(metodo + ' ' + url);
    if (d.status !== 200) { cb(null, { status: d.status, texto: '' }); return; }
    if (metodo === 'GET' && url.includes('spaces=')) { cb(null, { status: 200, texto: JSON.stringify({ files: d.arquivo ? [{ id: 'f1' }] : [] }) }); return; }
    if (metodo === 'GET') { cb(null, { status: 200, texto: d.arquivo }); return; }
    d.arquivo = metodo === 'PATCH' ? corpo : corpo.split('\r\n\r\n')[2].split('\r\n--')[0];
    cb(null, { status: 200, texto: '{}' });
  };
  return d;
}

test('configuração: DEFINIR desativa e o motivo aparece fora de HTTPS', () => {
  assert.equal(nuvem.configurado({ clientId: 'DEFINIR' }), false);
  assert.equal(nuvem.configurado(require('../js/config/google')), true);
  assert.match(nuvemUi.motivo({ location: { protocol: 'file:' } }, cfg), /HTTPS/);
  assert.match(nuvemUi.motivo({ location: { protocol: 'https:' } }, { clientId: 'DEFINIR' }), /não está configurado/);
  assert.equal(nuvemUi.motivo({ location: { protocol: 'https:' } }, cfg), '');
});

test('A14: entrar, salvar, restaurar mesclando e sair', () => {
  F.popular();
  const d = drive();
  const abrir = (storage) => {
    const win = F.pagina('progresso', '', storage);
    win.location.protocol = 'https:';
    const r = pagina.iniciar(win, { repositorio: armazenamento.criar({ storage }) });
    r.ctx.google = { config: cfg, http: d.http, carregar: (w, cb) => cb(null), entrar: (w, c, cb) => cb(null, 'tk', 3600), sair: () => {} };
    require('../js/ui/progresso').tela(r.ctx, win.document.getElementById('tela'));
    return win.document.getElementById('tela');
  };
  const origem = storageFalso();
  F.aprovarTudo(F.mundo({ storage: origem }));
  const a = abrir(origem);
  clicar(a, 'Entrar com o Google');
  clicar(a, 'Restaurar da nuvem');
  assert.match(a.textContent, /Ainda não há backup/);
  clicar(a, 'Salvar na nuvem');
  assert.match(a.textContent, /Progresso salvo/);
  clicar(a, 'Salvar na nuvem');
  assert.ok(d.chamadas.some((c) => c.startsWith('PATCH')));
  clicar(a, 'Sair do Google');
  assert.match(a.textContent, /Você saiu/);
  const destino = storageFalso();
  const b = abrir(destino);
  clicar(b, 'Entrar com o Google');
  clicar(b, 'Restaurar da nuvem');
  assert.match(b.textContent, /restaurado e mesclado/);
  assert.match(b.textContent, /Aprovado/);
  d.arquivo = 'lixo';
  const c = abrir(storageFalso());
  clicar(c, 'Entrar com o Google');
  clicar(c, 'Restaurar da nuvem');
  assert.match(c.textContent, /Não consegui ler/);
  d.status = 500;
  clicar(c, 'Salvar na nuvem');
  assert.match(c.textContent, /erro 500/);
  d.status = 401;
  clicar(c, 'Restaurar da nuvem');
  assert.match(c.textContent, /sessão expirada/);
  assert.equal(botoes(c, 'Entrar com o Google')[0].getAttribute('hidden'), null);
});

test('A14: salvar mescla com a nuvem, não sobrescreve backup ilegível e sair libera o botão', () => {
  F.popular();
  const d = drive();
  const abrir = (storage, http) => {
    const win = F.pagina('progresso', '', storage);
    win.location.protocol = 'https:';
    const r = pagina.iniciar(win, { repositorio: armazenamento.criar({ storage }) });
    r.ctx.google = { config: cfg, http: http || d.http, carregar: (w, cb) => cb(null), entrar: (w, c, cb) => cb(null, 'tk'), sair: () => {} };
    require('../js/ui/progresso').tela(r.ctx, win.document.getElementById('tela'));
    const tela = win.document.getElementById('tela');
    clicar(tela, 'Entrar com o Google');
    return tela;
  };
  const origem = storageFalso();
  F.aprovarTudo(F.mundo({ storage: origem }));
  clicar(abrir(origem), 'Salvar na nuvem');
  clicar(abrir(storageFalso()), 'Salvar na nuvem');
  assert.match(d.arquivo, /cumulativo/);
  d.arquivo = 'lixo';
  const b = abrir(storageFalso());
  clicar(b, 'Salvar na nuvem');
  assert.match(b.textContent, /não foi sobrescrito/);
  assert.equal(d.arquivo, 'lixo');
  const preso = abrir(storageFalso(), () => {});
  clicar(preso, 'Salvar na nuvem');
  clicar(preso, 'Sair do Google');
  clicar(preso, 'Entrar com o Google');
  assert.match(preso.textContent, /Conectado/);
});

test('A14: restaurar mantém a conta conectada', () => {
  F.popular();
  const d = drive();
  const storage = storageFalso();
  F.aprovarTudo(F.mundo({ storage }));
  const win = F.pagina('progresso', '', storage);
  win.location.protocol = 'https:';
  const r = pagina.iniciar(win, { repositorio: armazenamento.criar({ storage }) });
  r.ctx.google = { config: cfg, http: d.http, carregar: (w, cb) => cb(null), entrar: (w, c, cb) => cb(null, 'tk'), sair: () => {} };
  const tela = win.document.getElementById('tela');
  require('../js/ui/progresso').tela(r.ctx, tela);
  clicar(tela, 'Entrar com o Google');
  clicar(tela, 'Salvar na nuvem');
  clicar(tela, 'Restaurar da nuvem');
  assert.match(tela.textContent, /restaurado e mesclado/);
  assert.match(tela.textContent, /Conectado/);
});

test('A14: em file:// nada é carregado e o botão fica desativado', () => {
  const win = F.pagina('progresso', '', storageFalso());
  pagina.iniciar(win, { repositorio: armazenamento.criar({ storage: storageFalso() }) });
  const tela = win.document.getElementById('tela');
  const b = botoes(tela, 'Entrar com o Google')[0];
  assert.equal(b.getAttribute('disabled'), '');
  b.disparar('click');
  assert.equal(win.document.body.filhos.length, 0);
});

test('nuvem: script do Google, janela de login, revogação e rede', async () => {
  const doc = new Doc('x');
  const win = janela(doc);
  let erro;
  nuvem.carregarGsi(win, (e) => { erro = e; });
  doc.body.filhos[0].onerror();
  assert.match(erro, /carregar/);
  doc.body.filhos[0].onload();
  assert.match(erro, /não respondeu/);
  let resposta;
  nuvem.entrar(win, cfg, (e) => { resposta = e; });
  assert.match(resposta, /iniciar o login/);
  nuvem.sair(win, 't');
  let pedido;
  win.google = { accounts: { oauth2: { revoke: (t, cb) => cb(),
    initTokenClient: (o) => ({ requestAccessToken: () => { pedido = o; } }) } } };
  nuvem.carregarGsi(win, (e) => { erro = e; });
  assert.equal(erro, null);
  const saidas = [];
  nuvem.entrar(win, cfg, (e, t, s) => saidas.push([e, t, s]));
  pedido.callback({ access_token: 'a', expires_in: '60' });
  pedido.error_callback();
  assert.deepEqual(saidas, [[null, 'a', 60]]);
  nuvem.entrar(win, cfg, (e) => saidas.push(e));
  pedido.callback({ error: 'x' });
  nuvem.entrar(win, cfg, (e) => saidas.push(e));
  pedido.error_callback();
  assert.match(saidas[2], /fechada/);
  nuvem.sair(win, 't');
  win.fetch = () => Promise.resolve({ status: 200, text: () => Promise.resolve('ok') });
  const r = await new Promise((ok) => nuvem.cliente(win)('GET', 'u', {}, null, (e, x) => ok(x)));
  assert.equal(r.texto, 'ok');
  win.fetch = () => Promise.reject(new Error('x'));
  assert.match(await new Promise((ok) => nuvem.cliente(win)('GET', 'u', {}, null, ok)), /Sem conexão/);
  let grande;
  nuvem.salvar(null, 't', 'x'.repeat(1048577), (e) => { grande = e; });
  assert.match(grande, /grande demais/);
  let ruim;
  nuvem.baixar((m, u, c, b, cb) => cb(null, { status: 200, texto: '{' }), 't', (e) => { ruim = e; });
  assert.match(ruim, /inesperada/);
  nuvem.baixar((m, u, c, b, cb) => cb('caiu'), 't', (e) => { ruim = e; });
  assert.equal(ruim, 'caiu');
});
