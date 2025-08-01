import React from 'react';
import Button from '../../../components/ui/Button';

const QuickResponseButtons = ({ onQuickResponse, disabled = false }) => {
  const quickResponses = [
    {
      id: 1,
      text: "I\'m feeling anxious",
      category: "anxiety"
    },
    {
      id: 2,
      text: "I need coping strategies",
      category: "coping"
    },
    {
      id: 3,
      text: "I\'m stressed about exams",
      category: "academic"
    },
    {
      id: 4,
      text: "I feel overwhelmed",
      category: "overwhelm"
    },
    {
      id: 5,
      text: "I need motivation",
      category: "motivation"
    },
    {
      id: 6,
      text: "I\'m having trouble sleeping",
      category: "sleep"
    }
  ];

  return (
    <div className="mb-4">
      <p className="text-sm text-muted-foreground mb-3 font-caption">
        Quick responses to get started:
      </p>
      <div className="flex flex-wrap gap-2">
        {quickResponses.map((response) => (
          <Button
            key={response.id}
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onQuickResponse(response.text)}
            className="text-xs"
          >
            {response.text}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickResponseButtons;