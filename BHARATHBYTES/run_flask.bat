@echo off
echo Setting up Flask App...

:: Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Python is not installed. Please install Python to continue.
    pause
    exit /b
)

echo Installing dependencies...
pip install -r requirements.txt

echo Starting Flask Server...
echo Open your browser to http://127.0.0.1:5000
python app.py
pause
