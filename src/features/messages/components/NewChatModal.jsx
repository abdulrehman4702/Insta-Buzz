import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Avatar, Button } from '../../../components';
import { useNavigate } from 'react-router-dom';

const NewChatModal = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // Mock users list
  const users = [
    { id: 1, username: 'sarah_travels', name: 'Sarah Johnson', avatar: null },
    { id: 2, username: 'mike_wilson', name: 'Mike Wilson', avatar: null },
    { id: 3, username: 'emma_jones', name: 'Emma Jones', avatar: null },
    { id: 4, username: 'david_brown', name: 'David Brown', avatar: null },
    { id: 5, username: 'lisa_davis', name: 'Lisa Davis', avatar: null },
    { id: 6, username: 'alex_photography', name: 'Alex Turner', avatar: null },
    { id: 7, username: 'maria_creative', name: 'Maria Garcia', avatar: null },
  ];

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectUser = (username) => {
    navigate(`/messages/${username}`);
    onClose();
    setSearchQuery('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-30">
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">New Message</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Users List */}
        <div className="overflow-y-auto max-h-[calc(80vh-140px)]">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <button
                key={user.id}
                onClick={() => handleSelectUser(user.username)}
                className="flex items-center gap-3 w-full p-4 hover:bg-gray-50 transition-colors"
              >
                <Avatar src={user.avatar} size="md" />
                <div className="text-left">
                  <p className="font-semibold text-gray-900">{user.username}</p>
                  <p className="text-sm text-gray-500">{user.name}</p>
                </div>
              </button>
            ))
          ) : (
            <div className="p-12 text-center">
              <p className="text-gray-500">No users found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewChatModal;

