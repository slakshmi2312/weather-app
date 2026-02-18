@echo off
echo ========================================
echo Clean Git Lock Files and Push to GitHub
echo ========================================
echo.

echo Step 1: Removing all git lock files...
if exist ".git\config.lock" (
    echo Removing config.lock...
    del /f /q ".git\config.lock" 2>nul
)
if exist ".git\index.lock" (
    echo Removing index.lock...
    del /f /q ".git\index.lock" 2>nul
)
if exist ".git\HEAD.lock" (
    echo Removing HEAD.lock...
    del /f /q ".git\HEAD.lock" 2>nul
)
if exist ".git\refs\heads\main.lock" (
    echo Removing main.lock...
    del /f /q ".git\refs\heads\main.lock" 2>nul
)

echo.
echo Step 2: Checking if .git folder exists...
if exist ".git" (
    echo .git folder exists, proceeding...
) else (
    echo Initializing git repository...
    git init
    if errorlevel 1 (
        echo ERROR: Could not initialize git.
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
git commit -m "Initial commit: Weather app with updated search functionality - removed duplicate search bar"

if errorlevel 1 (
    echo ERROR: Commit failed. Trying to remove lock files again...
    timeout /t 2 /nobreak >nul
    del /f /q ".git\index.lock" 2>nul
    git add .
    git commit -m "Initial commit: Weather app with updated search functionality - removed duplicate search bar"
)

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
echo Username: slakshmi2312
echo Password: Use Personal Access Token (get from https://github.com/settings/tokens)
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo ERROR: Push failed.
    echo.
    echo Troubleshooting:
    echo 1. Make sure OneDrive is completely paused
    echo 2. Use Personal Access Token, not password
    echo 3. Check internet connection
    echo.
    echo Get Personal Access Token: https://github.com/settings/tokens
    pause
    exit /b 1
) else (
    echo.
    echo ========================================
    echo SUCCESS! Code pushed to GitHub!
    echo ========================================
    echo.
    echo View at: https://github.com/slakshmi2312/weather-app
    echo.
)

pause
