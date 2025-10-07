import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, UserPlus, AtSign } from 'lucide-react';
import { Avatar, Card } from '../../../components';
import { Link } from 'react-router-dom';
import { NotificationService } from '../../../services';

const NotificationsPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, [activeTab]);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const unreadOnly = activeTab === 'unread';
      const data = await NotificationService.getNotifications(unreadOnly);
      setNotifications(data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      await NotificationService.markAsRead(notificationId);
      setNotifications(notifications.map(n => 
        n._id === notificationId ? { ...n, read: true } : n
      ));
    } catch (error) {
      console.error('Error marking notification as read:', error);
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
      default:
        return '';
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
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <Link
                key={notification._id}
                to={`/profile/${notification.sender?._id}`}
                onClick={() => !notification.read && handleMarkAsRead(notification._id)}
                className={`flex items-center gap-4 p-6 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                  !notification.read ? 'bg-primary-50' : ''
                }`}
              >
                <div className="relative flex-shrink-0">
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
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(notification.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {notification.post?.imageUrl && (
                  <img
                    src={notification.post.imageUrl}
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
