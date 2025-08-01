import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CrisisResources = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const emergencyContacts = [
    {
      id: 'suicide-prevention',
      title: 'National Suicide Prevention Lifeline',
      phone: '988',
      description: '24/7 free and confidential support for people in distress',
      details: `The 988 Suicide & Crisis Lifeline provides 24/7, free and confidential support for people in distress, prevention and crisis resources for you or your loved ones, and best practices for professionals in the United States.`,
      icon: 'Phone',
      color: 'error',
      urgent: true
    },
    {
      id: 'crisis-text',
      title: 'Crisis Text Line',
      phone: 'Text HOME to 741741',
      description: 'Free, 24/7 crisis support via text message',
      details: `Crisis Text Line serves anyone, in any type of crisis, providing access to free, 24/7 support via text message. Text HOME to 741741 to reach a trained Crisis Counselor.`,
      icon: 'MessageSquare',
      color: 'warning',
      urgent: true
    },
    {
      id: 'campus-counseling',
      title: 'Campus Counseling Center',
      phone: '(555) 123-HELP',
      description: 'On-campus mental health services for students',
      details: `Your university counseling center provides free, confidential counseling services to all enrolled students. Services include individual counseling, group therapy, crisis intervention, and mental health workshops.`,
      icon: 'Building',
      color: 'primary',
      urgent: false
    },
    {
      id: 'local-emergency',
      title: 'Local Emergency Services',
      phone: '911',
      description: 'For immediate medical or psychiatric emergencies',
      details: `Call 911 for immediate medical or psychiatric emergencies. This includes situations where someone is in immediate danger of harming themselves or others.`,
      icon: 'AlertTriangle',
      color: 'error',
      urgent: true
    }
  ];

  const mentalHealthResources = [
    {
      title: 'NAMI (National Alliance on Mental Illness)',
      description: 'Mental health education, support groups, and advocacy',
      website: 'nami.org',
      phone: '1-800-950-NAMI',
      icon: 'Users'
    },
    {
      title: 'Psychology Today Therapist Finder',
      description: 'Find mental health professionals in your area',
      website: 'psychologytoday.com',
      phone: 'Online Directory',
      icon: 'Search'
    },
    {
      title: 'Mental Health America',
      description: 'Mental health screening tools and resources',
      website: 'mhanational.org',
      phone: 'Online Resources',
      icon: 'Heart'
    },
    {
      title: 'Student Health Insurance',
      description: 'Check your coverage for mental health services',
      website: 'Contact your insurance provider',
      phone: 'See insurance card',
      icon: 'Shield'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      error: 'bg-error/10 border-error/30 text-error',
      warning: 'bg-warning/10 border-warning/30 text-warning',
      primary: 'bg-primary/10 border-primary/30 text-primary',
      success: 'bg-success/10 border-success/30 text-success'
    };
    return colorMap[color] || colorMap.primary;
  };

  const handleCall = (phone) => {
    if (phone.includes('Text')) {
      // For text-based services, show instructions
      alert(`To use Crisis Text Line:\n\nText HOME to 741741\n\nYou'll be connected with a trained Crisis Counselor.`);
    } else {
      // For phone numbers, initiate call
      window.location.href = `tel:${phone.replace(/[^\d]/g, '')}`;
    }
  };

  const toggleCard = (cardId) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
          <Icon name="Heart" size={20} className="text-error" />
        </div>
        <div>
          <h2 className="text-fluid-xl font-heading font-semibold text-foreground">Crisis Resources</h2>
          <p className="text-sm text-muted-foreground">Immediate help and mental health support</p>
        </div>
      </div>

      {/* Emergency Alert */}
      <div className="mb-8 p-4 rounded-lg bg-error/10 border border-error/30">
        <div className="flex items-start gap-3">
          <Icon name="AlertTriangle" size={20} className="text-error flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-heading font-semibold text-error mb-1">If you're in immediate danger</h3>
            <p className="text-sm text-error/80 mb-3">
              Call 911 or go to your nearest emergency room. Don't wait if you're having thoughts of harming yourself or others.
            </p>
            <Button
              variant="destructive"
              size="sm"
              iconName="Phone"
              iconPosition="left"
              onClick={() => handleCall('911')}
            >
              Call 911 Now
            </Button>
          </div>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="mb-8">
        <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Emergency Contacts</h3>
        <div className="space-y-4">
          {emergencyContacts.map((contact) => (
            <div key={contact.id} className={`rounded-lg border p-4 ${getColorClasses(contact.color)}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 ${getColorClasses(contact.color)}`}>
                    <Icon name={contact.icon} size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-semibold text-foreground mb-1">{contact.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{contact.description}</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button
                        variant={contact.urgent ? "destructive" : "outline"}
                        size="sm"
                        iconName="Phone"
                        iconPosition="left"
                        onClick={() => handleCall(contact.phone)}
                      >
                        {contact.phone}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName={expandedCard === contact.id ? "ChevronUp" : "ChevronDown"}
                        iconPosition="right"
                        onClick={() => toggleCard(contact.id)}
                      >
                        {expandedCard === contact.id ? "Less Info" : "More Info"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {expandedCard === contact.id && (
                <div className="mt-4 pt-4 border-t border-current/20">
                  <p className="text-sm text-foreground/80">{contact.details}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mental Health Resources */}
      <div>
        <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-4">Mental Health Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mentalHealthResources.map((resource, index) => (
            <div key={index} className="p-4 rounded-lg bg-muted/30 gentle-hover">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon name={resource.icon} size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-medium text-foreground mb-1">{resource.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{resource.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Icon name="Globe" size={14} className="text-muted-foreground" />
                      <span className="text-muted-foreground">{resource.website}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Icon name="Phone" size={14} className="text-muted-foreground" />
                      <span className="text-muted-foreground">{resource.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Plan Reminder */}
      <div className="mt-8 p-4 rounded-lg bg-success/10 border border-success/30">
        <div className="flex items-start gap-3">
          <Icon name="FileText" size={20} className="text-success flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-heading font-medium text-foreground mb-1">Create a Safety Plan</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Consider creating a personal safety plan with your counselor or therapist. This can include warning signs, 
              coping strategies, and people to contact during difficult times.
            </p>
            <Button
              variant="outline"
              size="sm"
              iconName="ExternalLink"
              iconPosition="right"
            >
              Learn About Safety Plans
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrisisResources;