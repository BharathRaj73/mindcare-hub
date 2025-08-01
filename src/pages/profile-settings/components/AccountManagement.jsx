import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AccountManagement = () => {
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePasswordSubmit = () => {
    // Mock password change logic
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    if (passwordData.currentPassword !== 'student123') {
      alert('Current password is incorrect');
      return;
    }
    alert('Password changed successfully!');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setShowPasswordChange(false);
  };

  const handleDataExport = () => {
    // Mock data export
    const exportData = {
      profile: {
        name: "Sarah Johnson",
        email: "sarah.johnson@university.edu",
        joinDate: "2024-01-15"
      },
      moodEntries: [
        { date: "2024-07-30", mood: "happy", notes: "Great day at university" },
        { date: "2024-07-29", mood: "neutral", notes: "Regular study day" }
      ],
      settings: {
        notifications: true,
        privacy: "standard"
      }
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mindcare-hub-data-export.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAccountDeletion = () => {
    if (deleteConfirmText !== 'DELETE MY ACCOUNT') {
      alert('Please type "DELETE MY ACCOUNT" to confirm');
      return;
    }
    alert('Account deletion request submitted. You will receive a confirmation email within 24 hours.');
    setShowDeleteConfirm(false);
    setDeleteConfirmText('');
  };

  const accountActions = [
    {
      title: 'Change Password',
      description: 'Update your account password for better security',
      icon: 'Lock',
      action: () => setShowPasswordChange(true),
      variant: 'outline'
    },
    {
      title: 'Export My Data',
      description: 'Download all your data in JSON format',
      icon: 'Download',
      action: handleDataExport,
      variant: 'outline'
    },
    {
      title: 'Two-Factor Authentication',
      description: 'Add an extra layer of security to your account',
      icon: 'Shield',
      action: () => alert('Two-factor authentication setup coming soon!'),
      variant: 'outline'
    },
    {
      title: 'Login History',
      description: 'View recent login activity and sessions',
      icon: 'History',
      action: () => alert('Login history feature coming soon!'),
      variant: 'outline'
    }
  ];

  return (
    <div className="bg-card rounded-xl p-6 depth-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Settings" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="text-fluid-xl font-heading font-semibold text-foreground">Account Management</h2>
          <p className="text-sm text-muted-foreground">Manage your account settings and security</p>
        </div>
      </div>

      {/* Account Actions */}
      <div className="space-y-4 mb-8">
        {accountActions.map((action, index) => (
          <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 gentle-hover">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={action.icon} size={18} className="text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-medium text-foreground">{action.title}</h3>
                <p className="text-sm text-muted-foreground">{action.description}</p>
              </div>
            </div>
            <Button
              variant={action.variant}
              size="sm"
              iconName="ChevronRight"
              iconPosition="right"
              onClick={action.action}
            >
              Manage
            </Button>
          </div>
        ))}
      </div>

      {/* Password Change Modal */}
      {showPasswordChange && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 w-full max-w-md depth-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-fluid-lg font-heading font-semibold text-foreground">Change Password</h3>
              <button
                onClick={() => setShowPasswordChange(false)}
                className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted/50 transition-colors duration-200"
              >
                <Icon name="X" size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                placeholder="Enter current password"
                value={passwordData.currentPassword}
                onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                required
              />
              
              <Input
                label="New Password"
                type="password"
                placeholder="Enter new password"
                value={passwordData.newPassword}
                onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                required
              />
              
              <Input
                label="Confirm New Password"
                type="password"
                placeholder="Confirm new password"
                value={passwordData.confirmPassword}
                onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                required
              />
            </div>
            
            <div className="flex gap-3 mt-6">
              <Button
                variant="default"
                onClick={handlePasswordSubmit}
                className="flex-1"
              >
                Update Password
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowPasswordChange(false)}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
            
            <div className="mt-4 p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground">
                <strong>Mock Credentials:</strong> Current password is "student123"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Danger Zone */}
      <div className="border-t border-border pt-8">
        <div className="flex items-center gap-3 mb-4">
          <Icon name="AlertTriangle" size={20} className="text-error" />
          <h3 className="text-fluid-lg font-heading font-medium text-error">Danger Zone</h3>
        </div>
        
        <div className="p-4 rounded-lg bg-error/10 border border-error/30">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-heading font-medium text-foreground mb-1">Delete Account</h4>
              <p className="text-sm text-muted-foreground">
                Permanently delete your account and all associated data. This action cannot be undone.
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              iconName="Trash2"
              iconPosition="left"
              onClick={() => setShowDeleteConfirm(true)}
            >
              Delete Account
            </Button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 w-full max-w-md depth-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} className="text-error" />
              </div>
              <h3 className="text-fluid-lg font-heading font-semibold text-error">Delete Account</h3>
            </div>
            
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-4">
                This will permanently delete your account and all associated data including:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                <li>• All mood tracking history</li>
                <li>• Personal profile information</li>
                <li>• App preferences and settings</li>
                <li>• Chat history with AI assistant</li>
              </ul>
              <p className="text-sm text-error font-medium">
                This action cannot be undone.
              </p>
            </div>
            
            <Input
              label="Type 'DELETE MY ACCOUNT' to confirm"
              type="text"
              placeholder="DELETE MY ACCOUNT"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              className="mb-6"
            />
            
            <div className="flex gap-3">
              <Button
                variant="destructive"
                onClick={handleAccountDeletion}
                disabled={deleteConfirmText !== 'DELETE MY ACCOUNT'}
                className="flex-1"
              >
                Delete Account
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeleteConfirmText('');
                }}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountManagement;