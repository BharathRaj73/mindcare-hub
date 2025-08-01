import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ReflectionTextArea = ({ reflection, onReflectionChange }) => {
  const [isFocused, setIsFocused] = useState(false);
  const maxLength = 500;
  const remainingChars = maxLength - reflection.length;

  const placeholderTexts = [
    "What happened today that influenced your mood?",
    "Describe what you\'re feeling and why...",
    "What thoughts are going through your mind?",
    "Share what\'s on your heart today...",
    "What would help you feel better right now?"
  ];

  const randomPlaceholder = placeholderTexts[Math.floor(Math.random() * placeholderTexts.length)];

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-fluid-base font-heading font-medium text-foreground mb-2">
          Personal Reflection
        </h4>
        <p className="text-sm text-muted-foreground">
          Take a moment to reflect on your feelings (optional but recommended)
        </p>
      </div>
      
      <div className="relative">
        <div className={`
          relative rounded-lg border-2 transition-all duration-200
          ${isFocused ? 'border-primary depth-md' : 'border-border depth-sm'}
        `}>
          <textarea
            value={reflection}
            onChange={(e) => onReflectionChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={randomPlaceholder}
            maxLength={maxLength}
            rows={4}
            className="w-full p-4 bg-transparent resize-none focus:outline-none text-foreground placeholder-muted-foreground text-sm leading-relaxed"
          />
          
          {reflection.length > 0 && (
            <button
              onClick={() => onReflectionChange('')}
              className="absolute top-3 right-3 p-1 text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="Clear reflection"
            >
              <Icon name="X" size={16} />
            </button>
          )}
        </div>
        
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Lightbulb" size={14} />
            <span>Writing helps process emotions and track patterns</span>
          </div>
          
          <div className={`text-xs font-medium ${
            remainingChars < 50 ? 'text-warning' : 'text-muted-foreground'
          }`}>
            {remainingChars} characters left
          </div>
        </div>
      </div>
      
      {reflection.length > 0 && (
        <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-success mb-1">Great job reflecting!</p>
              <p className="text-xs text-success/80">
                Self-reflection is a powerful tool for understanding your emotions and building resilience.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReflectionTextArea;