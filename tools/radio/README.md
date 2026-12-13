# 라디오 제작 도구

- `sNN.txt`: 주차별 대본. `## 제목`은 장, `A:`는 하나, `B:`는 도윤. `**강조**`, `{표기|발음}` 사용.
- `python build.py [주차...]`: 대본으로 `notes/radioN.html` 생성.
- `python make_audio.py [주차...]`: 신경망 음성(edge-tts) mp3 생성 → `notes/audio/`.
  - 준비: `pip install edge-tts mutagen` (ffmpeg가 있으면 더 정확, 권장)
  - 목소리: 하나 `ko-KR-SunHiNeural`, 도윤 `ko-KR-InJoonNeural` (파일 맨 위에서 변경)
- 생성된 mp3·json을 저장소에 올리면 페이지가 자동으로 녹음 음성을 재생합니다.
