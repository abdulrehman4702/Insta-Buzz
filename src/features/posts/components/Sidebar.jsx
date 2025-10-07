import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Card } from '../../../components';
import { UserService } from '../../../services';
import { useAuth } from '../../../context/AuthContext';
import toast from 'react-hot-toast';

const Sidebar = () => {
  const { user: currentUser } = useAuth();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [following, setFollowing] = useState({});

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const fetchSuggestions = async () => {
    try {
      setLoading(true);
      const data = await UserService.getSuggestedUsers();
      setSuggestions(data);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async (userId) => {
    try {
      const response = await UserService.toggleFollow(userId);
      setFollowing(prev => ({
        ...prev,
        [userId]: response.following
      }));
      toast.success(response.following ? 'Following user' : 'Unfollowed user');
    } catch (error) {
      console.error('Error toggling follow:', error);
      toast.error('Failed to update follow status');
    }
  };

  return (
    <div className="hidden lg:block w-80 ml-8">
      {/* Current User Profile */}
      <div className="mb-6">
        <Link to={`/profile/${currentUser?._id}`} className="flex items-center space-x-3">
          <Avatar src={currentUser?.profilePicture} size="lg" />
          <div>
            <p className="font-semibold text-gray-900">{currentUser?.name}</p>
            <p className="text-sm text-gray-500">{currentUser?.email}</p>
          </div>
        </Link>
      </div>

      {/* Suggestions */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-500 font-semibold text-sm">Suggestions For You</h3>
          <Link to="/explore" className="text-xs font-semibold text-gray-900 hover:text-gray-600">
            See All
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
          </div>
        ) : suggestions.length > 0 ? (
          <div className="space-y-3">
            {suggestions.slice(0, 5).map((user) => (
              <div key={user._id} className="flex items-center justify-between">
                <Link to={`/profile/${user._id}`} className="flex items-center space-x-3">
                  <Avatar src={user.profilePicture} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </Link>
                <button
                  onClick={() => handleFollow(user._id)}
                  className="text-xs font-semibold text-primary-600 hover:text-primary-700"
                >
                  {following[user._id] ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center py-4">No suggestions available</p>
        )}
      </Card>

      {/* Footer */}
      <div className="mt-6 text-xs text-gray-400 space-y-2">
        <div className="flex flex-wrap gap-2">
          <a href="#" className="hover:underline">About</a>
          <span>·</span>
          <a href="#" className="hover:underline">Help</a>
          <span>·</span>
          <a href="#" className="hover:underline">Press</a>
          <span>·</span>
          <a href="#" className="hover:underline">API</a>
          <span>·</span>
          <a href="#" className="hover:underline">Jobs</a>
          <span>·</span>
          <a href="#" className="hover:underline">Privacy</a>
          <span>·</span>
          <a href="#" className="hover:underline">Terms</a>
        </div>
        <p>© 2025 InstaBuzz</p>
      </div>
    </div>
  );
};

export default Sidebar;
