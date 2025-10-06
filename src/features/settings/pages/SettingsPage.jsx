import React from 'react';
import { Link } from 'react-router-dom';
import { User, Lock, Bell, Eye, HelpCircle, LogOut, Shield, Palette } from 'lucide-react';
import { Card } from '../../../components';

const SettingsPage = () => {
  const settingsGroups = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Edit Profile', link: '/settings/edit-profile', description: 'Change your profile information' },
        { icon: Lock, label: 'Change Password', link: '/settings/password', description: 'Update your password' },
        { icon: Shield, label: 'Privacy & Security', link: '/settings/privacy', description: 'Manage your privacy settings' },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', link: '/settings/notifications', description: 'Configure notification preferences' },
        { icon: Palette, label: 'Appearance', link: '/settings/appearance', description: 'Customize your theme' },
        { icon: Eye, label: 'Content Preferences', link: '/settings/content', description: 'Manage what you see' },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & Support', link: '/settings/help', description: 'Get help with your account' },
      ],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600 mb-6">Manage your account settings and preferences</p>

        {settingsGroups.map((group, idx) => (
          <div key={idx} className={idx > 0 ? 'mt-8' : ''}>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{group.title}</h2>
            <div className="space-y-2">
              {group.items.map((item, itemIdx) => (
                <Link
                  key={itemIdx}
                  to={item.link}
                  className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group"
                >
                  <div className="p-3 bg-gradient-to-br from-primary-100 to-accent-100 rounded-lg group-hover:from-primary-200 group-hover:to-accent-200 transition-colors">
                    <item.icon className="h-5 w-5 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                      {item.label}
                    </p>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <Link
            to="/login"
            className="flex items-center gap-4 p-4 rounded-lg hover:bg-red-50 transition-colors group"
          >
            <div className="p-3 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
              <LogOut className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="font-medium text-red-600">Log Out</p>
              <p className="text-sm text-gray-500">Sign out of your account</p>
            </div>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default SettingsPage;

