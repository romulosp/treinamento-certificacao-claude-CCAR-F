// Jornada: CadernoDeErros. Guarda só identificadores; revisão em 1, 3 e 7 dias.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var DIA = 86400000;
  var INTERVALOS = [1, 3, 7];

  // Questão dominada continua registrada, para a mescla com um backup antigo não a trazer de volta.
  var DOMINADA = INTERVALOS.length;

  function anotar(caderno, id, agora) {
    var antes = Object.prototype.hasOwnProperty.call(caderno, id) ? caderno[id] : null;
    caderno[id] = { nivel: 0, proxima: agora + INTERVALOS[0] * DIA, erros: antes ? antes.erros + 1 : 1, atualizado: agora };
  }
  function registrarErros(caderno, ids, agora) { ids.forEach(function (id) { anotar(caderno, id, agora); }); return caderno; }

  // Acerto avança 1 → 3 → 7 dias; acertar a de 7 dias tira do caderno. Erro volta ao começo.
  function revisar(caderno, id, acertou, agora) {
    var e = Object.prototype.hasOwnProperty.call(caderno, id) ? caderno[id] : null;
    if (!e || e.nivel >= DOMINADA) { return false; }
    if (!acertou) { anotar(caderno, id, agora); return true; }
    if (e.nivel >= DOMINADA - 1) { e.nivel = DOMINADA; e.atualizado = agora; return true; }
    e.nivel++;
    e.proxima = agora + INTERVALOS[e.nivel] * DIA;
    e.atualizado = agora;
    return true;
  }
  function listar(caderno) {
    return Object.keys(caderno).filter(function (id) { return caderno[id].nivel < DOMINADA; }).map(function (id) { return Object.assign({ id: id }, caderno[id]); })
      .sort(function (a, b) { return a.proxima - b.proxima || (a.id < b.id ? -1 : 1); });
  }
  function devidas(caderno, agora) { return listar(caderno).filter(function (e) { return e.proxima <= agora; }); }

  var api = { INTERVALOS: INTERVALOS, DIA: DIA, registrarErros: registrarErros, revisar: revisar, listar: listar, devidas: devidas };
  if (node) { module.exports = api; } else { g.CCARF.caderno = api; }
})(typeof window !== 'undefined' ? window : globalThis);
