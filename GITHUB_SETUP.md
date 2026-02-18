# GitHub Setup Instructions

## Step 1: Install Git

### Option A: Download Git for Windows
1. Go to https://git-scm.com/download/win
2. Download and install Git for Windows
3. During installation, choose "Git from the command line and also from 3rd-party software"
4. Restart your command prompt/PowerShell after installation

### Option B: Install via Package Manager (if you have one)
```powershell
# If you have Chocolatey
choco install git

# If you have Winget
winget install Git.Git
```

## Step 2: Configure Git (First Time Setup)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 3: Initialize and Push to GitHub

### Navigate to your project directory
```bash
cd "C:\quiz app\quiz-app"
```

### Initialize Git repository
```bash
git init
```

### Add all files
```bash
git add .
```

### Create initial commit
```bash
git commit -m "Initial commit: Nursing Quiz App with 200+ questions"
```

### Add your GitHub repository as remote
```bash
git remote add origin https://github.com/Chandler-chan/nusring-quiz-app.git
```

### Push to GitHub
```bash
git push -u origin main
```

## Alternative: Manual Upload via GitHub Web Interface

If you prefer not to use Git command line:

1. Go to https://github.com/Chandler-chan/nusring-quiz-app
2. Click "uploading an existing file" or "Add file" → "Upload files"
3. Drag and drop your entire quiz-app folder contents
4. Add commit message: "Nursing Quiz App with 200+ questions"
5. Click "Commit changes"

## Project Structure Being Uploaded

```
quiz-app/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── CategorySelector.jsx
│   │   ├── NursingQuiz.jsx
│   │   ├── NursingQuiz.css
│   │   ├── QuizCard.jsx
│   │   └── ScoreBoard.jsx
│   ├── data/
│   │   └── quizData.js (120+ questions)
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── README.md
├── SETUP_INSTRUCTIONS.md
├── TROUBLESHOOTING.md
└── .gitignore
```

## Features to Highlight in Your Repository

✅ **200+ Medical Questions** across 8 categories
✅ **Interactive Timer System** (30 seconds per question)
✅ **Comprehensive Navigation** (Start, Next, Done, View Score buttons)
✅ **Real-time Scoring** with detailed explanations
✅ **Responsive Design** for mobile and desktop
✅ **Professional UI** with smooth animations
✅ **Multiple Categories**: Anatomy, Pharmacology, Nursing Fundamentals, etc.

## Recommended Commit Message
```
Initial commit: Nursing Quiz App

- 200+ professionally crafted medical and nursing questions
- 8 specialized categories (Anatomy, Pharmacology, etc.)
- Interactive timer system with 30-second countdown
- Comprehensive navigation with Start, Next, Done, View Score buttons
- Real-time scoring with detailed explanations
- Responsive design for all devices
- Built with React 19 and Vite
```

## After Pushing to GitHub

1. **Enable GitHub Pages** (if you want to deploy):
   - Go to repository Settings → Pages
   - Select "GitHub Actions" as source
   - Your app will be available at: https://chandler-chan.github.io/nusring-quiz-app/

2. **Add Repository Description**:
   "Interactive medical and nursing quiz application with 200+ questions across 8 specialized categories. Features timer-based questions, real-time scoring, and comprehensive explanations."

3. **Add Topics/Tags**:
   - medical-education
   - nursing-quiz
   - react
   - vite
   - healthcare
   - quiz-app
   - medical-training