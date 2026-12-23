'use strict';
// DOM mínimo para testar a interface sem navegador.
class Texto { constructor(t) { this.textContent = String(t); this.pai = null; } }

class No {
  constructor(tag) {
    this.tag = tag; this.filhos = []; this.attrs = {}; this.ouvintes = {}; this.pai = null; this._texto = '';
  }
  get textContent() { return this._texto + this.filhos.map((f) => f.textContent).join(''); }
  set textContent(v) { this._texto = String(v); this.filhos = []; }
  // Scripts de banco extra são opcionais: o navegador de mentira os "carrega" na hora e não os lista.
  appendChild(f) {
    if (f.tag === 'script' && /banco-extra-/.test(f.attrs.src || '')) { if (f.onload) { f.onload(); } return f; }
    f.pai = this; this.filhos.push(f); return f; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  removeAttribute(k) { delete this.attrs[k]; }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(n, fn) { (this.ouvintes[n] = this.ouvintes[n] || []).push(fn); }
  disparar(n, ev) { (this.ouvintes[n] || []).forEach((fn) => fn(ev || {})); }
  closest(tag) {
    let n = this;
    while (n) { if (n.tag === tag) { return n; } n = n.pai; }
    return null;
  }
  achar(fn, saida = []) {
    if (fn(this)) { saida.push(this); }
    this.filhos.forEach((f) => { if (f.achar) { f.achar(fn, saida); } });
    return saida;
  }
  porTag(tag) { return this.achar((n) => n.tag === tag); }
  porClasse(c) { return this.achar((n) => (n.attrs.class || '').split(' ').includes(c)); }
}

class Doc {
  constructor(pagina) {
    this.ids = {};
    this.documentElement = new No('html');
    this.body = new No('body');
    if (pagina) { this.body.setAttribute('data-pagina', pagina); }
    this.ouvintes = {};
  }
  createElement(tag) { return new No(tag); }
  createTextNode(t) { return new Texto(t); }
  ponto(id) { const n = new No('div'); this.ids[id] = n; return n; }
  getElementById(id) { return this.ids[id] || null; }
  addEventListener(n, fn) { (this.ouvintes[n] = this.ouvintes[n] || []).push(fn); }
  disparar(n, ev) { (this.ouvintes[n] || []).forEach((fn) => fn(ev)); }
}

function janela(doc, protocolo, search, hash) {
  const hist = [];
  return {
    document: doc,
    location: { protocol: protocolo || 'file:', search: search || '', pathname: '/index.html', hash: hash || '' },
    history: { replaceState: (a, b, u) => hist.push(u) },
    matchMedia: () => ({ matches: false }),
    historico: hist
  };
}

function storageFalso(opc = {}) {
  const m = new Map();
  return {
    get length() { return m.size; },
    key: (i) => [...m.keys()][i] || null,
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { if (opc.cheio) { throw new Error('cheio'); } m.set(k, String(v)); },
    removeItem: (k) => { m.delete(k); },
    bruto: m
  };
}

module.exports = { Doc, No, Texto, janela, storageFalso };
