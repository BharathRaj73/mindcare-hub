import React from 'react';
import Icon from '../../../components/AppIcon';

const MotivationalMessage = ({ selectedMood }) => {
  const getMotivationalContent = (mood) => {
    if (!mood) {
      return {
        title: "Ready to Track Your Mood?",
        message: "Taking time to understand your emotions is a powerful step toward better mental health. Every feeling is valid and worth acknowledging.",
        tips: [
          "Be honest about how you're feeling",
          "Remember that moods are temporary",
          "Small steps lead to big changes"
        ],
        icon: "Heart",
        color: "text-primary",
        bgColor: "bg-primary/10",
        borderColor: "border-primary/20"
      };
    }

    const motivationalContent = {
      5: {
        title: "Wonderful! You\'re Feeling Great! 😄",
        message: "It\'s amazing that you\'re experiencing such positive emotions. This is a perfect time to reflect on what\'s contributing to your happiness and how you can maintain this positive state.",
        tips: [
          "Celebrate this moment and what led to it",
          "Consider sharing your joy with someone you care about",
          "Take note of the activities that boost your mood"
        ],
        icon: "Sun",
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200"
      },
      4: {
        title: "You\'re in a Good Place! 😊",
        message: "Feeling happy is wonderful! This positive energy can be a great foundation for tackling challenges and connecting with others around you.",
        tips: [
          "Use this positive energy to tackle important tasks",
          "Reach out to friends or family",
          "Practice gratitude for what\'s going well"
        ],
        icon: "Smile",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200"
      },
      3: {
        title: "Neutral is Perfectly Normal 😐",
        message: "Feeling neutral or balanced is completely normal and healthy. Not every day needs to be extraordinary - sometimes steady and calm is exactly what we need.",
        tips: [
          "Use this stable mood to plan and organize",
          "Consider trying a new activity or hobby",
          "Practice mindfulness and stay present"
        ],
        icon: "Minus",
        color: "text-gray-600",
        bgColor: "bg-gray-50",
        borderColor: "border-gray-200"
      },
      2: {
        title: "It\'s Okay to Feel Down 😞",
        message: "Feeling sad is a natural part of the human experience. These feelings are temporary and acknowledging them is the first step toward feeling better.",
        tips: [
          "Be gentle and patient with yourself",
          "Try some light exercise or a walk outside",
          "Connect with a trusted friend or counselor"
        ],
        icon: "Cloud",
        color: "text-orange-600",
        bgColor: "bg-orange-50",
        borderColor: "border-orange-200"
      },
      1: {
        title: "You\'re Not Alone in This 😢",
        message: "Feeling very sad can be overwhelming, but remember that these intense emotions will pass. You're brave for acknowledging these feelings and taking steps to understand them.",
        tips: [
          "Consider reaching out to a mental health professional",
          "Practice deep breathing or meditation",
          "Remember: this feeling is temporary, you are strong"
        ],
        icon: "Heart",
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200"
      }
    };

    return motivationalContent[mood.value] || motivationalContent[3];
  };

  const content = getMotivationalContent(selectedMood);

  return (
    <div className={`p-4 sm:p-6 rounded-xl border ${content.bgColor} ${content.borderColor} depth-sm`}>
      <div className="flex items-start space-x-3">
        <div className={`flex-shrink-0 p-2 rounded-lg bg-white/50`}>
          <Icon name={content.icon} size={24} className={content.color} />
        </div>
        
        <div className="flex-1 space-y-3">
          <h3 className="text-fluid-lg font-heading font-semibold text-foreground">
            {content.title}
          </h3>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            {content.message}
          </p>
          
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground flex items-center space-x-1">
              <Icon name="Lightbulb" size={16} className={content.color} />
              <span>Helpful Tips:</span>
            </h4>
            <ul className="space-y-1">
              {content.tips.map((tip, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                  <Icon name="ArrowRight" size={14} className={`${content.color} mt-0.5 flex-shrink-0`} />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {selectedMood && (selectedMood.value === 1 || selectedMood.value === 2) && (
            <div className="mt-4 p-3 bg-white/70 rounded-lg border border-white/50">
              <div className="flex items-start space-x-2">
                <Icon name="Phone" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Need immediate support?</p>
                  <p className="text-xs text-muted-foreground">
                    Crisis Text Line: Text HOME to 741741 | National Suicide Prevention Lifeline: 988
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MotivationalMessage;