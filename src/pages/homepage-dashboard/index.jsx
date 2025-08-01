import React from 'react';
import Header from '../../components/ui/Header';
import FloatingAIChat from '../../components/ui/FloatingAIChat';
import HeroSection from './components/HeroSection';
import MoodTracker from './components/MoodTracker';
import RecentMoodEntries from './components/RecentMoodEntries';
import DailyWellnessTip from './components/DailyWellnessTip';
import MotivationalQuote from './components/MotivationalQuote';
import QuickActions from './components/QuickActions';

const HomepageDashboard = () => {
  return (
    <div className="min-h-screen bg-background ambient-gradient">
      <Header />
      
      <main className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="mb-8">
            <HeroSection />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Left Column */}
            <div className="space-y-8">
              <MoodTracker />
              <DailyWellnessTip />
              <QuickActions />
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              <RecentMoodEntries />
              <MotivationalQuote />
            </div>
          </div>

          {/* Bottom Section - Full Width */}
          <div className="text-center py-8">
            <div className="bg-card rounded-xl p-8 depth-md">
              <h2 className="text-fluid-2xl font-heading font-semibold text-foreground mb-4">
                Your Mental Health Matters
              </h2>
              <p className="text-fluid-base text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-6">
                Remember that seeking help is a sign of strength, not weakness. Our platform provides tools and resources to support your mental wellness journey, but professional help is always available when you need it.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>24/7 Crisis Support: 988</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span>Campus Counseling Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  <span>Confidential &amp; Secure</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FloatingAIChat />
    </div>
  );
};

export default HomepageDashboard;