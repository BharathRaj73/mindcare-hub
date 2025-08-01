import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookmarkedTips = ({ bookmarkedTips, onRemoveBookmark, onViewTip }) => {
  if (bookmarkedTips.length === 0) {
    return (
      <div className="bg-card rounded-xl p-8 text-center depth-sm">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="BookmarkPlus" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="text-fluid-lg font-heading font-semibold text-foreground mb-2">
          No Bookmarked Tips Yet
        </h3>
        <p className="text-muted-foreground">
          Start bookmarking tips that resonate with you for quick access later.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-fluid-xl font-heading font-semibold text-foreground mb-6">
        Your Bookmarked Tips ({bookmarkedTips.length})
      </h2>
      
      <div className="grid gap-4">
        {bookmarkedTips.map((tip) => (
          <div
            key={tip.id}
            className="bg-card rounded-lg p-4 depth-sm hover:depth-md transition-all duration-200 gentle-hover"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-medium text-foreground mb-1 line-clamp-1">
                  {tip.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                  {tip.preview}
                </p>
                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <span>{tip.readingTime} min read</span>
                  <span>•</span>
                  <span>{tip.category}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewTip(tip.id)}
                  iconName="Eye"
                  iconSize={16}
                >
                  View
                </Button>
                <button
                  onClick={() => onRemoveBookmark(tip.id)}
                  className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors duration-200"
                  title="Remove bookmark"
                >
                  <Icon name="X" size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookmarkedTips;