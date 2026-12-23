'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const js = (...p) => require(path.join(root, 'js', ...p));
js('conteudo', 'manifesto').filter(p => !p.includes('banco')).forEach(p => js('conteudo', p));
const roteiro = js('ui', 'roteiro');
const explicar = js('ui', 'explicacoes');
const aulas = js('dominio', 'curriculo', 'curriculo').todos();
if (aulas.length !== 37) throw new Error('Catálogo incompleto');
process.stdout.write(JSON.stringify(aulas.map(m => ({ id: m.id, blocos: roteiro.criar(m, explicar)
  .map(b => ({ ...b, fala: roteiro.fala(b.texto) })) }))));
