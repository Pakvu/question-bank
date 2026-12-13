"""라디오 대본(sNN.txt)을 신경망 음성 mp3로 만들어 notes/audio/ 에 저장합니다.

사용법 (PC에서 한 번 실행):
    pip install edge-tts mutagen
    python make_audio.py            # 6~14주차 전부
    python make_audio.py 10 11      # 일부 주차만

결과: ../../notes/audio/radioNN.mp3 + radioNN.json (줄별 시작 시간)
이 두 파일을 저장소에 올리면 라디오 페이지가 자동으로 녹음된 음성을 재생합니다.
ffmpeg가 설치돼 있으면 파일을 깨끗하게 다시 인코딩해 탐색이 더 정확해집니다(권장).
"""
import asyncio, json, os, shutil, subprocess, sys, tempfile
from mutagen.mp3 import MP3
from build import parse, spoken, say, TITLES

VOICE_A = 'ko-KR-SunHiNeural'   # 하나 (여성)
VOICE_B = 'ko-KR-InJoonNeural'  # 도윤 (남성)
RATE = '-3%'                    # 약간 차분하게. 빠르게 하려면 '+5%'
GAP = 0.25                      # 줄 사이 쉬는 시간(초). ffmpeg가 있을 때만 적용
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'notes', 'audio')


async def synth(text, voice, path):
    import edge_tts
    for n in range(4):
        try:
            await edge_tts.Communicate(text, voice, rate=RATE).save(path)
            if os.path.getsize(path) > 500:
                return
        except Exception as e:
            print('  재시도', n + 1, e)
            await asyncio.sleep(2 * (n + 1))
    raise RuntimeError('음성 생성 실패: ' + text[:30])


def concat_reencode(parts, out, tmp):
    """ffmpeg로 줄 사이에 무음을 넣어 이어 붙이고, 각 줄의 시작 시간을 돌려준다."""
    sil = os.path.join(tmp, 'sil.mp3')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono',
                    '-t', str(GAP), '-c:a', 'libmp3lame', '-b:a', '48k', sil], check=True)
    lst = os.path.join(tmp, 'list.txt')
    with open(lst, 'w') as f:
        for p in parts:
            f.write("file '%s'\nfile '%s'\n" % (p.replace("'", r"'\''"), sil.replace("'", r"'\''")))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst,
                    '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '48k', out], check=True)
    starts, t = [], 0.0
    for p in parts:
        starts.append(round(t, 3))
        t += MP3(p).info.length + GAP
    return starts


def concat_raw(parts, out):
    starts, t = [], 0.0
    with open(out, 'wb') as w:
        for p in parts:
            starts.append(round(t, 3))
            t += MP3(p).info.length
            w.write(open(p, 'rb').read())
    return starts


async def make(week):
    chs, lines = parse(os.path.join(HERE, f's{week:02d}.txt'))
    os.makedirs(OUT, exist_ok=True)
    out = os.path.join(OUT, f'radio{week}.mp3')
    with tempfile.TemporaryDirectory() as tmp:
        parts = []
        for i, (s, t, c) in enumerate(lines):
            p = os.path.join(tmp, f'{i:03d}.mp3')
            await synth(say(spoken(t)), VOICE_A if s == 'A' else VOICE_B, p)
            parts.append(p)
            print(f'\r{week}주차 {i + 1}/{len(lines)}', end='', flush=True)
        print()
        starts = concat_reencode(parts, out, tmp) if shutil.which('ffmpeg') else concat_raw(parts, out)
    total = MP3(out).info.length
    first = {}
    for i, (_s, _t, c) in enumerate(lines):
        first.setdefault(c, i)
    ch = [{'n': chs[c], 't': starts[first[c]]} for c in sorted(first)]
    json.dump({'t': starts, 'd': round(total, 2), 'ch': ch}, ensure_ascii=False, fp= open(os.path.join(OUT, f'radio{week}.json'), 'w'))
    print(f'  → {out} ({os.path.getsize(out) / 1e6:.1f}MB, {total / 60:.1f}분)')


if __name__ == '__main__':
    for w in [int(a) for a in sys.argv[1:]] or sorted(TITLES):
        asyncio.run(make(w))
