import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ searchQuery, onSearchChange, resultCount }) => {
  return (
    <div className="relative mb-6">
      <div className="relative">
        <Input
          type="search"
          placeholder="Search wellness tips, coping strategies..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-12 pr-4"
        />
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground">
          <Icon name="Search" size={20} />
        </div>
      </div>
      {searchQuery && (
        <div className="mt-2 text-sm text-muted-foreground">
          {resultCount} tip{resultCount !== 1 ? 's' : ''} found for "{searchQuery}"
        </div>
      )}
    </div>
  );
};

export default SearchBar;