@echo off
title PIRLS Exam Platform
cls
echo.
echo  ========================================
echo     PIRLS Exam Platform Launcher
echo  ========================================
echo.
echo  Starting the platform...
echo.

timeout /t 2 /nobreak >nul

start "" "%~dp0start.html"

echo  Platform opened in your browser!
echo.
echo  If nothing happened, manually open:
echo  start.html or index.html
echo.
timeout /t 3 /nobreak >nul
exit