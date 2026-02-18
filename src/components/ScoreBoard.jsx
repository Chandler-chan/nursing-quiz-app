import React from 'react';

const ScoreBoard = ({ score, totalQuestions, userAnswers, onRestart, onNewCategory, category }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A', message: 'Excellent!', color: '#4CAF50' };
    if (percentage >= 80) return { grade: 'B', message: 'Good Job!', color: '#2196F3' };
    if (percentage >= 70) return { grade: 'C', message: 'Fair', color: '#FF9800' };
    if (percentage >= 60) return { grade: 'D', message: 'Needs Improvement', color: '#FF5722' };
    return { grade: 'F', message: 'Study More', color: '#F44336' };
  };

  const gradeInfo = getGrade(percentage);

  return (
    <div className="scoreboard">
      <div className="score-header">
        <h2>🎉 Quiz Complete!</h2>
        <div className="category-info">
          Category: <span className="category-name">{category.replace('-', ' ').toUpperCase()}</span>
        </div>
      </div>

      <div className="score-summary">
        <div className="score-circle" style={{ borderColor: gradeInfo.color }}>
          <div className="score-percentage" style={{ color: gradeInfo.color }}>
            {percentage}%
          </div>
          <div className="score-grade" style={{ color: gradeInfo.color }}>
            Grade: {gradeInfo.grade}
          </div>
        </div>
        
        <div className="score-details">
          <div className="score-stats">
            <div className="stat">
              <span className="stat-number correct">{score}</span>
              <span className="stat-label">Correct</span>
            </div>
            <div className="stat">
              <span className="stat-number incorrect">{totalQuestions - score}</span>
              <span className="stat-label">Incorrect</span>
            </div>
            <div className="stat">
              <span className="stat-number total">{totalQuestions}</span>
              <span className="stat-label">Total</span>
            </div>
          </div>
          
          <div className="grade-message" style={{ color: gradeInfo.color }}>
            {gradeInfo.message}
          </div>
        </div>
      </div>

      <div className="action-buttons">
        <button className="retake-quiz-btn" onClick={onRestart}>
          Retake This Quiz
        </button>
        <button className="new-category-btn" onClick={onNewCategory}>
          Try Different Category
        </button>
      </div>

      <div className="review-section">
        <h3>📋 Review Your Answers</h3>
        <div className="answers-review">
          {userAnswers.map((answer, index) => (
            <div key={index} className={`review-item ${answer.isCorrect ? 'correct' : 'incorrect'}`}>
              <div className="review-header">
                <span className="question-number">Q{index + 1}</span>
                <span className={`result-badge ${answer.isCorrect ? 'correct' : 'incorrect'}`}>
                  {answer.isCorrect ? '✅' : '❌'}
                </span>
              </div>
              
              <div className="review-question">
                {answer.question}
              </div>
              
              <div className="review-answers">
                <div className="your-answer">
                  <strong>Your Answer:</strong> 
                  <span className={answer.isCorrect ? 'correct-text' : 'incorrect-text'}>
                    {answer.selectedAnswer}
                  </span>
                </div>
                
                {!answer.isCorrect && (
                  <div className="correct-answer">
                    <strong>Correct Answer:</strong> 
                    <span className="correct-text">{answer.correctAnswer}</span>
                  </div>
                )}
              </div>
              
              {answer.explanation && (
                <div className="review-explanation">
                  <strong>Explanation:</strong> {answer.explanation}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;