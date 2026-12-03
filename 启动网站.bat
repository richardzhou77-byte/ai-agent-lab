@echo off
rem AI Agent Lab - start local static server and open the site.
setlocal
cd /d "%~dp0"

set PORT=%~1
if "%PORT%"=="" set PORT=8848

where python >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Python not found in PATH.
  pause
  exit /b 1
)

echo Starting local server on port %PORT% ...
start "AI Agent Lab Server" /min cmd /c "python -m http.server %PORT% --bind 0.0.0.0"
timeout /t 2 >nul

if defined NOBROWSER goto done
start "" "http://127.0.0.1:%PORT%/"

:done
echo Site: http://127.0.0.1:%PORT%/
echo Keep the minimized "AI Agent Lab Server" window open while browsing.
exit /b 0
