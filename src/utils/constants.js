/**
 * Application-wide constants
 */

export const APP_NAME = 'InstaBuzz';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  PROFILE: '/profile',
  SETTINGS: '/settings',
};

export const API_ENDPOINTS = {
  // Add your API endpoints here when backend is ready
  AUTH: '/api/auth',
  POSTS: '/api/posts',
  USERS: '/api/users',
  COMMENTS: '/api/comments',
};

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4'];

export const POSTS_PER_PAGE = 10;
export const COMMENTS_PER_PAGE = 20;


