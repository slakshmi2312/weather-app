# Script to set up and push weather app to GitHub
# This script handles OneDrive sync conflicts and git initialization

Write-Host "=== Weather App - GitHub Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if .git folder exists
if (Test-Path ".git") {
    Write-Host "Git repository already exists. Cleaning up..." -ForegroundColor Yellow
    
    # Remove lock files
    if (Test-Path ".git\config.lock") {
        Remove-Item ".git\config.lock" -Force -ErrorAction SilentlyContinue
        Write-Host "Removed config.lock" -ForegroundColor Green
    }
    
    if (Test-Path ".git\index.lock") {
        Remove-Item ".git\index.lock" -Force -ErrorAction SilentlyContinue
        Write-Host "Removed index.lock" -ForegroundColor Green
    }
} else {
    Write-Host "Initializing Git repository..." -ForegroundColor Green
    git init
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Git repository initialized successfully!" -ForegroundColor Green
    } else {
        Write-Host "Error initializing git. Please close OneDrive and try again." -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "Adding all files..." -ForegroundColor Green
git add .

Write-Host "Creating initial commit..." -ForegroundColor Green
git commit -m "Initial commit: Weather app with all features

Features included:
- Current Weather with detailed information
- Historical Weather (2008-present)
- Marine Weather with tide data
- 7-Day Weather Forecast
- Unit Conversion (Metric/Imperial)
- Dark Mode
- Favorite Locations
- Geolocation support
- Location Autocomplete"

Write-Host ""
Write-Host "Configuring remote repository..." -ForegroundColor Green
git remote remove origin -ErrorAction SilentlyContinue
git remote add origin https://github.com/slakshmi2312/weather-app.git

Write-Host "Setting main branch..." -ForegroundColor Green
git branch -M main

Write-Host ""
Write-Host "Ready to push! Run the following command:" -ForegroundColor Yellow
Write-Host "git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "If you encounter authentication issues:" -ForegroundColor Yellow
Write-Host "1. Use GitHub Personal Access Token instead of password" -ForegroundColor White
Write-Host "2. Or set up SSH keys for easier authentication" -ForegroundColor White
Write-Host ""
