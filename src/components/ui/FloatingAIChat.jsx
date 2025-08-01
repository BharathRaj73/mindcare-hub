import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const FloatingAIChat = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-200">
      <Link
        to="/ai-chatbot-interface"
        className="group flex items-center justify-center w-14 h-14 bg-primary text-primary-foreground rounded-full depth-lg hover:depth-xl transition-all duration-300 ease-out floating-pulse hover:scale-105"
        aria-label="Open AI Chat Support"
      >
        <Icon 
          name="MessageCircle" 
          size={24} 
          className="group-hover:scale-110 transition-transform duration-200" 
        />
      </Link>
      
      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        <div className="bg-popover text-popover-foreground px-3 py-2 rounded-lg text-sm font-caption whitespace-nowrap depth-md">
          Need support? Chat with AI
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-popover"></div>
        </div>
      </div>
    </div>
  );
};

export default FloatingAIChat;