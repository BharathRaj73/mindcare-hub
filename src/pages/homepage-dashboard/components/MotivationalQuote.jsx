import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const MotivationalQuote = () => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  const quotes = [
    {
      id: 1,
      text: "Your mental health is a priority. Your happiness is essential. Your self-care is a necessity.",
      author: "Anonymous",
      category: "Self-Care"
    },
    {
      id: 2,
      text: "It\'s okay to not be okay. It\'s not okay to stay that way without seeking help.",
      author: "Mental Health Advocate",
      category: "Support"
    },
    {
      id: 3,
      text: "Progress, not perfection. Every small step forward is a victory worth celebrating.",
      author: "Wellness Coach",
      category: "Growth"
    },
    {
      id: 4,
      text: "You are stronger than you think, braver than you feel, and more loved than you know.",
      author: "Inspirational",
      category: "Strength"
    },
    {
      id: 5,
      text: "Taking care of your mental health is not selfish. It\'s essential for your overall well-being.",
      author: "Mental Health Professional",
      category: "Wellness"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prevIndex) => 
        (prevIndex + 1) % quotes.length
      );
    }, 15000); // Change quote every 15 seconds

    return () => clearInterval(interval);
  }, [quotes.length]);

  const currentQuote = quotes[currentQuoteIndex];

  return (
    <div className="bg-card rounded-xl p-6 depth-md border-l-4 border-primary">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-1">
          <Icon name="Quote" size={24} className="text-primary" />
        </div>
        
        <div className="flex-1">
          <blockquote className="text-fluid-lg text-foreground font-medium leading-relaxed mb-4 italic">
            "{currentQuote.text}"
          </blockquote>
          
          <div className="flex items-center justify-between">
            <div>
              <cite className="text-sm text-muted-foreground font-caption not-italic">
                — {currentQuote.author}
              </cite>
              <span className="inline-block ml-2 text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                {currentQuote.category}
              </span>
            </div>
            
            <div className="flex space-x-1">
              {quotes.map((_, index) => (
                <div
                  key={index}
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                    index === currentQuoteIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MotivationalQuote;