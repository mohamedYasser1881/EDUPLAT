@echo off
title EduPlat — API Key Setup
echo.
echo  ╔══════════════════════════════════════════╗
echo  ║        EduPlat — API Key Setup           ║
echo  ╚══════════════════════════════════════════╝
echo.
echo  You need at least one API key to run the AI features.
echo  Get keys from:
echo    OpenAI   → https://platform.openai.com/api-keys
echo    Anthropic → https://console.anthropic.com/settings/keys
echo.

set /p OPENAI_KEY="Paste your OpenAI API key (or press Enter to skip): "
set /p ANTHROPIC_KEY="Paste your Anthropic API key (or press Enter to skip): "

set ROOT=%~dp0
set ENV_FILE=%ROOT%.env

REM Write .env
(
echo # EduPlat AI Backend — Environment
echo OPENAI_API_KEY=%OPENAI_KEY%
echo ANTHROPIC_API_KEY=%ANTHROPIC_KEY%
echo ALLOW_NO_AUTH=true
echo PORT=8000
echo MODE=prod
echo CORS_ORIGINS=http://localhost:5173
echo BACKEND_URL=http://localhost:3000
echo DATA_DIR=./data
) > "%ENV_FILE%"

echo.
echo  ✅  .env saved to: %ENV_FILE%
echo  Now run START_ALL.bat to launch the project.
echo.
pause
