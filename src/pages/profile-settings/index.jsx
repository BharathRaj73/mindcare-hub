import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import FloatingAIChat from '../../components/ui/FloatingAIChat';
import Icon from '../../components/AppIcon';
import ProfileSection from './components/ProfileSection';
import NotificationSettings from './components/NotificationSettings';
import PrivacyControls from './components/PrivacyControls';
import AccessibilitySettings from './components/AccessibilitySettings';
import CrisisResources from './components/CrisisResources';
import AccountManagement from './components/AccountManagement';
import ThemeCustomization from './components/ThemeCustomization';

const ProfileSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const settingsTabs = [
    {
      id: 'profile',
      label: 'Profile',
      icon: 'User',
      component: ProfileSection
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: 'Bell',
      component: NotificationSettings
    },
    {
      id: 'privacy',
      label: 'Privacy',
      icon: 'Shield',
      component: PrivacyControls
    },
    {
      id: 'accessibility',
      label: 'Accessibility',
      icon: 'Accessibility',
      component: AccessibilitySettings
    },
    {
      id: 'theme',
      label: 'Theme',
      icon: 'Palette',
      component: ThemeCustomization
    },
    {
      id: 'crisis',
      label: 'Crisis Resources',
      icon: 'Heart',
      component: CrisisResources
    },
    {
      id: 'account',
      label: 'Account',
      icon: 'Settings',
      component: AccountManagement
    }
  ];

  const ActiveComponent = settingsTabs.find(tab => tab.id === activeTab)?.component || ProfileSection;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Settings" size={20} className="text-primary" />
              </div>
              <h1 className="text-fluid-3xl font-heading font-semibold text-foreground">Profile & Settings</h1>
            </div>
            <p className="text-muted-foreground">
              Manage your account preferences, privacy controls, and personalize your mental wellness experience.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-card rounded-xl p-4 depth-md sticky top-24">
                <nav className="space-y-2">
                  {settingsTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => handleTabChange(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                    >
                      <Icon name={tab.icon} size={18} />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Mobile Tab Selector */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-full flex items-center justify-between p-4 bg-card rounded-xl depth-md"
              >
                <div className="flex items-center gap-3">
                  <Icon name={settingsTabs.find(tab => tab.id === activeTab)?.icon || 'User'} size={20} className="text-primary" />
                  <span className="font-heading font-medium text-foreground">
                    {settingsTabs.find(tab => tab.id === activeTab)?.label || 'Profile'}
                  </span>
                </div>
                <Icon name={isMobileMenuOpen ? 'ChevronUp' : 'ChevronDown'} size={20} className="text-muted-foreground" />
              </button>

              {isMobileMenuOpen && (
                <div className="mt-2 bg-card rounded-xl p-2 depth-md">
                  {settingsTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => handleTabChange(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                    >
                      <Icon name={tab.icon} size={18} />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Main Content */}
            <div className="flex-1">
              <ActiveComponent />
            </div>
          </div>
        </div>
      </main>

      <FloatingAIChat />
    </div>
  );
};

export default ProfileSettings;