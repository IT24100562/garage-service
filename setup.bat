@echo off
echo ================================
echo Auto Garage Services Setup
echo MERN Stack + Bilingual Support
echo ================================
echo.

echo Step 1: Installing Backend Dependencies...
cd backend
call npm install
echo [32m✓ Backend dependencies installed[0m
echo.

echo Step 2: Installing Frontend Dependencies...
cd ..\frontend
call npm install
echo [32m✓ Frontend dependencies installed[0m
echo.

echo [32m================================[0m
echo [32mSetup Complete! 🎉[0m
echo [32m================================[0m
echo.
echo To start the application:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   npm run dev
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm run dev
echo.
echo OR use concurrently (from root):
echo   npm run dev
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo.
echo Language Support: English 🇬🇧 ^& Sinhala 🇱🇰

pause
