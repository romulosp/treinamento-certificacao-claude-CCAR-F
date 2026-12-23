'use strict';
// Roda a suíte com cobertura e falha se algum arquivo de js/ ficar abaixo do mínimo.
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const MINIMO = 80;
const raiz = path.join(__dirname, '..');
const testes = fs.readdirSync(__dirname).filter((f) => f.endsWith('.test.js')).map((f) => 'tests/' + f);
const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', '--experimental-test-coverage',
  '--test-coverage-include=js/**/*.js', ...testes], { cwd: raiz, encoding: 'utf8', maxBuffer: 1 << 26 });
process.stdout.write(r.stdout || '');
process.stderr.write(r.stderr || '');
if (r.status !== 0) { process.exit(r.status || 1); }

const abaixo = [];
const vistos = [];
(r.stdout || '').split('\n').forEach((l) => {
  const m = l.match(/([\w.-]+\.js)\s*\|\s*([\d.]+)\s*\|/);
  if (!m) { return; }
  vistos.push(m[1]);
  if (parseFloat(m[2]) < MINIMO) { abaixo.push(`${m[1]} ${m[2]}%`); }
});
const total = (r.stdout || '').match(/all files\s*\|\s*([\d.]+)/);
// Arquivo nunca carregado não aparece no relatório: também é falha.
function listar(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (
    e.isDirectory() ? (e.name === 'conteudo' ? [] : listar(path.join(dir, e.name))) : [e.name]));
}
listar(path.join(raiz, 'js')).filter((f) => f.endsWith('.js')).forEach((f) => {
  if (!vistos.includes(f)) { abaixo.push(f + ' sem cobertura'); }
});
if (!total || parseFloat(total[1]) < MINIMO) { abaixo.push('total'); }
if (abaixo.length) {
  console.error('\nFALHA: abaixo do mínimo de ' + MINIMO + '% de linhas:\n  ' + abaixo.join('\n  '));
  process.exit(1);
}
console.log('\nCobertura: ' + vistos.length + ' arquivos, total ' + total[1] + '% de linhas, todos com pelo menos ' + MINIMO + '%.');
