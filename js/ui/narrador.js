(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var CC = node ? null : g.CCARF;
  var roteiro = node ? require('./roteiro') : CC.roteiro;
  var explicar = node ? require('./explicacoes') : CC.explicarCodigo;
  var armazenamento = node ? require('../infra/armazenamento') : CC.armazenamento;
  var lojaManifestos = new Map();
  if (CC) { CC.registrarAudio = function (m) { lojaManifestos.set(m.id, m); }; }

  function fila(blocos, cfg) {
    return blocos.filter(function (b) {
      var rapido = b.id === 'resumo' || b.id === 'encerramento' ||
        ['armadilhas', 'dicas', 'revisao'].includes(b.secao);
      return (cfg.modo !== 'rapido' || rapido) && (cfg.codigo || b.tipo !== 'codigo');
    });
  }
  function alvoSeguro(blocos, i) {
    return blocos[i] && blocos[i].tipo === 'resposta' ? Math.max(0, i - 1) : i;
  }
  function midias(manifesto, blocos, completos) {
    var dados = new Map();
    var total = 0;
    var porId = new Map((completos || blocos).map(function (b) { return [b.id, b]; }));
    if (!manifesto) { return { dados: dados, total: total }; }
    manifesto.faixas.forEach(function (f) {
      if (!f.marcas.every(function (m) {
        return porId.has(m.id) && porId.get(m.id).texto === m.texto;
      })) { return; }
      f.marcas.forEach(function (m) { dados.set(m.id, { faixa: f, marca: m }); });
    });
    blocos.forEach(function (b) {
      var d = dados.get(b.id);
      if (d) { d.inicio = total; total += d.marca.fim - d.marca.inicio; }
    });
    return { dados: dados, total: total };
  }

  function montar(ctx, ponto, m) {
    var doc = ctx.doc, win = ctx.win;
    var api = CC || ctx.narracao;
    var pasta = 'assets/audio/pt-BR/' + m.id + '/';
    var disco;
    try { disco = win.localStorage || null; } catch (e) { disco = null; }
    var repo = armazenamento.criar({ storage: disco });
    var cfg = Object.assign({ voz: 'audio', taxa: 1, perguntas: 'tempo', modo: 'completo',
      rolar: true, destacar: true, avancar: true, codigo: true, salvar: true }, repo.ler('narracao.config'));
    var todos = roteiro.criar(m, explicar);
    var blocos = fila(todos, cfg);
    var pos = 0, segundos = 0, estado = 'pronto', mensagem = '', deslocado = false, ativo = null;
    var token = 0, timer, restante = 0, prazo = 0, manual = false, esperaPausada = false;
    var cache, midia = midias(null, blocos), salvoEm = 0, usarLocal = false;
    var mapa = api.alvosNarracao.montar(ponto);
    var ui = api.playerNarracao.montar(doc, ponto, cfg);
    var player = api.midiaNarracao.montar(win, pasta, eventos);
    function chave(modo) { return 'narracao.posicao.' + m.id + '.' + (modo || cfg.modo); }
    function salvo() { return cfg.salvar && repo.ler(chave()); }
    function guardar() {
      if (!cfg.salvar || estado === 'pronto' || estado === 'concluido' || !blocos[pos]) { return; }
      var i = alvoSeguro(blocos, pos), b = blocos[i];
      repo.gravar(chave(), { id: b.id, texto: b.texto, segundos: i === pos && !esperaPausada && estado !== 'esperando' ? segundos : 0 });
      salvoEm = Date.now();
    }
    function duracao() { return cfg.voz === 'audio' && !usarLocal ? midia.total : 0; }
    function tempo() {
      var d = blocos[pos] && midia.dados.get(blocos[pos].id);
      return d ? d.inicio + segundos : 0;
    }
    function mostrar(s, texto) {
      estado = s;
      if (texto !== undefined) { mensagem = texto; }
      var b = blocos[pos];
      ui.atualizar(s, { texto: mensagem, manual: manual, deslocado: deslocado && cfg.rolar,
        codigo: !!b && b.tipo === 'codigo', duracao: duracao(), t: tempo() });
    }
    function acompanhar(el, forcar) {
      if (!el || (!cfg.rolar && !forcar) || (deslocado && !forcar)) { return; }
      var r = el.getBoundingClientRect();
      var header = doc.querySelector('#cabecalho');
      var topo = header ? header.getBoundingClientRect().bottom : 0;
      var rodape = ponto.querySelector('.narracao-player').getBoundingClientRect().top;
      if (forcar || r.top < topo || Math.min(r.bottom, r.top + 50) > rodape) {
        win.scrollBy({ top: r.top - topo - Math.max(16, (rodape - topo) / 4),
          behavior: win.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    }
    function exibir(b) {
      if (b.cena !== null) { mapa.cenas.controles.selecionar(b.cena); }
      var par = mapa.interativos.get(b.par);
      if (par) {
        if (b.par.startsWith('cartao-')) { mapa.passos.controles.selecionar(Number(b.par.slice(7))); }
        par.abrir(b.tipo === 'resposta');
      }
      if (mapa.figura) { mapa.figura.controlarNarracao(b.secao === 'esquema'); }
      if (ativo) { ativo.classList.remove('narracao-trecho'); }
      ativo = mapa.alvos.get(b.id);
      if (ativo && cfg.destacar) { ativo.classList.add('narracao-trecho'); }
      ponto.querySelectorAll('.sumario a').forEach(function (a) {
        if (a.hash === '#' + b.secao) { a.setAttribute('aria-current', 'location'); }
        else { a.removeAttribute('aria-current'); }
      });
      acompanhar(ativo, false);
    }
    function limpar() { token++; win.clearTimeout(timer); player.parar(); }
    function carregar(cb) {
      if (cache !== undefined) { cb(); return; }
      var script = doc.createElement('script');
      script.src = pasta + 'manifesto.js';
      function fim() { cache = lojaManifestos.get(m.id) || null; midia = midias(cache, blocos, todos); cb(); }
      script.onload = script.onerror = fim;
      doc.head.appendChild(script);
    }
    function videos() { return ponto.querySelectorAll ? Array.prototype.slice.call(ponto.querySelectorAll('video')) : []; }
    function tocar(i, deslocamento) {
      videos().forEach(function (v) { if (v.pause) { v.pause(); } });
      limpar();
      esperaPausada = false;
      if (i >= blocos.length) {
        if (ativo) { ativo.classList.remove('narracao-trecho'); }
        if (mapa.figura) { mapa.figura.controlarNarracao(false); }
        repo.remover(chave());
        ui.resume(false);
        mostrar('concluido', 'Narração concluída.');
        return;
      }
      pos = Math.max(0, i);
      segundos = deslocamento || 0;
      var b = blocos[pos], id = token;
      exibir(b);
      mostrar('carregando', 'Preparando narração…');
      function comecar() {
        if (id !== token) { return; }
        var d = cfg.voz === 'audio' && !usarLocal && midia.dados.get(b.id);
        player.reproduzir(b, d && d.faixa, roteiro.fala(b.texto), Number(cfg.taxa), segundos);
      }
      if (cfg.voz === 'audio' && !usarLocal) { carregar(comecar); } else { comecar(); }
    }
    function revelar() {
      if (estado === 'esperando' && blocos[pos + 1] && blocos[pos + 1].tipo === 'resposta') { tocar(pos + 1); }
    }
    function aguardar(ms, apenasClique) {
      manual = apenasClique;
      restante = ms;
      prazo = win.performance.now() + ms;
      mostrar('esperando', manual ? 'Pense na resposta e revele quando quiser.' : 'Pense na resposta. Revelação em 5 segundos.');
      if (!manual) { timer = win.setTimeout(revelar, ms); }
    }
    function avancar() {
      var b = blocos[pos], seguinte = blocos[pos + 1];
      if (b.tipo === 'pergunta') { aguardar(5000, cfg.perguntas === 'manual'); }
      else if (!cfg.avancar && seguinte && b.cena !== null && seguinte.cena !== null && b.cena !== seguinte.cena) {
        mostrar('pausado', 'Selecione a próxima cena para continuar.');
        segundos = 0;
        pos++;
      } else { tocar(pos + 1); }
    }
    function eventos(evento, valor, t) {
      if (evento === 'fim') { avancar(); return; }
      if (evento === 'falha-audio') { usarLocal = true; tocar(pos); return; }
      if (evento === 'erro' || evento === 'bloqueado') {
        mostrar(evento === 'erro' ? 'erro' : 'pausado', valor || 'Clique em Continuar para ouvir.');
        return;
      }
      var i = blocos.findIndex(function (b) { return b.id === valor; });
      if (i >= 0 && i !== pos) { pos = i; exibir(blocos[pos]); }
      segundos = t === undefined ? segundos : t;
      mostrar('narrando', blocos[pos].cena === null ? 'Narrando aula' : 'Narrando cena ' + (blocos[pos].cena + 1));
      if (Date.now() - salvoEm >= 5000) { guardar(); }
    }
    function pausar() {
      esperaPausada = estado === 'esperando';
      if (esperaPausada && !manual) { restante = Math.max(0, prazo - win.performance.now()); }
      limpar();
      mostrar('pausado', 'Narração pausada.');
      guardar();
    }
    function abrir(recomecar) {
      usarLocal = false;
      var p = !recomecar && salvo();
      var i = p ? blocos.findIndex(function (b) { return b.id === p.id; }) : 0;
      i = alvoSeguro(blocos, Math.max(0, i));
      ui.mostrar(true);
      tocar(i, p && blocos[i].texto === p.texto ? p.segundos : 0);
    }
    ui.buscar = function (t) {
      var i = blocos.findIndex(function (b) {
        var d = midia.dados.get(b.id);
        return d && t < d.inicio + d.marca.fim - d.marca.inicio;
      });
      if (i < 0) { i = blocos.length - 1; }
      var seguro = alvoSeguro(blocos, i);
      var d = midia.dados.get(blocos[i].id);
      tocar(seguro, d && seguro === i ? Math.max(0, t - d.inicio) : 0);
    };
    ui.acao = function (cmd) {
      switch (cmd) {
        case 'iniciar': abrir(false); break;
        case 'reiniciar': abrir(true); break;
        case 'compactar': ui.compacto(); break;
        case 'seguir': deslocado = false; acompanhar(ativo, true); mostrar(estado); break;
        case 'revelar': revelar(); break;
        case 'esperar': win.clearTimeout(timer); aguardar(0, true); break;
        case 'anterior': tocar(alvoSeguro(blocos, Math.max(0, pos - 1))); break;
        case 'pular':
        case 'proximo': tocar(blocos[pos].tipo === 'pergunta' ? pos + 2 : pos + 1); break;
        case 'menos': ui.buscar(Math.max(0, tempo() - 15)); break;
        case 'mais': ui.buscar(Math.min(duracao() - 0.01, tempo() + 15)); break;
        case 'pausar':
          if (estado === 'concluido') { abrir(true); }
          else if (estado === 'erro') { usarLocal = false; cache = undefined; tocar(pos, segundos); }
          else if (estado === 'pausado') {
            if (esperaPausada) { aguardar(restante, manual); } else { tocar(pos, segundos); }
          } else { pausar(); }
          break;
        case 'fechar':
          guardar(); limpar(); ui.mostrar(false); ui.resume(!!salvo()); estado = 'pronto';
          if (mapa.figura) { mapa.figura.controlarNarracao(false); }
          if (ativo) { ativo.classList.remove('narracao-trecho'); }
          ui.ouvir.focus();
          break;
      }
    };
    ui.preferir = function (k, v) {
      if (k === 'modo') { guardar(); }
      cfg[k] = v;
      repo.gravar('narracao.config', cfg);
      if (k === 'taxa') { player.taxa(Number(v)); }
      if (k === 'modo' || k === 'codigo') {
        var id = blocos[pos] && blocos[pos].id;
        blocos = fila(todos, cfg);
        midia = midias(cache, blocos, todos);
        if (estado !== 'pronto' && estado !== 'concluido') {
          if (k === 'modo') { abrir(false); } else { tocar(alvoSeguro(blocos, Math.max(0, blocos.findIndex(function (b) { return b.id === id; })))); }
        }
      }
      if (k === 'voz') {
        usarLocal = false;
        if (estado === 'narrando' || estado === 'erro') { tocar(pos); }
      }
      if (k === 'destacar' && ativo) { ativo.classList.toggle('narracao-trecho', v); }
      if (k === 'perguntas' && estado === 'esperando') { win.clearTimeout(timer); aguardar(5000, v === 'manual'); }
      if (k === 'salvar' && !v) { repo.remover(chave('completo')); repo.remover(chave('rapido')); }
      ui.resume(!!salvo());
    };
    function ir(teste) {
      var i = blocos.findIndex(teste);
      if (i >= 0) { tocar(i); }
    }
    // O vídeo da cena e a narração não tocam ao mesmo tempo.
    videos().forEach(function (v) {
      v.addEventListener('play', function () {
        if (['narrando', 'esperando', 'carregando'].indexOf(estado) >= 0) { pausar(); }
      });
    });
    mapa.cenas.controles.aoMudar = function (i) {
      if (estado !== 'pronto' && estado !== 'concluido') { ir(function (b) { return b.cena === i; }); }
    };
    mapa.passos.controles.aoMudar = function (i) {
      if (estado !== 'pronto' && estado !== 'concluido') { ir(function (b) { return b.id === 'cartao-' + i + '-pergunta'; }); }
    };
    mapa.interativos.forEach(function (p, id) {
      p.el.addEventListener('click', function (e) {
        if (estado !== 'esperando' || blocos[pos].par !== id || (!id.startsWith('cartao-') && !e.target.closest('summary'))) { return; }
        e.preventDefault();
        e.stopImmediatePropagation();
        revelar();
      }, true);
    });
    ponto.querySelectorAll('.secao > h2').forEach(function (h) {
      var id = h.parentNode.id, b = doc.createElement('button');
      b.type = 'button'; b.className = 'narracao-daqui'; b.textContent = 'Ouvir daqui';
      b.setAttribute('aria-label', 'Ouvir daqui: ' + h.textContent);
      b.onclick = function () {
        ui.mostrar(true);
        if (!blocos.some(function (x) { return x.secao === id; })) {
          cfg.modo = 'completo';
          blocos = fila(todos, cfg);
          midia = midias(cache, blocos, todos);
        }
        ir(function (x) { return x.secao === id; });
      };
      h.after(b);
    });
    function deslocar() { if (estado === 'narrando') { deslocado = true; mostrar(estado); } }
    win.addEventListener('wheel', deslocar, { passive: true });
    win.addEventListener('touchmove', deslocar, { passive: true });
    win.addEventListener('keydown', function (e) {
      if (['PageUp', 'PageDown', 'Home', 'End', 'ArrowDown', 'ArrowUp'].includes(e.key) &&
          !e.target.closest('button, input, select, textarea, summary')) { deslocar(); }
    });
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden && ['narrando', 'esperando', 'carregando'].includes(estado)) { pausar(); }
    });
    win.addEventListener('pagehide', function () { guardar(); limpar(); });
    ui.resume(!!salvo());
  }
  var api = { montar: montar, fila: fila, midias: midias, alvoSeguro: alvoSeguro };
  if (node) { module.exports = api; } else { CC.narrador = api; }
})(typeof window !== 'undefined' ? window : globalThis);
