// Uso: node tools/validar-conteudo.js [prefixo...]   ex.: node tools/validar-conteudo.js t1 t2 exame/banco-c5
'use strict';
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..', 'js');
const curriculo = require('../js/dominio/curriculo/curriculo');
const questoes = require('../js/dominio/questoes/questoes');
const matriz = require('../js/conteudo/guia-matriz');
const manifesto = require('../js/conteudo/manifesto');

function carregar(prefixos) {
  const problemas = [];
  const alvo = manifesto.filter((a) => !prefixos.length || prefixos.some((p) => a.startsWith(p)));
  for (const arquivo of alvo) {
    const caminho = path.join(raiz, 'conteudo', arquivo);
    if (!fs.existsSync(caminho)) { problemas.push(arquivo + ': arquivo ausente.'); continue; }
    let exportado;
    try { exportado = require(caminho); } catch (e) { problemas.push(arquivo + ': ' + e.message); continue; }
    // Cada arquivo exporta o resultado de registrar(): { ok, problemas }.
    if (!exportado || !exportado.ok) { problemas.push(...((exportado && exportado.problemas) || ['não exportou o resultado']).map((p) => arquivo + ': ' + p)); }
  }
  for (const m of curriculo.todos().filter((x) => x.tipo === 'estudo')) {
    const esperado = matriz[m.taskStatement];
    for (const [letra, n] of [['K', esperado.k], ['S', esperado.s]]) {
      for (let i = 1; i <= n; i++) { if (!m.cobertura[letra + i]) { problemas.push(m.id + ': item ' + letra + i + ' do guia sem cena.'); } }
    }
    for (const k of Object.keys(m.cobertura)) {
      if (Number(k.slice(1)) > (k[0] === 'K' ? esperado.k : esperado.s)) { problemas.push(m.id + ': item ' + k + ' não existe no guia.'); }
    }
  }
  for (const m of curriculo.todos().filter((x) => x.tipo === 'estudo')) {
    if (alvo.some((a) => a === m.trilha + '/extra.js') && !m.complemento) { problemas.push(m.id + ': sem recursos de trilha.'); }
  }
  const tamanhos = {};
  for (const id of questoes.bancoIds()) {
    const lista = questoes.obter(id);
    tamanhos[id] = lista.length;
    const esperado = id[0] === 'm' ? 10 : 32;
    if (lista.length !== esperado) { problemas.push('banco ' + id + ': ' + lista.length + ' questões, esperado ' + esperado + '.'); }
    if (id[0] === 'c') {
      [8, 6, 6, 6, 6].forEach((n, i) => {
        const tem = lista.filter((q) => q.dominio === i + 1).length;
        if (tem !== n) { problemas.push('banco ' + id + ': domínio ' + (i + 1) + ' com ' + tem + ', esperado ' + n + '.'); }
      });
    }
  }
  return { problemas, modulos: curriculo.todos().length, questoes: Object.values(tamanhos).reduce((a, b) => a + b, 0) };
}

module.exports = { carregar };
if (require.main === module) {
  const r = carregar(process.argv.slice(2));
  r.problemas.forEach((p) => console.log(p));
  console.log(r.modulos + ' módulos, ' + r.questoes + ' questões, ' + r.problemas.length + ' problema(s).');
  process.exit(r.problemas.length ? 1 : 0);
}
