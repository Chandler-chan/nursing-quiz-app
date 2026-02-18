# Troubleshooting Guide

## Common Issues and Solutions

### 1. PowerShell Execution Policy Error
**Error**: "running scripts is disabled on this system"

**Solutions**:
- **Option A**: Use Command Prompt instead of PowerShell
  ```cmd
  cd quiz-app
  npm install
  npm run dev
  ```

- **Option B**: Change PowerShell execution policy temporarily
  ```powershell
  Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
  ```

### 2. Port Already in Use
**Error**: "Port 5173 is already in use"

**Solution**: Vite will automatically use the next available port, or you can specify a different port:
```cmd
npm run dev -- --port 3000
```

### 3. Node.js Version Issues
**Requirement**: Node.js version 14 or higher

**Check version**:
```cmd
node --version
```

**Update if needed**: Download from [nodejs.org](https://nodejs.org)

### 4. Dependencies Not Installed
**Error**: Module not found errors

**Solution**:
```cmd
cd quiz-app
npm install
```

### 5. Build Issues
**Error**: Build fails

**Solution**:
```cmd
npm run build
```

If build fails, check for:
- Syntax errors in components
- Missing imports
- Incorrect file paths

## Quick Start Commands

1. **Install dependencies**:
   ```cmd
   npm install
   ```

2. **Start development server**:
   ```cmd
   npm run dev
   ```

3. **Build for production**:
   ```cmd
   npm run build
   ```

4. **Preview production build**:
   ```cmd
   npm run preview
   ```

## App Features Working Correctly

✅ **Category Selection**: 8 medical categories with 15 questions each
✅ **Timer System**: 30 seconds per question with visual countdown
✅ **Navigation**: Previous/Next buttons, pause/resume functionality
✅ **Scoring**: Real-time scoring with detailed explanations
✅ **Responsive Design**: Works on desktop and mobile devices
✅ **Progress Tracking**: Visual progress bar and question counter

## If App Still Doesn't Work

1. **Clear browser cache** and refresh
2. **Check browser console** for JavaScript errors (F12 → Console)
3. **Verify all files are present** in the src directory
4. **Try a different browser** (Chrome, Firefox, Edge)
5. **Restart the development server**

## Contact Information

If you continue to experience issues, the app structure is complete and should work with:
- React 19.2.0
- Vite 7.2.4
- Modern browsers with JavaScript enabled