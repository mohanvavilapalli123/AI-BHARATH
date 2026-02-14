# Running the AI Content Assistant

Due to environment restrictions preventing automated dependency installation, please follow these manual steps to run the application:

## Prerequisites
- Node.js installed (v18 or higher recommended)
- Terminal access to `c:\BHARATHBYTES`

## Quick Start (Windows)
1. Double-click `c:\BHARATHBYTES\setup.bat`.
2. Wait for dependencies to install (if needed) and server to start.
3. Access the application at `http://localhost:5173`.

## Manual Installation Steps
If the batch file fails:
1. Open a terminal (PowerShell or Command Prompt).
2. Navigate to the project directory:
   ```bash
   cd c:\BHARATHBYTES
   ```
3. Install dependencies manually:
   ```bash
   npm install
   ```
   *Note: If you see permission errors, try running the terminal as Administrator.*

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser to the URL shown.

## Troubleshooting
- If `npm install` fails, try clearing the cache:
  ```bash
  npm cache clean --force
  ```
- If issues persist, delete `node_modules` and `package-lock.json` and try again.
