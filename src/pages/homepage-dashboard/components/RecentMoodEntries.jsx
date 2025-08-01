import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentMoodEntries = () => {
  const recentEntries = [
    {
      id: 1,
      date: "2025-07-31",
      mood: { emoji: '😊', label: 'Good', value: 4 },
      note: "Had a productive study session and felt accomplished after completing my assignments.",
      time: "2:30 PM"
    },
    {
      id: 2,
      date: "2025-07-30",
      mood: { emoji: '😐', label: 'Okay', value: 3 },
      note: "Feeling neutral today. Some stress about upcoming exams but managing okay.",
      time: "6:15 PM"
    },
    {
      id: 3,
      date: "2025-07-29",
      mood: { emoji: '😄', label: 'Excellent', value: 5 },
      note: "Great day! Spent time with friends and felt really connected and happy.",
      time: "8:45 PM"
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-fluid-xl font-heading font-semibold text-foreground">
          Recent Mood Entries
        </h2>
        <Icon name="TrendingUp" size={20} className="text-primary" />
      </div>
      
      <div className="space-y-4">
        {recentEntries.map((entry) => (
          <div 
            key={entry.id}
            className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg gentle-hover"
          >
            <div className="flex-shrink-0">
              <span className="text-3xl">{entry.mood.emoji}</span>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-foreground">
                  {entry.mood.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {entry.time}
                </span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                {entry.note}
              </p>
              
              <span className="text-xs text-muted-foreground font-caption">
                {formatDate(entry.date)}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 text-center">
        <button className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-200">
          View All Entries →
        </button>
      </div>
    </div>
  );
};

export default RecentMoodEntries;