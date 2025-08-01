import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickActions = () => {
  const actions = [
    {
      id: 1,
      title: "Wellness Library",
      description: "Browse tips and resources",
      icon: "BookOpen",
      path: "/wellness-tips-library",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 2,
      title: "AI Support Chat",
      description: "Get instant mental health guidance",
      icon: "MessageCircle",
      path: "/ai-chatbot-interface",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: 3,
      title: "Profile Settings",
      description: "Customize your experience",
      icon: "Settings",
      path: "/profile-settings",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    }
  ];

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <h2 className="text-fluid-xl font-heading font-semibold text-foreground mb-4">
        Quick Actions
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {actions.map((action) => (
          <Link
            key={action.id}
            to={action.path}
            className="group p-4 rounded-lg border border-border gentle-hover transition-all duration-300 hover:depth-sm"
          >
            <div className={`w-10 h-10 ${action.bgColor} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200`}>
              <Icon name={action.icon} size={20} className={action.color} />
            </div>
            
            <h3 className="text-sm font-medium text-foreground mb-1 group-hover:text-primary transition-colors duration-200">
              {action.title}
            </h3>
            
            <p className="text-xs text-muted-foreground">
              {action.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;