import React, { useState, useEffect } from 'react';
import QuizCard from './QuizCard';
import ScoreBoard from './ScoreBoard';
import CategorySelector from './CategorySelector';
import { medicalQuizData } from '../data/quizData';
import './NursingQuiz.css';

const NursingQuiz = () => {
  const [currentCategory, setCurrentCategory] = useState('anatomy');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showCategorySelector, setShowCategorySelector] = useState(true);

  const currentQuestions = medicalQuizData[currentCategory] || [];
  const currentQuestion = currentQuestions[currentQuestionIndex];

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (timerActive && timeLeft > 0 && !showResult) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive && !showResult) {
      handleTimeUp();
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft, showResult]);

  const handleTimeUp = () => {
    // Auto-submit when time runs out
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const newAnswer = {
      question: currentQuestion.question,
      selectedAnswer: selectedAnswer || 'No answer selected',
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect,
      explanation: currentQuestion.explanation
    };

    setUserAnswers(prev => [...prev, newAnswer]);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setShowResult(true);
    setTimerActive(false);
  };

  const startQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizCompleted(false);
    setUserAnswers([]);
    setTimeLeft(30);
    setTimerActive(true);
    setQuizStarted(true);
    setShowCategorySelector(false);
    setSelectedAnswer('');
    setShowResult(false);
  };

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const newAnswer = {
      question: currentQuestion.question,
      selectedAnswer,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect,
      explanation: currentQuestion.explanation
    };

    setUserAnswers(prev => [...prev, newAnswer]);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setShowResult(true);
    setTimerActive(false);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer('');
      setShowResult(false);
      setTimeLeft(30);
      setTimerActive(true);
    } else {
      setQuizCompleted(true);
      setTimerActive(false);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0 && showResult) {
      setCurrentQuestionIndex(prev => prev - 1);
      setSelectedAnswer('');
      setShowResult(false);
      setTimeLeft(30);
      setTimerActive(true);
      // Remove the last answer from userAnswers
      setUserAnswers(prev => prev.slice(0, -1));
      // Adjust score if the previous answer was correct
      const lastAnswer = userAnswers[userAnswers.length - 1];
      if (lastAnswer?.isCorrect) {
        setScore(prev => prev - 1);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer('');
    setShowResult(false);
    setQuizCompleted(false);
    setUserAnswers([]);
    setTimeLeft(30);
    setTimerActive(false);
    setQuizStarted(false);
    setShowCategorySelector(true);
  };

  const changeCategory = (category) => {
    if (!timerActive || quizCompleted) {
      setCurrentCategory(category);
      resetQuiz();
    }
  };

  const goBackToCategories = () => {
    setShowCategorySelector(true);
    setQuizStarted(false);
    setTimerActive(false);
    setQuizCompleted(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
    setSelectedAnswer('');
    setShowResult(false);
  };

  const pauseQuiz = () => {
    setTimerActive(false);
  };

  const resumeQuiz = () => {
    if (!showResult && !quizCompleted) {
      setTimerActive(true);
    }
  };

  if (currentQuestions.length === 0) {
    return (
      <div className="quiz-container">
        <header className="quiz-header">
          <div className="header-content">
            <img src="/Nursing.webp" alt="Nursing Quiz App Logo" className="app-logo" />
            <h1>Nursing Quiz App</h1>
          </div>
        </header>
        <CategorySelector 
          currentCategory={currentCategory}
          onCategoryChange={changeCategory}
        />
        <div className="error-message">
          <p>No questions available for this category.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <div className="header-content">
          <img src="/Nursing.webp" alt="Nursing Quiz App Logo" className="app-logo" />
          <h1>Nursing Quiz App</h1>
        </div>
        {quizStarted && !quizCompleted && (
          <div className="quiz-info">
            <span className="category-badge">{currentCategory.replace('-', ' ').toUpperCase()}</span>
            <span className="progress">
              Question {currentQuestionIndex + 1} of {currentQuestions.length}
            </span>
            {timerActive && (
              <span className={`timer ${timeLeft <= 10 ? 'timer-warning' : ''}`}>
                Time: {timeLeft}s
              </span>
            )}
          </div>
        )}
      </header>

      {/* Navigation Bar */}
      {(quizStarted || quizCompleted) && (
        <nav className="quiz-navigation">
          <button 
            className="nav-btn back-btn" 
            onClick={goBackToCategories}
            disabled={timerActive && !showResult}
          >
            ← Back to Categories
          </button>
          
          {quizStarted && !quizCompleted && (
            <div className="quiz-controls">
              {!timerActive && !showResult && (
                <button className="nav-btn resume-btn" onClick={resumeQuiz}>
                  Resume Quiz
                </button>
              )}
              {timerActive && (
                <button className="nav-btn pause-btn" onClick={pauseQuiz}>
                  Pause Quiz
                </button>
              )}
            </div>
          )}
        </nav>
      )}

      {/* Category Selection */}
      {showCategorySelector && !quizStarted && (
        <>
          <CategorySelector 
            currentCategory={currentCategory}
            onCategoryChange={changeCategory}
          />
          <div className="category-actions">
            <button 
              className="start-quiz-btn"
              onClick={() => setShowCategorySelector(false)}
              disabled={!currentCategory}
            >
              Start Quiz
            </button>
          </div>
        </>
      )}

      {/* Start Quiz Section */}
      {!quizStarted && !showCategorySelector && !quizCompleted && (
        <div className="start-section">
          <div className="category-info">
            <h2>Ready to start {currentCategory.replace('-', ' ').toUpperCase()} Quiz?</h2>
            <p>You'll have 30 seconds per question. Total questions: {currentQuestions.length}</p>
          </div>
          <div className="start-actions">
            <button className="start-btn" onClick={startQuiz}>
              Start Quiz
            </button>
            <button className="back-btn-alt" onClick={() => setShowCategorySelector(true)}>
              Choose Different Category
            </button>
          </div>
        </div>
      )}

      {/* Quiz Questions */}
      {quizStarted && !quizCompleted && (
        <QuizCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={handleAnswerSelect}
          onSubmitAnswer={handleSubmitAnswer}
          showResult={showResult}
          onNextQuestion={handleNextQuestion}
          onPreviousQuestion={handlePreviousQuestion}
          isLastQuestion={currentQuestionIndex === currentQuestions.length - 1}
          isFirstQuestion={currentQuestionIndex === 0}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={currentQuestions.length}
        />
      )}

      {/* Results */}
      {quizCompleted && (
        <ScoreBoard
          score={score}
          totalQuestions={currentQuestions.length}
          userAnswers={userAnswers}
          onRestart={resetQuiz}
          onNewCategory={goBackToCategories}
          category={currentCategory}
        />
      )}
    </div>
  );
};

export default NursingQuiz;