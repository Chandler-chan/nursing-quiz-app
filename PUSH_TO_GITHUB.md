# Push Nursing Quiz App to GitHub

## Quick Guide to Push Your App to GitHub

### Step 1: Install Git (if not already installed)

**Download Git for Windows:**
- Go to: https://git-scm.com/download/win
- Download and install
- Restart your terminal after installation

### Step 2: Open Command Prompt (NOT PowerShell)

1. Press `Win + R`
2. Type `cmd` and press Enter
3. Navigate to your project:
   ```cmd
   cd "C:\quiz app\quiz-app"
   ```

### Step 3: Initialize Git and Push

Run these commands one by one:

```cmd
git init
```

```cmd
git add .
```

```cmd
git commit -m "Initial commit: Nursing Quiz App with 200+ questions, pink theme, and nursing logo"
```

```cmd
git branch -M main
```

```cmd
git remote add origin https://github.com/Chandler-chan/nusring-quiz-app.git
```

```cmd
git push -u origin main
```

### Step 4: Enter GitHub Credentials

When prompted:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your GitHub password)

**To create a Personal Access Token:**
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "Nursing Quiz App"
4. Select scopes: Check "repo" (full control of private repositories)
5. Click "Generate token"
6. Copy the token and use it as your password

---

## Alternative: Upload via GitHub Web Interface

If you prefer not to use Git command line:

### Method 1: GitHub Desktop (Easiest)
1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in with your GitHub account
3. Click "Add" → "Add Existing Repository"
4. Browse to: `C:\quiz app\quiz-app`
5. Click "Publish repository"
6. Uncheck "Keep this code private" if you want it public
7. Click "Publish Repository"

### Method 2: Web Upload
1. Go to: https://github.com/Chandler-chan/nusring-quiz-app
2. Click "uploading an existing file" or "Add file" → "Upload files"
3. Drag and drop ALL files from `C:\quiz app\quiz-app` folder
4. Add commit message: "Initial commit: Nursing Quiz App"
5. Click "Commit changes"

**Note:** This method may have file size limits and won't upload node_modules (which is good).

---

## What's Being Pushed

### 🎯 Your Complete Nursing Quiz App

**📚 Features:**
- 200+ medical and nursing questions across 8 categories
- Beautiful pink and white theme
- Nursing.webp logo integration
- Timer-based questions (30 seconds each)
- Comprehensive scoring and review system
- Responsive design for all devices

**📁 Project Structure:**
```
quiz-app/
├── public/
│   ├── Nursing.webp (your logo)
│   ├── logo.svg
│   ├── logo-large.svg
│   ├── favicon.svg
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── CategorySelector.jsx
│   │   ├── NursingQuiz.jsx
│   │   ├── NursingQuiz.css
│   │   ├── QuizCard.jsx
│   │   └── ScoreBoard.jsx
│   ├── data/
│   │   └── quizData.js (200+ questions)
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
├── .gitignore
└── Documentation files
```

**🎨 Theme:**
- Pink gradient background (#ff6b9d → #ec407a)
- White text and UI elements
- Professional nursing logo
- Smooth animations and transitions

**📊 Content:**
- Anatomy & Physiology: 25 questions
- Pharmacology: 25 questions
- Nursing Fundamentals: 25 questions
- Medical-Surgical: 25 questions
- Pediatrics: 25 questions
- Mental Health: 25 questions
- Emergency Care: 25 questions
- Infection Control: 25 questions

---

## After Pushing to GitHub

### Enable GitHub Pages (Optional - for live demo)

1. Go to your repository: https://github.com/Chandler-chan/nusring-quiz-app
2. Click "Settings" tab
3. Click "Pages" in the left sidebar
4. Under "Source", select "GitHub Actions"
5. Your app will be live at: `https://chandler-chan.github.io/nusring-quiz-app/`

### Add Repository Description

1. Go to your repository
2. Click the gear icon ⚙️ next to "About"
3. Add description: "Interactive nursing quiz application with 200+ questions across 8 specialized categories. Features timer-based questions, real-time scoring, and comprehensive explanations."
4. Add topics: `nursing`, `quiz-app`, `react`, `vite`, `medical-education`, `healthcare`, `nursing-education`
5. Click "Save changes"

---

## Troubleshooting

### Error: "Git is not recognized"
- Git is not installed. Follow Step 1 above.

### Error: "Permission denied"
- You need a Personal Access Token (see Step 4 above)
- Don't use your GitHub password, use the token

### Error: "Repository not found"
- Make sure the repository exists on GitHub
- Check the URL: https://github.com/Chandler-chan/nusring-quiz-app

### Error: "Failed to push"
- The repository might not be empty
- Try: `git pull origin main --allow-unrelated-histories`
- Then: `git push -u origin main`

---

## Commit Message Template

```
Initial commit: Nursing Quiz App

✨ Features:
- 200+ professionally crafted nursing and medical questions
- 8 specialized categories (Anatomy, Pharmacology, etc.)
- Beautiful pink and white theme
- Interactive timer system with 30-second countdown
- Comprehensive navigation (Start, Next, Done, View Score)
- Real-time scoring with detailed explanations
- Responsive design for all devices
- Nursing.webp logo integration
- Built with React 19 and Vite

🎨 Design:
- Pink gradient theme (#ff6b9d → #ec407a)
- Professional nursing logo
- Smooth animations and transitions
- Mobile-friendly interface

📚 Educational Value:
- NCLEX-style questions
- Detailed explanations for each answer
- Multiple quiz attempts for practice
- Progress tracking and review system
```

---

## Need Help?

If you encounter any issues:
1. Check the TROUBLESHOOTING.md file
2. Review GITHUB_SETUP.md for detailed instructions
3. Make sure Git is installed and configured
4. Verify your GitHub credentials

**Your app is ready to be shared with the world! 🚀**
