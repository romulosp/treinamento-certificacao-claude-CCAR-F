// Currículo: domínios do exame, task statements, trilhas e cenários.
(function (g) {
  'use strict';
  var DOMINIOS = [
    { id: 1, nome: 'Agentic Architecture & Orchestration', peso: 27 },
    { id: 2, nome: 'Tool Design & MCP Integration', peso: 18 },
    { id: 3, nome: 'Claude Code Configuration & Workflows', peso: 20 },
    { id: 4, nome: 'Prompt Engineering & Structured Output', peso: 20 },
    { id: 5, nome: 'Context Management & Reliability', peso: 15 }
  ];
  var QUANTIDADE = { 1: 7, 2: 5, 3: 6, 4: 6, 5: 6 };
  var TASK_STATEMENTS = [];
  DOMINIOS.forEach(function (d) {
    for (var i = 1; i <= QUANTIDADE[d.id]; i++) { TASK_STATEMENTS.push({ id: d.id + '.' + i, dominio: d.id }); }
  });
  var TRILHAS = [
    { id: 't0', titulo: 'Comece aqui', dominio: null },
    { id: 't1', titulo: 'Prompt e saída estruturada', dominio: 4 },
    { id: 't2', titulo: 'Ferramentas e MCP', dominio: 2 },
    { id: 't3', titulo: 'Arquitetura agêntica', dominio: 1 },
    { id: 't4', titulo: 'Contexto e confiabilidade', dominio: 5 },
    { id: 't5', titulo: 'Claude Code', dominio: 3 },
    { id: 't6', titulo: 'Os 6 cenários do exame', dominio: null }
  ];
  var CENARIOS = [
    { id: 'c1', titulo: 'Customer Support Resolution Agent' },
    { id: 'c2', titulo: 'Code Generation with Claude Code' },
    { id: 'c3', titulo: 'Multi-Agent Research System' },
    { id: 'c4', titulo: 'Developer Productivity with Claude' },
    { id: 'c5', titulo: 'Claude Code for Continuous Integration' },
    { id: 'c6', titulo: 'Structured Data Extraction' }
  ];
  var api = { DOMINIOS: DOMINIOS, TASK_STATEMENTS: TASK_STATEMENTS, TRILHAS: TRILHAS, CENARIOS: CENARIOS };
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  else { g.CCARF = g.CCARF || {}; g.CCARF.catalogo = api; }
})(typeof window !== 'undefined' ? window : globalThis);
