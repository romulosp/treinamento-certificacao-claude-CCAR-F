// Aplicação: iniciar, responder e entregar provas; revisar erros. A tentativa fica gravada.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var modelos = node ? require('../dominio/avaliacao/modelos') : g.CCARF.modelos;
  var sorteio = node ? require('../dominio/avaliacao/sorteio') : g.CCARF.sorteio;
  var Prova = node ? require('../dominio/avaliacao/prova') : g.CCARF.prova;
  var correcao = node ? require('../dominio/avaliacao/correcao') : g.CCARF.correcao;
  var progresso = node ? require('../dominio/jornada/progresso') : g.CCARF.progresso;
  var caderno = node ? require('../dominio/jornada/caderno') : g.CCARF.caderno;

  // deps: config, questoes, repositorio, relogio, rng; estudo: casos de uso de estudo
  function criar(deps, estudo) {
    var cfg = deps.config;
    var repo = deps.repositorio;
    function buscar(id) { return deps.questoes.porId(id); }
    function salvar(p) { repo.gravar('sessao', p); }

    function emAndamento() {
      var p = repo.ler('sessao');
      return p && Prova.validar(p, buscar) && modelos.obter(p.modeloId, cfg) ? p : null;
    }
    function descartar() { repo.remover('sessao'); }

    function iniciar(modeloId) {
      var modelo = modelos.obter(modeloId, cfg);
      if (!modelo) { return { ok: false, motivo: 'inexistente', problemas: ['Avaliação inexistente.'] }; }
      if (modelo.tipo === 'final') {
        var trava = estudo.finalLiberada();
        if (!trava.liberada) {
          return { ok: false, motivo: 'bloqueada', problemas: trava.pendentes.map(function (x) { return x.titulo; }) };
        }
      }
      var bancos = {};
      modelo.bancos.forEach(function (b) { bancos[b] = deps.questoes.obter(b); });
      var pr = estudo.atual();
      var r = sorteio.sortear(modelo, bancos, pr.vistas, deps.rng);
      if (!r.ok) { return { ok: false, motivo: 'banco', problemas: r.problemas }; }
      // Conta como vista ao sortear, mesmo que a tentativa seja abandonada.
      repo.gravar('progresso', progresso.marcarVistas(pr, r.itens.map(function (i) { return i.id; })));
      var p = Prova.criar(modelo, r, deps.relogio());
      salvar(p);
      return { ok: true, prova: p };
    }

    function mudar(fn) {
      var p = emAndamento();
      if (!p) { return null; }
      fn(p);
      salvar(p);
      return p;
    }
    function responder(id, pos) { return mudar(function (p) { Prova.responder(p, id, pos, deps.relogio()); }); }
    function marcar(id) { return mudar(function (p) { Prova.marcar(p, id); }); }
    function irPara(n) { return mudar(function (p) { Prova.irPara(p, n); }); }
    function restante(p) { return Prova.restante(p, deps.relogio()); }

    function entregar() {
      var p = emAndamento();
      if (!p) { return null; }
      var r = correcao.corrigir(p, buscar, cfg);
      r.modelo = modelos.obter(p.modeloId, cfg);
      r.itens = p.itens;
      repo.gravar('progresso', progresso.registrarResultado(estudo.atual(), r, deps.relogio()));
      descartar();
      return r;
    }

    function revisoes() {
      var pr = estudo.atual();
      var agora = deps.relogio();
      return caderno.listar(pr.caderno).filter(function (e) { return !!buscar(e.id); }).map(function (e) {
        return { questao: buscar(e.id), proxima: e.proxima, erros: e.erros, devida: e.proxima <= agora,
          ordem: sorteio.embaralhar(deps.rng, [0, 1, 2, 3]) };
      });
    }
    function revisar(id, acertou) {
      var pr = estudo.atual();
      var ok = caderno.revisar(pr.caderno, id, acertou, deps.relogio());
      if (ok) { repo.gravar('progresso', pr); }
      return ok;
    }

    return { buscar: buscar, emAndamento: emAndamento, descartar: descartar, iniciar: iniciar, responder: responder,
      marcar: marcar, irPara: irPara, restante: restante, entregar: entregar, revisoes: revisoes, revisar: revisar,
      modelo: function (id) { return modelos.obter(id, cfg); } };
  }

  var api = { criar: criar };
  if (node) { module.exports = api; } else { g.CCARF.provas = api; }
})(typeof window !== 'undefined' ? window : globalThis);
