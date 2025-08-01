import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const NotificationSettings = () => {
  const [notifications, setNotifications] = useState({
    dailyReminders: true,
    moodPrompts: true,
    aiSuggestions: false,
    weeklyReports: true,
    emergencyAlerts: true,
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: false
  });

  const handleNotificationChange = (key, value) => {
    setNotifications(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const notificationOptions = [
    {
      key: 'dailyReminders',
      label: 'Daily Wellness Reminders',
      description: 'Get gentle reminders to check in with your mental health',
      icon: 'Bell'
    },
    {
      key: 'moodPrompts',
      label: 'Mood Tracking Prompts',
      description: 'Receive notifications to log your daily mood',
      icon: 'Heart'
    },
    {
      key: 'aiSuggestions',
      label: 'AI Chatbot Suggestions',
      description: 'Get personalized wellness tips from our AI assistant',
      icon: 'Bot'
    },
    {
      key: 'weeklyReports',
      label: 'Weekly Progress Reports',
      description: 'Summary of your mood patterns and wellness journey',
      icon: 'BarChart3'
    },
    {
      key: 'emergencyAlerts',
      label: 'Crisis Support Alerts',
      description: 'Important notifications about emergency resources',
      icon: 'AlertTriangle'
    }
  ];

  const communicationOptions = [
    {
      key: 'emailNotifications',
      label: 'Email Notifications',
      description: 'Receive updates via email',
      icon: 'Mail'
    },
    {
      key: 'pushNotifications',
      label: 'Push Notifications',
      description: 'Browser notifications when app is closed',
      icon: 'Smartphone'
    },
    {
      key: 'smsNotifications',
      label: 'SMS Notifications',
      description: 'Text message alerts for urgent updates',
      icon: 'MessageSquare'
    }
  ];

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Bell" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-fluid-xl font-heading font-semibold text-foreground">Notification Preferences</h2>
          <p className="text-sm text-muted-foreground">Customize how and when you receive updates</p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Wellness Notifications */}
        <div>
          <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Wellness Notifications</h3>
          <div className="space-y-4">
            {notificationOptions.map((option) => (
              <div key={option.key} className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 gentle-hover">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name={option.icon} size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <Checkbox
                    label={option.label}
                    description={option.description}
                    checked={notifications[option.key]}
                    onChange={(e) => handleNotificationChange(option.key, e.target.checked)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Communication Channels */}
        <div>
          <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Communication Channels</h3>
          <div className="space-y-4">
            {communicationOptions.map((option) => (
              <div key={option.key} className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 gentle-hover">
                <div className="w-8 h-8 bg-secondary/50 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name={option.icon} size={16} className="text-secondary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <Checkbox
                    label={option.label}
                    description={option.description}
                    checked={notifications[option.key]}
                    onChange={(e) => handleNotificationChange(option.key, e.target.checked)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet Hours */}
        <div className="p-4 rounded-lg bg-accent/20 border border-accent/30">
          <div className="flex items-center gap-3 mb-3">
            <Icon name="Moon" size={20} className="text-accent-foreground" />
            <h4 className="font-heading font-medium text-foreground">Quiet Hours</h4>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Set times when you don't want to receive non-urgent notifications
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">From:</span>
              <input
                type="time"
                defaultValue="22:00"
                className="px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">To:</span>
              <input
                type="time"
                defaultValue="08:00"
                className="px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;