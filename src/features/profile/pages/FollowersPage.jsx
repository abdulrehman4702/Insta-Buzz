import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { Avatar, Button, Card } from '../../../components';
import { UserService } from '../../../services';
import toast from 'react-hot-toast';

const FollowersPage = () => {
  const { username } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [followers, setFollowers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [following, setFollowing] = useState({});

  useEffect(() => {
    fetchFollowers();
  }, [username]);

  const fetchFollowers = async () => {
    try {
      setLoading(true);
      const data = await UserService.getFollowers(username);
      setFollowers(data);
    } catch (error) {
      console.error('Error fetching followers:', error);
      toast.error('Failed to load followers');
    } finally {
      setLoading(false);
    }
  };

  const filteredFollowers = followers.filter(
    (follower) =>
      follower.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      follower.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
    <div className="max-w-2xl mx-auto">
      <Card className="overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-4 mb-4">
            <Link to={`/profile/${username}`} className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Followers</h1>
              <p className="text-sm text-gray-500">{followers.length} followers</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search followers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Followers List */}
        <div>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : filteredFollowers.length > 0 ? (
            filteredFollowers.map((follower) => {
              const isFollowingUser = following[follower._id] ?? false;
              return (
                <div
                  key={follower._id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
                >
                  <Link
                    to={`/profile/${follower._id}`}
                    className="flex items-center space-x-3 flex-1"
                  >
                    <Avatar src={follower.profilePicture} size="md" />
                    <div>
                      <p className="font-semibold text-gray-900 hover:text-primary-600">
                        {follower.name}
                      </p>
                      <p className="text-sm text-gray-500">{follower.email}</p>
                    </div>
                  </Link>
                  <Button
                    variant={isFollowingUser ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => handleFollow(follower._id, isFollowingUser)}
                  >
                    {isFollowingUser ? 'Following' : 'Follow'}
                  </Button>
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center">
              <p className="text-gray-500">
                {searchQuery ? 'No followers found' : 'No followers yet'}
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default FollowersPage;
