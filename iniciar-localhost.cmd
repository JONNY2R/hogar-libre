@echo off
cd /d "%~dp0"

set NODE_EXE=C:\Users\juane\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe
set NEXT_BIN=%CD%\node_modules\next\dist\bin\next

if not exist "%NODE_EXE%" (
  echo No encontre Node en la ruta empaquetada de Codex.
  echo Instala Node.js y ejecuta: npm.cmd run dev
  pause
  exit /b 1
)

if not exist "%NEXT_BIN%" (
  echo No encontre Next.js en node_modules.
  echo Ejecuta primero: npm.cmd install
  pause
  exit /b 1
)

echo Iniciando Hogar Libre en http://localhost:3000
"%NODE_EXE%" "%NEXT_BIN%" dev --webpack
