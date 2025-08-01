import React from 'react';
import Icon from '../../../components/AppIcon';

const MoodSelector = ({ selectedMood, onMoodSelect }) => {
  const moods = [
    { emoji: '😄', label: 'Very Happy', value: 5, color: 'bg-green-100 border-green-300 text-green-800' },
    { emoji: '😊', label: 'Happy', value: 4, color: 'bg-blue-100 border-blue-300 text-blue-800' },
    { emoji: '😐', label: 'Neutral', value: 3, color: 'bg-gray-100 border-gray-300 text-gray-800' },
    { emoji: '😞', label: 'Sad', value: 2, color: 'bg-orange-100 border-orange-300 text-orange-800' },
    { emoji: '😢', label: 'Very Sad', value: 1, color: 'bg-red-100 border-red-300 text-red-800' }
  ];

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-fluid-lg font-heading font-semibold text-foreground mb-2">
          How are you feeling today?
        </h3>
        <p className="text-sm text-muted-foreground">
          Select the emoji that best represents your current mood
        </p>
      </div>
      
      <div className="grid grid-cols-5 gap-3 sm:gap-4">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => onMoodSelect(mood)}
            className={`
              relative flex flex-col items-center justify-center p-4 sm:p-6 rounded-xl border-2 transition-all duration-300 breathing-animation
              ${selectedMood?.value === mood.value 
                ? `${mood.color} border-current depth-md scale-105` 
                : 'bg-card border-border hover:border-primary/30 hover:bg-muted/30 depth-sm hover:depth-md'
              }
            `}
            aria-label={`Select ${mood.label} mood`}
          >
            <span className="text-3xl sm:text-4xl mb-2 select-none">
              {mood.emoji}
            </span>
            <span className="text-xs sm:text-sm font-medium text-center leading-tight">
              {mood.label}
            </span>
            
            {selectedMood?.value === mood.value && (
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <Icon name="Check" size={14} color="white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodSelector;