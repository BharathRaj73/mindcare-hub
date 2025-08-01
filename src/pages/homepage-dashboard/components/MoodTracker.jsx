import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const navigate = useNavigate();

  const moods = [
    { emoji: '😄', label: 'Excellent', value: 5, color: 'text-green-500' },
    { emoji: '😊', label: 'Good', value: 4, color: 'text-blue-500' },
    { emoji: '😐', label: 'Okay', value: 3, color: 'text-yellow-500' },
    { emoji: '😞', label: 'Not Great', value: 2, color: 'text-orange-500' },
    { emoji: '😢', label: 'Difficult', value: 1, color: 'text-red-500' }
  ];

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    // Simulate saving mood and navigate to detailed tracking
    setTimeout(() => {
      navigate('/mood-tracking-detail');
    }, 500);
  };

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <h2 className="text-fluid-xl font-heading font-semibold text-foreground mb-4 text-center">
        How are you feeling today?
      </h2>
      
      <div className="flex justify-center items-center space-x-4 sm:space-x-6 mb-4">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => handleMoodSelect(mood)}
            className={`group flex flex-col items-center p-3 rounded-lg transition-all duration-300 breathing-animation hover:bg-muted/30 ${
              selectedMood?.value === mood.value ? 'bg-primary/10 ring-2 ring-primary' : ''
            }`}
            aria-label={`Select ${mood.label} mood`}
          >
            <span className="text-4xl sm:text-5xl mb-2 group-hover:scale-110 transition-transform duration-200">
              {mood.emoji}
            </span>
            <span className={`text-xs sm:text-sm font-caption ${mood.color} opacity-80 group-hover:opacity-100`}>
              {mood.label}
            </span>
          </button>
        ))}
      </div>
      
      <p className="text-center text-sm text-muted-foreground">
        Tap an emoji to quickly log your current mood
      </p>
    </div>
  );
};

export default MoodTracker;