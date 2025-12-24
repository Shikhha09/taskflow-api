# TaskFlow API - Start Script
# This script refreshes PATH and starts the API server

# Refresh PATH environment variable
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Write-Host "Starting TaskFlow API..." -ForegroundColor Green
Write-Host ""

# Check if npm is available
try {
    $npmVersion = npm --version
    Write-Host "npm version: $npmVersion" -ForegroundColor Cyan
    
    # Check if node_modules exists
    if (-not (Test-Path "node_modules")) {
        Write-Host "Installing dependencies..." -ForegroundColor Yellow
        npm install
        Write-Host ""
    }
    
    Write-Host "Starting server..." -ForegroundColor Cyan
    Write-Host ""
    npm start
} catch {
    Write-Host "Error: npm not found. Please ensure Node.js is installed." -ForegroundColor Red
    Write-Host "Download Node.js from: https://nodejs.org/" -ForegroundColor Yellow
    pause
}

