@echo off
title FinanzApp - Deteniendo
echo ===================================================
echo DETENIENDO PROYECTO FINANZAPP
echo ===================================================
echo.

echo [1] Buscando y deteniendo Backend (Puerto 8080)...
set backend_found=0
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8080" ^| findstr "LISTENING" 2^>nul') do (
    echo - Matando proceso Backend PID: %%a
    taskkill /PID %%a /F >nul 2>&1
    set backend_found=1
)
if %backend_found%==0 echo - No se encontro ningun servicio en el puerto 8080.
echo.

echo [2] Buscando y deteniendo Frontend (Puerto 5173)...
set frontend_found=0
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5173" ^| findstr "LISTENING" 2^>nul') do (
    echo - Matando proceso Frontend PID: %%a
    taskkill /PID %%a /F >nul 2>&1
    set frontend_found=1
)
if %frontend_found%==0 echo - No se encontro ningun servicio en el puerto 5173.
echo.

echo [3] Cerrando ventanas de consola del proyecto...
taskkill /FI "WINDOWTITLE eq FinanzApp - Backend*" /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq FinanzApp - Frontend*" /F >nul 2>&1
echo - Ventanas cerradas.

echo.
echo ===================================================
echo PROYECTO DETENIDO CORRECTAMENTE
echo ===================================================
echo Todos los servicios han sido liberados.
echo.
pause
