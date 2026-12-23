(function (g) {
  'use strict';
  function montar(win, pasta, notificar) {
    var audio = win.document.createElement('audio');
    var voz = win.speechSynthesis;
    var atual, token = 0;
    var usandoVoz = false;
    var preparado = false;
    audio.preload = 'none';
    function parar() {
      token++;
      atual = null;
      preparado = false;
      audio.pause();
      audio.onloadedmetadata = audio.ontimeupdate = audio.onended = audio.onerror = null;
      if (usandoVoz && voz) { voz.cancel(); }
      usandoVoz = false;
    }
    function falar(bloco, texto, taxa) {
      var local = voz && win.SpeechSynthesisUtterance && voz.getVoices().find(function (v) {
        return v.localService && /^pt[-_]BR$/i.test(v.lang);
      });
      if (!local) { notificar('erro', 'Voz local em português brasileiro indisponível.'); return; }
      usandoVoz = true;
      var u = new win.SpeechSynthesisUtterance(texto);
      var id = token;
      u.lang = 'pt-BR';
      u.voice = local;
      u.rate = taxa;
      u.onend = function () { if (id === token) { notificar('fim'); } };
      u.onerror = function () { if (id === token) { notificar('erro', 'A voz local não respondeu.'); } };
      notificar('inicio', bloco.id);
      voz.speak(u);
    }
    function reproduzir(bloco, faixa, texto, taxa, segundos) {
      parar();
      if (!faixa) { falar(bloco, texto, taxa); return; }
      atual = faixa;
      var id = token;
      var marca = faixa.marcas.find(function (m) { return m.id === bloco.id; });
      var pos = Math.min(marca.fim - 0.01, marca.inicio + Math.max(segundos || 0, 0));
      var terminou = false;
      function fim() {
        if (id !== token || terminou) { return; }
        terminou = true;
        notificar('fim');
      }
      function preparar() {
        if (id !== token || preparado) { return; }
        audio.currentTime = pos;
        preparado = true;
        notificar('inicio', marca.id);
      }
      audio.onloadedmetadata = preparar;
      audio.ontimeupdate = function () {
        if (id !== token || !preparado) { return; }
        var atual = faixa.marcas.find(function (m) { return audio.currentTime < m.fim; });
        if (atual) { notificar('tempo', atual.id, audio.currentTime - atual.inicio); }
      };
      audio.onended = fim;
      audio.onerror = function () { if (id === token) { notificar('falha-audio'); } };
      var src = pasta + faixa.audio;
      if (audio.getAttribute('src') !== src) { audio.src = src; }
      if (audio.readyState >= 1) { preparar(); }
      audio.playbackRate = taxa;
      var promessa = audio.play();
      if (promessa) {
        promessa.catch(function (e) {
          if (id !== token) { return; }
          if (e.name === 'NotAllowedError') { notificar('bloqueado'); }
          else { notificar('falha-audio'); }
        });
      }
    }
    return { reproduzir: reproduzir, parar: parar, taxa: function (v) { if (atual) { audio.playbackRate = v; } } };
  }
  var api = { montar: montar };
  if (typeof module === 'object' && module.exports) { module.exports = api; } else { g.CCARF.midiaNarracao = api; }
})(typeof window !== 'undefined' ? window : globalThis);
