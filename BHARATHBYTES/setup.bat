@echo off
echo Running Setup Script for AI Content Assistant...

if exist node_modules (
    echo node_modules found. Checking if dependencies are valid...
) else (
    echo Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo Failed to install dependencies. Please check permissions or run as Administrator.
        pause
        exit /b %errorlevel%
    )
)

echo Starting Development Server...
call npm run dev
pause
