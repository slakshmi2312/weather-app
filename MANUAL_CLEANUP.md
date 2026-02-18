# Manual Cleanup and Push Instructions

There are git lock files preventing operations. Follow these steps:

## Step 1: Remove Lock Files Manually

Open **PowerShell as Administrator** and run:

```powershell
cd "c:\Users\S lakshmi\OneDrive\Desktop\weather app"

# Remove all lock files
Remove-Item ".git\config.lock" -Force -ErrorAction SilentlyContinue
Remove-Item ".git\index.lock" -Force -ErrorAction SilentlyContinue
Remove-Item ".git\HEAD.lock" -Force -ErrorAction SilentlyContinue
Remove-Item ".git\refs\heads\main.lock" -Force -ErrorAction SilentlyContinue

# If .git folder has issues, you might need to remove it and start fresh
# (Only do this if nothing else works)
# Remove-Item ".git" -Recurse -Force -ErrorAction SilentlyContinue
```

## Step 2: Initialize Git (if needed)

```powershell
# Check if .git exists
if (-not (Test-Path ".git")) {
    git init
}
```

## Step 3: Configure Git

```powershell
git config user.name "slakshmi2312"
git config user.email "slakshmi2312@users.noreply.github.com"
```

## Step 4: Add and Commit

```powershell
git add .
git commit -m "Initial commit: Weather app with updated search functionality"
```

## Step 5: Add Remote and Push

```powershell
git remote remove origin 2>$null
git remote add origin https://github.com/slakshmi2312/weather-app.git
git branch -M main
git push -u origin main
```

## Alternative: Use the Batch File

1. **Run PowerShell as Administrator**
2. Navigate to project folder
3. Run: `.\CLEAN_AND_PUSH.bat`

## If Lock Files Won't Delete

1. **Close all programs** that might be using git (VS Code, GitHub Desktop, etc.)
2. **Restart your computer** (this will release all file locks)
3. **After restart**, run `CLEAN_AND_PUSH.bat`

## Authentication

When prompted for credentials:
- **Username**: `slakshmi2312`
- **Password**: Use Personal Access Token from https://github.com/settings/tokens

---

**The batch file `CLEAN_AND_PUSH.bat` will handle most of this automatically!**
