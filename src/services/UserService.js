import api from './api';

class UserService {
  /**
   * Get user by ID
   * @param {string} userId - User ID
   * @returns {Promise<Object>} User data
   */
  async getUserById(userId) {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Get current user profile
   * @returns {Promise<Object>} User profile data
   */
  async getMyProfile() {
    try {
      const response = await api.get('/users/me/profile');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Update user profile
   * @param {Object} profileData - Profile update data
   * @returns {Promise<Object>} Updated user data
   */
  async updateProfile(profileData) {
    try {
      const response = await api.put('/users/me/profile', profileData);
      // Update localStorage with new user data
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Follow or unfollow a user
   * @param {string} userId - User ID to follow/unfollow
   * @returns {Promise<Object>} Follow status
   */
  async toggleFollow(userId) {
    try {
      const response = await api.put(`/users/${userId}/follow`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Get user's followers
   * @param {string} userId - User ID
   * @returns {Promise<Array>} List of followers
   */
  async getFollowers(userId) {
    try {
      const response = await api.get(`/users/${userId}/followers`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Get user's following
   * @param {string} userId - User ID
   * @returns {Promise<Array>} List of following users
   */
  async getFollowing(userId) {
    try {
      const response = await api.get(`/users/${userId}/following`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Search users
   * @param {string} query - Search query
   * @returns {Promise<Array>} List of matching users
   */
  async searchUsers(query) {
    try {
      const response = await api.get('/users/search', {
        params: { q: query },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Get suggested users
   * @returns {Promise<Array>} List of suggested users
   */
  async getSuggestedUsers() {
    try {
      const response = await api.get('/users/suggestions');
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
}

export default new UserService();

