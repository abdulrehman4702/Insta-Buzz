import React from 'react';
import { Heart, MessageCircle, UserPlus, AtSign } from 'lucide-react';
import { Avatar } from '../../../components';
import { Link } from 'react-router-dom';

const NotificationPanel = ({ onClose }) => {
  const notifications = [
    {
      id: 1,
      type: 'like',
      user: { username: 'sarah_travels', avatar: null },
      content: 'liked your photo',
      time: '5m ago',
      postImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&q=80',
    },
    {
      id: 2,
      type: 'comment',
      user: { username: 'mike_wilson', avatar: null },
      content: 'commented: "Amazing shot! 📸"',
      time: '1h ago',
      postImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=100&q=80',
    },
    {
      id: 3,
      type: 'follow',
      user: { username: 'emma_jones', avatar: null },
      content: 'started following you',
      time: '3h ago',
    },
    {
      id: 4,
      type: 'mention',
      user: { username: 'david_brown', avatar: null },
      content: 'mentioned you in a comment',
      time: '5h ago',
      postImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=100&q=80',
    },
    {
      id: 5,
      type: 'like',
      user: { username: 'lisa_davis', avatar: null },
      content: 'liked your photo',
      time: '1d ago',
      postImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&q=80',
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

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 max-h-[600px] overflow-hidden animate-[fade-in_0.2s_ease-out]">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
        </div>

        <div className="overflow-y-auto max-h-[540px]">
          {notifications.map((notification) => (
            <Link
              key={notification.id}
              to={`/profile/${notification.user.username}`}
              className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
              onClick={onClose}
            >
              <div className="relative">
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
                <p className="text-xs text-gray-500 mt-0.5">{notification.time}</p>
              </div>

              {notification.postImage && (
                <img
                  src={notification.postImage}
                  alt="Post"
                  className="w-12 h-12 rounded object-cover"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="p-3 border-t border-gray-200 text-center">
          <Link
            to="/notifications"
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            onClick={onClose}
          >
            View all notifications
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotificationPanel;

