'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const raiz = path.join(__dirname, '..');
const ler = (a) => fs.readFileSync(path.join(raiz, a), 'utf8');
function listar(dir) {
  return fs.readdirSync(path.join(raiz, dir), { withFileTypes: true }).flatMap((e) => (
    e.isDirectory() ? listar(dir + '/' + e.name) : [dir + '/' + e.name]));
}
const paginas = fs.readdirSync(raiz).filter((f) => f.endsWith('.html'));
const codigo = listar('js').filter((f) => !f.startsWith('js/conteudo/'));

test('A10: domínio sem DOM, armazenamento, relógio ou sorte diretos, e só contextos permitidos', () => {
  const permitido = { curriculo: ['curriculo'], questoes: ['questoes', 'curriculo'],
    avaliacao: ['avaliacao', 'questoes', 'curriculo'], jornada: ['jornada', 'avaliacao', 'curriculo'] };
  listar('js/dominio').forEach((arq) => {
    const contexto = arq.split('/')[2];
    const t = ler(arq).replace(/\/\/.*$/gm, '');
    assert.doesNotMatch(t, /\bdocument\b|localStorage|sessionStorage|\bwindow\.(?!CCARF)\w|Date\.now|new Date|Math\.random/, arq);
    [...t.matchAll(/require\('([^']+)'\)/g)].forEach((m) => {
      const destino = path.posix.join(path.posix.dirname(arq), m[1]).split('/');
      assert.equal(destino[1], 'dominio', arq + ' -> ' + m[1]);
      assert.ok(permitido[contexto].includes(destino[2]), arq + ' -> ' + m[1]);
    });
  });
});

test('A11: telas, licença e avisos existem, sem recursos retirados', () => {
  ['index', 'trilha', 'aula', 'prova', 'simulados', 'caderno', 'progresso', 'certificado', 'creditos'].forEach((p) => {
    assert.ok(paginas.includes(p + '.html'), p);
  });
  assert.match(ler('LICENSE.txt'), /MIT License/);
  assert.ok(ler('THIRD-PARTY-NOTICES.md').length > 0);
  codigo.concat(paginas, listar('css'), ['README.md']).forEach((a) => {
    assert.doesNotMatch(ler(a), /\bpix\b|laborat[óo]rio/i, a);
  });
});

test('R11: sem dependência externa nem HTML de texto; arquivos até 300 linhas', () => {
  codigo.concat(paginas, listar('css')).forEach((a) => {
    const t = ler(a);
    // Único ponto de rede, e só a pedido do aluno (R15).
    if (a === 'js/infra/nuvem.js') { assert.doesNotMatch(t, /innerHTML|document\.write/, a); return; }
    assert.doesNotMatch(t, /(src|href)=["']https?:|url\(\s*["']?https?:|@import|\bfetch\(|XMLHttpRequest/, a);
    assert.doesNotMatch(t, /innerHTML|outerHTML|insertAdjacentHTML|document\.write|type=["']module/, a);
    assert.ok(t.split('\n').length <= 310, a);
  });
});

test('páginas carregam os scripts na ordem do contrato e os arquivos existem', () => {
  const ordem = ['js/config/exame.js', 'js/config/versao.js', 'js/config/google.js', 'js/dominio/curriculo/catalogo.js', 'js/dominio/curriculo/curriculo.js',
    'js/dominio/questoes/questoes.js', 'js/conteudo/guia-matriz.js', 'js/conteudo/manifesto.js', 'js/infra/carregador.js'];
  paginas.forEach((p) => {
    const t = ler(p);
    const src = [...t.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(src, ['js/ui/tema.js'].concat(ordem), p);
    [...t.matchAll(/(?:src|href)="([^"#?]+\.(?:js|css|html))/g)].forEach((m) => {
      assert.ok(fs.existsSync(path.join(raiz, m[1])), p + ' ' + m[1]);
    });
  });
});

test('no navegador, os scripts clássicos se ligam por window.CCARF e a página inicia', () => {
  const vm = require('node:vm');
  const { Doc, janela, storageFalso } = require('./fakedom');
  ['inicio', 'aula', 'prova', 'simulados', 'caderno', 'progresso', 'certificado', 'creditos'].forEach((nome) => {
  const doc = new Doc(nome);
  ['cabecalho', 'rodape', 'avisos', 'tela'].forEach((id) => doc.ponto(id));
  const win = janela(doc);
  win.localStorage = storageFalso();
  win.window = win;
  const contexto = vm.createContext(win);
  const rodar = (a) => new vm.Script(ler(a), { filename: path.join(raiz, a) }).runInContext(contexto);
  // Cada <script> inserido no body é executado em seguida, como no navegador.
  const fila = [];
  doc.body.appendChild = (s) => { fila.push(s); return s; };
  ['js/ui/tema.js', 'js/config/exame.js', 'js/config/versao.js', 'js/config/google.js', 'js/dominio/curriculo/catalogo.js', 'js/dominio/curriculo/curriculo.js',
    'js/dominio/questoes/questoes.js', 'js/conteudo/guia-matriz.js', 'js/conteudo/manifesto.js', 'js/infra/carregador.js'].forEach(rodar);
  fila.forEach((s) => { if (s.src.startsWith('js/conteudo/')) { s.onerror(); } else { rodar(s.src); s.onload(); } });
  assert.ok(doc.getElementById('tela').textContent.length > 20, nome);
  });
});

test('versão única: rodapé, páginas e histórico concordam', () => {
  const versao = require('../js/config/versao');
  assert.match(versao.numero, /^\d+\.\d+\.\d+$/);
  const [ano, mes, dia] = versao.data.split('-');
  assert.ok(ler('CHANGELOG.md').includes(`## v${versao.numero} - ${dia}/${mes}/${ano}`));
  paginas.forEach((p) => assert.ok(ler(p).includes('js/config/versao.js'), p));
  assert.match(ler('js/ui/estrutura.js'), /'Versão v' \+ versao\.numero/);
});
