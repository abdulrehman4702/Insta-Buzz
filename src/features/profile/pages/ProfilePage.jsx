import React from 'react';
import { useParams } from 'react-router-dom';
import ProfileHeader from '../components/ProfileHeader';
import PostGrid from '../components/PostGrid';
import SavedPosts from '../components/SavedPosts';
import TaggedPosts from '../components/TaggedPosts';
import { useProfileTabs } from '../hooks/useProfileTabs';
import { mockPosts } from '../../posts/utils/mockData';

const ProfilePage = () => {
  const { username } = useParams();
  const { activeTab, setActiveTab } = useProfileTabs('posts');
  
  // Mock user data - in real app, this would come from API based on username
  const user = {
    username: username || 'johndoe',
    name: 'John Doe',
    avatar: null,
    bio: 'Photography enthusiast 📸\nTravel lover 🌍\nLiving life one adventure at a time ✨',
    website: 'www.johndoe.com',
    postsCount: 127,
    followers: 12847,
    following: 543,
  };

  // Check if viewing own profile - in real app, compare with logged-in user
  const isOwnProfile = username === 'johndoe';

  const renderContent = () => {
    switch (activeTab) {
      case 'posts':
        return <PostGrid posts={mockPosts} />;
      case 'saved':
        return isOwnProfile ? <SavedPosts /> : null;
      case 'tagged':
        return <TaggedPosts />;
      default:
        return <PostGrid posts={mockPosts} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <ProfileHeader 
        user={user} 
        isOwnProfile={isOwnProfile}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      {renderContent()}
    </div>
  );
};

export default ProfilePage;
