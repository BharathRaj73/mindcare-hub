import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ChatMessage from './components/ChatMessage';
import QuickResponseButtons from './components/QuickResponseButtons';
import ChatInput from './components/ChatInput';
import InteractiveCard from './components/InteractiveCard';
import CrisisResourcesPanel from './components/CrisisResourcesPanel';

const AIChatbotInterface = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickResponses, setShowQuickResponses] = useState(true);
  const [showCrisisPanel, setShowCrisisPanel] = useState(false);
  const [conversationStarted, setConversationStarted] = useState(false);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Initial welcome message
  useEffect(() => {
    const welcomeMessage = {
      id: 1,
      message: `Hello! I'm your AI mental health companion. I'm here to provide support, coping strategies, and a safe space to talk about how you're feeling.\n\nHow can I help you today?`,isUser: false,timestamp: new Date(),type: 'text'
    };
    setMessages([welcomeMessage]);
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Crisis detection keywords
    const crisisKeywords = ['suicide', 'kill myself', 'end it all', 'hurt myself', 'die', 'hopeless'];
    const isCrisis = crisisKeywords.some(keyword => lowerMessage.includes(keyword));
    
    if (isCrisis) {
      return {
        message: `I'm really concerned about what you're sharing with me. Your safety is the most important thing right now. Please know that you don't have to go through this alone.\n\nI strongly encourage you to reach out to a crisis counselor who can provide immediate support. Would you like me to show you some crisis resources?`,
        type: 'crisis',
        showCrisisButton: true
      };
    }

    // Anxiety responses
    if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety') || lowerMessage.includes('worried')) {
      return {
        message: `I understand you're feeling anxious. Anxiety is very common among students, and there are effective ways to manage it.\n\nWould you like to try a quick breathing exercise? It can help calm your nervous system and reduce anxiety symptoms.`,
        type: 'anxiety',
        interactiveCard: {
          type: 'breathing',
          data: {
            duration: 300,
            description: "A 5-minute guided breathing exercise to help reduce anxiety."
          }
        }
      };
    }

    // Stress responses
    if (lowerMessage.includes('stressed') || lowerMessage.includes('stress') || lowerMessage.includes('overwhelmed')) {
      return {
        message: `It sounds like you're dealing with a lot of stress right now. That's completely understandable, especially as a student.\n\nHere are some immediate coping strategies that might help:\n\n• Take deep breaths and focus on the present moment\n• Break large tasks into smaller, manageable steps\n• Practice the 5-4-3-2-1 grounding technique\n• Take short breaks every hour\n• Remember that it's okay to ask for help\n\nHow would you rate your current stress level?`,
        type: 'stress',
        interactiveCard: {
          type: 'mood-checkin'
        }
      };
    }

    // Exam/academic stress
    if (lowerMessage.includes('exam') || lowerMessage.includes('test') || lowerMessage.includes('academic')) {
      return {
        message: `Academic stress is really challenging, and you're not alone in feeling this way. Many students experience exam anxiety.\n\nHere are some strategies that can help:\n\n• Create a realistic study schedule\n• Use active recall and spaced repetition\n• Take regular breaks (try the Pomodoro Technique)\n• Get enough sleep and eat well\n• Practice relaxation techniques before exams\n• Remember that one exam doesn't define you\n\nWould you like some specific study tips or relaxation techniques?`,
        type: 'academic'
      };
    }

    // Sleep issues
    if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia') || lowerMessage.includes('tired')) {
      return {
        message: `Sleep issues can really impact your mental health and academic performance. Good sleep hygiene is crucial for wellbeing.\n\nHere are some tips for better sleep:\n\n• Keep a consistent sleep schedule\n• Create a relaxing bedtime routine\n• Avoid screens 1 hour before bed\n• Keep your room cool, dark, and quiet\n• Limit caffeine after 2 PM\n• Try progressive muscle relaxation\n\nWould you like me to guide you through a relaxation exercise?`,
        type: 'sleep',
        interactiveCard: {
          type: 'breathing',
          data: {
            duration: 600,
            description: "A 10-minute relaxation exercise to help you prepare for sleep."
          }
        }
      };
    }

    // Motivation/depression
    if (lowerMessage.includes('motivation') || lowerMessage.includes('depressed') || lowerMessage.includes('sad')) {
      return {
        message: `I hear that you're struggling with motivation right now. These feelings are valid, and it's okay to have difficult days.\n\nSome gentle strategies that might help:\n\n• Start with very small, achievable goals\n• Celebrate small wins\n• Connect with friends or family\n• Spend time in nature or sunlight\n• Engage in activities you used to enjoy\n• Practice self-compassion\n\nRemember, seeking professional help is always an option and shows strength, not weakness.\n\nHow are you feeling right now?`,
        type: 'motivation',
        interactiveCard: {
          type: 'mood-checkin'
        }
      };
    }

    // Coping strategies request
    if (lowerMessage.includes('coping') || lowerMessage.includes('strategies') || lowerMessage.includes('help')) {
      return {
        message: `I'm glad you're looking for healthy coping strategies. Here are some evidence-based techniques that many students find helpful:\n\n**Immediate Relief:**\n• Deep breathing exercises\n• Progressive muscle relaxation\n• 5-4-3-2-1 grounding technique\n• Cold water on your face or wrists\n\n**Long-term Strategies:**\n• Regular exercise or movement\n• Journaling or expressive writing\n• Mindfulness meditation\n• Social connection\n• Creative activities\n• Maintaining routines\n\nWould you like me to guide you through any of these techniques?`,
        type: 'coping',
        interactiveCard: {
          type: 'resources',
          data: {
            resources: [
              {
                title: "Mindfulness Apps",
                description: "Headspace, Calm, Insight Timer",
                url: "#"
              },
              {
                title: "Crisis Text Line",
                description: "Text HOME to 741741",
                url: "#"
              },
              {
                title: "Campus Counseling",
                description: "Free counseling services",
                url: "#"
              }
            ]
          }
        }
      };
    }

    // Default supportive response
    const supportiveResponses = [
      `Thank you for sharing that with me. It takes courage to reach out when you're struggling. Can you tell me more about what's been on your mind lately?`,
      `I'm here to listen and support you. What's been the most challenging part of your day today?`,
      `It sounds like you're going through a difficult time. Remember that your feelings are valid, and you don't have to face this alone. What kind of support would be most helpful right now?`,
      `I appreciate you trusting me with your thoughts. Sometimes just talking about what we're experiencing can be the first step toward feeling better. How long have you been feeling this way?`
    ];

    return {
      message: supportiveResponses[Math.floor(Math.random() * supportiveResponses.length)],
      type: 'supportive'
    };
  };

  const handleSendMessage = async (messageText) => {
    if (!messageText.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      message: messageText,
      isUser: true,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setShowQuickResponses(false);
    setConversationStarted(true);

    // Show typing indicator
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = generateAIResponse(messageText);
      
      const aiMessage = {
        id: Date.now() + 1,
        message: aiResponse.message,
        isUser: false,
        timestamp: new Date(),
        type: aiResponse.type || 'text',
        interactiveCard: aiResponse.interactiveCard,
        showCrisisButton: aiResponse.showCrisisButton
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
  };

  const handleQuickResponse = (responseText) => {
    handleSendMessage(responseText);
  };

  const handleInteractiveComplete = (data) => {
    if (data) {
      const responseMessage = `Thank you for sharing. I've noted that you're feeling ${data.label?.toLowerCase() || 'this way'}. Your emotional awareness is an important step in taking care of your mental health.`;
      
      setTimeout(() => {
        const followUpMessage = {
          id: Date.now(),
          message: responseMessage,
          isUser: false,
          timestamp: new Date(),
          type: 'followup'
        };
        setMessages(prev => [...prev, followUpMessage]);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border depth-sm flex-shrink-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link
                to="/homepage-dashboard"
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors duration-200"
              >
                <Icon name="ArrowLeft" size={20} />
              </Link>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Brain" size={20} color="white" />
                </div>
                <div>
                  <h1 className="font-semibold text-foreground">AI Mental Health Support</h1>
                  <p className="text-sm text-muted-foreground">Always here to listen</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCrisisPanel(true)}
                iconName="Shield"
                iconPosition="left"
                className="text-error border-error hover:bg-error hover:text-error-foreground"
              >
                Crisis Resources
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        {/* Messages Area */}
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6"
        >
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id}>
                <ChatMessage
                  message={message.message}
                  isUser={message.isUser}
                  timestamp={message.timestamp}
                />
                
                {/* Interactive Cards */}
                {message.interactiveCard && (
                  <InteractiveCard
                    type={message.interactiveCard.type}
                    data={message.interactiveCard.data}
                    onComplete={handleInteractiveComplete}
                  />
                )}

                {/* Crisis Button */}
                {message.showCrisisButton && (
                  <div className="flex justify-center my-4">
                    <Button
                      variant="outline"
                      onClick={() => setShowCrisisPanel(true)}
                      iconName="Shield"
                      iconPosition="left"
                      className="text-error border-error hover:bg-error hover:text-error-foreground"
                    >
                      View Crisis Resources
                    </Button>
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <ChatMessage isTyping={true} />
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="flex-shrink-0 border-t border-border bg-card">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            {/* Quick Responses */}
            {showQuickResponses && !conversationStarted && (
              <QuickResponseButtons
                onQuickResponse={handleQuickResponse}
                disabled={isTyping}
              />
            )}

            {/* Chat Input */}
            <ChatInput
              onSendMessage={handleSendMessage}
              disabled={isTyping}
            />

            {/* Privacy Notice */}
            <div className="mt-3 text-center">
              <p className="text-xs text-muted-foreground">
                This AI provides support but is not a replacement for professional mental health care.
                <br />
                Your conversations are private and not stored permanently.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Crisis Resources Panel */}
      <CrisisResourcesPanel
        isVisible={showCrisisPanel}
        onClose={() => setShowCrisisPanel(false)}
      />
    </div>
  );
};

export default AIChatbotInterface;