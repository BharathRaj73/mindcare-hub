import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import HomepageDashboard from './pages/homepage-dashboard';
import AIChatbotInterface from './pages/ai-chatbot-interface';
import MoodTrackingDetail from './pages/mood-tracking-detail';
import WellnessTipsLibrary from './pages/wellness-tips-library';
import ProfileSettings from './pages/profile-settings';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AIChatbotInterface />} />
        <Route path="/homepage-dashboard" element={<HomepageDashboard />} />
        <Route path="/ai-chatbot-interface" element={<AIChatbotInterface />} />
        <Route path="/mood-tracking-detail" element={<MoodTrackingDetail />} />
        <Route path="/wellness-tips-library" element={<WellnessTipsLibrary />} />
        <Route path="/profile-settings" element={<ProfileSettings />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
