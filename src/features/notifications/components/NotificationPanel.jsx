import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, UserPlus, AtSign, Mail } from 'lucide-react';
import { Avatar } from '../../../components';
import { Link } from 'react-router-dom';
import { NotificationService } from '../../../services';

const NotificationPanel = ({ onClose }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const data = await NotificationService.getNotifications();
      setNotifications(data.slice(0, 5)); // Show only latest 5
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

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
      case 'message':
        return <Mail className="h-8 w-8 text-blue-500" />;
      default:
        return null;
    }
  };

  const getNotificationText = (notification) => {
    switch (notification.type) {
      case 'like':
        return 'liked your photo';
      case 'comment':
        return `commented: "${notification.text}"`;
      case 'follow':
        return 'started following you';
      case 'mention':
        return 'mentioned you in a comment';
      case 'message':
        return 'sent you a message';
      default:
        return '';
    }
  };

  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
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

        <div className="overflow-y-auto max-h-[490px]">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
          ) : notifications.length > 0 ? (
            notifications.map((notification) => (
              <Link
                key={notification._id}
                to={notification.type === 'message' 
                  ? `/messages/${notification.sender?._id}`
                  : `/profile/${notification.sender?._id}`
                }
                className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
                onClick={onClose}
              >
                <div className="relative">
                  <Avatar src={notification.sender?.profilePicture} size="md" />
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                    {getIcon(notification.type)}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">{notification.sender?.name}</span>{' '}
                    <span className="text-gray-600">{getNotificationText(notification)}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{getTimeAgo(notification.createdAt)}</p>
                </div>

                {notification.post?.imageUrl && (
                  <img
                    src={notification.post.imageUrl}
                    alt="Post"
                    className="w-12 h-12 rounded object-cover"
                  />
                )}
              </Link>
            ))
          ) : (
            <div className="p-8 text-center">
              <p className="text-gray-500">No notifications yet</p>
            </div>
          )}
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
