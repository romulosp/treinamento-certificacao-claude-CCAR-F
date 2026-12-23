(function (g) {
  'use strict';
  function roteiro(m, explicar) {
    var blocos = [];
    var secao = 'inicio';
    var cena = null;
    function add(id, texto, tipo, par) {
      if (texto && texto.trim()) {
        blocos.push({ id: id, texto: texto, secao: secao, cena: cena,
          tipo: tipo || 'texto', par: par || null });
      }
    }
    function abrir(id, titulo) { secao = id; add(id + '-titulo', titulo); }
    function itens(id, titulo, lista) {
      if (!lista || !lista.length) { return; }
      abrir(id, titulo);
      lista.forEach(function (texto, i) { add(id + '-' + i, texto); });
    }
    function pergunta(id, q) {
      add(id + '-pergunta', q.pergunta, 'pergunta', id);
      add(id + '-resposta', q.resposta, 'resposta', id);
    }
    var x = m.complemento || {};
    add('titulo', m.titulo);
    add('resumo', m.resumo);
    abrir('aula', 'Aula em cenas');
    m.cenas.forEach(function (c, i) {
      cena = i;
      var id = 'cena-' + i;
      add(id + '-titulo', 'Cena ' + (i + 1) + '. ' + c.titulo);
      c.paragrafos.forEach(function (p, k) { add(id + '-p-' + k, p); });
      if (c.codigo) {
        var literal = c.codigo.linguagem === 'text' || c.codigo.linguagem === 'markdown';
        add(id + '-codigo', literal ? c.codigo.texto : explicar(m.id, i, c), literal ? 'texto' : 'codigo');
      }
      (x.confira || []).forEach(function (q, k) {
        if (q.cena === i + 1) { pergunta('confira-' + k, q); }
      });
    });
    cena = null;
    add('no-exame', m.noExame && 'No exame. ' + m.noExame);
    add('na-documentacao', m.naDocumentacaoAtual && 'Na documentação atual. ' + m.naDocumentacaoAtual);
    itens('analogia', 'Pense assim. Analogia.', x.analogia);
    if (x.esquema) {
      abrir('esquema', 'Veja em movimento. ' + x.esquema.titulo);
      x.esquema.passos.forEach(function (p, i) { add('esquema-' + i, p.rotulo + '. ' + p.texto); });
      add('esquema-legenda', x.esquema.legenda);
    }
    itens('exemplos', 'Exemplos de aplicação', x.exemplos);
    if (x.caso) {
      abrir('caso', 'Estudo de caso');
      [['situacao', 'Situação'], ['decisao', 'Decisão'], ['resultado', 'Resultado']].forEach(function (p) {
        add('caso-' + p[0], p[1] + '. ' + x.caso[p[0]]);
      });
    }
    itens('armadilhas', 'Armadilhas', m.armadilhas);
    itens('dicas', 'Dicas de exame', x.dicas);
    if (m.cartoes.length) {
      abrir('revisao', 'Revisão em passos');
      m.cartoes.forEach(function (c, i) { pergunta('cartao-' + i, c); });
    }
    itens('pratique', 'Pratique', x.pratique && [x.pratique]);
    itens('fontes', 'Fontes', m.fontes.map(function (f) { return f.titulo; }));
    add('encerramento', 'Fim da narração.');
    return blocos;
  }
  function fala(texto) {
    var termos = { Claude: 'Clód', MCP: 'eme cê pê', API: 'a pê i', JSON: 'jêison',
      SDK: 'esse dê cá', CLI: 'cê ele i', HTTP: 'agá tê tê pê', YAML: 'iâmel' };
    return texto.replace(/https?:\/\/[^\s]+/g, 'endereço na tela')
      .replace(/\b(Claude|MCP|API|JSON|SDK|CLI|HTTP|YAML)\b/g, function (t) { return termos[t]; });
  }
  var api = { criar: roteiro, fala: fala };
  if (typeof module === 'object' && module.exports) { module.exports = api; } else { g.CCARF.roteiro = api; }
})(typeof window !== 'undefined' ? window : globalThis);
