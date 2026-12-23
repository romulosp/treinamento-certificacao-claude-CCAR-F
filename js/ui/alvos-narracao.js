(function (g) {
  'use strict';
  function montar(ponto) {
    var alvos = new Map();
    var interativos = new Map();
    var cenas = ponto.querySelector('.grupo-cenas');
    var passos = ponto.querySelector('#revisao .passos');
    var figura = ponto.querySelector('#esquema figure');
    function alvo(id, el) { if (el) { alvos.set(id, el); } }
    function lista(id, elementos) {
      Array.from(elementos).forEach(function (el, i) { alvo(id + '-' + i, el); });
    }
    function par(id, el, pergunta, resposta, abrir) {
      alvo(id + '-pergunta', pergunta);
      alvo(id + '-resposta', resposta);
      interativos.set(id, { el: el, abrir: abrir });
    }
    alvo('titulo', ponto.querySelector('h1'));
    alvo('resumo', ponto.querySelector('h1 + p'));
    alvo('encerramento', ponto.lastElementChild);
    ponto.querySelectorAll('.secao').forEach(function (s) { alvo(s.id + '-titulo', s.firstElementChild); });
    cenas.querySelectorAll('.cena').forEach(function (el, i) {
      var id = 'cena-' + i;
      alvo(id + '-titulo', el.querySelector('h2'));
      lista(id + '-p', el.querySelectorAll(':scope > p'));
      alvo(id + '-codigo', el.querySelector('pre'));
    });
    var notas = ponto.querySelectorAll('#aula .nota-exame');
    notas.forEach(function (n) { alvo(n.querySelector('h3').textContent === 'No exame' ? 'no-exame' : 'na-documentacao', n); });
    ponto.querySelectorAll('.confira').forEach(function (el) {
      var id = 'confira-' + el.dataset.narracaoIndice;
      par(id, el, el.querySelector('summary'), el.querySelector('p'), function (v) { el.open = v; });
    });
    ponto.querySelectorAll('#revisao .virar').forEach(function (el, i) {
      par('cartao-' + i, el, el.querySelector('.virar-frente'), el.querySelector('.virar-verso'),
        function (v) { el.setAttribute('aria-pressed', String(v)); });
    });
    ['analogia', 'pratique'].forEach(function (id) { lista(id, ponto.querySelectorAll('#' + id + ' > p')); });
    ['exemplos', 'armadilhas', 'dicas', 'fontes'].forEach(function (id) { lista(id, ponto.querySelectorAll('#' + id + ' li')); });
    ['situacao', 'decisao', 'resultado'].forEach(function (id, i) { alvo('caso-' + id, ponto.querySelectorAll('#caso dd')[i]); });
    lista('esquema', ponto.querySelectorAll('#esquema .no'));
    alvo('esquema-legenda', ponto.querySelector('#esquema figure p'));
    return { alvos: alvos, interativos: interativos, cenas: cenas, passos: passos, figura: figura };
  }
  var api = { montar: montar };
  if (typeof module === 'object' && module.exports) { module.exports = api; } else { g.CCARF.alvosNarracao = api; }
})(typeof window !== 'undefined' ? window : globalThis);
