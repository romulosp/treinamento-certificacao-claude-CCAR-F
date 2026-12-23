// Único módulo que fala com a rede: login do Google e a pasta privada do app no Drive (appData).
// Adaptado do treinamento-qa (MIT). Nada é carregado ou enviado sem um clique do aluno.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var GSI = 'https://accounts.google.com/gsi/client';
  var API = 'https://www.googleapis.com/drive/v3/files';
  var UP = 'https://www.googleapis.com/upload/drive/v3/files';
  var ESCOPO = 'https://www.googleapis.com/auth/drive.appdata';
  var NOME = 'backup-ccarf.json';
  var LIMITE = 1048576;

  function configurado(cfg) { return !!cfg && /^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(String(cfg.clientId)); }

  function carregarGsi(win, cb) {
    if (win.google && win.google.accounts && win.google.accounts.oauth2) { cb(null); return; }
    var s = win.document.createElement('script');
    s.setAttribute('src', GSI);
    s.onload = function () { cb(win.google && win.google.accounts ? null : 'O login do Google não respondeu.'); };
    s.onerror = function () { cb('Não foi possível carregar o login do Google. Verifique a conexão.'); };
    win.document.body.appendChild(s);
  }

  // Chamado direto do clique: o navegador bloqueia a janela de login fora disso.
  function entrar(win, cfg, cb) {
    var feito = false;
    function fim(e, t, segundos) { if (!feito) { feito = true; cb(e, t, segundos); } }
    try {
      win.google.accounts.oauth2.initTokenClient({
        client_id: cfg.clientId, scope: ESCOPO,
        callback: function (r) {
          if (r && r.access_token && !r.error) { fim(null, r.access_token, Number(r.expires_in)); } else { fim('O Google não liberou o acesso.'); }
        },
        error_callback: function () { fim('A janela de login foi fechada ou bloqueada.'); }
      }).requestAccessToken({ prompt: '' });
    } catch (e) { fim('Não foi possível iniciar o login.'); }
  }

  function sair(win, token) {
    try { win.google.accounts.oauth2.revoke(token, function () {}); } catch (e) { /* o token expira sozinho */ }
  }

  // cb(erro, { status, texto }). Os testes trocam por um falso.
  function cliente(win) {
    return function (metodo, url, cab, corpo, cb) {
      win.fetch(url, { method: metodo, headers: cab, body: corpo }).then(function (r) {
        return r.text().then(function (t) { cb(null, { status: r.status, texto: t }); });
      }).catch(function () { cb('Sem conexão com o Google.'); });
    };
  }

  function pedir(http, metodo, url, token, tipo, corpo, cb) {
    var cab = { Authorization: 'Bearer ' + token };
    if (tipo) { cab['Content-Type'] = tipo; }
    http(metodo, url, cab, corpo, function (e, r) {
      if (e) { cb(e); return; }
      if (r.status === 401 || r.status === 403) { cb('Permissão negada ou sessão expirada. Entre de novo.'); return; }
      if (r.status < 200 || r.status > 299) { cb('O Google respondeu com erro ' + r.status + '.'); return; }
      cb(null, r.texto);
    });
  }

  function achar(http, token, cb) {
    var q = encodeURIComponent("name='" + NOME + "'");
    pedir(http, 'GET', API + '?spaces=appDataFolder&pageSize=1&fields=files(id)&q=' + q, token, null, null, function (e, t) {
      if (e) { cb(e); return; }
      var o;
      try { o = JSON.parse(t); } catch (x) { cb('Resposta inesperada do Google.'); return; }
      cb(null, o && o.files && o.files[0] && typeof o.files[0].id === 'string' ? o.files[0].id : null);
    });
  }

  function salvar(http, token, texto, cb) {
    if (typeof texto !== 'string' || texto.length > LIMITE) { cb('O backup está grande demais para a nuvem.'); return; }
    achar(http, token, function (e, id) {
      if (e) { cb(e); return; }
      function fim(e2) { cb(e2 || null); }
      if (id) { pedir(http, 'PATCH', UP + '/' + encodeURIComponent(id) + '?uploadType=media', token, 'application/json', texto, fim); return; }
      var lim = 'ccarf' + texto.length + 'x';
      var corpo = '--' + lim + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' +
        JSON.stringify({ name: NOME, parents: ['appDataFolder'] }) + '\r\n--' + lim + '\r\nContent-Type: application/json\r\n\r\n' +
        texto + '\r\n--' + lim + '--';
      pedir(http, 'POST', UP + '?uploadType=multipart', token, 'multipart/related; boundary=' + lim, corpo, fim);
    });
  }

  // cb(erro, texto|null): null quando ainda não há backup na nuvem.
  function baixar(http, token, cb) {
    achar(http, token, function (e, id) {
      if (e) { cb(e); return; }
      if (!id) { cb(null, null); return; }
      pedir(http, 'GET', API + '/' + encodeURIComponent(id) + '?alt=media', token, null, null, cb);
    });
  }

  var api = { ESCOPO: ESCOPO, NOME: NOME, configurado: configurado, carregarGsi: carregarGsi, entrar: entrar, sair: sair,
    cliente: cliente, salvar: salvar, baixar: baixar };
  if (node) { module.exports = api; } else { g.CCARF.nuvem = api; }
})(typeof window !== 'undefined' ? window : globalThis);
