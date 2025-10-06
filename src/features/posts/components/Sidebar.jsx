import React from 'react';
import { Link } from 'react-router-dom';
import { Avatar, Card } from '../../../components';

const Sidebar = () => {
  const currentUser = {
    username: 'johndoe',
    name: 'John Doe',
    avatar: null,
  };

  const suggestions = [
    { id: 1, username: 'sarah_smith', name: 'Sarah Smith', avatar: null },
    { id: 2, username: 'mike_wilson', name: 'Mike Wilson', avatar: null },
    { id: 3, username: 'emma_jones', name: 'Emma Jones', avatar: null },
    { id: 4, username: 'david_brown', name: 'David Brown', avatar: null },
    { id: 5, username: 'lisa_davis', name: 'Lisa Davis', avatar: null },
  ];

  return (
    <div className="hidden lg:block w-80 ml-8">
      {/* Current User Profile */}
      <div className="mb-6">
        <Link to={`/profile/${currentUser.username}`} className="flex items-center space-x-3">
          <Avatar src={currentUser.avatar} size="lg" />
          <div>
            <p className="font-semibold text-gray-900">{currentUser.username}</p>
            <p className="text-sm text-gray-500">{currentUser.name}</p>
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

        <div className="space-y-3">
          {suggestions.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <Link to={`/profile/${user.username}`} className="flex items-center space-x-3">
                <Avatar src={user.avatar} size="sm" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{user.username}</p>
                  <p className="text-xs text-gray-500">{user.name}</p>
                </div>
              </Link>
              <button className="text-xs font-semibold text-primary-600 hover:text-primary-700">
                Follow
              </button>
            </div>
          ))}
        </div>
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


