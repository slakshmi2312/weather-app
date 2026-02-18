# Instructions to Push to GitHub

Follow these steps to push your weather app to GitHub:

## Option 1: Using PowerShell Script (Easiest)

1. Open PowerShell in the project directory
2. Run the script:
```powershell
.\push-to-github.ps1
```

## Option 2: Manual Git Commands

Run these commands one by one in PowerShell:

```powershell
# Navigate to project directory
cd "c:\Users\S lakshmi\OneDrive\Desktop\weather app"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Weather app with all features"

# Add remote repository
git remote add origin https://github.com/slakshmi2312/weather-app.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## If you encounter authentication issues:

### For HTTPS (recommended):
1. GitHub will prompt for credentials
2. Use a Personal Access Token instead of password:
   - Go to GitHub Settings > Developer settings > Personal access tokens
   - Generate a new token with `repo` permissions
   - Use your username and the token as password

### For SSH:
1. Set up SSH keys on GitHub
2. Change remote URL:
```powershell
git remote set-url origin git@github.com:slakshmi2312/weather-app.git
```

## Troubleshooting

### If git lock file error occurs:
```powershell
# Remove lock file
Remove-Item ".git\config.lock" -Force -ErrorAction SilentlyContinue
# Then retry git commands
```

### If OneDrive sync conflicts:
- Close OneDrive temporarily
- Run git commands
- Reopen OneDrive

### If permission denied:
- Run PowerShell as Administrator
- Or check folder permissions

## Verify Push

After pushing, visit: https://github.com/slakshmi2312/weather-app
You should see all your files there!
