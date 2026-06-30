@echo off
title EduPlat — Stopping Services
echo Stopping all EduPlat services...
taskkill /f /fi "WINDOWTITLE eq EduPlat*" >nul 2>&1
echo Done.
pause
