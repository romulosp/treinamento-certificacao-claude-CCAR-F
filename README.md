# Preparatório CCAR-F (não oficial)

Site estático em português para estudar o exame Claude Certified Architect - Foundations. Abre com dois cliques em `index.html`, sem servidor, internet ou instalação.

As questões são originais, não são do exame real. A aprovação exige 792 em 1.000 (720 mais 10%); é uma aproximação, porque a Anthropic não publica a conversão de acertos para a escala.

## Sincronização pelo Google (opcional)

Na página Progresso: entrar, salvar, restaurar e sair, usando a pasta privada do app no Google Drive. Só funciona com o site publicado em HTTPS, numa origem autorizada do cliente OAuth em `js/config/google.js` (`DEFINIR` desativa). Aberto por arquivo, os botões ficam desativados.

## Camadas

- `js/dominio`: regras puras (currículo, questões, avaliação, jornada), sem DOM nem armazenamento.
- `js/aplicacao`: casos de uso.
- `js/infra`: armazenamento (`ccarf.v1.`), relógio, sorte, arquivo e carga do conteúdo (`js/conteudo/manifesto.js`) e Google (`nuvem.js`, único ponto de rede).
- `js/ui`, `css`, páginas: apresentação.

O corte, a margem, os tamanhos das provas e a liberação geral da prova final estão em `js/config/exame.js`.

## Testes

Só precisa do Node.js 22 ou mais novo: `run-tests.cmd`. Falha se algum arquivo de `js/` ficar abaixo de 80% de linhas cobertas.

## Licença

MIT (`LICENSE.txt`). Avisos em `THIRD-PARTY-NOTICES.md`.
## Narração das aulas

Na página de uma aula, escolha **Ouvir aula** ou use **Ouvir daqui** ao lado de uma seção. No player, altere a velocidade, selecione a revisão rápida e escolha entre revelar respostas após cinco segundos ou aguardar um clique. Se rolar a página manualmente, use **Voltar ao trecho narrado** para ligar o acompanhamento novamente.

Os MP3 estão em `assets/audio/pt-BR` e são carregados sob demanda. Mantenha essa pasta junto da aplicação para usar por arquivo. Quando o MP3 falhar, o player procura uma voz pt-BR instalada que o navegador identifique como local. Posição e preferências ficam no navegador. Para registrar uma aula no progresso, use **Concluí a leitura**.

### Gerar os áudios novamente

Instale Python, Node.js, `piper-tts==1.9.2` e `imageio-ffmpeg==0.8.2` em um ambiente de desenvolvimento. Baixe o modelo Faber pt-BR e sua configuração para fora da pasta pública. [Modelo e configuração](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_BR/faber/medium)

```powershell
python -B tools/narracao/gerar-audios.py --modelo C:/vozes/pt_BR-faber-medium.onnx
node tools/narracao/validar-audios.js
```

Passe `--modulo m4-1` para gerar somente a aula piloto. O gerador agrupa trechos por cena ou seção e grava perguntas, respostas e explicações puláveis em faixas separadas. Os arquivos JSON auxiliares permitem reaproveitar MP3 gerados anteriormente.
