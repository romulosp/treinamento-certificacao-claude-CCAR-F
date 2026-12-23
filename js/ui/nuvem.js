// Apresentação: conta Google na página de progresso. O token fica só na memória desta página.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var nuvem = node ? require('../infra/nuvem') : g.CCARF.nuvem;
  var configPadrao = node ? require('../config/google') : g.CCARF.google;

  function motivo(win, cfg) {
    if (!nuvem.configurado(cfg)) { return 'O login do Google não está configurado neste site.'; }
    if (win.location.protocol !== 'https:') { return 'Para conectar o Google, abra o site publicado em HTTPS. O backup por arquivo continua disponível.'; }
    return '';
  }

  // opc: { config, http, carregar, entrar, sair } para os testes.
  function painel(ctx, atualizar) {
    var doc = ctx.doc;
    var win = ctx.win;
    var opc = ctx.google || {};
    var cfg = opc.config || configPadrao;
    var http = opc.http || nuvem.cliente(win);
    // O token fica no contexto da página para sobreviver ao redesenho da tela.
    var token = ctx.tokenGoogle || null;
    var ocupado = false;
    var bloqueio = motivo(win, cfg);
    var estado = D.el(doc, 'p', { role: 'status', texto: bloqueio || (token ? 'Conectado. Escolha salvar ou restaurar.' : 'Modo local. Entrar é opcional.') });
    var entrar = D.botao(doc, 'Entrar com o Google', 'botao', conectar);
    var salvar = D.botao(doc, 'Salvar na nuvem', 'botao', function () { drive(true); });
    var restaurar = D.botao(doc, 'Restaurar da nuvem', 'botao secundario', function () { drive(false); });
    var sair = D.botao(doc, 'Sair do Google', 'botao secundario', function () {
      (opc.sair || nuvem.sair)(win, token);
      token = ctx.tokenGoogle = null;
      ocupado = false;
      avisar('Você saiu do Google.');
    });

    function avisar(texto) {
      estado.textContent = texto;
      [[entrar, !token], [salvar, !!token], [restaurar, !!token], [sair, !!token]].forEach(function (par) {
        if (par[1]) { par[0].removeAttribute('hidden'); } else { par[0].setAttribute('hidden', ''); }
        if (bloqueio || (ocupado && par[0] !== sair)) { par[0].setAttribute('disabled', ''); } else { par[0].removeAttribute('disabled'); }
      });
    }
    function conectar() {
      if (bloqueio || ocupado) { return; }
      ocupado = true;
      avisar('Abrindo o login do Google…');
      (opc.carregar || nuvem.carregarGsi)(win, function (e) {
        if (e) { ocupado = false; avisar(e); return; }
        (opc.entrar || nuvem.entrar)(win, cfg, function (erro, valor) {
          ocupado = false;
          token = ctx.tokenGoogle = erro ? null : valor;
          avisar(token ? 'Conectado. Escolha salvar ou restaurar.' : (erro || 'O Google não liberou o acesso.'));
        });
      });
    }
    function drive(envio) {
      if (!token || ocupado) { return; }
      ocupado = true;
      avisar(envio ? 'Salvando…' : 'Buscando…');
      var atual = token;
      function falhou(erro) {
        ocupado = false;
        if (/sessão expirada/i.test(erro)) { token = ctx.tokenGoogle = null; }
        avisar(erro);
      }
      // Salvar também lê a nuvem antes: mescla e só então envia, para não apagar o backup.
      nuvem.baixar(http, atual, function (erro, texto) {
        if (token !== atual) { return; }
        if (erro) { falhou(erro); return; }
        if (texto === null && !envio) { ocupado = false; avisar('Ainda não há backup na nuvem.'); return; }
        var r = texto === null ? { ok: true } : ctx.estudo.importar(texto);
        if (!r.ok) { falhou(envio ? r.motivo + ' O backup da nuvem não foi sobrescrito.' : r.motivo); return; }
        if (!envio) { ocupado = false; atualizar('Backup da nuvem restaurado e mesclado.'); return; }
        nuvem.salvar(http, atual, ctx.estudo.exportar(), function (e) {
          if (token !== atual) { return; }
          if (e) { falhou(e); return; }
          ocupado = false;
          atualizar('Progresso salvo na pasta privada do app no seu Google Drive.');
        });
      });
    }

    avisar(estado.textContent);
    return D.el(doc, 'section', { id: 'google', class: 'cartao pilha' }, [
      D.el(doc, 'h2', { texto: 'Google Drive' }),
      D.el(doc, 'p', { texto: 'Sincronize o progresso entre aparelhos pela pasta privada do app no seu Drive. Nada é enviado sem você clicar.' }),
      D.el(doc, 'div', { class: 'linha' }, [entrar, salvar, restaurar, sair]),
      estado
    ]);
  }

  var api = { painel: painel, motivo: motivo };
  if (node) { module.exports = api; } else { g.CCARF.nuvemUi = api; }
})(typeof window !== 'undefined' ? window : globalThis);
