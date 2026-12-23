// Infraestrutura: relógio, sorte e arquivo de backup (o domínio recebe tudo isso injetado).
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;

  function relogio() { return Date.now(); }
  // mulberry32: mesma semente, mesma sequência.
  function gerador(semente) {
    var a = semente >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rng() { return gerador(Math.floor(Math.random() * 4294967296)); }

  function baixar(win, nome, texto) {
    var url = win.URL.createObjectURL(new win.Blob([texto], { type: 'application/json' }));
    var a = win.document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', nome);
    win.document.body.appendChild(a);
    a.click();
    win.document.body.removeChild(a);
    win.URL.revokeObjectURL(url);
  }
  function lerArquivo(win, arquivo, pronto) {
    var leitor = new win.FileReader();
    leitor.onload = function () { pronto(String(leitor.result)); };
    leitor.onerror = function () { pronto(''); };
    leitor.readAsText(arquivo);
  }

  var api = { relogio: relogio, gerador: gerador, rng: rng, baixar: baixar, lerArquivo: lerArquivo };
  if (node) { module.exports = api; } else { g.CCARF.ambiente = api; }
})(typeof window !== 'undefined' ? window : globalThis);
