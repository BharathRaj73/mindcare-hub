import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CrisisResourcesPanel = ({ isVisible, onClose }) => {
  const [selectedResource, setSelectedResource] = useState(null);

  const crisisResources = [
    {
      id: 1,
      name: "National Suicide Prevention Lifeline",
      phone: "988",
      description: "24/7 free and confidential support for people in distress",
      type: "crisis",
      available: "24/7"
    },
    {
      id: 2,
      name: "Crisis Text Line",
      phone: "Text HOME to 741741",
      description: "Free, 24/7 support for those in crisis",
      type: "text",
      available: "24/7"
    },
    {
      id: 3,
      name: "SAMHSA National Helpline",
      phone: "1-800-662-4357",
      description: "Treatment referral and information service",
      type: "helpline",
      available: "24/7"
    },
    {
      id: 4,
      name: "Campus Counseling Center",
      phone: "(555) 123-4567",
      description: "Your university\'s mental health services",
      type: "campus",
      available: "Mon-Fri 8AM-5PM"
    }
  ];

  const emergencyContacts = [
    {
      id: 1,
      name: "Emergency Services",
      phone: "911",
      description: "For immediate life-threatening emergencies",
      type: "emergency"
    },
    {
      id: 2,
      name: "Campus Security",
      phone: "(555) 123-0000",
      description: "24/7 campus safety and security",
      type: "security"
    }
  ];

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-300 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto depth-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-error rounded-full flex items-center justify-center">
              <Icon name="Shield" size={20} color="white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Crisis Resources</h2>
              <p className="text-sm text-muted-foreground">Immediate help is available</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
          >
            <span className="sr-only">Close</span>
          </Button>
        </div>

        {/* Emergency Notice */}
        <div className="p-6 bg-error/10 border-b border-border">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-error mb-1">If you're in immediate danger</h3>
              <p className="text-sm text-foreground mb-3">
                Please call 911 or go to your nearest emergency room immediately.
              </p>
              <div className="flex flex-wrap gap-2">
                {emergencyContacts.map((contact) => (
                  <a
                    key={contact.id}
                    href={`tel:${contact.phone}`}
                    className="inline-flex items-center space-x-2 px-3 py-2 bg-error text-error-foreground rounded-lg text-sm font-medium hover:bg-error/90 transition-colors duration-200"
                  >
                    <Icon name="Phone" size={16} />
                    <span>{contact.phone}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Crisis Resources */}
        <div className="p-6">
          <h3 className="font-medium text-foreground mb-4">Mental Health Crisis Support</h3>
          <div className="space-y-4">
            {crisisResources.map((resource) => (
              <div
                key={resource.id}
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors duration-200"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-foreground">{resource.name}</h4>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                    {resource.available}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{resource.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-mono text-foreground">{resource.phone}</span>
                  <div className="flex space-x-2">
                    <a
                      href={`tel:${resource.phone.replace(/[^\d]/g, '')}`}
                      className="inline-flex items-center space-x-1 px-3 py-1 bg-primary text-primary-foreground rounded text-xs font-medium hover:bg-primary/90 transition-colors duration-200"
                    >
                      <Icon name="Phone" size={14} />
                      <span>Call</span>
                    </a>
                    {resource.type === 'text' && (
                      <a
                        href={`sms:741741?body=HOME`}
                        className="inline-flex items-center space-x-1 px-3 py-1 bg-secondary text-secondary-foreground rounded text-xs font-medium hover:bg-secondary/90 transition-colors duration-200"
                      >
                        <Icon name="MessageSquare" size={14} />
                        <span>Text</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Information */}
        <div className="p-6 bg-muted/30 border-t border-border">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-2">Remember</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• You are not alone in this</li>
                <li>• Seeking help is a sign of strength</li>
                <li>• These feelings are temporary</li>
                <li>• Professional help is available 24/7</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrisisResourcesPanel;