@echo off
setlocal
cd /d "%~dp0"
echo ==========================================
echo SymDiaThe Web - Quick Start
echo ==========================================
where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed.
  echo Install Node.js LTS, then run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo ERROR: npm install failed.
    pause
    exit /b 1
  )
)
echo.
echo Starting SymDiaThe Web...
echo Your browser will open at http://127.0.0.1:5173
echo.
call npm run dev
pause
