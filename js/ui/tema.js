// Apresentação: cinco temas. Carregado no <head> para o tema não piscar.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var CHAVE = 'ccarf.v1.tema';
  var TEMAS = [
    { id: 'dark-saas', nome: 'Dark SaaS Moderno' },
    { id: 'light-suave', nome: 'Light Mode Suave' },
    { id: 'dark-glass', nome: 'Dark Glassmorphism' },
    { id: 'dark-blueprint', nome: 'Dark Blueprint Técnico' },
    { id: 'neon', nome: 'Futurista Neon' }
  ];

  function existe(id) { return TEMAS.some(function (t) { return t.id === id; }); }
  // Sem escolha salva (ou sem armazenamento), segue o sistema.
  function escolhido(win) {
    var id = null;
    try { id = JSON.parse(win.localStorage.getItem(CHAVE)); } catch (e) { id = null; }
    if (existe(id)) { return id; }
    return win.matchMedia && win.matchMedia('(prefers-color-scheme: light)').matches ? 'light-suave' : 'dark-saas';
  }
  function aplicar(win) {
    var id = escolhido(win);
    win.document.documentElement.setAttribute('data-tema', id);
    return id;
  }
  function alterar(win, id) {
    if (!existe(id)) { return false; }
    win.document.documentElement.setAttribute('data-tema', id);
    try { win.localStorage.setItem(CHAVE, JSON.stringify(id)); } catch (e) { /* vale só nesta página */ }
    return true;
  }

  var api = { TEMAS: TEMAS, escolhido: escolhido, aplicar: aplicar, alterar: alterar };
  if (node) { module.exports = api; return; }
  (g.CCARF = g.CCARF || {}).tema = api;
  if (g.document) { aplicar(g); }
})(typeof window !== 'undefined' ? window : globalThis);
