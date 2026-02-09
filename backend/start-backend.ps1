# Start the backend server from the project backend folder
# Usage: Right-click -> "Run with PowerShell" or run from PowerShell:
# ./start-backend.ps1

Set-Location -Path $PSScriptRoot
npm install
npm start
