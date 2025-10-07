import api from './api';

class MessageService {
  /**
   * Get all conversations
   * @returns {Promise<Array>} List of conversations
   */
  async getConversations() {
    try {
      const response = await api.get('/messages/conversations');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Get messages with a specific user
   * @param {string} userId - User ID
   * @returns {Promise<Array>} List of messages
   */
  async getMessages(userId) {
    try {
      const response = await api.get(`/messages/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Send a message
   * @param {string} recipientId - Recipient user ID
   * @param {string} text - Message text
   * @returns {Promise<Object>} Sent message
   */
  async sendMessage(recipientId, text) {
    try {
      const response = await api.post('/messages', {
        recipientId,
        text,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Mark conversation as read
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Success status
   */
  async markAsRead(userId) {
    try {
      const response = await api.put(`/messages/${userId}/read`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Delete a message
   * @param {string} messageId - Message ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async deleteMessage(messageId) {
    try {
      const response = await api.delete(`/messages/${messageId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
}

export default new MessageService();

