import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const ProfileSection = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@university.edu",
    phone: "+1 (555) 123-4567",
    university: "State University",
    major: "Psychology",
    year: "Junior"
  });

  const [editData, setEditData] = useState(profileData);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(profileData);
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-fluid-xl font-heading font-semibold text-foreground">Profile Information</h2>
        {!isEditing && (
          <Button
            variant="outline"
            size="sm"
            iconName="Edit2"
            iconPosition="left"
            onClick={handleEdit}
          >
            Edit Profile
          </Button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
        <div className="relative">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
              alt="Profile Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center depth-sm hover:depth-md transition-all duration-200">
            <Icon name="Camera" size={16} />
          </button>
        </div>
        
        <div className="flex-1">
          <h3 className="text-fluid-lg font-heading font-medium text-foreground mb-1">
            {profileData.firstName} {profileData.lastName}
          </h3>
          <p className="text-muted-foreground font-caption">{profileData.email}</p>
          <p className="text-sm text-muted-foreground mt-1">
            {profileData.year} • {profileData.major} • {profileData.university}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="First Name"
          type="text"
          value={isEditing ? editData.firstName : profileData.firstName}
          onChange={(e) => handleInputChange('firstName', e.target.value)}
          disabled={!isEditing}
          className="mb-4"
        />

        <Input
          label="Last Name"
          type="text"
          value={isEditing ? editData.lastName : profileData.lastName}
          onChange={(e) => handleInputChange('lastName', e.target.value)}
          disabled={!isEditing}
          className="mb-4"
        />

        <Input
          label="Email Address"
          type="email"
          value={isEditing ? editData.email : profileData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          disabled={!isEditing}
          className="mb-4"
        />

        <Input
          label="Phone Number"
          type="tel"
          value={isEditing ? editData.phone : profileData.phone}
          onChange={(e) => handleInputChange('phone', e.target.value)}
          disabled={!isEditing}
          className="mb-4"
        />

        <Input
          label="University"
          type="text"
          value={isEditing ? editData.university : profileData.university}
          onChange={(e) => handleInputChange('university', e.target.value)}
          disabled={!isEditing}
          className="mb-4"
        />

        <Input
          label="Major"
          type="text"
          value={isEditing ? editData.major : profileData.major}
          onChange={(e) => handleInputChange('major', e.target.value)}
          disabled={!isEditing}
          className="mb-4"
        />
      </div>

      {isEditing && (
        <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-border">
          <Button
            variant="default"
            iconName="Check"
            iconPosition="left"
            onClick={handleSave}
            className="sm:w-auto"
          >
            Save Changes
          </Button>
          <Button
            variant="outline"
            iconName="X"
            iconPosition="left"
            onClick={handleCancel}
            className="sm:w-auto"
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProfileSection;