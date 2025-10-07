import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { Avatar, Button, Card } from '../../../components';
import { UserService } from '../../../services';
import toast from 'react-hot-toast';

const FollowingPage = () => {
  const { username } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [followingUsers, setFollowingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unfollowed, setUnfollowed] = useState({});

  useEffect(() => {
    fetchFollowing();
  }, [username]);

  const fetchFollowing = async () => {
    try {
      setLoading(true);
      const data = await UserService.getFollowing(username);
      setFollowingUsers(data);
    } catch (error) {
      console.error('Error fetching following:', error);
      toast.error('Failed to load following');
    } finally {
      setLoading(false);
    }
  };

  const filteredFollowing = followingUsers.filter(
    (user) =>
      !unfollowed[user._id] &&
      (user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleUnfollow = async (userId) => {
    try {
      await UserService.toggleFollow(userId);
      setUnfollowed((prev) => ({
        ...prev,
        [userId]: true
      }));
      toast.success('Unfollowed user');
    } catch (error) {
      console.error('Error unfollowing:', error);
      toast.error('Failed to unfollow user');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-4 mb-4">
            <Link to={`/profile/${username}`} className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Following</h1>
              <p className="text-sm text-gray-500">{followingUsers.length} following</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search following..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Following List */}
        <div>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : filteredFollowing.length > 0 ? (
            filteredFollowing.map((user) => (
              <div
                key={user._id}
                className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
              >
                <Link
                  to={`/profile/${user._id}`}
                  className="flex items-center space-x-3 flex-1"
                >
                  <Avatar src={user.profilePicture} size="md" />
                  <div>
                    <p className="font-semibold text-gray-900 hover:text-primary-600">
                      {user.name}
                    </p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                </Link>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleUnfollow(user._id)}
                >
                  Following
                </Button>
              </div>
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-gray-500">
                {searchQuery ? 'No users found' : 'Not following anyone yet'}
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default FollowingPage;
