# 🏥 Nursing Quiz App

<div align="center">
  <img src="public/Nursing.webp" alt="Nursing Quiz App Logo" width="200" height="200" style="border-radius: 50%; object-fit: cover;">
</div>

A comprehensive, interactive quiz application designed for medical students, nursing professionals, and healthcare enthusiasts to test and improve their knowledge across various medical specialties.

![Quiz App Demo](https://img.shields.io/badge/React-19.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-7.2.4-purple) ![Questions](https://img.shields.io/badge/Questions-200+-green) ![Categories](https://img.shields.io/badge/Categories-8-orange)

## 🌟 Features

### 📚 Comprehensive Question Database
- **200+ Professional Questions** across 8 medical specialties
- **Evidence-based Content** aligned with current medical standards
- **Detailed Explanations** for every answer to enhance learning
- **NCLEX & Board Exam Style** questions for realistic practice

### 🎯 Interactive Learning Experience
- **Timer-based Questions** (30 seconds per question)
- **Real-time Scoring** with immediate feedback
- **Progress Tracking** with visual indicators
- **Comprehensive Review** of all answers with explanations

### 🧭 Intuitive Navigation
- **Start Button** - Begin your quiz journey
- **Next Button** - Progress through questions smoothly  
- **Done Button** - Complete quiz and view results
- **View Score Button** - Access detailed performance analysis

### 📱 Modern User Interface
- **Responsive Design** - Works perfectly on desktop and mobile
- **Professional Styling** with smooth animations
- **Accessibility Compliant** interface
- **Dark/Light Theme** support

## 🏥 Medical Categories

| Category | Icon | Questions | Focus Area |
|----------|------|-----------|------------|
| **Anatomy & Physiology** | 🫀 | 25 | Human body systems and functions |
| **Pharmacology** | 💊 | 25 | Drug interactions, dosages, effects |
| **Nursing Fundamentals** | 🩺 | 25 | Basic nursing principles and practices |
| **Medical-Surgical** | 🏥 | 25 | Surgical procedures and medical conditions |
| **Pediatrics** | 👶 | 25 | Child healthcare and development |
| **Mental Health** | 🧠 | 25 | Psychiatric nursing and mental health care |
| **Emergency Care** | 🚑 | 25 | Critical care and emergency procedures |
| **Infection Control** | 🦠 | 25 | Prevention and control of infections |

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Chandler-chan/nusring-quiz-app.git
   cd nusring-quiz-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## 🎮 How to Use

1. **Select Category** - Choose from 8 medical specialties
2. **Start Quiz** - Click the prominent "Start Quiz" button
3. **Answer Questions** - Select your answer within 30 seconds
4. **Navigate** - Use "Next" buttons to progress through questions
5. **Complete** - Click "Done - View Score" on the final question
6. **Review** - Analyze your performance and review explanations
7. **Retake** - Practice again or try a different category

## 📊 Scoring System

| Grade | Percentage | Message |
|-------|------------|---------|
| **A** | 90-100% | Excellent! |
| **B** | 80-89% | Good Job! |
| **C** | 70-79% | Fair |
| **D** | 60-69% | Needs Improvement |
| **F** | <60% | Study More |

## 🛠️ Technical Stack

- **Frontend**: React 19.2.0 with Hooks
- **Build Tool**: Vite 7.2.4
- **Styling**: CSS3 with custom animations
- **State Management**: React useState and useEffect
- **Responsive**: Mobile-first design approach

## 📁 Project Structure

```
src/
├── components/
│   ├── CategorySelector.jsx    # Category selection interface
│   ├── NursingQuiz.jsx        # Main quiz component
│   ├── QuizCard.jsx           # Individual question display
│   ├── ScoreBoard.jsx         # Results and review
│   └── NursingQuiz.css        # Comprehensive styling
├── data/
│   └── quizData.js            # 120+ question database
├── App.jsx                    # Root component
└── main.jsx                   # Application entry point
```

## 🎯 Educational Value

Perfect for:
- **Medical Students** preparing for board exams
- **Nursing Students** studying for NCLEX
- **Healthcare Professionals** maintaining continuing education
- **Anyone** interested in medical knowledge

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Add Questions** - Expand existing categories
2. **New Categories** - Add specialized medical fields
3. **UI Improvements** - Enhance user experience
4. **Features** - Add study modes, flashcards, etc.

### Contributing Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Medical content reviewed for accuracy
- Questions based on current healthcare standards
- UI/UX inspired by modern educational platforms
- Built with accessibility and usability in mind

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting Guide](TROUBLESHOOTING.md)
2. Review [Setup Instructions](SETUP_INSTRUCTIONS.md)
3. Open an issue on GitHub
4. Contact the maintainer

---

**⭐ Star this repository if you find it helpful!**

Made with ❤️ for the medical and nursing community