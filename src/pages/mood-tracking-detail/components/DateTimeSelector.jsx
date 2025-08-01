import React from 'react';
import Icon from '../../../components/AppIcon';

const DateTimeSelector = ({ selectedDate, selectedTime, onDateChange, onTimeChange }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const isToday = () => {
    const today = new Date().toISOString().split('T')[0];
    return selectedDate === today;
  };

  const getCurrentTime = () => {
    const now = new Date();
    return now.toTimeString().slice(0, 5);
  };

  const setToNow = () => {
    const now = new Date();
    onDateChange(now.toISOString().split('T')[0]);
    onTimeChange(now.toTimeString().slice(0, 5));
  };

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-fluid-base font-heading font-medium text-foreground mb-2">
          When did you feel this way?
        </h4>
        <p className="text-sm text-muted-foreground">
          You can log current feelings or backdate previous entries
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Date
          </label>
          <div className="relative">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => onDateChange(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full p-3 border border-border rounded-lg bg-card text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-200"
            />
            <Icon name="Calendar" size={18} className="absolute right-3 top-3.5 text-muted-foreground pointer-events-none" />
          </div>
          <p className="text-xs text-muted-foreground">
            {formatDate(selectedDate)}
          </p>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Time
          </label>
          <div className="relative">
            <input
              type="time"
              value={selectedTime}
              onChange={(e) => onTimeChange(e.target.value)}
              className="w-full p-3 border border-border rounded-lg bg-card text-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-200"
            />
            <Icon name="Clock" size={18} className="absolute right-3 top-3.5 text-muted-foreground pointer-events-none" />
          </div>
          <p className="text-xs text-muted-foreground">
            {formatTime(selectedTime)}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
        <div className="flex items-center space-x-2">
          <Icon 
            name={isToday() ? "CheckCircle" : "Calendar"} 
            size={16} 
            className={isToday() ? "text-success" : "text-muted-foreground"} 
          />
          <span className="text-sm text-foreground">
            {isToday() ? "Logging for today" : "Backdating entry"}
          </span>
        </div>
        
        <button
          onClick={setToNow}
          className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-200"
        >
          Set to now
        </button>
      </div>
      
      {!isToday() && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="Info" size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-blue-800 mb-1">Backdating Entry</p>
              <p className="text-xs text-blue-700">
                You're logging a mood entry for a previous date. This helps maintain accurate mood tracking history.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateTimeSelector;