"""Gera os vídeos das cenas. Requer imageio-ffmpeg e o Microsoft Edge ou Chrome."""
import argparse
import os
import html
import json
from pathlib import Path
import re
import subprocess
import tempfile
import time

from imageio_ffmpeg import get_ffmpeg_exe

ROOT = Path(__file__).resolve().parents[2]
NAVEGADORES = (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
               r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
               r'C:\Program Files\Google\Chrome\Application\chrome.exe')
CSS = """*{box-sizing:border-box;margin:0}
body{width:1280px;height:720px;overflow:hidden;position:relative;color:#e6edf7;font-family:'Segoe UI',sans-serif;
background:radial-gradient(1100px 520px at 85% -10%,#1d3a6b 0,#0f1a30 45%,#0b1222 100%)}
.topo{position:absolute;left:56px;right:56px;top:26px;display:flex;justify-content:space-between;font-size:19px;color:#8fb8f5;letter-spacing:.3px}
.topo span:last-child{background:#ffffff12;border:1px solid #ffffff22;border-radius:99px;padding:3px 14px;color:#cfe0ff}
h1{position:absolute;left:56px;top:66px;font-size:40px;font-weight:600}
h1:after{content:'';display:block;width:72px;height:5px;border-radius:3px;margin-top:8px;background:linear-gradient(90deg,#60a5fa,#a78bfa)}
.palco{position:absolute;left:56px;right:56px;top:148px;height:400px;display:flex;flex-wrap:wrap;gap:22px;align-items:stretch;align-content:center;justify-content:center}
.c{position:relative;flex:1 1 0;min-width:300px;background:linear-gradient(180deg,#1c2a47,#162036);border:1px solid #33456b;border-top:5px solid #60a5fa;border-radius:16px;padding:22px 22px 24px;font-size:26px;line-height:1.38;box-shadow:0 18px 40px #0006}
.quatro .c{flex:1 1 530px}.c.ruim{border-top-color:#f87171}.c.bom{border-top-color:#4ade80}
.c.antigo{filter:brightness(.72) saturate(.8)}.c.oculto{visibility:hidden}
.c b{display:flex;gap:10px;align-items:center;font-size:19px;margin-bottom:12px;color:#a9bbdb;text-transform:uppercase;letter-spacing:.6px}
.i{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#60a5fa33;color:#bfdbfe;font-size:17px;flex:none}
.ruim .i{background:#f8717133;color:#fecaca}.bom .i{background:#4ade8033;color:#bbf7d0}
.fluxo{gap:52px}.fluxo .c+.c:before{content:'\\2192';position:absolute;left:-42px;top:50%;margin-top:-22px;font-size:34px;color:#8fb8f5}
u{text-decoration:none;border-bottom:4px solid #facc15}
pre{font:20px/1.5 Consolas,monospace;white-space:pre-wrap;color:#f1f5f9}
.roteiro{width:900px}.roteiro small{display:block;font-size:20px;color:#8fb8f5;margin-bottom:18px;text-transform:uppercase;letter-spacing:1px}
.roteiro div{display:flex;gap:18px;align-items:center;font-size:31px;background:#ffffff0d;border:1px solid #ffffff1f;border-radius:14px;padding:16px 22px;margin-bottom:14px}
.roteiro .i{width:40px;height:40px;font-size:20px}
.chave{position:absolute;left:56px;right:56px;top:556px;text-align:center;font-size:25px;color:#fde68a;background:#facc1517;border:1px solid #facc1555;border-radius:12px;padding:9px 16px}
.leg{position:absolute;left:90px;right:90px;bottom:26px;min-height:52px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:23px;line-height:1.35;background:#000b;border-radius:10px;padding:8px 18px}
.barra{position:absolute;left:0;bottom:0;height:7px;background:linear-gradient(90deg,#60a5fa,#a78bfa)}"""


def legendas(marca):
    if not re.search(r'-p-\d+$', marca['id']):
        return ['']
    return re.split(r'(?<=[.:?])\s+', ' '.join(marca['texto'].split()))


def quadros(faixa, roteiro):
    ultima = faixa['marcas'][-1]
    """Cada quadro é (marca, cartões, visíveis, surgindo, legenda, duração, instante)."""
    for marca in faixa['marcas']:
        # a marca do título mostra o "Nesta cena"; não precisa de cartões no roteiro
        cartoes = [['', '', '']] if marca['id'].endswith('-titulo') else roteiro[marca['id']]
        frases = legendas(marca)
        dur = marca['fim'] - marca['inicio']
        total = sum(map(len, frases)) or 1
        fins = [dur * sum(map(len, frases[:i + 1])) / total for i in range(len(frases))]
        entradas = [dur * i / len(cartoes) for i in range(len(cartoes))]
        # transição curta: o cartão novo surge em dois quadros
        passos = [e + d for e in entradas for d in (0.15, 0.3) if e + d < dur]
        # o fim da cena mostra a ideia-chave: precisa de um corte próprio, mesmo com um cartão só
        final = [0.62 * dur] if marca['id'] == ultima['id'] else []
        cortes = sorted({0.0, dur, *entradas, *passos, *fins[:-1], *final})
        for a, b in zip(cortes, cortes[1:]):
            if b - a < 0.05:
                continue
            meio = (a + b) / 2
            visiveis = sum(e <= meio for e in entradas)
            idade = meio - entradas[visiveis - 1]
            surgindo = 0.35 if idade < 0.15 else 0.7 if idade < 0.3 else 1
            legenda = next((f for f, fim in zip(frases, fins) if meio <= fim), '') if frases[0] else ''
            yield marca['id'], cartoes, visiveis, surgindo, legenda, b - a, marca['inicio'] + meio


LONGO = ' style="font-size:32px"'


def pagina(cabecalho, contador, titulo, meta, quadro, duracao, final):
    ident, cartoes, visiveis, surgindo, legenda, _, instante = quadro
    if ident.endswith('-titulo'):
        classe = ''
        corpo = '<div class="roteiro"><small>Nesta cena</small>' + ''.join(
            f'<div><span class="i">{k}</span>{ponto}</div>' for k, ponto in enumerate(meta['pontos'], 1)) + '</div>'
    else:
        classe = 'quatro' if len(cartoes) == 4 else 'fluxo' if ident in meta['fluxo'] else ''
        corpo = ''
        for k, (rotulo, texto, cls) in enumerate(cartoes):
            estado = 'oculto' if k >= visiveis else 'antigo' if k < visiveis - 1 else ''
            opacidade = f' style="opacity:{surgindo};transform:translateY({int((1 - surgindo) * 24)}px)"' if k == visiveis - 1 else ''
            icone = '\u2715' if cls == 'ruim' else '\u2713' if cls == 'bom' else str(k + 1)
            corpo += f'<div class="c {cls} {estado}"{opacidade}><b><span class="i">{icone}</span>{rotulo}</b>{texto}</div>'
    chave = f'<div class="chave">\u2605 {meta["chave"]}</div>' if final else ''
    leg = f'<div class="leg">{html.escape(legenda)}</div>' if legenda else ''
    return (f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><div class="topo"><span>{html.escape(cabecalho)}</span>'
            f'<span>{contador}</span></div><h1{LONGO if len(titulo) > 55 else ""}>{html.escape(titulo)}</h1><div class="palco {classe}">{corpo}</div>{chave}{leg}'
            f'<div class="barra" style="width:{min(100, 100 * instante / duracao):.1f}%"></div>')


def fotografar(navegador, fonte, png, perfil):
    subprocess.run([navegador, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
                    f'--user-data-dir={perfil}', '--window-size=1280,720', f'--screenshot={png}', fonte.as_uri()],
                   check=True, capture_output=True, timeout=60)
    for _ in range(100):
        if png.exists():
            return
        time.sleep(0.2)
    raise RuntimeError('Quadro não gerado: ' + png.name)


def carregar_aula(modulo):
    pasta = next((ROOT / 'js' / 'conteudo').glob(f'*/aula-{modulo}.js')).parent.name
    return json.loads(subprocess.check_output(
        ['node', '-e', "const c=require('./js/dominio/curriculo/curriculo');"
         f"require('./js/conteudo/{pasta}/aula-{modulo}.js');process.stdout.write(JSON.stringify(c.obter('{modulo}')))"],
        cwd=ROOT, encoding='utf-8'))


def carregar_cenas(modulo, total):
    """Junta as faixas de áudio de cada cena (o código pode estar em faixa separada)."""
    texto = (ROOT / 'assets' / 'audio' / 'pt-BR' / modulo / 'manifesto.js').read_text(encoding='utf-8')
    faixas = json.loads(re.search(r'registrarAudio\((.*)\);', texto, re.S)[1])['faixas']
    cenas = []
    for n in range(total):
        audios, marcas, duracao = [], [], 0
        for faixa in faixas:
            if not faixa['marcas'][0]['id'].startswith(f'cena-{n}-'):
                continue
            audios.append(faixa['audio'])
            marcas += [dict(m, inicio=m['inicio'] + duracao, fim=m['fim'] + duracao) for m in faixa['marcas']]
            duracao += faixa['duracao']
        cenas.append({'audios': audios, 'marcas': marcas, 'duracao': duracao})
    return cenas


def validar(roteiro, cenas):
    problemas = []
    if len(roteiro.get('cenas', [])) != len(cenas):
        return [f'"cenas" precisa ter {len(cenas)} entradas']
    for n, (cena, meta) in enumerate(zip(cenas, roteiro['cenas'])):
        ids = [m['id'] for m in cena['marcas']]
        if len(meta.get('pontos', [])) != 3 or any(len(p) > 55 for p in meta.get('pontos', [])):
            problemas.append(f'cena {n}: 3 pontos de até 55 caracteres')
        if not 0 < len(meta.get('chave', '')) <= 90:
            problemas.append(f'cena {n}: chave de até 90 caracteres')
        problemas += [f'cena {n}: fluxo cita {i} inexistente' for i in meta.get('fluxo', []) if i not in ids]
        for ident in ids:
            if ident.endswith('-titulo'):
                continue
            cartoes = roteiro.get(ident)
            if not cartoes or len(cartoes) > 4:
                problemas.append(f'{ident}: de 1 a 4 cartões')
                continue
            for rotulo, corpo, classe in cartoes:
                if classe not in ('', 'bom', 'ruim') or len(rotulo) > 46:
                    problemas.append(f'{ident}: classe ou rótulo inválido ({rotulo})')
                if corpo.startswith('<pre>'):
                    linhas = html.unescape(corpo[5:-6]).split('\n')
                    largura = {1: 80, 2: 46, 3: 31, 4: 46}[len(cartoes)]
                    altura = 4 if len(cartoes) == 4 else 11
                    visuais = sum(max(1, -(-len(l) // largura)) for l in linhas)  # o <pre> quebra linha longa
                    if visuais > altura:
                        problemas.append(f'{ident}: código grande demais ({visuais} linhas de {largura} colunas; máximo {altura})')
                elif len(re.sub(r'<[^>]+>', '', corpo)) > 120:
                    problemas.append(f'{ident}: texto de cartão acima de 120 caracteres')
    return problemas


def gerar(navegador, modulo, aula, roteiro, cenas):
    audio = ROOT / 'assets' / 'audio' / 'pt-BR' / modulo
    destino = ROOT / 'assets' / 'video' / aula['trilha']
    destino.mkdir(parents=True, exist_ok=True)
    feitos = []
    for n, (cena, faixa) in enumerate(zip(aula['cenas'], cenas)):
        saida = destino / f'{modulo}-cena-{n + 1}.mp4'
        somente = os.environ.get('VIDEOS_SOMENTE')
        if somente and saida.name not in somente.split(','):
            feitos.append({'arquivo': f'assets/video/{aula["trilha"]}/{saida.name}', 'audios': faixa['audios']})
            continue
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as temp:
            temp = Path(temp)
            lista = []
            ultima = faixa['marcas'][-1]
            limite = ultima['inicio'] + 0.6 * (ultima['fim'] - ultima['inicio'])
            for i, quadro in enumerate(quadros(faixa, roteiro)):
                fonte, png = temp / f'q{i:03}.html', temp / f'q{i:03}.png'
                final = quadro[0] == ultima['id'] and quadro[6] > limite
                fonte.write_text(pagina(f'Trilha {aula["trilha"].upper()}  \u00b7  {aula["titulo"]}', f'Cena {n + 1} de {len(aula["cenas"])}',
                                        cena['titulo'], roteiro['cenas'][n], quadro, faixa['duracao'], final), encoding='utf-8')
                fotografar(navegador, fonte, png, temp / f'p{i:03}')
                lista.append(f"file '{png.name}'\nduration {quadro[5]:.3f}")
            lista.append(f"file '{png.name}'")
            (temp / 'lista.txt').write_text('\n'.join(lista), encoding='utf-8')
            (temp / 'audio.txt').write_text('\n'.join(f"file '{(audio / a).as_posix()}'" for a in faixa['audios']), encoding='utf-8')
            subprocess.run([get_ffmpeg_exe(), '-y', '-loglevel', 'error',
                            '-f', 'concat', '-safe', '0', '-i', str(temp / 'lista.txt'),
                            '-f', 'concat', '-safe', '0', '-i', str(temp / 'audio.txt'),
                            '-vf', 'fps=10,format=yuv420p', '-c:v', 'libx264', '-tune', 'stillimage',
                            '-c:a', 'aac', '-b:a', '64k', '-t', f"{faixa['duracao']:.3f}",
                            '-movflags', '+faststart', str(saida)], check=True)
        feitos.append({'arquivo': f'assets/video/{aula["trilha"]}/{saida.name}', 'audios': faixa['audios']})
        print(saida.name, saida.stat().st_size, round(faixa['duracao']), flush=True)
    return feitos


def main():
    args = argparse.ArgumentParser()
    args.add_argument('--modulo', action='append', help='pode repetir; sem ele, todos os roteiros')
    args.add_argument('--validar', action='store_true', help='só confere os roteiros')
    args.add_argument('--sem-indice', action='store_true', help='grava só os MP4 (para rodar vários em paralelo)')
    args.add_argument('--so-indice', action='store_true', help='refaz js/config/videos.js a partir dos MP4 já gravados')
    opc = args.parse_args()
    pasta = Path(__file__).parent
    modulos = opc.modulo or sorted(p.stem[len('roteiro-'):] for p in pasta.glob('roteiro-*.json'))
    navegador = None if opc.validar or opc.so_indice else next(p for p in NAVEGADORES if Path(p).exists())
    indice = ROOT / 'js' / 'config' / 'videos.js'
    videos = {}
    if indice.exists():
        atual = re.search(r'var VIDEOS = (\{.*?\});\n', indice.read_text(encoding='utf-8'), re.S)
        videos = json.loads(atual[1]) if atual else {}
    for modulo in modulos:
        aula = carregar_aula(modulo)
        cenas = carregar_cenas(modulo, len(aula['cenas']))
        roteiro = json.loads((pasta / f'roteiro-{modulo}.json').read_text(encoding='utf-8'))
        problemas = validar(roteiro, cenas)
        if problemas:
            raise SystemExit(modulo + ':\n  ' + '\n  '.join(problemas))
        if opc.validar:
            print(modulo, 'roteiro ok')
            continue
        if opc.so_indice:
            videos[modulo] = [{'arquivo': f'assets/video/{aula["trilha"]}/{modulo}-cena-{n + 1}.mp4', 'audios': c['audios']}
                              for n, c in enumerate(cenas)]
            faltam = [v['arquivo'] for v in videos[modulo] if not (ROOT / v['arquivo']).exists()]
            if faltam:
                raise SystemExit('faltam vídeos: ' + ', '.join(faltam))
        else:
            videos[modulo] = gerar(navegador, modulo, aula, roteiro, cenas)
        if opc.sem_indice:
            continue
        indice.write_text(
            "// Gerado por tools/video/gerar-videos.py. Cada vídeo guarda os áudios de origem, para acusar vídeo desatualizado.\n"
            "(function (g) {\n  'use strict';\n  var VIDEOS = " + '{\n' + ',\n'.join(f'    {json.dumps(k)}: {json.dumps(v)}' for k, v in sorted(videos.items())) + '\n  }' + ";\n"
            "  if (typeof module === 'object' && module.exports) { module.exports = VIDEOS; }"
            " else { (g.CCARF = g.CCARF || {}).videos = VIDEOS; }\n"
            "})(typeof window !== 'undefined' ? window : globalThis);\n", encoding='utf-8')


if __name__ == '__main__':
    main()
