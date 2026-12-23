(function (g) {
  'use strict';
  var node = typeof module === 'object' && module.exports;
  var curriculo = node ? require('../../dominio/curriculo/curriculo') : g.CCARF.curriculo;
  var resultados = [];

  resultados.push(curriculo.complementar('m4-1', {
    analogia: [
      'Pense num inspetor de obra que recebe só a ordem "veja se está tudo certo". Ele anota tinta fosca, rodapé torto e fiação exposta na mesma lista, e quem lê não sabe o que é urgente.',
      'Com uma ficha que diz o que reprova, o que passa e uma foto de cada gravidade, dois inspetores chegam ao mesmo laudo. A ficha é o critério explícito.'
    ],
    exemplos: [
      'Revisor de documentação interna: em vez de "aponte trechos ruins", o critério passa a ser "sinalize o passo cujo comando difere do script do repositório".',
      'Triagem de relatos de defeito: a categoria "duplicado" erra muito, então é desligada por um tempo enquanto "falha de segurança" continua ligada.',
      'Revisão de migrações de banco: cada nível de severidade ganha um exemplo de SQL, para que o mesmo trecho não mude de nível entre execuções.'
    ],
    caso: {
      situacao: 'Uma equipe hipotética usa o Claude nos pull requests e passou a fechar os comentários sem ler, porque a categoria de estilo erra com frequência.',
      decisao: 'Desligar temporariamente a categoria de estilo, manter lógica e segurança e reescrever o critério desligado, medindo contra pull requests já julgados.',
      resultado: 'Os achados que sobram voltam a ser lidos, e a categoria só retorna quando a taxa de acerto medida no conjunto julgado for aceitável para o time.'
    },
    esquema: {
      titulo: 'Do pedido vago ao critério medido',
      legenda: 'Define o que gera achado, ancora a severidade, mede contra casos julgados e só então religa o que estava ruidoso.',
      passos: [
        { rotulo: 'Definir categorias', texto: 'Liste o que reportar e o que ignorar, com condições observáveis.' },
        { rotulo: 'Ancorar severidade', texto: 'Descreva cada nível pelo efeito e mostre um código de exemplo.' },
        { rotulo: 'Medir', texto: 'Rode em pull requests já julgados e conte false positives por categoria.' },
        { rotulo: 'Desligar ruído', texto: 'Suspenda a categoria barulhenta e melhore o prompt dela em separado.' },
        { rotulo: 'Religar', texto: 'Reative somente quando a taxa medida for aceitável.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Como saber se um critério é testável?', resposta: 'Duas pessoas olhando o mesmo trecho chegam à mesma decisão, porque o critério descreve uma condição observável.' },
      { cena: 2, pergunta: 'Se o plano é cobrir tudo e filtrar depois, o que pedir na primeira etapa?', resposta: 'Peça todos os achados nessa etapa e filtre na seguinte, sem pedir moderação ao mesmo passo.' },
      { cena: 4, pergunta: 'O mesmo trecho muda de nível entre execuções. O que isso indica?', resposta: 'A definição da fronteira entre aqueles níveis está fraca e precisa de efeito descrito e exemplo de código.' }
    ],
    dicas: [
      'Diante de opções como "seja mais cuidadoso" ou "só alta confiança", procure a que define categorias, fronteiras e exemplos.',
      'Se o problema é o time ignorando o revisor, pense primeiro em desligar a categoria ruidosa, não em manter tudo.',
      'Severidade inconsistente pede exemplo concreto por nível, não um adjetivo mais forte.'
    ],
    pratique: 'No Claude Code, peça a revisão de um diff pequeno seu duas vezes: uma com "revise a qualidade" e outra com listas de reportar e ignorar e um exemplo de código por severidade. Pronto quando você tiver marcado cada achado como válido ou false positive e a segunda versão puder ser repetida sem mudar a severidade dos achados principais (se mudar, ajuste a definição).'
  }));

  resultados.push(curriculo.complementar('m4-2', {
    analogia: [
      'Ensinar alguém a separar roupa para doação só com regras gera dúvida na primeira peça meio gasta. Mostrar duas ou três peças difíceis e dizer "esta vai, esta não, por causa disto" transmite o julgamento.',
      'Mostrar apenas camisas novas não ajuda: o que ensina são os casos em que a pessoa poderia decidir para qualquer lado.'
    ],
    exemplos: [
      'Classificação de chamados: um exemplo mostra um relato que parece dúvida de uso mas é defeito, com a razão da escolha.',
      'Extração de currículos: um exemplo com tabela, outro com texto corrido e um sem a data de formação, em que a saída correta é null.',
      'Revisão de testes: um par contrasta um mock aceitável com um mock que esconde justamente o comportamento a verificar.'
    ],
    caso: {
      situacao: 'Num projeto ilustrativo de extração de receitas culinárias, o tempo de preparo vem vazio quando aparece no meio do modo de fazer, em vez de no cabeçalho.',
      decisao: 'Adicionar um exemplo por layout que importa, incluindo um sem tempo algum com saída null, e garantir o formato com strict tool use ou structured outputs.',
      resultado: 'A equipe confere numa amostra se os campos passaram a ser encontrados nos dois layouts e se o caso sem informação continua devolvendo null.'
    },
    esquema: {
      titulo: 'Como escolher os exemplos',
      legenda: 'Observe onde a saída falha, escolha poucos casos de fronteira, explique a decisão, inclua o caso negativo e teste.',
      passos: [
        { rotulo: 'Achar falhas', texto: 'Separe as entradas em que formato ou julgamento saem irregulares.' },
        { rotulo: 'Escolher fronteiras', texto: 'Pegue poucos casos ambíguos e variados, não o caso óbvio.' },
        { rotulo: 'Explicar porquê', texto: 'Registre a decisão e a razão de descartar a alternativa plausível.' },
        { rotulo: 'Incluir negativo', texto: 'Mostre um caso aceitável ou sem a informação, com null ou sem achado.' },
        { rotulo: 'Testar', texto: 'Rode em entradas que não estão nos exemplos e compare.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Por que não gastar um exemplo com o caso óbvio?', resposta: 'Cada exemplo consome tokens em toda chamada e o modelo já acerta esse caso.' },
      { cena: 2, pergunta: 'O que acontece se todos os exemplos apontam problema em try/catch e nenhum traz a razão?', resposta: 'O modelo tende a imitar a superfície e ver problema em todo try/catch.' },
      { cena: 4, pergunta: 'Exemplos bastam para garantir JSON válido?', resposta: 'Não. Para isso use strict tool use ou structured outputs; os exemplos cuidam do julgamento.' }
    ],
    dicas: [
      'Instruções detalhadas e saída ainda irregular apontam para few-shot com poucos exemplos direcionados.',
      'False positive em padrão do time pede par de exemplos: o aceitável e o defeito parecido.',
      'Se a alternativa promete schema garantido só com exemplos, desconfie.'
    ],
    pratique: 'Na API, escreva um prompt que extraia título, autor e ano de quatro textos curtos com layouts diferentes, um deles sem ano. Rode sem exemplos, depois com 2 a 4 exemplos em tags <example> que incluam o caso null. Pronto quando uma tabela comparar as duas rodadas campo a campo e o texto sem ano não receber valor inventado.'
  }));

  resultados.push(curriculo.complementar('m4-3', {
    analogia: [
      'Um formulário impresso com campos obriga quem preenche a seguir o formato, mas não impede que escreva o valor errado no campo certo.',
      'E se o formulário exige um número de fax de quem não tem fax, a pessoa acaba inventando um. Por isso vale a opção "não se aplica".'
    ],
    exemplos: [
      'Caixa de entrada com contratos, faturas e recibos de tipo desconhecido: uma ferramenta por tipo e tool_choice any, em modelos que o aceitam.',
      'Catalogação de acervo: o enum de assunto inclui "unclear" e "other", este com um campo de detalhe.',
      'Fichas de inscrição em que o telefone é opcional na origem: o campo aceita null e a descrição diz quando usá-lo.'
    ],
    caso: {
      situacao: 'Num exemplo de secretaria escolar, o sistema lê respostas em JSON pedido por texto e quebra quando vem uma frase antes da chave; além disso, datas de nascimento aparecem preenchidas mesmo em fichas sem data.',
      decisao: 'Usar uma ferramenta com input_schema e strict onde o modelo suporta, tornar a data anulável e escrever a regra de normalização na description.',
      resultado: 'O código passa a ler os dados de tool_use.input, e as fichas sem data podem voltar com null; a validação de conteúdo continua sendo feita à parte.'
    },
    esquema: {
      titulo: 'Extração estruturada em uma chamada',
      legenda: 'Desenhe o schema sem forçar invenção, escolha o tool_choice, leia o tool_use e valide o conteúdo.',
      passos: [
        { rotulo: 'Desenhar schema', texto: 'Campos anuláveis para dados que podem faltar; enum com unclear e other.' },
        { rotulo: 'Normalizar', texto: 'Diga no prompt ou nas descriptions como escrever datas e valores.' },
        { rotulo: 'Escolher tool_choice', texto: 'auto, any ou ferramenta forçada, conforme o caso e o suporte do modelo.' },
        { rotulo: 'Ler resposta', texto: 'Verifique stop_reason e a presença do tool_use antes de usar o input.' },
        { rotulo: 'Validar sentido', texto: 'Confira somas e campos trocados em código.' }
      ]
    },
    confira: [
      { cena: 2, pergunta: 'O código depende de sempre haver um tool_use. Por que auto é um problema?', resposta: 'Com auto o modelo decide e pode responder em texto, sem chamar ferramenta.' },
      { cena: 4, pergunta: 'O que um campo obrigatório e não anulável provoca quando o dado não existe?', resposta: 'Convida à invenção, porque o modelo precisa escrever algo.' },
      { cena: 5, pergunta: 'Que alternativas usar num modelo que rejeita tool_choice any e tool?', resposta: 'auto com pedido explícito no turno do usuário, strict tool use ou structured outputs, sempre verificando stop_reason e o tool_use.' }
    ],
    dicas: [
      'Separe os dois problemas: erro de sintaxe se resolve com schema; soma que não fecha pede validação semântica.',
      'Tipo de documento desconhecido com vários schemas aponta para any; passo que precisa vir primeiro aponta para ferramenta forçada.',
      'Responda com o modelo mental de tool use e, no projeto real, confira o suporte do modelo usado.'
    ],
    pratique: 'Na API, defina a ferramenta registrar_evento com nome, data anulável e categoria com "other" mais detalhe. Envie três textos, um sem data, verificando se o modelo escolhido suporta strict e o tool_choice que você usar. Pronto quando os três retornarem tool_use, o texto sem data trouxer null e seu código registrar qualquer resposta sem tool_use como falha.'
  }));

  resultados.push(curriculo.complementar('m4-4', {
    analogia: [
      'Quando um documento volta do cartório, ajuda receber o papel, o que foi preenchido e o motivo exato da recusa. "Faça de novo" sem motivo só repete o erro.',
      'E se falta um comprovante que você não tem, preencher o formulário dez vezes não faz o comprovante aparecer.'
    ],
    exemplos: [
      'Orçamentos: o código soma as linhas, encontra diferença para o total e devolve ao modelo o documento, a extração e a mensagem com os dois valores.',
      'Pedidos com duas datas de entrega que se contradizem: a extração marca conflict_detected e segue para uma pessoa.',
      'Assistente de revisão: cada achado leva detected_pattern, e os descartes agrupados mostram qual critério precisa de ajuste.'
    ],
    caso: {
      situacao: 'Num exemplo de controle de despesas, o sistema repete o mesmo pedido até a extração passar, e o número da nota às vezes está num anexo que não foi enviado.',
      decisao: 'Separar os erros: enviar feedback específico quando o dado está no texto, com limite de tentativas, e devolver null com sinalização quando a fonte não foi fornecida.',
      resultado: 'As tentativas inúteis deixam de acontecer, e os casos sem informação chegam à revisão humana com o motivo, podendo o anexo ser buscado.'
    },
    esquema: {
      titulo: 'Laço de validação com saída',
      legenda: 'O código valida; o que é corrigível volta com o erro, o que não é vai para revisão com o problema visível.',
      passos: [
        { rotulo: 'Extrair', texto: 'Use schema estrito para reduzir erros de forma.' },
        { rotulo: 'Validar', texto: 'Aplique regras de negócio em código determinístico.' },
        { rotulo: 'Classificar', texto: 'O dado está na fonte? Se não, retry não resolve.' },
        { rotulo: 'Retry informado', texto: 'Envie documento, extração que falhou e erros específicos.' },
        { rotulo: 'Encaminhar', texto: 'Esgotado o limite, mande para revisão humana.' },
        { rotulo: 'Aprender', texto: 'Agrupe descartes por detected_pattern e ajuste o critério.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Que erro continua existindo com tool use estrito?', resposta: 'O semântico, como soma que não bate ou valor no campo errado, pego por regras no código.' },
      { cena: 3, pergunta: 'Por que não pedir ao modelo para consertar o total?', resposta: 'Um documento com erro real precisa chegar ao humano com o erro visível.' },
      { cena: 4, pergunta: 'O que detected_pattern permite descobrir?', resposta: 'Qual tipo de construção gera os achados descartados, para ajustar o critério e medir de novo.' }
    ],
    dicas: [
      'Antes de aceitar uma opção com retry, pergunte se a informação está na entrada.',
      'Retry bom nomeia o que falhou; repetir o pedido igual costuma ser distrator.',
      'stated_total ao lado de calculated_total expõe a divergência em vez de escondê-la.'
    ],
    pratique: 'Na API, extraia itens e total de um recibo inventado em que a soma não fecha. Escreva um validador em código e um retry que envie documento, extração e erro, com limite de duas tentativas. Pronto quando o resultado final preservar o total escrito, marcar conflict_detected e um segundo recibo sem número de pedido sair com null sem retry.'
  }));

  resultados.push(curriculo.complementar('m4-5', {
    analogia: [
      'É como a lavanderia com coleta: sai mais em conta deixar tudo para o processo em lote, desde que você não precise da camisa daqui a dez minutos.',
      'Cada peça leva uma etiqueta, porque a devolução pode vir fora de ordem. No Batch, a etiqueta é o custom_id.'
    ],
    exemplos: [
      'Classificar um arquivo antigo de atas durante o fim de semana: tolera espera, então vai para o lote.',
      'Sugestões mostradas enquanto a pessoa preenche um formulário: há alguém esperando, então usa a API síncrona.',
      'Resumos diários de chamados com prazo de entrega folgado: lote, com a frequência de envio calculada a partir do prazo.'
    ],
    caso: {
      situacao: 'Num exemplo de biblioteca que cataloga obras digitalizadas, alguns itens de um lote falham: uns expiraram e outros são grandes demais para o contexto.',
      decisao: 'Separar os resultados pelo custom_id, reenviar os expirados como estão e dividir os grandes em partes, sem reenviar o que já deu certo.',
      resultado: 'O segundo envio contém só os itens afetados, com a causa tratada, e os resultados anteriores são aproveitados.'
    },
    esquema: {
      titulo: 'Ciclo de um processamento em lote',
      legenda: 'Ajuste na amostra, envie com custom_id, espere o fim, correlacione pelo id e reenvie apenas as falhas.',
      passos: [
        { rotulo: 'Testar amostra', texto: 'Ajuste o prompt antes de enviar o volume inteiro.' },
        { rotulo: 'Calcular SLA', texto: 'Some intervalo entre envios, até 24 horas e o pós-processamento.' },
        { rotulo: 'Enviar', texto: 'Cada item com custom_id único e parâmetros de uma chamada Messages.' },
        { rotulo: 'Coletar', texto: 'Após o lote encerrar, correlacione pelo custom_id, não pela ordem.' },
        { rotulo: 'Reenviar falhas', texto: 'Corrija a causa e envie somente os itens afetados.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'Muitos lotes terminam cedo. Isso permite usá-los num check de pré-merge?', resposta: 'Não. Não há SLA de latência e a janela vai até 24 horas; um check bloqueante pede a API síncrona.' },
      { cena: 3, pergunta: 'A tarefa precisa executar uma ferramenta sua e decidir o próximo passo. O que fazer?', resposta: 'Usar o loop síncrono ou buscar os dados antes e colocá-los no prompt.' },
      { cena: 4, pergunta: 'Envios a cada 6 horas e 2 horas de pós-processamento garantem 30 horas?', resposta: 'O pior caso é 6 + 24 + 2 = 32 horas, então não garantem; é preciso enviar com mais frequência.' }
    ],
    dicas: [
      'Pergunte primeiro se alguém está bloqueado esperando: se estiver, o desconto não decide.',
      'No cálculo de SLA, não esqueça a espera até o próximo envio.',
      'Limitação de ferramentas no lote vale para as que o seu código executa; server tools rodam no servidor, segundo a documentação atual.'
    ],
    pratique: 'Na API, envie um lote com cinco textos curtos inventados, um deles com pedido propositalmente inválido (por exemplo, max_tokens negativo nos params). Pronto quando seu script esperar processing_status "ended", casar cada resultado pelo custom_id e reenviar apenas o item que falhou, já corrigido. Registre o que fará se um item voltar como expired.'
  }));

  resultados.push(curriculo.complementar('m4-6', {
    analogia: [
      'Quem escreve uma carta costuma ler o que quis dizer, não o que está na página. Outra pessoa, sem saber a intenção, tropeça na frase ambígua.',
      'E revisar um livro inteiro de uma sentada deixa os capítulos finais mal lidos: melhor capítulo por capítulo e depois uma leitura só para a continuidade.'
    ],
    exemplos: [
      'Um script de importação gerado numa sessão é revisado por outra execução, que recebe o diff e o documento de requisitos.',
      'Uma renomeação em várias camadas passa por revisão por arquivo e depois por uma passada de integração atrás de chamadas não atualizadas.',
      'Achados com pouca evidência vão para uma fila de triagem humana, em limiares definidos com casos já julgados.'
    ],
    caso: {
      situacao: 'Num exemplo de sistema de reservas, uma mudança grande revisada de uma só vez recebe comentários detalhados em alguns arquivos e quase nada em outros.',
      decisao: 'Fazer uma passada por arquivo em instâncias sem o histórico do autor e uma passada final focada em contratos e fluxo de dados entre os arquivos.',
      resultado: 'Cada arquivo recebe atenção própria e a etapa de integração procura o que as passadas locais não enxergam; o time compara os achados antes e depois.'
    },
    esquema: {
      titulo: 'Revisão independente em passadas',
      legenda: 'Contexto novo revisa por arquivo, depois a integração, e a verificação com confiança roteia cada achado.',
      passos: [
        { rotulo: 'Isolar contexto', texto: 'Use instância sem o raciocínio de quem gerou o código.' },
        { rotulo: 'Revisar arquivos', texto: 'Uma passada por arquivo para problemas locais.' },
        { rotulo: 'Revisar integração', texto: 'Contratos, fluxo de dados, ordem de chamadas e transações.' },
        { rotulo: 'Verificar achados', texto: 'Anexe evidência e confiança a cada achado.' },
        { rotulo: 'Rotear', texto: 'Limiares medidos decidem o que vai ao autor ou à triagem.' }
      ]
    },
    confira: [
      { cena: 1, pergunta: 'O que entregar à instância revisora?', resposta: 'O código, os requisitos e os critérios, sem a justificativa do autor.' },
      { cena: 2, pergunta: 'O que se perde sem a passada de integração?', resposta: 'Os bugs entre módulos, como contratos e fluxo de dados que atravessam arquivos.' },
      { cena: 3, pergunta: 'Posso usar a confiança declarada como único filtro de precisão?', resposta: 'Não. Ela não é calibrada por si só; meça limiares contra achados julgados e mantenha critérios explícitos.' }
    ],
    dicas: [
      'Autorrevisão ou mais extended thinking na mesma conversa não equivalem a uma instância independente.',
      'Profundidade desigual em mudança grande é diluição de atenção; janela maior não resolve.',
      'Para um PR de duas linhas, várias passadas são custo sem ganho.'
    ],
    pratique: 'No Claude Code, peça numa sessão uma mudança que toque pelo menos três arquivos de um projeto de teste. Revise-a na mesma sessão e depois com claude -p em contexto novo, por arquivo e com uma passada de integração. Pronto quando você tiver uma lista comparando os achados das duas abordagens, cada um conferido no código e marcado como válido ou não.'
  }));

  var r = { ok: resultados.every(function (x) { return x.ok; }), problemas: [].concat.apply([], resultados.map(function (x) { return x.problemas; })) };
  if (node) { module.exports = r; }
})(typeof window !== 'undefined' ? window : globalThis);
