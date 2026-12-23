// Apresentação: cabeçalho e rodapé comuns.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var D = node ? require('./dom') : g.CCARF.dom;
  var tema = node ? require('./tema') : g.CCARF.tema;
  var versao = node ? require('../config/versao') : g.CCARF.versao;
  var AVISO = 'Curso preparatório não oficial, sem vínculo com a Anthropic. As questões são originais e não são do exame real.';
  var CORTE = 'O corte de 792 (720 mais 10%) é uma aproximação: a Anthropic não publica a conversão de acertos para a escala de 100 a 1.000.';
  var MENU = [
    ['inicio', 'index.html', 'Trilhas'], ['simulados', 'simulados.html', 'Simulados'], ['caderno', 'caderno.html', 'Caderno de erros'],
    ['progresso', 'progresso.html', 'Progresso'], ['certificado', 'certificado.html', 'Certificado'], ['creditos', 'creditos.html', 'Créditos']
  ];

  function cabecalho(doc, win, ponto, pagina) {
    var atual = { aula: 'inicio', trilha: 'inicio', prova: 'simulados' }[pagina] || pagina;
    var menu = D.el(doc, 'ul', { id: 'menu-principal', class: 'menu', 'data-aberto': 'false' }, MENU.map(function (m) {
      return D.el(doc, 'li', {}, [D.el(doc, 'a', { href: m[1], texto: m[2], 'aria-current': m[0] === atual ? 'page' : null })]);
    }));
    var abrir = D.el(doc, 'button', { type: 'button', class: 'abre-menu', 'aria-label': 'Menu principal',
      'aria-controls': 'menu-principal', 'aria-expanded': 'false', texto: '☰' });
    abrir.addEventListener('click', function () {
      var v = String(abrir.getAttribute('aria-expanded') !== 'true');
      abrir.setAttribute('aria-expanded', v);
      menu.setAttribute('data-aberto', v);
    });
    var escolhido = tema.escolhido(win);
    var seletor = D.el(doc, 'select', { 'aria-label': 'Tema' }, tema.TEMAS.map(function (t) {
      return D.el(doc, 'option', { value: t.id, texto: t.nome, selected: t.id === escolhido });
    }));
    seletor.value = escolhido;
    seletor.addEventListener('change', function () { tema.alterar(win, seletor.value); });
    ponto.appendChild(D.el(doc, 'div', { class: 'cabecalho-int' }, [
      D.el(doc, 'a', { class: 'marca', href: 'index.html', texto: '✓ Certificação Claude - CCAR-F' }),
      abrir, D.el(doc, 'nav', { 'aria-label': 'Principal' }, [menu]), D.el(doc, 'div', { class: 'tema' }, [seletor])
    ]));
  }

  function rodape(doc, ponto) {
    ponto.appendChild(D.el(doc, 'div', { class: 'rodape-int' }, [
      D.el(doc, 'p', { texto: AVISO }),
      D.el(doc, 'p', { texto: 'O progresso fica neste navegador; só vai para o seu Google Drive quando você clica em salvar na nuvem.' }),
      D.el(doc, 'p', {}, ['Versão v' + versao.numero, ' · ', D.el(doc, 'a', { href: 'creditos.html', texto: 'Créditos' }), ' · Software livre sob a ',
        D.el(doc, 'a', { href: 'LICENSE.txt', texto: 'Licença MIT' }), ' · ',
        D.el(doc, 'a', { href: 'THIRD-PARTY-NOTICES.md', texto: 'Avisos de terceiros' })])
    ]));
  }

  var api = { MENU: MENU, AVISO: AVISO, CORTE: CORTE, cabecalho: cabecalho, rodape: rodape };
  if (node) { module.exports = api; } else { g.CCARF.estrutura = api; }
})(typeof window !== 'undefined' ? window : globalThis);
