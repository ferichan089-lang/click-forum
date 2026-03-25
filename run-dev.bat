@echo off
cd /d "%~dp0"
echo Instalando dependencias si hace falta...
call "%ProgramFiles%\nodejs\npm.cmd" install
echo.
echo Iniciando servidor en http://localhost:3000
echo Cierra esta ventana para detener el servidor.
echo.
call "%ProgramFiles%\nodejs\npm.cmd" run dev
pause
