@echo off
cd /d "%~dp0"
echo Installing dependencies...
call npm install
echo.
echo Dependencies installed successfully!
echo.
echo To start the development server, run: npm run dev
pause
