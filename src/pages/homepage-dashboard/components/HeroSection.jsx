import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  return (
    <div className="text-center mb-8">
      <div className="mb-6">
        <h1 className="text-fluid-3xl font-heading font-semibold text-foreground mb-4">
          Welcome to Your Mental Wellness Journey
        </h1>
        <p className="text-fluid-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Take control of your mental health with daily mood tracking, personalized wellness tips, and AI-powered support designed specifically for students.
        </p>
      </div>
      
      <Link to="/mood-tracking-detail">
        <Button 
          variant="default" 
          size="lg" 
          className="px-8 py-4 text-fluid-base font-medium depth-md hover:depth-lg transition-all duration-300"
        >
          Start Tracking Your Mood
        </Button>
      </Link>
    </div>
  );
};

export default HeroSection;