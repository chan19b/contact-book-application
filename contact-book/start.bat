@echo off
REM Contact Book - Quick Start Script for Windows

echo.
echo 🚀 Contact Book - Starting Development Environment
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js v16 or higher.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✓ Node.js version: %NODE_VERSION%
echo ✓ npm version: %NPM_VERSION%
echo.

REM Check if .env exists in server
if not exist "server\.env" (
    echo ⚠️  server\.env not found. Creating from example...
    copy server\.env.example server\.env
    echo 📝 Please edit server\.env with your MongoDB connection string
    echo.
)

REM Install dependencies if needed
if not exist "server\node_modules" (
    echo 📦 Installing server dependencies...
    cd server
    call npm install
    cd ..
    echo.
)

if not exist "client\node_modules" (
    echo 📦 Installing client dependencies...
    cd client
    call npm install
    cd ..
    echo.
)

REM Start servers
echo 🎯 Starting servers...
echo.
echo Backend will run on: http://localhost:3000
echo Frontend will run on: http://localhost:5173
echo.
echo Press Ctrl+C to stop both servers
echo.

REM Start backend in new window
start "Contact Book - Backend" cmd /k "cd server && npm run start:dev"

REM Wait a bit for backend to start
timeout /t 3 /nobreak

REM Start frontend in new window
start "Contact Book - Frontend" cmd /k "cd client && npm run dev"

echo.
echo ✓ Both servers started in separate windows
echo.
pause
