import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProfileHeader from '../components/ProfileHeader';
import PostGrid from '../components/PostGrid';
import SavedPosts from '../components/SavedPosts';
import TaggedPosts from '../components/TaggedPosts';
import { useProfileTabs } from '../hooks/useProfileTabs';
import { UserService, PostService } from '../../../services';
import { useAuth } from '../../../context/AuthContext';

const ProfilePage = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const { activeTab, setActiveTab } = useProfileTabs('posts');
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Check if viewing own profile
  const isOwnProfile = currentUser?._id === username;

  useEffect(() => {
    fetchUserData();
  }, [username]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const userData = await UserService.getUserById(username);
      setUser(userData);
      
      // Fetch user's posts
      const userPosts = await PostService.getUserPosts(username);
      setPosts(userPosts);
    } catch (err) {
      setError(err.message || 'Failed to load profile');
      console.error('Error fetching user data:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'posts':
        return <PostGrid posts={posts} />;
      case 'saved':
        return isOwnProfile ? <SavedPosts /> : null;
      case 'tagged':
        return <TaggedPosts />;
      default:
        return <PostGrid posts={posts} />;
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600">
          {error}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center py-12">
          <p className="text-gray-500">User not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <ProfileHeader 
        user={{
          ...user,
          postsCount: posts.length,
          followers: user.followers?.length || 0,
          following: user.following?.length || 0,
        }} 
        isOwnProfile={isOwnProfile}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      {renderContent()}
    </div>
  );
};

export default ProfilePage;
