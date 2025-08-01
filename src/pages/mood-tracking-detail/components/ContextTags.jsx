import React from 'react';
import Icon from '../../../components/AppIcon';

const ContextTags = ({ selectedTags, onTagToggle }) => {
  const contextTags = [
    { id: 'academic-stress', label: 'Academic Stress', icon: 'BookOpen', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: 'social-anxiety', label: 'Social Anxiety', icon: 'Users', color: 'bg-purple-50 text-purple-700 border-purple-200' },
    { id: 'sleep-issues', label: 'Sleep Issues', icon: 'Moon', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    { id: 'relationship', label: 'Relationships', icon: 'Heart', color: 'bg-pink-50 text-pink-700 border-pink-200' },
    { id: 'financial-stress', label: 'Financial Stress', icon: 'DollarSign', color: 'bg-green-50 text-green-700 border-green-200' },
    { id: 'health-concerns', label: 'Health Concerns', icon: 'Activity', color: 'bg-red-50 text-red-700 border-red-200' },
    { id: 'family-issues', label: 'Family Issues', icon: 'Home', color: 'bg-orange-50 text-orange-700 border-orange-200' },
    { id: 'work-pressure', label: 'Work Pressure', icon: 'Briefcase', color: 'bg-gray-50 text-gray-700 border-gray-200' },
    { id: 'loneliness', label: 'Loneliness', icon: 'User', color: 'bg-slate-50 text-slate-700 border-slate-200' },
    { id: 'overwhelmed', label: 'Feeling Overwhelmed', icon: 'Zap', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' }
  ];

  const isTagSelected = (tagId) => selectedTags.includes(tagId);

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-fluid-base font-heading font-medium text-foreground mb-2">
          What's affecting your mood?
        </h4>
        <p className="text-sm text-muted-foreground mb-4">
          Select any factors that might be influencing how you feel (optional)
        </p>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {contextTags.map((tag) => (
          <button
            key={tag.id}
            onClick={() => onTagToggle(tag.id)}
            className={`
              inline-flex items-center space-x-2 px-3 py-2 rounded-full border text-sm font-medium transition-all duration-200 breathing-animation
              ${isTagSelected(tag.id)
                ? `${tag.color} border-current depth-sm scale-105`
                : 'bg-card border-border text-muted-foreground hover:border-primary/30 hover:bg-muted/50 hover:text-foreground'
              }
            `}
            aria-pressed={isTagSelected(tag.id)}
          >
            <Icon name={tag.icon} size={16} />
            <span>{tag.label}</span>
            {isTagSelected(tag.id) && (
              <Icon name="X" size={14} className="ml-1" />
            )}
          </button>
        ))}
      </div>
      
      {selectedTags.length > 0 && (
        <div className="mt-3 p-3 bg-muted/30 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <Icon name="Info" size={16} className="inline mr-1" />
            You've selected {selectedTags.length} factor{selectedTags.length !== 1 ? 's' : ''} affecting your mood
          </p>
        </div>
      )}
    </div>
  );
};

export default ContextTags;