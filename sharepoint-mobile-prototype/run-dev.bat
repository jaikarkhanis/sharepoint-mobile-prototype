@echo off
echo Adding Node.js to PATH...
set PATH=C:\Program Files\nodejs;%PATH%

echo Navigating to project directory...
cd /d "c:\Users\jaikarkhanis\SPM Mock\sharepoint-mobile-prototype"

echo Installing dependencies...
call npm install

echo.
echo Starting development server...
echo Press Ctrl+C to stop the server
call npm run dev

pause
