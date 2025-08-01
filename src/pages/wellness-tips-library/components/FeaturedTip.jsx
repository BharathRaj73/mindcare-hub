import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedTip = ({ tip, onBookmark, isBookmarked }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-gradient-to-r from-accent/20 to-secondary/30 rounded-xl p-6 mb-8 depth-md">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Star" size={18} color="white" />
          </div>
          <span className="text-sm font-medium text-primary">Featured Daily Tip</span>
        </div>
        <button
          onClick={() => onBookmark(tip.id)}
          className={`p-2 rounded-lg transition-colors duration-200 ${
            isBookmarked
              ? 'text-warning bg-warning/10' :'text-muted-foreground hover:text-warning hover:bg-warning/10'
          }`}
        >
          <Icon name={isBookmarked ? 'Bookmark' : 'BookmarkPlus'} size={20} />
        </button>
      </div>
      
      <h2 className="text-fluid-xl font-heading font-semibold text-foreground mb-3">
        {tip.title}
      </h2>
      
      <p className="text-muted-foreground mb-4 leading-relaxed">
        {isExpanded ? tip.fullContent : tip.preview}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={16} />
            <span>{tip.readingTime} min read</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Tag" size={16} />
            <span>{tip.category}</span>
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Show Less' : 'Read More'}
        </Button>
      </div>
    </div>
  );
};

export default FeaturedTip;