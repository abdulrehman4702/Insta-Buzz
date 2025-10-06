import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { Avatar, Button, Card } from '../../../components';

const FollowingPage = () => {
  const { username } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [following, setFollowing] = useState({});

  // Mock following data
  const followingUsers = [
    {
      id: 1,
      username: 'alex_photography',
      name: 'Alex Turner',
      avatar: null,
      isFollowing: true,
    },
    {
      id: 2,
      username: 'maria_creative',
      name: 'Maria Garcia',
      avatar: null,
      isFollowing: true,
    },
    {
      id: 3,
      username: 'james_adventure',
      name: 'James Wilson',
      avatar: null,
      isFollowing: true,
    },
    {
      id: 4,
      username: 'sophie_designs',
      name: 'Sophie Chen',
      avatar: null,
      isFollowing: true,
    },
    {
      id: 5,
      username: 'daniel_tech',
      name: 'Daniel Lee',
      avatar: null,
      isFollowing: true,
    },
  ];

  const filteredFollowing = followingUsers.filter(
    (user) =>
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUnfollow = (userId) => {
    setFollowing((prev) => ({
      ...prev,
      [userId]: false,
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
              <p className="text-sm text-gray-500">Following</p>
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
          {filteredFollowing.length > 0 ? (
            filteredFollowing.map((user) => {
              const isFollowingUser = following[user.id] ?? user.isFollowing;
              if (following[user.id] === false) return null; // Hide unfollowed users
              
              return (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100"
                >
                  <Link
                    to={`/profile/${user.username}`}
                    className="flex items-center space-x-3 flex-1"
                  >
                    <Avatar src={user.avatar} size="md" />
                    <div>
                      <p className="font-semibold text-gray-900 hover:text-primary-600">
                        {user.username}
                      </p>
                      <p className="text-sm text-gray-500">{user.name}</p>
                    </div>
                  </Link>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleUnfollow(user.id)}
                  >
                    Following
                  </Button>
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center">
              <p className="text-gray-500">No users found</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default FollowingPage;

