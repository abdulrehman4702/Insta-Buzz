import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { Avatar, Button, Card } from '../../../components';

const FollowersPage = () => {
  const { username } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [following, setFollowing] = useState({});

  // Mock followers data
  const followers = [
    {
      id: 1,
      username: 'sarah_travels',
      name: 'Sarah Johnson',
      avatar: null,
      isFollowing: true,
    },
    {
      id: 2,
      username: 'mike_wilson',
      name: 'Mike Wilson',
      avatar: null,
      isFollowing: false,
    },
    {
      id: 3,
      username: 'emma_jones',
      name: 'Emma Jones',
      avatar: null,
      isFollowing: true,
    },
    {
      id: 4,
      username: 'david_brown',
      name: 'David Brown',
      avatar: null,
      isFollowing: false,
    },
    {
      id: 5,
      username: 'lisa_davis',
      name: 'Lisa Davis',
      avatar: null,
      isFollowing: true,
    },
  ];

  const filteredFollowers = followers.filter(
    (follower) =>
      follower.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      follower.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFollow = (userId, currentState) => {
    setFollowing((prev) => ({
      ...prev,
      [userId]: !currentState,
    }));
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
              <h1 className="text-xl font-bold text-gray-900">{username}</h1>
              <p className="text-sm text-gray-500">Followers</p>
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
          {filteredFollowers.length > 0 ? (
            filteredFollowers.map((follower) => {
              const isFollowingUser = following[follower.id] ?? follower.isFollowing;
              return (
                <div
                  key={follower.id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
                >
                  <Link
                    to={`/profile/${follower.username}`}
                    className="flex items-center space-x-3 flex-1"
                  >
                    <Avatar src={follower.avatar} size="md" />
                    <div>
                      <p className="font-semibold text-gray-900 hover:text-primary-600">
                        {follower.username}
                      </p>
                      <p className="text-sm text-gray-500">{follower.name}</p>
                    </div>
                  </Link>
                  <Button
                    variant={isFollowingUser ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => handleFollow(follower.id, isFollowingUser)}
                  >
                    {isFollowingUser ? 'Following' : 'Follow'}
                  </Button>
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center">
              <p className="text-gray-500">No followers found</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default FollowersPage;

