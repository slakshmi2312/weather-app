# Script to push weather app to GitHub
# Run this script from PowerShell in the project directory

Write-Host "Initializing Git repository..." -ForegroundColor Green

# Remove existing git lock files if any
if (Test-Path ".git\config.lock") {
    Remove-Item ".git\config.lock" -Force -ErrorAction SilentlyContinue
}

# Initialize git if not already initialized
if (-not (Test-Path ".git")) {
    git init
}

# Configure git user (update with your details if needed)
git config user.name "slakshmi2312" -ErrorAction SilentlyContinue
git config user.email "your-email@example.com" -ErrorAction SilentlyContinue

Write-Host "Adding all files..." -ForegroundColor Green
git add .

Write-Host "Creating initial commit..." -ForegroundColor Green
git commit -m "Initial commit: Weather app with all features"

Write-Host "Adding remote repository..." -ForegroundColor Green
git remote remove origin -ErrorAction SilentlyContinue
git remote add origin https://github.com/slakshmi2312/weather-app.git

Write-Host "Pushing to GitHub..." -ForegroundColor Green
git branch -M main
git push -u origin main

Write-Host "Done! Your code has been pushed to GitHub." -ForegroundColor Green
