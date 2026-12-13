# 라디오 제작 도구

- `sNN.txt`: 주차별 대본. `## 제목`은 장, `A:`는 하나, `B:`는 도윤. `**강조**`, `{표기|발음}` 사용.
- `python make_audio.py [주차...]`: 신경망 음성(edge-tts) mp3 + 장·시간표 json 생성 → `notes/audio/`.
  - 준비: `pip install edge-tts mutagen` (ffmpeg가 있으면 더 정확, 권장). 윈도우는 `make_audio.bat` 더블클릭.
  - 목소리: 하나 `ko-KR-SunHiNeural`, 도윤 `ko-KR-InJoonNeural` (파일 맨 위에서 변경)
- 주차 노트 페이지(`notes/weekNN.html`)의 오른쪽 라디오 창은 `notes/radio.js`가 `notes/audio/`의 파일을 읽어 만듭니다.
