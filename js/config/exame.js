// Única fonte dos números do exame e da margem exigida neste treinamento.
(function (g) {
  'use strict';
  var CONFIG = {
    notaOficial: 720, escalaMaxima: 1000, escalaMinima: 100,
    margem: 0.10,                 // 10% acima do corte oficial: 792
    liberarProvaFinal: false,     // true libera a prova final sem os simulados
    modelos: {
      teste: { questoes: 5 }, simulado: { questoes: 20 }, cumulativo: { questoes: 30, trilhas: ['t1', 't2', 't3'] },
      final: { questoes: 60, minutos: 120, cenarios: 4, porCenario: 15,
               cotas: [[4, 3, 3, 3, 2], [4, 3, 3, 3, 2], [4, 3, 3, 3, 2], [4, 2, 3, 3, 3]] } // domínios 1 a 5
    },
    segundosPorQuestao: 120
  };
  if (typeof module === 'object' && module.exports) { module.exports = CONFIG; } else { (g.CCARF = g.CCARF || {}).config = CONFIG; }
})(typeof window !== 'undefined' ? window : globalThis);
