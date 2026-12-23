// Infraestrutura: único acesso a localStorage. Sem disco, a sessão continua em memória.
(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var PREFIXO = 'ccarf.v1.';

  function tentar() {
    try {
      var s = g.localStorage;
      s.setItem(PREFIXO + 'ensaio', '1');
      s.removeItem(PREFIXO + 'ensaio');
      return s;
    } catch (e) { return null; }
  }

  function criar(opc) {
    var disco = opc && opc.storage !== undefined ? opc.storage : tentar();
    var mem = {};
    var falhou = !disco;

    function ler(chave) {
      if (Object.prototype.hasOwnProperty.call(mem, chave)) { return JSON.parse(mem[chave]); }
      if (!disco) { return null; }
      try { return JSON.parse(disco.getItem(PREFIXO + chave)); } catch (e) { return null; }
    }
    function gravar(chave, valor) {
      var txt = JSON.stringify(valor);
      if (disco) {
        try { disco.setItem(PREFIXO + chave, txt); delete mem[chave]; return true; } catch (e) { falhou = true; }
      }
      mem[chave] = txt;
      return false;
    }
    function remover(chave) {
      delete mem[chave];
      if (disco) { try { disco.removeItem(PREFIXO + chave); } catch (e) { falhou = true; } }
    }
    return { ler: ler, gravar: gravar, remover: remover, emMemoria: function () { return falhou; } };
  }

  var api = { PREFIXO: PREFIXO, criar: criar };
  if (node) { module.exports = api; } else { g.CCARF.armazenamento = api; }
})(typeof window !== 'undefined' ? window : globalThis);
