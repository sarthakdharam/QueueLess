@echo off
setlocal
call npm.cmd --prefix "%~dp0Backend" run dev
exit /b %errorlevel%
