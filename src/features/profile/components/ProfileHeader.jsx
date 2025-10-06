import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Settings, Grid, Bookmark, Tag } from 'lucide-react';
import { Avatar, Button } from '../../../components';

const ProfileHeader = ({ user, isOwnProfile, activeTab, onTabChange }) => {
  const navigate = useNavigate();
  const [following, setFollowing] = React.useState(false);

  const handleEditProfile = () => {
    navigate('/settings/edit-profile');
  };

  const handleSettings = () => {
    navigate('/settings');
  };

  return (
    <div className="mb-8">
      {/* Profile Info Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
        {/* Avatar */}
        <Avatar src={user.avatar} size="2xl" />

        {/* User Details */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
            <h1 className="text-2xl font-light">{user.username}</h1>
            
            {isOwnProfile ? (
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={handleEditProfile}>
                  Edit Profile
                </Button>
                <Button variant="secondary" size="sm" onClick={handleSettings}>
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant={following ? 'secondary' : 'primary'}
                  size="sm"
                  onClick={() => setFollowing(!following)}
                >
                  {following ? 'Following' : 'Follow'}
                </Button>
                <Link to={`/messages/${user.username}`}>
                  <Button variant="secondary" size="sm">
                    Message
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="flex gap-8 mb-4 justify-center md:justify-start">
            <div>
              <span className="font-semibold">{user.postsCount}</span>
              <span className="text-gray-600 ml-1">posts</span>
            </div>
            <Link 
              to={`/profile/${user.username}/followers`}
              className="hover:text-primary-600 transition-colors"
            >
              <span className="font-semibold">{user.followers.toLocaleString()}</span>
              <span className="text-gray-600 ml-1">followers</span>
            </Link>
            <Link 
              to={`/profile/${user.username}/following`}
              className="hover:text-primary-600 transition-colors"
            >
              <span className="font-semibold">{user.following.toLocaleString()}</span>
              <span className="text-gray-600 ml-1">following</span>
            </Link>
          </div>

          {/* Bio */}
          <div className="max-w-lg">
            <p className="font-semibold mb-1">{user.name}</p>
            <p className="text-gray-700 whitespace-pre-line">{user.bio}</p>
            {user.website && (
              <a
                href={user.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                {user.website}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-gray-200">
        <div className="flex justify-center gap-12 -mb-px">
          <button 
            onClick={() => onTabChange('posts')}
            className={`flex items-center gap-2 py-4 border-t-2 text-xs font-semibold tracking-wide transition-colors ${
              activeTab === 'posts'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            <Grid className="h-4 w-4" />
            POSTS
          </button>
          {isOwnProfile && (
            <button 
              onClick={() => onTabChange('saved')}
              className={`flex items-center gap-2 py-4 border-t-2 text-xs font-semibold tracking-wide transition-colors ${
                activeTab === 'saved'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              SAVED
            </button>
          )}
          <button 
            onClick={() => onTabChange('tagged')}
            className={`flex items-center gap-2 py-4 border-t-2 text-xs font-semibold tracking-wide transition-colors ${
              activeTab === 'tagged'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            <Tag className="h-4 w-4" />
            TAGGED
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
