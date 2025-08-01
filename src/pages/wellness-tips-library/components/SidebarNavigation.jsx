import React from 'react';
import Icon from '../../../components/AppIcon';

const SidebarNavigation = ({ categories, activeCategory, onCategoryChange, bookmarkCount }) => {
  const navigationItems = [
    { id: 'all', name: 'All Tips', icon: 'Grid3X3', count: null },
    { id: 'bookmarked', name: 'Bookmarked', icon: 'Bookmark', count: bookmarkCount },
    ...categories.map(cat => ({ ...cat, count: cat.tipCount }))
  ];

  return (
    <div className="w-64 bg-card rounded-xl p-6 depth-sm h-fit sticky top-24">
      <h2 className="text-fluid-lg font-heading font-semibold text-foreground mb-6">
        Browse Categories
      </h2>
      
      <nav className="space-y-2">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onCategoryChange(item.id)}
            className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors duration-200 ${
              activeCategory === item.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Icon name={item.icon} size={18} />
              <span className="font-medium">{item.name}</span>
            </div>
            {item.count !== null && (
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeCategory === item.id
                  ? 'bg-primary-foreground/20 text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}>
                {item.count}
              </span>
            )}
          </button>
        ))}
      </nav>
      
      <div className="mt-8 p-4 bg-accent/20 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="Lightbulb" size={18} className="text-primary" />
          <span className="font-medium text-foreground">Pro Tip</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Bookmark tips that work for you to build your personal wellness toolkit.
        </p>
      </div>
    </div>
  );
};

export default SidebarNavigation;