@echo off
rem Roda os testes com cobertura, sem instalar nada (Node.js 22 ou mais novo).
node "%~dp0tests\rodar.js"
exit /b %errorlevel%
