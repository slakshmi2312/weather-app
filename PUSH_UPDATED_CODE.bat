@echo off
echo ========================================
echo Push Updated Weather App to GitHub
echo ========================================
echo.
echo IMPORTANT: Pause OneDrive sync first!
echo Right-click OneDrive icon ^> Pause syncing ^> 2 hours
echo.
pause

echo.
echo Step 1: Removing lock files...
if exist ".git\config.lock" del /f /q ".git\config.lock" 2>nul
if exist ".git\index.lock" del /f /q ".git\index.lock" 2>nul

echo.
echo Step 2: Initializing Git repository...
if not exist ".git" (
    git init
    if errorlevel 1 (
        echo ERROR: Could not initialize git. Please close OneDrive and try again.
        pause
        exit /b 1
    )
)

echo.
echo Step 3: Configuring Git user...
git config user.name "slakshmi2312"
git config user.email "slakshmi2312@users.noreply.github.com"

echo.
echo Step 4: Adding all files...
git add .

echo.
echo Step 5: Creating commit...
git commit -m "Initial commit: Weather app with updated search functionality

Features:
- Current Weather with detailed information
- Historical Weather (2008-present)
- Marine Weather with tide data
- 7-Day Weather Forecast
- Unit Conversion (Metric/Imperial)
- Dark Mode
- Favorite Locations
- Geolocation support
- Single manual search bar (removed duplicate autocomplete)"

echo.
echo Step 6: Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/slakshmi2312/weather-app.git

echo.
echo Step 7: Setting main branch...
git branch -M main

echo.
echo Step 8: Pushing to GitHub...
echo You will be prompted for GitHub credentials.
echo Use your GitHub username and a Personal Access Token as password.
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo ERROR: Push failed. Common issues:
    echo 1. Authentication failed - Use Personal Access Token
    echo 2. OneDrive still syncing - Pause OneDrive completely
    echo 3. Network issue - Check internet connection
    echo.
    echo Get Personal Access Token: https://github.com/settings/tokens
    pause
    exit /b 1
) else (
    echo.
    echo ========================================
    echo SUCCESS! Your updated code has been pushed!
    echo ========================================
    echo.
    echo View your repository at:
    echo https://github.com/slakshmi2312/weather-app
    echo.
)

pause
