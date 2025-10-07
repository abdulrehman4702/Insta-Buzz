import api from './api';

class PostService {
  /**
   * Get all posts or following posts
   * @param {boolean} onlyFollowing - Get only posts from followed users
   * @returns {Promise<Array>} List of posts
   */
  async getPosts(onlyFollowing = false) {
    try {
      const response = await api.get('/posts', {
        params: { onlyFollowing },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Get a single post by ID
   * @param {string} postId - Post ID
   * @returns {Promise<Object>} Post data
   */
  async getPostById(postId) {
    try {
      const response = await api.get(`/posts/${postId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Create a new post
   * @param {FormData} formData - Post data with image
   * @returns {Promise<Object>} Created post
   */
  async createPost(formData) {
    try {
      const response = await api.post('/posts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Toggle like on a post
   * @param {string} postId - Post ID
   * @returns {Promise<Object>} Like status
   */
  async toggleLike(postId) {
    try {
      const response = await api.put(`/posts/${postId}/like`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Get comments for a post
   * @param {string} postId - Post ID
   * @returns {Promise<Array>} List of comments
   */
  async getComments(postId) {
    try {
      const response = await api.get(`/posts/${postId}/comments`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Add comment to a post
   * @param {string} postId - Post ID
   * @param {string} text - Comment text
   * @returns {Promise<Object>} Created comment
   */
  async addComment(postId, text) {
    try {
      const response = await api.post(`/posts/${postId}/comments`, { text });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Delete a post
   * @param {string} postId - Post ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async deletePost(postId) {
    try {
      const response = await api.delete(`/posts/${postId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }

  /**
   * Get user's posts
   * @param {string} userId - User ID
   * @returns {Promise<Array>} List of posts
   */
  async getUserPosts(userId) {
    try {
      const response = await api.get(`/posts?userId=${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
}

export default new PostService();
