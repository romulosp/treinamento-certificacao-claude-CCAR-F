'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '../..');
const aulas = JSON.parse(execFileSync(process.execPath, [path.join(__dirname, 'gerar-roteiros.js')],
  { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 }));
let peso = 0, qtd = 0, duracao = 0;
for (const aula of aulas) {
  const dir = path.join(root, 'assets/audio/pt-BR', aula.id);
  let manifesto;
  vm.runInNewContext(fs.readFileSync(path.join(dir, 'manifesto.js'), 'utf8'),
    { window: { CCARF: { registrarAudio(m) { manifesto = m; } } } }, { timeout: 500 });
  assert.equal(manifesto.id, aula.id);
  const itens = [];
  for (const faixa of manifesto.faixas) {
    const bytes = fs.statSync(path.join(dir, faixa.audio)).size;
    assert(bytes > 100 && faixa.duracao > 0);
    peso += bytes; qtd++; duracao += faixa.duracao;
    let fim = 0;
    for (const marca of faixa.marcas) {
      assert(marca.inicio === fim && marca.fim > marca.inicio);
      fim = marca.fim;
      itens.push(marca);
    }
    assert.equal(fim, faixa.duracao);
  }
  assert.equal(itens.length, aula.blocos.length);
  itens.forEach((marca, i) => {
    assert.equal(marca.id, aula.blocos[i].id);
    assert.equal(marca.texto, aula.blocos[i].texto);
  });
}
console.log(aulas.length + ' aulas, ' + qtd + ' faixas, ' + (peso / 1e6).toFixed(1) +
  ' MB, ' + Math.round(duracao / 60) + ' minutos de áudio.');
