
 @echo off
title TadobaRoar - Stop Server
color 0C

echo.
echo  ============================================
echo    🐯  TadobaRoar - Stopping Server...
echo  ============================================
echo.

echo [1/2] Stopping Node.js Server...
taskkill /F /IM node.exe >nul 2>&1
if %errorlevel%==0 (
    echo  Node.js stopped successfully.
) else (
    echo  Node.js was not running.
)

echo.
echo [2/2] Stopping MongoDB...
net stop MongoDB >nul 2>&1
if %errorlevel%==0 (
    echo  MongoDB stopped successfully.
) else (
    echo  MongoDB was not running.
)

echo.
echo  ============================================
echo    All services stopped. Bye! 👋
echo  ============================================
echo.
pause
