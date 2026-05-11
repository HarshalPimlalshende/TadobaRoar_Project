@echo off
title TadobaRoar Server
color 0A

echo.
echo  ============================================
echo    🐯  TadobaRoar - Starting Server...
echo  ============================================
echo.

echo [1/2] Starting MongoDB...
net start MongoDB >nul 2>&1
if %errorlevel%==0 (
    echo  MongoDB started successfully.
) else (
    echo  MongoDB already running or not installed as service.
)

echo.
echo [2/2] Starting Node.js Server...
echo  Open browser: http://localhost:3000
echo  Admin Panel:  http://localhost:3000/admin.html
echo.
echo  Press Ctrl+C to stop the server.
echo  ============================================
echo.

cd /d %~dp0
node server.js

pause
