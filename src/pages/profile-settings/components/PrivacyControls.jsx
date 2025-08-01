import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const PrivacyControls = () => {
  const [privacySettings, setPrivacySettings] = useState({
    dataSharing: false,
    anonymousAnalytics: true,
    moodHistoryRetention: true,
    researchParticipation: false,
    profileVisibility: false,
    locationTracking: false,
    thirdPartyIntegration: false
  });

  const [showTooltip, setShowTooltip] = useState(null);

  const handlePrivacyChange = (key, value) => {
    setPrivacySettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const privacyOptions = [
    {
      key: 'dataSharing',
      label: 'Data Sharing with Healthcare Providers',
      description: 'Allow sharing anonymized mood data with mental health professionals',
      tooltip: 'This helps improve mental health research and treatment methods while keeping your identity protected.',
      icon: 'Shield',
      level: 'high'
    },
    {
      key: 'anonymousAnalytics',
      label: 'Anonymous Usage Analytics',
      description: 'Help improve the app by sharing anonymous usage patterns',
      tooltip: 'We collect data about how features are used to make the app better. No personal information is included.',
      icon: 'BarChart3',
      level: 'low'
    },
    {
      key: 'moodHistoryRetention',
      label: 'Mood History Retention',
      description: 'Keep your mood tracking history for personalized insights',
      tooltip: 'Your mood data is stored securely to provide better recommendations and track your progress over time.',
      icon: 'History',
      level: 'medium'
    },
    {
      key: 'researchParticipation',
      label: 'Mental Health Research Participation',
      description: 'Contribute to mental health research studies (optional)',
      tooltip: 'Participate in approved research studies to help advance mental health understanding. Always voluntary.',
      icon: 'Search',
      level: 'medium'
    },
    {
      key: 'profileVisibility',
      label: 'Profile Visibility',
      description: 'Make your profile visible to other users for community features',
      tooltip: 'Other users can see your profile name and general information, but never your mood data.',
      icon: 'Users',
      level: 'medium'
    },
    {
      key: 'locationTracking',
      label: 'Location-Based Features',
      description: 'Use location data for local mental health resources',
      tooltip: 'We use your general location to suggest nearby mental health services and support groups.',
      icon: 'MapPin',
      level: 'high'
    },
    {
      key: 'thirdPartyIntegration',
      label: 'Third-Party App Integration',
      description: 'Connect with fitness and wellness apps for holistic tracking',
      tooltip: 'Integrate with apps like fitness trackers to get a complete picture of your wellness.',
      icon: 'Link',
      level: 'medium'
    }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'low': return 'text-success';
      case 'medium': return 'text-warning';
      case 'high': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getLevelBg = (level) => {
    switch (level) {
      case 'low': return 'bg-success/10';
      case 'medium': return 'bg-warning/10';
      case 'high': return 'bg-error/10';
      default: return 'bg-muted/10';
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Shield" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-fluid-xl font-heading font-semibold text-foreground">Privacy Controls</h2>
          <p className="text-sm text-muted-foreground">Manage how your data is used and shared</p>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {privacyOptions.map((option) => (
          <div key={option.key} className="relative">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 gentle-hover">
              <div className={`w-8 h-8 ${getLevelBg(option.level)} rounded-lg flex items-center justify-center flex-shrink-0 mt-1`}>
                <Icon name={option.icon} size={16} className={getLevelColor(option.level)} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Checkbox
                    label={option.label}
                    description={option.description}
                    checked={privacySettings[option.key]}
                    onChange={(e) => handlePrivacyChange(option.key, e.target.checked)}
                  />
                  <button
                    className="p-1 text-muted-foreground hover:text-foreground transition-colors duration-200"
                    onMouseEnter={() => setShowTooltip(option.key)}
                    onMouseLeave={() => setShowTooltip(null)}
                  >
                    <Icon name="Info" size={16} />
                  </button>
                </div>
                
                {showTooltip === option.key && (
                  <div className="absolute z-10 left-12 top-full mt-2 w-80 p-3 bg-popover text-popover-foreground rounded-lg depth-lg">
                    <p className="text-sm">{option.tooltip}</p>
                    <div className="absolute -top-2 left-4 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-popover"></div>
                  </div>
                )}
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-caption ${getLevelBg(option.level)} ${getLevelColor(option.level)}`}>
                {option.level.toUpperCase()}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Data Management */}
      <div className="border-t border-border pt-6">
        <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Data Management</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
            className="justify-start"
          >
            Export My Data
          </Button>
          <Button
            variant="outline"
            iconName="RotateCcw"
            iconPosition="left"
            className="justify-start"
          >
            Reset Privacy Settings
          </Button>
        </div>
        
        <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border">
          <div className="flex items-start gap-3">
            <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-heading font-medium text-foreground mb-1">Your Privacy Matters</h4>
              <p className="text-sm text-muted-foreground">
                We're committed to protecting your mental health data. All information is encrypted and stored securely. 
                You can change these settings anytime, and we'll never share your personal information without your explicit consent.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyControls;