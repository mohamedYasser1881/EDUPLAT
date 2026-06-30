@echo off
title EduPlat — Starting All Services
color 0A
echo.
echo  ╔══════════════════════════════════════════╗
echo  ║        EduPlat — Starting Services       ║
echo  ╚══════════════════════════════════════════╝
echo.

REM ── Check Python ──
python --version >nul 2>&1
if errorlevel 1 (
  echo  [ERROR] Python not found. Install Python 3.11+ from python.org
  pause & exit /b 1
)

REM ── Check Node ──
node --version >nul 2>&1
if errorlevel 1 (
  echo  [ERROR] Node.js not found. Install Node 20+ from nodejs.org
  pause & exit /b 1
)

REM ── Get script directory ──
set ROOT=%~dp0

echo  [1/3] Installing Python dependencies...
cd /d "%ROOT%"
pip install -r requirements.txt -q
if errorlevel 1 ( echo  [ERROR] pip install failed & pause & exit /b 1 )

echo  [2/3] Installing platform backend dependencies...
cd /d "%ROOT%platform_backend"
echo  (path: %CD%)
call npm install
if errorlevel 1 ( echo  [ERROR] npm install failed in platform_backend & pause & exit /b 1 )

echo  [3/3] Installing frontend dependencies...
cd /d "%ROOT%new ui"
echo  (path: %CD%)
call npm install
if errorlevel 1 ( echo  [ERROR] npm install failed in new ui & pause & exit /b 1 )

echo.
echo  All dependencies installed. Starting services...
echo.

REM ── Start FastAPI (AI backend) in new window ──
start "EduPlat — AI Backend :8000" cmd /k "cd /d "%ROOT%" && python -m uvicorn api_server:app --host 0.0.0.0 --port 8000 --reload"

REM ── Give it 2 seconds ──
timeout /t 2 /nobreak >nul

REM ── Start Express (platform backend) ──
start "EduPlat — Platform Backend :3000" cmd /k "cd /d "%ROOT%platform_backend" && npm run dev"

timeout /t 2 /nobreak >nul

REM ── Start React frontend ──
start "EduPlat — Frontend :5173" cmd /k "cd /d "%ROOT%new ui" && npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo  ╔══════════════════════════════════════════╗
echo  ║   All services started!                  ║
echo  ║                                          ║
echo  ║   Frontend  →  http://localhost:5173     ║
echo  ║   AI Agent  →  http://localhost:8000     ║
echo  ║   Platform  →  http://localhost:3000     ║
echo  ║                                          ║
echo  ║   Demo login:                            ║
echo  ║   Email:    demo@eduplat.io              ║
echo  ║   Password: demo1234                     ║
echo  ╚══════════════════════════════════════════╝
echo.
echo  Opening browser in 3 seconds...
timeout /t 3