import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const InteractiveCard = ({ type, data, onComplete }) => {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    let interval;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      if (onComplete) onComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onComplete]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (type === 'breathing') {
    const breathingSteps = [
      "Breathe in slowly through your nose",
      "Hold your breath gently",
      "Breathe out slowly through your mouth",
      "Rest and prepare for the next breath"
    ];

    const startBreathingExercise = () => {
      setIsActive(true);
      setTimeLeft(data.duration || 300); // 5 minutes default
      setCurrentStep(0);
    };

    return (
      <div className="bg-card border border-border rounded-xl p-4 my-3 depth-sm">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Wind" size={20} color="var(--color-primary)" />
          <h4 className="font-medium text-foreground">Breathing Exercise</h4>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">
          {data.description || "Take a moment to focus on your breathing and find calm."}
        </p>

        {!isActive ? (
          <Button
            variant="outline"
            onClick={startBreathingExercise}
            iconName="Play"
            iconPosition="left"
            className="w-full"
          >
            Start {Math.floor((data.duration || 300) / 60)} Minute Exercise
          </Button>
        ) : (
          <div className="text-center">
            <div className="text-2xl font-mono text-primary mb-2">
              {formatTime(timeLeft)}
            </div>
            <div className="text-sm text-muted-foreground mb-4">
              {breathingSteps[currentStep % breathingSteps.length]}
            </div>
            <Button
              variant="ghost"
              onClick={() => setIsActive(false)}
              iconName="Pause"
              size="sm"
            >
              Pause
            </Button>
          </div>
        )}
      </div>
    );
  }

  if (type === 'mood-checkin') {
    const moods = [
      { emoji: '😄', label: 'Great', value: 5 },
      { emoji: '😊', label: 'Good', value: 4 },
      { emoji: '😐', label: 'Okay', value: 3 },
      { emoji: '😞', label: 'Not Good', value: 2 },
      { emoji: '😢', label: 'Terrible', value: 1 }
    ];

    const handleMoodSelect = (mood) => {
      if (onComplete) onComplete(mood);
    };

    return (
      <div className="bg-card border border-border rounded-xl p-4 my-3 depth-sm">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Heart" size={20} color="var(--color-primary)" />
          <h4 className="font-medium text-foreground">Quick Mood Check</h4>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">
          How are you feeling right now?
        </p>

        <div className="flex justify-between space-x-2">
          {moods.map((mood) => (
            <button
              key={mood.value}
              onClick={() => handleMoodSelect(mood)}
              className="flex flex-col items-center p-2 rounded-lg hover:bg-muted transition-colors duration-200 breathing-animation"
            >
              <span className="text-2xl mb-1">{mood.emoji}</span>
              <span className="text-xs text-muted-foreground">{mood.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'resources') {
    return (
      <div className="bg-card border border-border rounded-xl p-4 my-3 depth-sm">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="BookOpen" size={20} color="var(--color-primary)" />
          <h4 className="font-medium text-foreground">Helpful Resources</h4>
        </div>
        
        <div className="space-y-2">
          {data.resources?.map((resource, index) => (
            <a
              key={index}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors duration-200"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{resource.title}</p>
                <p className="text-xs text-muted-foreground">{resource.description}</p>
              </div>
              <Icon name="ExternalLink" size={16} color="var(--color-muted-foreground)" />
            </a>
          )) || (
            <div className="text-center py-4">
              <p className="text-sm text-muted-foreground">No resources available at the moment.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
};

export default InteractiveCard;