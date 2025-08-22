@echo off
echo Starting Registration Form Project...
echo.

echo Installing Backend Dependencies...
cd backend
call npm install
echo Backend dependencies installed!
echo.

echo Installing Frontend Dependencies...
cd ..\frontend
call npm install
echo Frontend dependencies installed!
echo.

echo Setup Complete!
echo.
echo To start the project:
echo 1. Start MongoDB (mongod command or MongoDB Compass)
echo 2. Open Terminal 1: cd backend && npm run dev
echo 3. Open Terminal 2: cd frontend && npm run dev
echo 4. Visit: http://localhost:3000
echo.
pause