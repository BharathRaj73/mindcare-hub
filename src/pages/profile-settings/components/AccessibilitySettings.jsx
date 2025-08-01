import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const AccessibilitySettings = () => {
  const [accessibilitySettings, setAccessibilitySettings] = useState({
    textSize: 'medium',
    highContrast: false,
    screenReader: false,
    reducedMotion: false,
    keyboardNavigation: true,
    voiceCommands: false,
    colorBlindSupport: false,
    focusIndicators: true
  });

  const handleSettingChange = (key, value) => {
    setAccessibilitySettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const textSizeOptions = [
    { value: 'small', label: 'Small (14px)' },
    { value: 'medium', label: 'Medium (16px)' },
    { value: 'large', label: 'Large (18px)' },
    { value: 'extra-large', label: 'Extra Large (20px)' }
  ];

  const accessibilityOptions = [
    {
      key: 'highContrast',
      label: 'High Contrast Mode',
      description: 'Increase color contrast for better visibility',
      icon: 'Contrast'
    },
    {
      key: 'screenReader',
      label: 'Screen Reader Optimization',
      description: 'Enhanced compatibility with screen reading software',
      icon: 'Volume2'
    },
    {
      key: 'reducedMotion',
      label: 'Reduced Motion',
      description: 'Minimize animations and transitions',
      icon: 'Pause'
    },
    {
      key: 'keyboardNavigation',
      label: 'Enhanced Keyboard Navigation',
      description: 'Improved keyboard shortcuts and focus management',
      icon: 'Keyboard'
    },
    {
      key: 'voiceCommands',
      label: 'Voice Commands (Beta)',
      description: 'Control the app using voice commands',
      icon: 'Mic'
    },
    {
      key: 'colorBlindSupport',
      label: 'Color Blind Support',
      description: 'Alternative visual indicators for color-coded elements',
      icon: 'Eye'
    },
    {
      key: 'focusIndicators',
      label: 'Enhanced Focus Indicators',
      description: 'More visible focus outlines for better navigation',
      icon: 'Target'
    }
  ];

  const getTextSizePreview = (size) => {
    const sizeMap = {
      'small': 'text-sm',
      'medium': 'text-base',
      'large': 'text-lg',
      'extra-large': 'text-xl'
    };
    return sizeMap[size] || 'text-base';
  };

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Accessibility" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-fluid-xl font-heading font-semibold text-foreground">Accessibility Settings</h2>
          <p className="text-sm text-muted-foreground">Customize the app for your accessibility needs</p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Text Size Settings */}
        <div>
          <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Display Preferences</h3>
          <div className="space-y-6">
            <div>
              <Select
                label="Text Size"
                description="Choose your preferred text size for better readability"
                options={textSizeOptions}
                value={accessibilitySettings.textSize}
                onChange={(value) => handleSettingChange('textSize', value)}
                className="mb-4"
              />
              
              {/* Text Size Preview */}
              <div className="p-4 rounded-lg bg-muted/30 border border-border">
                <h4 className="font-heading font-medium text-foreground mb-2">Preview</h4>
                <p className={`${getTextSizePreview(accessibilitySettings.textSize)} text-foreground`}>
                  This is how your text will appear with the selected size. Mental wellness is important for everyone.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Accessibility Features */}
        <div>
          <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Accessibility Features</h3>
          <div className="space-y-4">
            {accessibilityOptions.map((option) => (
              <div key={option.key} className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 gentle-hover">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name={option.icon} size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <Checkbox
                    label={option.label}
                    description={option.description}
                    checked={accessibilitySettings[option.key]}
                    onChange={(e) => handleSettingChange(option.key, e.target.checked)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="p-4 rounded-lg bg-accent/20 border border-accent/30">
          <div className="flex items-center gap-3 mb-4">
            <Icon name="Command" size={20} className="text-accent-foreground" />
            <h4 className="font-heading font-medium text-foreground">Keyboard Shortcuts</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Navigate to Home</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">Alt + H</kbd>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Track Mood</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">Alt + M</kbd>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Open AI Chat</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">Alt + C</kbd>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Settings</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">Alt + S</kbd>
            </div>
          </div>
        </div>

        {/* Screen Reader Information */}
        {accessibilitySettings.screenReader && (
          <div className="p-4 rounded-lg bg-success/10 border border-success/30">
            <div className="flex items-start gap-3">
              <Icon name="CheckCircle" size={20} className="text-success flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-heading font-medium text-foreground mb-1">Screen Reader Active</h4>
                <p className="text-sm text-muted-foreground">
                  Enhanced screen reader support is now enabled. All interactive elements include proper ARIA labels 
                  and descriptions for better navigation.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccessibilitySettings;