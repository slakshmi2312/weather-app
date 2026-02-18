# GitHub Setup Instructions

Your weather app is ready to be pushed to GitHub! Follow these steps:

## ⚠️ Important: OneDrive Sync Issue

If you're getting lock file errors, OneDrive might be syncing the `.git` folder. Here's how to fix it:

### Option 1: Temporarily Pause OneDrive (Recommended)
1. Right-click OneDrive icon in system tray
2. Click "Pause syncing" → "2 hours"
3. Run the git commands below
4. Resume OneDrive after pushing

### Option 2: Exclude .git folder from OneDrive
1. Right-click OneDrive icon → Settings
2. Go to "Sync and backup" → "Advanced settings"
3. Add `.git` to excluded folders

## 🚀 Quick Setup (Choose One Method)

### Method 1: Use the Setup Script (Easiest)

1. Open PowerShell in the project folder:
   ```powershell
   cd "c:\Users\S lakshmi\OneDrive\Desktop\weather app"
   ```

2. Run the setup script:
   ```powershell
   .\setup-git.ps1
   ```

3. Push to GitHub:
   ```powershell
   git push -u origin main
   ```

### Method 2: Manual Git Commands

Run these commands one by one:

```powershell
# Navigate to project
cd "c:\Users\S lakshmi\OneDrive\Desktop\weather app"

# Remove lock files if they exist
Remove-Item ".git\config.lock" -Force -ErrorAction SilentlyContinue
Remove-Item ".git\index.lock" -Force -ErrorAction SilentlyContinue

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create commit
git commit -m "Initial commit: Weather app with all features"

# Add remote
git remote add origin https://github.com/slakshmi2312/weather-app.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## 🔐 Authentication

When you run `git push`, GitHub will ask for credentials:

### Option A: Personal Access Token (Recommended)
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Select scope: `repo` (full control)
4. Copy the token
5. When prompted:
   - Username: `slakshmi2312`
   - Password: Paste the token (not your GitHub password)

### Option B: GitHub CLI
```powershell
# Install GitHub CLI first, then:
gh auth login
git push -u origin main
```

### Option C: SSH Keys
```powershell
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to GitHub: Settings → SSH and GPG keys → New SSH key
# Then change remote URL:
git remote set-url origin git@github.com:slakshmi2312/weather-app.git
git push -u origin main
```

## ✅ Verify Your Push

After pushing, visit:
**https://github.com/slakshmi2312/weather-app**

You should see all your files including:
- ✅ All React components
- ✅ Services and contexts
- ✅ CSS files
- ✅ Configuration files
- ✅ README.md

## 📋 Project Checklist

Before pushing, verify these files exist:

- [x] `package.json` - Dependencies configured
- [x] `vite.config.js` - Build configuration
- [x] `index.html` - HTML template
- [x] `src/main.jsx` - Entry point
- [x] `src/App.jsx` - Main app component
- [x] `src/services/weatherApi.js` - API service
- [x] `src/contexts/AppContext.jsx` - Context provider
- [x] All component files in `src/components/`
- [x] All CSS files
- [x] `.gitignore` - Excludes node_modules
- [x] `README.md` - Documentation

## 🐛 Troubleshooting

### Error: "could not lock config file"
**Solution**: Close OneDrive sync temporarily, then retry

### Error: "Authentication failed"
**Solution**: Use Personal Access Token instead of password

### Error: "Permission denied"
**Solution**: 
- Check repository exists: https://github.com/slakshmi2312/weather-app
- Verify you have write access
- Try running PowerShell as Administrator

### Error: "Remote origin already exists"
**Solution**: 
```powershell
git remote remove origin
git remote add origin https://github.com/slakshmi2312/weather-app.git
```

## 📝 Next Steps After Pushing

1. **Enable GitHub Pages** (optional):
   - Go to repository Settings → Pages
   - Select source: `main` branch → `/ (root)`
   - Your app will be live at: `https://slakshmi2312.github.io/weather-app/`

2. **Add GitHub Actions** (optional):
   - Create `.github/workflows/deploy.yml` for CI/CD

3. **Add License** (optional):
   - Add LICENSE file (MIT recommended)

## 🎉 Success!

Once pushed, your weather app will be on GitHub and ready to share!

---

**Need help?** Check the error message and refer to the troubleshooting section above.
