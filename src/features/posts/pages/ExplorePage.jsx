import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Avatar, Button, Card } from '../../../components';
import { Link } from 'react-router-dom';

const ExplorePage = () => {
  const [activeTab, setActiveTab] = useState('suggested');

  const suggestedUsers = [
    {
      id: 1,
      username: 'alex_photography',
      name: 'Alex Turner',
      avatar: null,
      followers: '25.4K',
      mutualFollowers: 3,
    },
    {
      id: 2,
      username: 'maria_creative',
      name: 'Maria Garcia',
      avatar: null,
      followers: '18.9K',
      mutualFollowers: 7,
    },
    {
      id: 3,
      username: 'james_adventure',
      name: 'James Wilson',
      avatar: null,
      followers: '42.1K',
      mutualFollowers: 5,
    },
    {
      id: 4,
      username: 'sophie_designs',
      name: 'Sophie Chen',
      avatar: null,
      followers: '31.2K',
      mutualFollowers: 2,
    },
    {
      id: 5,
      username: 'daniel_tech',
      name: 'Daniel Lee',
      avatar: null,
      followers: '56.8K',
      mutualFollowers: 8,
    },
    {
      id: 6,
      username: 'olivia_lifestyle',
      name: 'Olivia Brown',
      avatar: null,
      followers: '22.7K',
      mutualFollowers: 4,
    },
    {
      id: 7,
      username: 'noah_fitness',
      name: 'Noah Martinez',
      avatar: null,
      followers: '39.5K',
      mutualFollowers: 6,
    },
    {
      id: 8,
      username: 'emily_food',
      name: 'Emily Taylor',
      avatar: null,
      followers: '28.3K',
      mutualFollowers: 1,
    },
  ];

  const [following, setFollowing] = useState({});

  const handleFollow = (userId) => {
    setFollowing((prev) => ({
      ...prev,
      [userId]: !prev[userId],
    }));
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
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('suggested')}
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
        <div className="space-y-4">
          {suggestedUsers.map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Link to={`/profile/${user.username}`} className="flex items-center space-x-4 flex-1">
                <Avatar src={user.avatar} size="lg" />
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 hover:text-primary-600">
                    {user.username}
                  </p>
                  <p className="text-sm text-gray-600">{user.name}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {user.followers} followers · {user.mutualFollowers} mutual
                  </p>
                </div>
              </Link>
              <Button
                variant={following[user.id] ? 'secondary' : 'primary'}
                size="sm"
                onClick={() => handleFollow(user.id)}
              >
                {following[user.id] ? 'Following' : 'Follow'}
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ExplorePage;

