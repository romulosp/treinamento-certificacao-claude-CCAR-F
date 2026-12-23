"""Gera os MP3 em ordem de aula. Requer piper-tts e FFmpeg via imageio-ffmpeg."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import wave

from imageio_ffmpeg import get_ffmpeg_exe
from piper import PiperVoice

ROOT = Path(__file__).resolve().parents[2]


def digest(data):
    return hashlib.sha256(data).hexdigest()


def agrupar(blocos):
    grupo = []
    for bloco in blocos:
        chave = (bloco['secao'], bloco['cena'])
        isolado = bloco['tipo'] in ('pergunta', 'resposta', 'codigo')
        if grupo and (chave != (grupo[0]['secao'], grupo[0]['cena']) or isolado):
            yield grupo
            grupo = []
        if isolado:
            yield [bloco]
        else:
            grupo.append(bloco)
    if grupo:
        yield grupo


def gerar(aula, voz, assinatura):
    dest = ROOT / 'assets' / 'audio' / 'pt-BR' / aula['id']
    dest.mkdir(parents=True, exist_ok=True)
    faixas = []
    for grupo in agrupar(aula['blocos']):
        chave = digest(json.dumps([assinatura, grupo], ensure_ascii=False).encode())[:20]
        nome = chave + '.mp3'
        meta = dest / (chave + '.json')
        mp3 = dest / nome
        if meta.exists() and mp3.exists():
            faixas.append(json.loads(meta.read_text(encoding='utf8')))
            continue
        marcas = []
        frames = 0
        taxa = voz.config.sample_rate
        with tempfile.TemporaryDirectory() as temp:
            wav = Path(temp) / 'faixa.wav'
            with wave.open(str(wav), 'wb') as w:
                w.setparams((1, 2, taxa, 0, 'NONE', 'not compressed'))
                for bloco in grupo:
                    inicio = frames / taxa
                    for chunk in voz.synthesize(bloco['fala']):
                        pcm = chunk.audio_int16_bytes
                        w.writeframesraw(pcm)
                        frames += len(pcm) // 2
                    w.writeframesraw(bytes(2 * (taxa // 8)))
                    frames += taxa // 8
                    marcas.append(dict(id=bloco['id'], inicio=inicio, fim=frames / taxa,
                                       texto=bloco['texto']))
            subprocess.run([get_ffmpeg_exe(), '-hide_banner', '-loglevel', 'error',
                            '-y', '-i', str(wav), '-ac', '1', '-ar', '22050',
                            '-b:a', '64k', str(mp3)], check=True)
        faixa = dict(audio=nome, marcas=marcas, duracao=frames / taxa)
        meta.write_text(json.dumps(faixa, ensure_ascii=False), encoding='utf8')
        faixas.append(faixa)
    obj = json.dumps(dict(id=aula['id'], faixas=faixas), ensure_ascii=True, separators=(',', ':'))
    (dest / 'manifesto.js').write_text('window.CCARF.registrarAudio(' + obj + ');\n', encoding='utf8')
    print(aula['id'], len(faixas), flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--modelo', type=Path, required=True)
    parser.add_argument('--modulo')
    args = parser.parse_args()
    aulas = json.loads(subprocess.check_output(['node', str(Path(__file__).with_name('gerar-roteiros.js'))], encoding='utf8'))
    modelo = args.modelo
    assinatura = digest(modelo.read_bytes()) + digest(Path(str(modelo) + '.json').read_bytes()) + ':piper-1.9.2-mp3-v1'
    voz = PiperVoice.load(modelo)
    for aula in aulas:
        if args.modulo is None or aula['id'] == args.modulo:
            gerar(aula, voz, assinatura)


if __name__ == '__main__':
    main()
