import React from 'react';

const QuizCard = ({ 
  question, 
  selectedAnswer, 
  onAnswerSelect, 
  onSubmitAnswer, 
  showResult, 
  onNextQuestion, 
  onPreviousQuestion,
  isLastQuestion, 
  isFirstQuestion,
  currentQuestionIndex,
  totalQuestions
}) => {
  if (!question) return null;

  return (
    <div className="quiz-card">
      <div className="question-header">
        <div className="question-counter">
          Question {currentQuestionIndex + 1} of {totalQuestions}
          {currentQuestionIndex === totalQuestions - 1 && (
            <span className="final-question-indicator"> - Final Question!</span>
          )}
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="question-section">
        <h2 className="question-text">{question.question}</h2>
        {question.image && (
          <img 
            src={question.image} 
            alt="Question illustration" 
            className="question-image"
          />
        )}
      </div>

      <div className="answers-section">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={`answer-option ${
              selectedAnswer === option ? 'selected' : ''
            } ${
              showResult 
                ? option === question.correctAnswer 
                  ? 'correct' 
                  : selectedAnswer === option 
                    ? 'incorrect' 
                    : ''
                : ''
            }`}
            onClick={() => !showResult && onAnswerSelect(option)}
            disabled={showResult}
          >
            <span className="option-letter">{String.fromCharCode(65 + index)}</span>
            <span className="option-text">{option}</span>
          </button>
        ))}
      </div>

      {showResult && (
        <div className="result-section">
          <div className={`result-message ${
            selectedAnswer === question.correctAnswer ? 'correct' : 'incorrect'
          }`}>
            {selectedAnswer === question.correctAnswer ? (
              <div className="correct-result">
                <span className="result-icon">✅</span>
                <span>Correct!</span>
              </div>
            ) : (
              <div className="incorrect-result">
                <span className="result-icon">❌</span>
                <span>Incorrect</span>
              </div>
            )}
          </div>
          
          {question.explanation && (
            <div className="explanation">
              <h4>Explanation:</h4>
              <p>{question.explanation}</p>
            </div>
          )}
          
          <div className="navigation-buttons">
            {!isFirstQuestion && (
              <button 
                className="nav-btn previous-btn"
                onClick={onPreviousQuestion}
              >
                ← Previous Question
              </button>
            )}
            
            <button 
              className={`nav-btn ${isLastQuestion ? 'done-btn' : 'next-btn'}`}
              onClick={onNextQuestion}
            >
              {isLastQuestion ? 'Done - View Score' : 'Next Question →'}
            </button>
          </div>
        </div>
      )}

      {!showResult && (
        <div className="action-section">
          <div className="question-navigation">
            {!isFirstQuestion && showResult && (
              <button 
                className="nav-btn previous-btn"
                onClick={onPreviousQuestion}
              >
                ← Previous
              </button>
            )}
            
            <button 
              className="submit-answer-btn"
              onClick={onSubmitAnswer}
              disabled={!selectedAnswer}
            >
              Submit Answer
            </button>
            
            <div className="nav-spacer"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizCard;