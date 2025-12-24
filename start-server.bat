@echo off
echo ========================================
echo    PIRLS Exam Platform Server
echo ========================================
echo.

REM Check if Python is available
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Python found! Starting server...
    echo.
    echo Server will start at: http://localhost:8000
    echo Open this URL in your browser
    echo Press Ctrl+C to stop the server
    echo.
    start http://localhost:8000
    python -m http.server 8000
) else (
    echo Python not found! Trying Node.js...
    node --version >nul 2>&1
    if %errorlevel% == 0 (
        echo Node.js found! Installing and starting server...
        npm install -g http-server
        echo.
        echo Server will start at: http://localhost:8080
        echo Open this URL in your browser
        echo Press Ctrl+C to stop the server
        echo.
        start http://localhost:8080
        http-server -p 8080
    ) else (
        echo.
        echo ❌ Neither Python nor Node.js found!
        echo.
        echo Please install one of the following:
        echo 1. Python 3.x from https://python.org
        echo 2. Node.js from https://nodejs.org
        echo.
        echo Alternative: Open index.html directly in your browser
        echo File location: %~dp0index.html
        echo.
        start "" "%~dp0index.html"
        echo Opening index.html in default browser...
    )
)

echo.
pause