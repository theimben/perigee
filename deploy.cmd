@echo off
cd /d "%~dp0"
call npm install
call npx wrangler deploy
pause
