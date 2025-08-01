import React from 'react';
import Icon from '../../../components/AppIcon';

const IntensitySlider = ({ intensity, onIntensityChange }) => {
  const getIntensityLabel = (value) => {
    if (value <= 2) return 'Very Low';
    if (value <= 4) return 'Low';
    if (value <= 6) return 'Moderate';
    if (value <= 8) return 'High';
    return 'Very High';
  };

  const getIntensityColor = (value) => {
    if (value <= 2) return 'text-green-600';
    if (value <= 4) return 'text-blue-600';
    if (value <= 6) return 'text-yellow-600';
    if (value <= 8) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-fluid-base font-heading font-medium text-foreground mb-2">
          Mood Intensity
        </h4>
        <p className="text-sm text-muted-foreground">
          How intense is this feeling? (1 = Very mild, 10 = Very intense)
        </p>
      </div>
      
      <div className="space-y-4">
        <div className="relative">
          <input
            type="range"
            min="1"
            max="10"
            value={intensity}
            onChange={(e) => onIntensityChange(parseInt(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${(intensity - 1) * 11.11}%, var(--color-muted) ${(intensity - 1) * 11.11}%, var(--color-muted) 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
            <span>6</span>
            <span>7</span>
            <span>8</span>
            <span>9</span>
            <span>10</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Activity" size={18} className={getIntensityColor(intensity)} />
            <span className="text-sm font-medium text-foreground">
              Intensity Level: {intensity}/10
            </span>
          </div>
          <span className={`text-sm font-medium ${getIntensityColor(intensity)}`}>
            {getIntensityLabel(intensity)}
          </span>
        </div>
      </div>
      
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          transition: all 0.2s ease;
        }
        
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          transition: all 0.2s ease;
        }
        
        .slider::-moz-range-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
        }
      `}</style>
    </div>
  );
};

export default IntensitySlider;