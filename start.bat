@echo off
title FinanzApp - Iniciando
echo ===================================================
echo INICIANDO PROYECTO FINANZAPP
echo ===================================================
echo.

set "PROJECT_DIR=%~dp0"

echo [1] Verificando dependencias de Node.js...
if not exist "%PROJECT_DIR%frontend\node_modules" (
    echo Instalando dependencias, esto tomara un momento...
    cd /d "%PROJECT_DIR%frontend"
    call npm install
) else (
    echo Dependencias de Node.js encontradas.
)
echo.

echo [2] Iniciando Backend (Spring Boot - Puerto 8080)...
cd /d "%PROJECT_DIR%backend"
start "FinanzApp - Backend" cmd /k "echo Iniciando Backend Spring Boot... && mvn spring-boot:run"

echo.
echo Esperando a que el backend inicie (15 segundos)...
timeout /t 15 /nobreak >nul

echo.
echo [3] Iniciando Frontend (React/Vite - Puerto 5173)...
cd /d "%PROJECT_DIR%frontend"
start "FinanzApp - Frontend" cmd /k "echo Iniciando Frontend React... && npm run dev"

echo.
echo [4] Abriendo navegador...
timeout /t 3 /nobreak >nul
start http://localhost:5173

echo.
echo ===================================================
echo PROYECTO INICIADO CON EXITO
echo ===================================================
echo - Se abrieron dos ventanas nuevas para Backend y Frontend.
echo - No cierres esas ventanas mientras usas la aplicacion.
echo - Para detener todo de forma segura, ejecuta stop.bat
echo.
pause
