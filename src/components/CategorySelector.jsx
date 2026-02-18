import React from 'react';

const CategorySelector = ({ currentCategory, onCategoryChange }) => {
  const categories = [
    { id: 'anatomy', name: 'Anatomy & Physiology', icon: '🫀' },
    { id: 'pharmacology', name: 'Pharmacology', icon: '💊' },
    { id: 'nursing-fundamentals', name: 'Nursing Fundamentals', icon: '🩺' },
    { id: 'medical-surgical', name: 'Medical-Surgical', icon: '🏥' },
    { id: 'pediatrics', name: 'Pediatrics', icon: '👶' },
    { id: 'mental-health', name: 'Mental Health', icon: '🧠' },
    { id: 'emergency', name: 'Emergency Care', icon: '🚑' },
    { id: 'infection-control', name: 'Infection Control', icon: '🦠' }
  ];

  const handleCategorySelect = (categoryId) => {
    onCategoryChange(categoryId);
  };

  return (
    <div className="category-selector">
      <h3>Select a Category to Begin</h3>
      <p className="category-description">Choose your area of study and test your medical knowledge</p>
      <div className="categories-grid">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${currentCategory === category.id ? 'active' : ''}`}
            onClick={() => handleCategorySelect(category.id)}
          >
            <span className="category-icon">{category.icon}</span>
            <span className="category-name">{category.name}</span>
            <span className="question-count">25 Questions</span>
            {currentCategory === category.id && (
              <span className="selected-indicator">✓ Selected</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;