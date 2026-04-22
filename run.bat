@echo off
echo =======================================================
echo          Starting MERN Grocery Manager
echo =======================================================

echo 1. Starting MongoDB...
if not exist "backend\data" mkdir "backend\data"
start "MongoDB" cmd /k "mongod --dbpath backend\data"

echo 2. Starting Node.js Backend...
start "Backend" cmd /k "cd backend && npm start"

echo 3. Starting React Frontend...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo All services have been launched in separate windows!
echo Please wait a few seconds for the frontend to open in your browser.
echo =======================================================
