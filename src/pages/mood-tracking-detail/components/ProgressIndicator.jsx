import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, totalSteps, completedSections }) => {
  const steps = [
    { id: 'mood', label: 'Mood', icon: 'Smile' },
    { id: 'context', label: 'Context', icon: 'Tag' },
    { id: 'intensity', label: 'Intensity', icon: 'Activity' },
    { id: 'reflection', label: 'Reflection', icon: 'Edit3' },
    { id: 'datetime', label: 'Date & Time', icon: 'Clock' }
  ];

  const getStepStatus = (stepIndex) => {
    if (completedSections.includes(steps[stepIndex].id)) return 'completed';
    if (stepIndex === currentStep) return 'current';
    return 'pending';
  };

  const getStepColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground border-success';
      case 'current':
        return 'bg-primary text-primary-foreground border-primary';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const progressPercentage = (completedSections.length / totalSteps) * 100;

  return (
    <div className="space-y-4">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-foreground">Progress</span>
          <span className="text-muted-foreground">
            {completedSections.length} of {totalSteps} sections completed
          </span>
        </div>
        
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Step Indicators - Mobile Horizontal Scroll */}
      <div className="overflow-x-auto pb-2">
        <div className="flex items-center space-x-2 min-w-max px-1">
          {steps.map((step, index) => {
            const status = getStepStatus(index);
            const isLast = index === steps.length - 1;
            
            return (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center space-y-1 flex-shrink-0">
                  <div className={`
                    w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-200
                    ${getStepColor(status)}
                  `}>
                    {status === 'completed' ? (
                      <Icon name="Check" size={16} />
                    ) : (
                      <Icon name={step.icon} size={16} />
                    )}
                  </div>
                  <span className={`
                    text-xs font-medium text-center whitespace-nowrap
                    ${status === 'current' ? 'text-primary' : 
                      status === 'completed' ? 'text-success' : 'text-muted-foreground'}
                  `}>
                    {step.label}
                  </span>
                </div>
                
                {!isLast && (
                  <div className={`
                    w-8 h-0.5 transition-colors duration-200 flex-shrink-0
                    ${completedSections.includes(steps[index + 1].id) ? 'bg-success' : 'bg-border'}
                  `} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Completion Status */}
      {completedSections.length === totalSteps && (
        <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={18} className="text-success" />
            <div>
              <p className="text-sm font-medium text-success">All sections completed!</p>
              <p className="text-xs text-success/80">Ready to save your mood entry</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressIndicator;