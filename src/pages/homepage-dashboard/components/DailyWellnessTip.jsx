import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const DailyWellnessTip = () => {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  const wellnessTips = [
    {
      id: 1,
      title: "Practice Deep Breathing",
      content: "Take 5 minutes to practice deep breathing exercises. Inhale for 4 counts, hold for 4, and exhale for 6. This helps activate your parasympathetic nervous system and reduces stress.",
      icon: "Wind",
      category: "Stress Relief"
    },
    {
      id: 2,
      title: "Stay Hydrated",
      content: "Drink at least 8 glasses of water throughout the day. Proper hydration improves cognitive function, mood, and energy levels - essential for academic performance.",
      icon: "Droplets",
      category: "Physical Health"
    },
    {
      id: 3,
      title: "Take Study Breaks",
      content: "Use the Pomodoro Technique: study for 25 minutes, then take a 5-minute break. This prevents mental fatigue and improves focus and retention.",
      icon: "Clock",
      category: "Study Tips"
    },
    {
      id: 4,
      title: "Connect with Others",
      content: "Reach out to a friend or family member today. Social connections are crucial for mental health and can provide emotional support during stressful times.",
      icon: "Users",
      category: "Social Wellness"
    },
    {
      id: 5,
      title: "Practice Gratitude",
      content: "Write down three things you're grateful for today. Gratitude practice has been shown to improve mood, reduce anxiety, and increase life satisfaction.",
      icon: "Heart",
      category: "Mindfulness"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prevIndex) => 
        (prevIndex + 1) % wellnessTips.length
      );
    }, 10000); // Rotate every 10 seconds

    return () => clearInterval(interval);
  }, [wellnessTips.length]);

  const currentTip = wellnessTips[currentTipIndex];

  const handlePrevTip = () => {
    setCurrentTipIndex((prevIndex) => 
      prevIndex === 0 ? wellnessTips.length - 1 : prevIndex - 1
    );
  };

  const handleNextTip = () => {
    setCurrentTipIndex((prevIndex) => 
      (prevIndex + 1) % wellnessTips.length
    );
  };

  return (
    <div className="bg-gradient-to-br from-secondary to-accent/20 rounded-xl p-6 depth-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Lightbulb" size={20} className="text-primary" />
          <h2 className="text-fluid-xl font-heading font-semibold text-foreground">
            Daily Wellness Tip
          </h2>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrevTip}
            className="p-1 rounded-full hover:bg-muted/50 transition-colors duration-200"
            aria-label="Previous tip"
          >
            <Icon name="ChevronLeft" size={16} className="text-muted-foreground" />
          </button>
          <button
            onClick={handleNextTip}
            className="p-1 rounded-full hover:bg-muted/50 transition-colors duration-200"
            aria-label="Next tip"
          >
            <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name={currentTip.icon} size={18} className="text-primary" />
          <span className="text-xs font-caption text-primary bg-primary/10 px-2 py-1 rounded-full">
            {currentTip.category}
          </span>
        </div>
        
        <h3 className="text-fluid-lg font-heading font-semibold text-foreground mb-2">
          {currentTip.title}
        </h3>
        
        <p className="text-sm text-muted-foreground leading-relaxed">
          {currentTip.content}
        </p>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex space-x-1">
          {wellnessTips.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                index === currentTipIndex ? 'bg-primary' : 'bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>
        
        <span className="text-xs text-muted-foreground font-caption">
          Tip {currentTipIndex + 1} of {wellnessTips.length}
        </span>
      </div>
    </div>
  );
};

export default DailyWellnessTip;