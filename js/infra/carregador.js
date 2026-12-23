// Infraestrutura: carrega os bancos e as aulas do manifesto e depois o aplicativo, em ordem,
// com elementos <script> (funciona em file://). Arquivo ausente não impede o resto.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var APP = [
    'js/dominio/curriculo/leitura.js', 'js/dominio/jornada/xp.js',
    'js/dominio/avaliacao/criterio.js', 'js/dominio/avaliacao/modelos.js', 'js/dominio/avaliacao/sorteio.js',
    'js/dominio/avaliacao/prova.js', 'js/dominio/avaliacao/correcao.js',
    'js/dominio/jornada/caderno.js', 'js/dominio/jornada/progresso.js', 'js/dominio/jornada/desbloqueio.js', 'js/dominio/jornada/backup.js',
    'js/infra/armazenamento.js', 'js/infra/ambiente.js', 'js/infra/nuvem.js',
    'js/aplicacao/estudo.js', 'js/aplicacao/provas.js',
    'js/ui/dom.js', 'js/ui/estrutura.js', 'js/ui/recursos.js', 'js/ui/inicio.js', 'js/ui/trilha.js',
    'js/config/videos.js', 'js/ui/roteiro.js', 'js/ui/explicacoes.js', 'js/ui/alvos-narracao.js', 'js/ui/player-narracao.js', 'js/ui/midia-narracao.js',
    'js/ui/narrador.js', 'js/ui/aula.js', 'js/ui/questao.js', 'js/ui/resultado.js',
    'js/ui/prova.js', 'js/ui/listas.js', 'js/ui/caderno.js', 'js/ui/nuvem.js', 'js/ui/progresso.js', 'js/ui/pagina.js'
  ];

  function carregar(win, manifesto, pronto) {
    var doc = win.document;
    var lista = manifesto.map(function (a) { return 'js/conteudo/' + a; }).concat(APP);
    var faltas = [];
    var falta = lista.length;
    function fim() { falta--; if (!falta) { pronto(faltas); } }
    lista.forEach(function (src) {
      var s = doc.createElement('script');
      s.async = false;
      s.src = src;
      s.onload = fim;
      s.onerror = function () { faltas.push(src); fim(); };
      doc.body.appendChild(s);
    });
    return lista.length;
  }

  var api = { APP: APP, carregar: carregar };
  if (node) { module.exports = api; return; }
  g.CCARF.carregador = api;
  if (g.document && g.CCARF.manifesto) {
    carregar(g, g.CCARF.manifesto, function () {
      if (g.CCARF.pagina) { g.CCARF.pagina.iniciar(g); }
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
