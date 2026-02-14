@echo off
echo Setting up Python Version of AI Content Assistant...

:: Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Python is not installed or not in PATH. Please install Python to use pip.
    pause
    exit /b
)

echo Installing dependencies with PIP...
pip install -r requirements.txt

echo Starting Streamlit App...
streamlit run streamlit_app.py
pause
