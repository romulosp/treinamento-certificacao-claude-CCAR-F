// Aplicação: casos de uso de estudo (trilhas, aula, desbloqueio, certificado, backup).
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var catalogo = node ? require('../dominio/curriculo/catalogo') : g.CCARF.catalogo;
  var modelos = node ? require('../dominio/avaliacao/modelos') : g.CCARF.modelos;
  var progresso = node ? require('../dominio/jornada/progresso') : g.CCARF.progresso;
  var desbloqueio = node ? require('../dominio/jornada/desbloqueio') : g.CCARF.desbloqueio;
  var backup = node ? require('../dominio/jornada/backup') : g.CCARF.backup;
  var leitura = node ? require('../dominio/curriculo/leitura') : g.CCARF.leitura;
  var xp = node ? require('../dominio/jornada/xp') : g.CCARF.xp;

  // deps: config, curriculo, repositorio, relogio
  function criar(deps) {
    var cfg = deps.config;
    var repo = deps.repositorio;

    function atual() {
      var p = repo.ler('progresso');
      return p && backup.valido(p) ? p : progresso.vazio();
    }
    function salvar(p) { return repo.gravar('progresso', p); }

    function trilhas() {
      var p = atual();
      return catalogo.TRILHAS.map(function (t) {
        var simulado = t.dominio === null ? null : 'simulado-' + t.id;
        return { id: t.id, titulo: t.titulo, simulado: simulado,
          simuladoFeito: simulado ? progresso.resultado(p, simulado) : null,
          modulos: deps.curriculo.daTrilha(t.id).map(function (m) {
            var teste = m.tipo === 'estudo' ? progresso.resultado(p, 'teste-' + m.id) : null;
            var lida = !!p.lidas[m.id];
            var concluido = m.tipo === 'estudo' ? !!(teste && teste.aprovado) : lida;
            return { id: m.id, titulo: m.titulo, resumo: m.resumo, tipo: m.tipo, lida: lida, teste: teste,
              concluido: concluido, minutos: leitura.minutos(m) };
          }) };
      });
    }
    function faixa() { return xp.faixa(xp.total(atual())); }
    function avaliacoes() {
      var p = atual();
      var trava = desbloqueio.finalLiberada(p, cfg);
      return modelos.listar(cfg).filter(function (m) { return m.tipo !== 'teste'; }).map(function (m) {
        return { modelo: m, resultado: progresso.resultado(p, m.id), liberada: m.tipo !== 'final' || trava.liberada };
      });
    }
    function modulo(id) { return deps.curriculo.obter(id); }
    function marcarLida(id) { salvar(progresso.marcarLida(atual(), id)); }
    function definirNome(nome) {
      var p = atual();
      p.nome = String(nome || '').replace(/[<>\u0000-\u001f\u007f]/g, '').trim().slice(0, 60);
      salvar(p);
      return p.nome;
    }
    function certificado() {
      var p = atual();
      var c = desbloqueio.certificado(p);
      return c ? { nome: p.nome, nota: c.nota, em: c.em } : null;
    }
    function exportar() { return backup.gerar(atual(), deps.relogio()); }
    function importar(texto) {
      var r = backup.ler(texto);
      if (r.ok) { salvar(backup.mesclar(atual(), r.progresso)); }
      return r;
    }

    return { atual: atual, faixa: faixa, trilhas: trilhas, avaliacoes: avaliacoes, modulo: modulo, marcarLida: marcarLida,
      finalLiberada: function () { return desbloqueio.finalLiberada(atual(), cfg); },
      definirNome: definirNome, certificado: certificado, exportar: exportar, importar: importar,
      memoria: function () { return repo.emMemoria(); } };
  }

  var api = { criar: criar };
  if (node) { module.exports = api; } else { g.CCARF.estudo = api; }
})(typeof window !== 'undefined' ? window : globalThis);
