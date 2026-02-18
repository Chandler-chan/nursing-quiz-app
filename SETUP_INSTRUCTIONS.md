# Setup Instructions for Medical & Nursing Quiz App

## PowerShell Execution Policy Issue

If you encounter the error "running scripts is disabled on this system", you need to adjust your PowerShell execution policy.

### Option 1: Run in Command Prompt (Recommended)
1. Open Command Prompt (cmd) instead of PowerShell
2. Navigate to the quiz-app directory:
   ```cmd
   cd quiz-app
   ```
3. Install dependencies:
   ```cmd
   npm install
   ```
4. Start the development server:
   ```cmd
   npm run dev
   ```

### Option 2: Temporarily Change PowerShell Execution Policy
1. Open PowerShell as Administrator
2. Run this command to temporarily allow script execution:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Navigate to the quiz-app directory and run:
   ```powershell
   npm install
   npm run dev
   ```

### Option 3: Use npx directly
```cmd
npx vite
```

## After Setup
Once the development server is running, open your browser and go to:
```
http://localhost:5173
```

You should see the Medical & Nursing Quiz App with category selection and interactive quiz features.

## Features You'll See
- 8 different medical categories to choose from
- Timed questions (30 seconds each)
- Immediate feedback with explanations
- Comprehensive scoring and review system
- Responsive design for mobile and desktop

## Troubleshooting
- If port 5173 is busy, Vite will automatically use the next available port
- Make sure Node.js is installed (version 14 or higher)
- Check that all dependencies are installed with `npm install`