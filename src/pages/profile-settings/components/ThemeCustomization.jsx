import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ThemeCustomization = () => {
  const [selectedTheme, setSelectedTheme] = useState('default');
  const [customColors, setCustomColors] = useState({
    primary: '#1976D2',
    accent: '#F8BBD9',
    background: '#FAFAFA'
  });

  const themeOptions = [
    {
      id: 'default',
      name: 'Calming Blue',
      description: 'Soft blues and pastels for a peaceful experience',
      colors: {
        primary: '#1976D2',
        secondary: '#E3F2FD',
        accent: '#F8BBD9',
        background: '#FAFAFA'
      },
      preview: 'bg-gradient-to-br from-blue-100 to-pink-100'
    },
    {
      id: 'warm',
      name: 'Warm Sunset',
      description: 'Warm oranges and soft yellows for comfort',
      colors: {
        primary: '#FF6B35',
        secondary: '#FFF3E0',
        accent: '#FFE0B2',
        background: '#FFFEF7'
      },
      preview: 'bg-gradient-to-br from-orange-100 to-yellow-100'
    },
    {
      id: 'nature',
      name: 'Nature Green',
      description: 'Calming greens inspired by nature',
      colors: {
        primary: '#4CAF50',
        secondary: '#E8F5E8',
        accent: '#C8E6C9',
        background: '#F9FBF9'
      },
      preview: 'bg-gradient-to-br from-green-100 to-emerald-100'
    },
    {
      id: 'lavender',
      name: 'Lavender Dreams',
      description: 'Soft purples for relaxation and mindfulness',
      colors: {
        primary: '#9C27B0',
        secondary: '#F3E5F5',
        accent: '#E1BEE7',
        background: '#FEFBFF'
      },
      preview: 'bg-gradient-to-br from-purple-100 to-pink-100'
    },
    {
      id: 'ocean',
      name: 'Ocean Breeze',
      description: 'Deep blues and teals for tranquility',
      colors: {
        primary: '#0097A7',
        secondary: '#E0F2F1',
        accent: '#B2DFDB',
        background: '#F7FDFC'
      },
      preview: 'bg-gradient-to-br from-cyan-100 to-teal-100'
    },
    {
      id: 'monochrome',
      name: 'Minimal Monochrome',
      description: 'Clean grays for focused, distraction-free use',
      colors: {
        primary: '#424242',
        secondary: '#F5F5F5',
        accent: '#E0E0E0',
        background: '#FFFFFF'
      },
      preview: 'bg-gradient-to-br from-gray-100 to-slate-100'
    }
  ];

  const handleThemeSelect = (themeId) => {
    setSelectedTheme(themeId);
    const theme = themeOptions.find(t => t.id === themeId);
    if (theme) {
      setCustomColors(theme.colors);
    }
  };

  const handleColorChange = (colorKey, value) => {
    setCustomColors(prev => ({
      ...prev,
      [colorKey]: value
    }));
  };

  const applyTheme = () => {
    // Mock theme application
    alert(`Theme "${themeOptions.find(t => t.id === selectedTheme)?.name}" applied successfully!`);
  };

  const resetToDefault = () => {
    setSelectedTheme('default');
    setCustomColors(themeOptions[0].colors);
  };

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Palette" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-fluid-xl font-heading font-semibold text-foreground">Theme Customization</h2>
          <p className="text-sm text-muted-foreground">Personalize your app's appearance for better comfort</p>
        </div>
      </div>

      {/* Theme Selection */}
      <div className="mb-8">
        <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Choose a Theme</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {themeOptions.map((theme) => (
            <div
              key={theme.id}
              className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                selectedTheme === theme.id
                  ? 'border-primary bg-primary/5' :'border-border bg-muted/30 hover:border-primary/50'
              }`}
              onClick={() => handleThemeSelect(theme.id)}
            >
              {/* Theme Preview */}
              <div className={`w-full h-20 rounded-lg mb-3 ${theme.preview} relative overflow-hidden`}>
                <div className="absolute inset-2 bg-white/80 rounded-md flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full" style={{ backgroundColor: theme.colors.primary }}></div>
                </div>
                {selectedTheme === theme.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} className="text-primary-foreground" />
                  </div>
                )}
              </div>
              
              <h4 className="font-heading font-medium text-foreground mb-1">{theme.name}</h4>
              <p className="text-sm text-muted-foreground">{theme.description}</p>
              
              {/* Color Palette Preview */}
              <div className="flex gap-1 mt-3">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.primary }}></div>
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.secondary }}></div>
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: theme.colors.accent }}></div>
                <div className="w-4 h-4 rounded-full border border-border" style={{ backgroundColor: theme.colors.background }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Color Adjustment */}
      <div className="mb-8">
        <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Fine-tune Colors</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-3">
            <label className="block text-sm font-medium text-foreground">Primary Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customColors.primary}
                onChange={(e) => handleColorChange('primary', e.target.value)}
                className="w-12 h-12 rounded-lg border border-border cursor-pointer"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={customColors.primary}
                  onChange={(e) => handleColorChange('primary', e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-foreground">Accent Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customColors.accent}
                onChange={(e) => handleColorChange('accent', e.target.value)}
                className="w-12 h-12 rounded-lg border border-border cursor-pointer"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={customColors.accent}
                  onChange={(e) => handleColorChange('accent', e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-foreground">Background Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customColors.background}
                onChange={(e) => handleColorChange('background', e.target.value)}
                className="w-12 h-12 rounded-lg border border-border cursor-pointer"
              />
              <div className="flex-1">
                <input
                  type="text"
                  value={customColors.background}
                  onChange={(e) => handleColorChange('background', e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Theme Preview */}
      <div className="mb-8">
        <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Preview</h3>
        <div className="p-6 rounded-xl border border-border" style={{ backgroundColor: customColors.background }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: customColors.primary }}>
              <Icon name="Heart" size={20} color="white" />
            </div>
            <div>
              <h4 className="font-heading font-semibold" style={{ color: customColors.primary }}>
                MindCare Hub
              </h4>
              <p className="text-sm text-muted-foreground">Your mental wellness companion</p>
            </div>
          </div>
          
          <div className="flex gap-3 mb-4">
            <button
              className="px-4 py-2 rounded-lg text-white font-medium"
              style={{ backgroundColor: customColors.primary }}
            >
              Track Mood
            </button>
            <button
              className="px-4 py-2 rounded-lg border font-medium"
              style={{ 
                backgroundColor: customColors.accent,
                borderColor: customColors.primary,
                color: customColors.primary
              }}
            >
              View Tips
            </button>
          </div>
          
          <div className="p-4 rounded-lg" style={{ backgroundColor: customColors.accent }}>
            <p className="text-sm" style={{ color: customColors.primary }}>
              This is how your app will look with the selected theme. The colors create a calming and supportive environment for your mental wellness journey.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="default"
          iconName="Check"
          iconPosition="left"
          onClick={applyTheme}
          className="sm:w-auto"
        >
          Apply Theme
        </Button>
        <Button
          variant="outline"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={resetToDefault}
          className="sm:w-auto"
        >
          Reset to Default
        </Button>
      </div>

      {/* Theme Guidelines */}
      <div className="mt-8 p-4 rounded-lg bg-muted/50 border border-border">
        <div className="flex items-start gap-3">
          <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-heading font-medium text-foreground mb-1">Therapeutic Color Guidelines</h4>
            <p className="text-sm text-muted-foreground">
              Our themes are designed with color psychology in mind to support mental wellness. 
              Cool colors like blues and greens promote calmness, while warm colors can provide comfort and energy. 
              Choose colors that make you feel safe and supported.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeCustomization;