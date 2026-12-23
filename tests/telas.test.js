'use strict';
const test = require('node:test');
const assert = require('node:assert');
const F = require('./fixtures');
const pagina = require('../js/ui/pagina');
const armazenamento = require('../js/infra/armazenamento');
const { storageFalso } = require('./fakedom');

F.popular();
const { botoes, clicar } = F;

function abrir(nome, busca, storage, extra) {
  const win = F.pagina(nome, busca, storage);
  const r = pagina.iniciar(win, Object.assign({ repositorio: armazenamento.criar({ storage }) }, extra));
  return { win, r, tela: win.document.getElementById('tela'), ctx: r.ctx };
}

test('parâmetros da página', () => {
  assert.deepEqual(pagina.parametros('?m=m4-1&p=<x>'), { m: 'm4-1' });
  assert.deepEqual(pagina.parametros(undefined), {});
});

test('início: trilhas, aviso, cabeçalho e rodapé', () => {
  const { win, tela } = abrir('inicio', '', storageFalso());
  assert.match(tela.textContent, /não oficial/);
  assert.match(tela.textContent, /792/);
  assert.equal(tela.porTag('h2').length, 7);
  const topo = win.document.getElementById('cabecalho');
  const menu = topo.porTag('ul')[0];
  const b = topo.porTag('button')[0];
  b.disparar('click');
  assert.equal(menu.getAttribute('data-aberto'), 'true');
  const sel = topo.porTag('select')[0];
  sel.value = 'neon';
  sel.disparar('change');
  assert.equal(win.document.documentElement.getAttribute('data-tema'), 'neon');
  assert.match(win.document.getElementById('rodape').textContent, /Licença MIT/);
});

test('início sem conteúdo e sem armazenamento avisa', () => {
  F.curriculo.limpar();
  const { win, tela } = abrir('inicio', '', null);
  assert.match(tela.textContent, /Conteúdo ainda não disponível/);
  assert.match(win.document.getElementById('avisos').textContent, /não será salvo/);
  F.popular();
});

test('aula: cenas, notas, armadilhas, cartões, fontes e texto sem HTML', () => {
  const s = storageFalso();
  const { tela, ctx } = abrir('aula', '?m=m4-1', s);
  ['No exame', 'Na documentação atual', 'Armadilhas', 'Fontes', '21/12/2026', 'Cena 1 de 3', '{"a":1}'].forEach((t) => {
    assert.ok(tela.textContent.includes(t), t);
  });
  const cenas = () => tela.porClasse('cena').filter((n) => n.getAttribute('hidden') === null).length;
  assert.equal(cenas(), 1);
  clicar(tela, 'Próxima cena');
  clicar(tela, 'Cena anterior');
  clicar(tela, 'Ver todas');
  assert.equal(cenas(), 3);
  const carta = tela.porClasse('virar')[0];
  carta.disparar('click');
  assert.equal(carta.getAttribute('aria-pressed'), 'true');
  assert.equal(ctx.estudo.atual().lidas['m4-1'], undefined);
  clicar(tela, 'Concluí a leitura');
  assert.equal(ctx.estudo.atual().lidas['m4-1'], true);
  assert.equal(botoes(abrir('aula', '?m=m4-1', s).tela, 'Leitura concluída ✓').length, 1);
  const outra = abrir('aula', '?m=m4-2', s).tela;
  assert.ok(outra.textContent.includes('<b>texto</b> 1'));
  assert.match(abrir('aula', '?m=zz', s).tela.textContent, /não encontrada/);
});

test('prova: prévia, respostas, matriz, sinal, entrega com brancas e resultado', () => {
  const s = storageFalso();
  const { win, tela, ctx } = abrir('prova', '?p=teste-m4-1', s);
  clicar(tela, 'Começar');
  assert.match(tela.textContent, /Questão 1 de 5/);
  const prova = ctx.provas.emAndamento();
  const radios = () => tela.porTag('input');
  radios()[prova.itens[0].ordem.indexOf(0)].disparar('change');
  assert.match(tela.textContent, /1 de 5 respondidas/);
  clicar(tela, 'Sinalizar para revisar');
  clicar(tela, 'Remover sinal');
  clicar(tela, 'Próxima');
  assert.match(tela.textContent, /Questão 2 de 5/);
  clicar(tela, 'Anterior');
  clicar(tela, '3');
  assert.match(tela.textContent, /Questão 3 de 5/);
  win.intervalos[0]();
  clicar(tela, 'Entregar');
  assert.match(tela.textContent, /sem resposta/);
  clicar(tela, 'Entregar');
  ['Não aprovado', 'Acertos por domínio', 'Módulos a rever', '1 de 5', 'Sem resposta', '(correta)'].forEach((t) => {
    assert.ok(tela.textContent.includes(t), t);
  });
  assert.ok(tela.porTag('a').some((a) => a.getAttribute('href') === 'aula.html?m=m4-1'));
  assert.equal(win.intervalos[0], null);
});

test('prova retomada, tempo esgotado e cenário na final', () => {
  const s = storageFalso();
  const relogio = { t: 1000 };
  const opc = { relogio: () => relogio.t, config: null };
  const um = abrir('prova', '?p=teste-m4-1', s, opc);
  clicar(um.tela, 'Começar');
  const previa = abrir('prova', '?p=teste-m4-2', s, opc);
  assert.match(previa.tela.textContent, /em andamento/);
  const dois = abrir('prova', '?p=teste-m4-1', s, opc);
  assert.match(dois.tela.textContent, /Questão 1 de 5/);
  relogio.t += 601000;
  dois.win.intervalos[0]();
  assert.match(dois.tela.textContent, /Resultado/);
  const tres = abrir('prova', '?p=teste-m4-1', s, opc);
  clicar(tres.tela, 'Começar');
  relogio.t += 601000;
  assert.match(abrir('prova', '?p=teste-m4-1', s, opc).tela.textContent, /Resultado/);
  const quatro = abrir('prova', '?p=teste-m4-1', s, opc);
  clicar(quatro.tela, 'Começar');
  quatro.ctx.provas.descartar();
  clicar(quatro.tela, 'Próxima');
  assert.match(quatro.tela.textContent, /Começar/);
});

test('prova bloqueada, banco ausente e inexistente', () => {
  const s = storageFalso();
  const f = abrir('prova', '?p=final', s);
  clicar(f.tela, 'Começar');
  assert.match(f.tela.textContent, /bloqueada/);
  F.questoes.limpar();
  const t = abrir('prova', '?p=teste-m4-1', s);
  clicar(t.tela, 'Começar');
  assert.match(t.tela.textContent, /ausente ou inválido/);
  clicar(t.tela, 'Tentar de novo');
  assert.equal(t.win.recarregou, true);
  F.popular();
  assert.match(abrir('prova', '?p=zz', s).tela.textContent, /não encontrada/);
});

test('final aprovada: cenário na tela, certificado e listas', () => {
  const s = storageFalso();
  assert.match(abrir('certificado', '', s).tela.textContent, /é emitido quando/);
  assert.match(abrir('simulados', '', s).tela.textContent, /Bloqueada/);
  const w = F.mundo({ storage: s });
  F.aprovarTudo(w);
  const f = abrir('prova', '?p=final', s);
  clicar(f.tela, 'Começar');
  assert.match(f.tela.textContent, /Cenário: /);
  assert.match(f.tela.textContent, /2:00:00/);
  F.resolver(f.ctx.provas, f.ctx.provas.emAndamento(), 60);
  // Recarrega a página com as respostas gravadas e entrega.
  const g = abrir('prova', '?p=final', s);
  clicar(g.tela, 'Entregar');
  assert.match(g.tela.textContent, /Aprovado/);
  assert.match(g.tela.textContent, /Nenhuma questão errada/);
  assert.match(g.tela.textContent, /Ver certificado/);
  const c = abrir('certificado', '', s);
  assert.match(c.tela.textContent, /não é uma certificação da Anthropic/);
  const nome = c.tela.porTag('input')[0];
  nome.value = 'Rui';
  nome.disparar('input');
  assert.match(c.tela.textContent, /Rui/);
  clicar(c.tela, 'Imprimir');
  assert.equal(c.win.imprimiu, true);
  assert.doesNotMatch(abrir('simulados', '', s).tela.textContent, /Bloqueada/);
  assert.match(abrir('creditos', '', s).tela.textContent, /Licença MIT/);
  assert.match(abrir('inicio', '', s).tela.textContent, /Aprovado · melhor nota 1000/);
});

test('A7: caderno de erros na tela', () => {
  const s = storageFalso();
  const relogio = { t: 5000 };
  const opc = { relogio: () => relogio.t };
  assert.match(abrir('caderno', '', s, opc).tela.textContent, /Nenhum erro/);
  const p = abrir('prova', '?p=teste-m4-1', s, opc);
  clicar(p.tela, 'Começar');
  clicar(p.tela, 'Entregar');
  clicar(p.tela, 'Entregar');
  assert.match(abrir('caderno', '', s, opc).tela.textContent, /Volta em/);
  relogio.t += 2 * 86400000;
  const c = abrir('caderno', '', s, opc);
  assert.match(c.tela.textContent, /5 para revisar hoje/);
  const cartoes = c.tela.porTag('article');
  botoes(cartoes[0], 'Conferir')[0].disparar('click');
  assert.match(cartoes[0].textContent, /Escolha uma alternativa/);
  const acertar = (art, certo) => {
    const texto = art.porTag('label').map((l) => l.textContent);
    const q = c.ctx.provas.revisoes().find((r) => art.textContent.includes(r.questao.enunciado)).questao;
    const i = texto.findIndex((t) => t.includes(q.alternativas[0].texto) === certo);
    art.porTag('input')[i].disparar('change');
    botoes(art, 'Conferir')[0].disparar('click');
  };
  acertar(cartoes[0], true);
  assert.match(cartoes[0].textContent, /Acertou/);
  acertar(cartoes[1], false);
  assert.match(cartoes[1].textContent, /Errou/);
});

test('A7: progresso com ida e volta do backup', () => {
  const origem = storageFalso();
  F.aprovarTudo(F.mundo({ storage: origem }));
  const a = abrir('progresso', '', origem);
  let salvo = '';
  a.ctx.ambiente = Object.assign({}, a.ctx.ambiente);
  const ambiente = require('../js/infra/ambiente');
  const { baixar, lerArquivo } = ambiente;
  ambiente.baixar = (win, nome, texto) => { salvo = texto; };
  ambiente.lerArquivo = (win, f, pronto) => pronto(f.texto);
  try {
    const um = abrir('progresso', '', origem);
    clicar(um.tela, 'Exportar progresso');
    assert.match(um.tela.textContent, /Backup gerado/);
    const destino = storageFalso();
    const dois = abrir('progresso', '', destino);
    const campo = () => dois.tela.porTag('input')[0];
    campo().disparar('change');
    campo().files = [{ texto: 'lixo' }];
    campo().disparar('change');
    assert.match(dois.tela.textContent, /Não consegui ler/);
    campo().files = [{ texto: salvo }];
    campo().disparar('change');
    assert.match(dois.tela.textContent, /importado e mesclado/);
    assert.equal(dois.ctx.estudo.atual().resultados.cumulativo.aprovado, true);
  } finally { Object.assign(ambiente, { baixar, lerArquivo }); }
});

test('página desconhecida não monta tela', () => {
  assert.equal(abrir('outra', '', storageFalso()).r.tela, null);
});
