import React, { useState } from 'react';
import { Heart, MessageCircle, UserPlus, AtSign } from 'lucide-react';
import { Avatar, Card } from '../../../components';
import { Link } from 'react-router-dom';

const NotificationsPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  const notifications = [
    {
      id: 1,
      type: 'like',
      user: { username: 'sarah_travels', avatar: null },
      content: 'liked your photo',
      time: '5m ago',
      read: false,
      postImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&q=80',
    },
    {
      id: 2,
      type: 'comment',
      user: { username: 'mike_wilson', avatar: null },
      content: 'commented: "Amazing shot! 📸"',
      time: '1h ago',
      read: false,
      postImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=100&q=80',
    },
    {
      id: 3,
      type: 'follow',
      user: { username: 'emma_jones', avatar: null },
      content: 'started following you',
      time: '3h ago',
      read: true,
    },
    {
      id: 4,
      type: 'mention',
      user: { username: 'david_brown', avatar: null },
      content: 'mentioned you in a comment',
      time: '5h ago',
      read: true,
      postImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=100&q=80',
    },
    {
      id: 5,
      type: 'like',
      user: { username: 'lisa_davis', avatar: null },
      content: 'liked your photo',
      time: '1d ago',
      read: true,
      postImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&q=80',
    },
    {
      id: 6,
      type: 'comment',
      user: { username: 'alex_photography', avatar: null },
      content: 'commented: "Love this composition!"',
      time: '1d ago',
      read: true,
      postImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&q=80',
    },
    {
      id: 7,
      type: 'follow',
      user: { username: 'maria_creative', avatar: null },
      content: 'started following you',
      time: '2d ago',
      read: true,
    },
    {
      id: 8,
      type: 'like',
      user: { username: 'james_adventure', avatar: null },
      content: 'liked your photo',
      time: '2d ago',
      read: true,
      postImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=100&q=80',
    },
  ];

  const getIcon = (type) => {
    switch (type) {
      case 'like':
        return <Heart className="h-8 w-8 text-red-500 fill-current" />;
      case 'comment':
        return <MessageCircle className="h-8 w-8 text-primary-500" />;
      case 'follow':
        return <UserPlus className="h-8 w-8 text-green-500" />;
      case 'mention':
        return <AtSign className="h-8 w-8 text-accent-500" />;
      default:
        return null;
    }
  };

  const filteredNotifications = activeTab === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications;

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 px-6">
          <button
            onClick={() => setActiveTab('all')}
            className={`py-4 px-6 font-medium transition-colors ${
              activeTab === 'all'
                ? 'text-gray-900 border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveTab('unread')}
            className={`py-4 px-6 font-medium transition-colors ${
              activeTab === 'unread'
                ? 'text-gray-900 border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Unread
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-primary-500 text-white text-xs rounded-full">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>
        </div>

        {/* Notifications List */}
        <div>
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <Link
                key={notification.id}
                to={`/profile/${notification.user.username}`}
                className={`flex items-center gap-4 p-6 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                  !notification.read ? 'bg-primary-50' : ''
                }`}
              >
                <div className="relative flex-shrink-0">
                  <Avatar src={notification.user.avatar} size="md" />
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                    {getIcon(notification.type)}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">{notification.user.username}</span>{' '}
                    <span className="text-gray-600">{notification.content}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                </div>

                {notification.postImage && (
                  <img
                    src={notification.postImage}
                    alt="Post"
                    className="w-14 h-14 rounded object-cover flex-shrink-0"
                  />
                )}
              </Link>
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-gray-500">No notifications to show</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default NotificationsPage;

