@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo [1/3] Installing packages (edge-tts, mutagen)...
python -m pip install --quiet edge-tts mutagen
if errorlevel 1 (echo Python or pip not found. Install Python from python.org and check "Add to PATH". & pause & exit /b 1)
echo [2/3] Making mp3 for weeks 6-14. This takes a few minutes. Internet is required.
python make_audio.py %*
if errorlevel 1 (echo Failed. Please send the error message above. & pause & exit /b 1)
echo [3/3] Done. Upload the folder notes\audio to GitHub.
pause
