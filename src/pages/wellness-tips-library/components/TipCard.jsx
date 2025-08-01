import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TipCard = ({ tip, onBookmark, isBookmarked, onExpand }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleExpand = () => {
    setIsExpanded(!isExpanded);
    if (onExpand) {
      onExpand(tip.id, !isExpanded);
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 depth-sm hover:depth-md transition-all duration-300 progressive-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-fluid-lg font-heading font-semibold text-foreground mb-2 line-clamp-2">
            {tip.title}
          </h3>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span>{tip.readingTime} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Tag" size={14} />
              <span>{tip.category}</span>
            </div>
            {tip.difficulty && (
              <div className="flex items-center space-x-1">
                <Icon name="BarChart3" size={14} />
                <span>{tip.difficulty}</span>
              </div>
            )}
          </div>
        </div>
        
        <button
          onClick={() => onBookmark(tip.id)}
          className={`p-2 rounded-lg transition-colors duration-200 flex-shrink-0 ml-3 ${
            isBookmarked
              ? 'text-warning bg-warning/10' :'text-muted-foreground hover:text-warning hover:bg-warning/10'
          }`}
        >
          <Icon name={isBookmarked ? 'Bookmark' : 'BookmarkPlus'} size={18} />
        </button>
      </div>
      
      <p className="text-muted-foreground mb-4 leading-relaxed">
        {isExpanded ? tip.fullContent : tip.preview}
      </p>
      
      {isExpanded && tip.actionableSteps && (
        <div className="mb-4">
          <h4 className="font-medium text-foreground mb-2">Actionable Steps:</h4>
          <div className="space-y-2">
            {tip.actionableSteps.map((step, index) => (
              <label key={index} className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 rounded border-border text-primary focus:ring-primary focus:ring-offset-0"
                />
                <span className="text-sm text-muted-foreground">{step}</span>
              </label>
            ))}
          </div>
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {tip.tags && tip.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleExpand}
          iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
          iconPosition="right"
        >
          {isExpanded ? 'Show Less' : 'Read More'}
        </Button>
      </div>
    </div>
  );
};

export default TipCard;