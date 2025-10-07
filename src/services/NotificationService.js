import api from './api';

class NotificationService {
  /**
   * Get all notifications
   * @param {boolean} unreadOnly - Get only unread notifications
   * @returns {Promise<Array>} List of notifications
   */
  async getNotifications(unreadOnly = false) {
    try {
      const response = await api.get('/notifications', {
        params: { unreadOnly },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Mark notification as read
   * @param {string} notificationId - Notification ID
   * @returns {Promise<Object>} Success status
   */
  async markAsRead(notificationId) {
    try {
      const response = await api.put(`/notifications/${notificationId}/read`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Mark all notifications as read
   * @returns {Promise<Object>} Success status
   */
  async markAllAsRead() {
    try {
      const response = await api.put('/notifications/read-all');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Delete a notification
   * @param {string} notificationId - Notification ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async deleteNotification(notificationId) {
    try {
      const response = await api.delete(`/notifications/${notificationId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Get notification count
   * @returns {Promise<Object>} Notification count
   */
  async getNotificationCount() {
    try {
      const response = await api.get('/notifications/count');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
}

export default new NotificationService();

