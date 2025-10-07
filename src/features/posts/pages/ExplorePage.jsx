import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Avatar, Button, Card } from '../../../components';
import { Link } from 'react-router-dom';
import { UserService } from '../../../services';
import toast from 'react-hot-toast';

const ExplorePage = () => {
  const [activeTab, setActiveTab] = useState('suggested');
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [following, setFollowing] = useState({});

  useEffect(() => {
    if (activeTab === 'suggested') {
      fetchSuggestedUsers();
    }
  }, [activeTab]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const debounce = setTimeout(() => {
        searchUsers();
      }, 500);
      return () => clearTimeout(debounce);
    } else if (activeTab === 'suggested') {
      fetchSuggestedUsers();
    }
  }, [searchQuery]);

  const fetchSuggestedUsers = async () => {
    try {
      setLoading(true);
      const data = await UserService.getSuggestedUsers();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const searchUsers = async () => {
    try {
      setLoading(true);
      const data = await UserService.searchUsers(searchQuery);
      setUsers(data);
    } catch (error) {
      console.error('Error searching users:', error);
      toast.error('Failed to search users');
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async (userId, currentState) => {
    try {
      const response = await UserService.toggleFollow(userId);
      setFollowing((prev) => ({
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
    <div className="max-w-4xl mx-auto">
      <Card className="p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Discover People</h1>
        
        {/* Search Bar */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search for users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-gray-200 mb-6">
          <button
            onClick={() => {
              setActiveTab('suggested');
              setSearchQuery('');
            }}
            className={`pb-3 px-1 font-medium transition-colors ${
              activeTab === 'suggested'
                ? 'text-gray-900 border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Suggested
          </button>
          <button
            onClick={() => setActiveTab('popular')}
            className={`pb-3 px-1 font-medium transition-colors ${
              activeTab === 'popular'
                ? 'text-gray-900 border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Popular
          </button>
          <button
            onClick={() => setActiveTab('recent')}
            className={`pb-3 px-1 font-medium transition-colors ${
              activeTab === 'recent'
                ? 'text-gray-900 border-b-2 border-gray-900'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Recent
          </button>
        </div>

        {/* Users List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : users.length > 0 ? (
          <div className="space-y-4">
            {users.map((user) => {
              const isFollowingUser = following[user._id] ?? false;
              return (
                <div
                  key={user._id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <Link to={`/profile/${user._id}`} className="flex items-center space-x-4 flex-1">
                    <Avatar src={user.profilePicture} size="lg" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 hover:text-primary-600">
                        {user.name}
                      </p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </Link>
                  <Button
                    variant={isFollowingUser ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => handleFollow(user._id, isFollowingUser)}
                  >
                    {isFollowingUser ? 'Following' : 'Follow'}
                  </Button>
                </div>
              );
            })}</div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">
              {searchQuery ? 'No users found' : 'No users available'}
            </p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ExplorePage;
