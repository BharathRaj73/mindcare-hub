import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import FloatingAIChat from '../../components/ui/FloatingAIChat';
import MoodSelector from './components/MoodSelector';
import ContextTags from './components/ContextTags';
import IntensitySlider from './components/IntensitySlider';
import ReflectionTextArea from './components/ReflectionTextArea';
import DateTimeSelector from './components/DateTimeSelector';
import MotivationalMessage from './components/MotivationalMessage';
import ProgressIndicator from './components/ProgressIndicator';

const MoodTrackingDetail = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Form state
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [intensity, setIntensity] = useState(5);
  const [reflection, setReflection] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState(new Date().toTimeString().slice(0, 5));

  // Progress tracking
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSections, setCompletedSections] = useState([]);

  // Update completed sections based on form state
  useEffect(() => {
    const completed = [];
    if (selectedMood) completed.push('mood');
    if (selectedTags.length > 0) completed.push('context');
    if (intensity !== 5) completed.push('intensity');
    if (reflection.trim().length > 0) completed.push('reflection');
    if (selectedDate && selectedTime) completed.push('datetime');
    
    setCompletedSections(completed);
  }, [selectedMood, selectedTags, intensity, reflection, selectedDate, selectedTime]);

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    if (currentStep === 0) setCurrentStep(1);
  };

  const handleTagToggle = (tagId) => {
    setSelectedTags(prev => 
      prev.includes(tagId) 
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
    if (currentStep === 1) setCurrentStep(2);
  };

  const handleIntensityChange = (value) => {
    setIntensity(value);
    if (currentStep === 2) setCurrentStep(3);
  };

  const handleReflectionChange = (value) => {
    setReflection(value);
    if (currentStep === 3 && value.trim().length > 0) setCurrentStep(4);
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleTimeChange = (time) => {
    setSelectedTime(time);
  };

  const handleSaveEntry = async () => {
    if (!selectedMood) {
      alert('Please select a mood before saving your entry.');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const moodEntry = {
      id: Date.now(),
      mood: selectedMood,
      tags: selectedTags,
      intensity,
      reflection: reflection.trim(),
      date: selectedDate,
      time: selectedTime,
      timestamp: new Date().toISOString()
    };

    // Save to localStorage (mock database)
    const existingEntries = JSON.parse(localStorage.getItem('moodEntries') || '[]');
    existingEntries.push(moodEntry);
    localStorage.setItem('moodEntries', JSON.stringify(existingEntries));

    setIsLoading(false);
    setShowSuccess(true);

    // Show success message then redirect
    setTimeout(() => {
      navigate('/homepage-dashboard');
    }, 2000);
  };

  const canSave = selectedMood !== null;
  const totalSteps = 5;

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 min-h-screen flex items-center justify-center p-4">
          <div className="max-w-md w-full text-center space-y-6">
            <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto">
              <Icon name="Check" size={40} color="white" />
            </div>
            <div>
              <h2 className="text-fluid-2xl font-heading font-semibold text-foreground mb-2">
                Entry Saved Successfully!
              </h2>
              <p className="text-muted-foreground">
                Your mood has been tracked. You're doing great by taking care of your mental health!
              </p>
            </div>
            <div className="flex items-center justify-center space-x-2 text-success">
              <Icon name="Heart" size={20} />
              <span className="text-sm font-medium">Redirecting to dashboard...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <FloatingAIChat />
      
      <div className="pt-16">
        {/* Header Section */}
        <div className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between mb-4">
              <Link 
                to="/homepage-dashboard"
                className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <Icon name="ArrowLeft" size={20} />
                <span className="text-sm font-medium">Back to Dashboard</span>
              </Link>
              
              <div className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
            
            <div className="space-y-2">
              <h1 className="text-fluid-3xl font-heading font-semibold text-foreground">
                Track Your Mood
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Take a moment to reflect on how you're feeling. This information helps you understand your emotional patterns and build better mental health habits.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Progress Indicator */}
          <div className="mb-8">
            <ProgressIndicator 
              currentStep={currentStep}
              totalSteps={totalSteps}
              completedSections={completedSections}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Mood Selection */}
              <div className="bg-card rounded-xl p-6 depth-sm">
                <MoodSelector 
                  selectedMood={selectedMood}
                  onMoodSelect={handleMoodSelect}
                />
              </div>

              {/* Context Tags */}
              <div className="bg-card rounded-xl p-6 depth-sm">
                <ContextTags 
                  selectedTags={selectedTags}
                  onTagToggle={handleTagToggle}
                />
              </div>

              {/* Motivational Message */}
              <MotivationalMessage selectedMood={selectedMood} />
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Intensity Slider */}
              <div className="bg-card rounded-xl p-6 depth-sm">
                <IntensitySlider 
                  intensity={intensity}
                  onIntensityChange={handleIntensityChange}
                />
              </div>

              {/* Reflection Text Area */}
              <div className="bg-card rounded-xl p-6 depth-sm">
                <ReflectionTextArea 
                  reflection={reflection}
                  onReflectionChange={handleReflectionChange}
                />
              </div>

              {/* Date Time Selector */}
              <div className="bg-card rounded-xl p-6 depth-sm">
                <DateTimeSelector 
                  selectedDate={selectedDate}
                  selectedTime={selectedTime}
                  onDateChange={handleDateChange}
                  onTimeChange={handleTimeChange}
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8 flex justify-center">
            <div className="w-full max-w-md">
              <Button
                variant={canSave ? "default" : "outline"}
                size="lg"
                fullWidth
                loading={isLoading}
                disabled={!canSave}
                onClick={handleSaveEntry}
                iconName={canSave ? "Save" : "AlertCircle"}
                iconPosition="left"
                className="h-14"
              >
                {isLoading ? 'Saving Your Entry...' : canSave ?'Save Mood Entry' : 'Select a Mood to Continue'}
              </Button>
              
              {!canSave && (
                <p className="text-center text-sm text-muted-foreground mt-2">
                  Please select how you're feeling to save your entry
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoodTrackingDetail;