// Avaliação: ModeloDeProva (teste de módulo, simulado de trilha, cumulativo e prova final).
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var cat = node ? require('../curriculo/catalogo') : g.CCARF.catalogo;
  var curriculo = node ? require('../curriculo/curriculo') : g.CCARF.curriculo;

  function trilhasDeEstudo() { return cat.TRILHAS.filter(function (t) { return t.dominio !== null; }); }

  function modulosDaTrilha(trilhaId) {
    var trilha = cat.TRILHAS.filter(function (t) { return t.id === trilhaId; })[0];
    if (!trilha || trilha.dominio === null) { return []; }
    return cat.TASK_STATEMENTS.filter(function (t) { return t.dominio === trilha.dominio; })
      .map(function (t) { return curriculo.idDe(t.id); });
  }

  function montar(cfg, dados) {
    dados.segundos = dados.segundos || dados.questoes * cfg.segundosPorQuestao;
    return dados;
  }

  function listar(cfg) {
    var lista = [];
    var m = cfg.modelos;
    trilhasDeEstudo().forEach(function (t) {
      modulosDaTrilha(t.id).forEach(function (mod) {
        lista.push(montar(cfg, { id: 'teste-' + mod, tipo: 'teste', titulo: 'Teste do módulo ' + mod.slice(1).replace('-', '.'),
          modulo: mod, trilha: t.id, questoes: m.teste.questoes, bancos: [mod] }));
      });
    });
    trilhasDeEstudo().forEach(function (t) {
      lista.push(montar(cfg, { id: 'simulado-' + t.id, tipo: 'simulado', titulo: 'Simulado: ' + t.titulo,
        trilha: t.id, questoes: m.simulado.questoes, bancos: modulosDaTrilha(t.id) }));
    });
    var bancos = [];
    m.cumulativo.trilhas.forEach(function (t) { bancos = bancos.concat(modulosDaTrilha(t)); });
    lista.push(montar(cfg, { id: 'cumulativo', tipo: 'cumulativo', titulo: 'Simulado cumulativo (T1 a T3)',
      questoes: m.cumulativo.questoes, bancos: bancos }));
    lista.push(montar(cfg, { id: 'final', tipo: 'final', titulo: 'Prova final', questoes: m.final.questoes,
      segundos: m.final.minutos * 60, cenarios: m.final.cenarios, porCenario: m.final.porCenario,
      cotas: m.final.cotas, bancos: cat.CENARIOS.map(function (c) { return c.id; }) }));
    return lista;
  }

  function obter(id, cfg) { return listar(cfg).filter(function (m) { return m.id === id; })[0] || null; }

  var api = { listar: listar, obter: obter, modulosDaTrilha: modulosDaTrilha, trilhasDeEstudo: trilhasDeEstudo };
  if (node) { module.exports = api; } else { g.CCARF.modelos = api; }
})(typeof window !== 'undefined' ? window : globalThis);
