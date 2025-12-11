@echo off
REM Binance Clone Windows Setup

echo.
echo 🚀 Starting Binance Clone Setup...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js version: %NODE_VERSION%

echo.
echo 📦 Installing backend dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed

echo.
echo 📦 Installing frontend dependencies...
cd ..\frontend
call npm install
if errorlevel 1 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed

cd ..

REM Copy .env.example to .env if it doesn't exist
if not exist backend\.env (
    echo.
    echo 📝 Creating .env file from .env.example...
    copy backend\.env.example backend\.env
    echo ✅ Created backend\.env
    echo    ⚠️  Please update MONGODB_URI if using a different MongoDB instance
)

echo.
echo ✅ Setup complete!
echo.
echo 📋 Next steps:
echo    1. Make sure MongoDB is running or use Docker:
echo       docker-compose up -d
echo    2. Start the backend (in Command Prompt 1):
echo       cd backend ^& npm run dev
echo    3. Start the frontend (in Command Prompt 2):
echo       cd frontend ^& npm run dev
echo    4. Open http://localhost:3000 in your browser
echo.
pause
