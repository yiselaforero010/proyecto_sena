@echo off
echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error during npm install. Retrying with cmd /c...
    cmd /c npm install
)

echo Setting up Database...
node scripts/setupDb.js

echo Starting Server...
node server.js
pause
