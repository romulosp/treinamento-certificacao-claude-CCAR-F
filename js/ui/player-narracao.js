(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  function montar(doc, ponto, cfg) {
    var recolhido = false;
    function btn(txt, cmd) {
      return D.botao(doc, txt, 'botao secundario', function () { ui.acao(cmd); });
    }
    function seletor(label, nome, lista, atual) {
      var s = D.el(doc, 'select', { 'aria-label': label }, lista.map(function (o) {
        return D.el(doc, 'option', { value: o[0], texto: o[1] });
      }));
      s.value = atual;
      s.addEventListener('change', function () { ui.preferir(nome, s.value); });
      return D.el(doc, 'label', {}, [label, s]);
    }
    function caixa(label, nome, checked) {
      var el = D.el(doc, 'input', { type: 'checkbox', checked: checked });
      el.addEventListener('change', function () { ui.preferir(nome, el.checked); });
      return D.el(doc, 'label', {}, [el, ' ' + label]);
    }
    var ouvir = btn('Ouvir aula', 'iniciar');
    var reiniciar = btn('Ouvir do início', 'reiniciar');
    reiniciar.hidden = true;
    var pausar = btn('Pausar', 'pausar');
    var voltar = btn('Voltar ao trecho narrado', 'seguir');
    var revelar = btn('Revelar resposta', 'revelar');
    var pular = btn('Pular explicação de código', 'pular');
    var espera = btn('Aguardar meu clique', 'esperar');
    var antes = btn('−15 s', 'menos');
    var depois = btn('+15 s', 'mais');
    var status = D.el(doc, 'p', { role: 'status' });
    var posicao = D.el(doc, 'span', { class: 'narracao-tempo' });
    var faixa = D.el(doc, 'input', { type: 'range', min: 0, max: 1, step: '0.1',
      value: 0, 'aria-label': 'Posição do áudio' });
    faixa.addEventListener('change', function () { ui.buscar(Number(faixa.value)); });
    var config = D.el(doc, 'details', { class: 'narracao-config' }, [
      D.el(doc, 'summary', { texto: 'Configurações' }),
      seletor('Voz', 'voz', [['audio', 'Áudio em português brasileiro'], ['local', 'Voz do dispositivo']], cfg.voz),
      seletor('Velocidade', 'taxa', [['0.75', '0,75×'], ['1', '1×'], ['1.25', '1,25×'], ['1.5', '1,5×'], ['2', '2×']], String(cfg.taxa)),
      seletor('Perguntas', 'perguntas', [['tempo', 'Revelar após 5 segundos'], ['manual', 'Aguardar meu clique']], cfg.perguntas),
      seletor('Modo', 'modo', [['completo', 'Aula completa'], ['rapido', 'Revisão rápida']], cfg.modo),
      caixa('Acompanhar na página', 'rolar', cfg.rolar),
      caixa('Destacar trecho', 'destacar', cfg.destacar),
      caixa('Avançar cenas automaticamente', 'avancar', cfg.avancar),
      caixa('Ouvir explicações de código', 'codigo', cfg.codigo),
      caixa('Salvar posição neste navegador', 'salvar', cfg.salvar)
    ]);
    var alternar = btn('Minimizar', 'compactar');
    var linhaTempo = D.el(doc, 'div', { class: 'narracao-linha-tempo' }, [faixa, posicao]);
    var teclas = D.el(doc, 'div', { class: 'linha narracao-teclas' }, [
      btn('Trecho anterior', 'anterior'), antes, pausar, depois, btn('Próximo trecho', 'proximo')
    ]);
    var painel = D.el(doc, 'section', { class: 'cartao narracao-player', 'aria-label': 'Player da aula', hidden: true }, [
      D.el(doc, 'div', { class: 'linha' }, [status, alternar, btn('Fechar player', 'fechar')]),
      linhaTempo, teclas, D.el(doc, 'div', { class: 'linha' }, [voltar, pular, revelar, espera, config])
    ]);
    painel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (config.open) { config.open = false; config.querySelector('summary').focus(); }
        else { ui.acao('fechar'); }
        e.preventDefault();
      } else if (!e.target.closest('input, select, textarea, button, summary')) {
        var atalhos = { ' ': 'pausar', ArrowLeft: e.shiftKey ? 'anterior' : 'menos',
          ArrowRight: e.shiftKey ? 'proximo' : 'mais' };
        var acao = atalhos[e.key];
        if (acao && (acao !== 'menos' && acao !== 'mais' || !linhaTempo.hidden)) {
          ui.acao(acao);
          e.preventDefault();
        }
      }
    });
    painel.tabIndex = 0;
    var entrada = D.el(doc, 'div', { class: 'linha narracao-entrada' }, [ouvir, reiniciar]);
    ponto.querySelector('.sumario').before(entrada);
    ponto.append(painel);
    function tempo(s) {
      var total = Math.floor(Math.max(0, s));
      return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
    }
    var ui = {
      ouvir: ouvir,
      resume: function (v) { ouvir.textContent = v ? 'Continuar de onde parei' : 'Ouvir aula'; reiniciar.hidden = !v; },
      compacto: function () {
        recolhido = !recolhido;
        painel.classList.toggle('narracao-compacto', recolhido);
        alternar.textContent = recolhido ? 'Expandir' : 'Minimizar';
      },
      mostrar: function (v) { painel.hidden = !v; ponto.classList.toggle('narracao-aberta', v); },
      atualizar: function (estado, info) {
        if (status.textContent !== info.texto) { status.textContent = info.texto; }
        pausar.textContent = estado === 'pausado' || estado === 'erro' ? 'Continuar' :
          estado === 'concluido' ? 'Ouvir novamente' : 'Pausar';
        pausar.disabled = estado === 'carregando' || estado === 'esperando' && info.manual;
        voltar.hidden = !info.deslocado;
        pular.hidden = !info.codigo;
        revelar.hidden = estado !== 'esperando';
        espera.hidden = estado !== 'esperando' || info.manual;
        linhaTempo.hidden = !info.duracao;
        antes.hidden = depois.hidden = !info.duracao;
        if (info.duracao) {
          faixa.max = info.duracao;
          if (doc.activeElement !== faixa) { faixa.value = info.t; }
          posicao.textContent = tempo(info.t) + ' de ' + tempo(info.duracao);
        }
      }
    };
    return ui;
  }
  var api = { montar: montar };
  if (node) { module.exports = api; } else { g.CCARF.playerNarracao = api; }
})(typeof window !== 'undefined' ? window : globalThis);
