import React, { useState } from 'react';
import { Search, Send } from 'lucide-react';
import { Avatar, Button } from '../../../components';
import Modal from '../../../components/Modal';
import { Link } from 'react-router-dom';

const SharePostModal = ({ isOpen, onClose, post }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState([]);

  // Mock users list
  const users = [
    { id: 1, username: 'sarah_travels', name: 'Sarah Johnson', avatar: null },
    { id: 2, username: 'mike_wilson', name: 'Mike Wilson', avatar: null },
    { id: 3, username: 'emma_jones', name: 'Emma Jones', avatar: null },
    { id: 4, username: 'david_brown', name: 'David Brown', avatar: null },
    { id: 5, username: 'lisa_davis', name: 'Lisa Davis', avatar: null },
  ];

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleUserSelection = (userId) => {
    setSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSend = () => {
    console.log('Sending post to:', selectedUsers);
    // In real app, this would send the post via DM
    onClose();
    setSelectedUsers([]);
    setSearchQuery('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Share Post" size="md">
      <div className="p-6">
        {/* Search */}
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Users List */}
        <div className="max-h-80 overflow-y-auto space-y-2 mb-4">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              onClick={() => toggleUserSelection(user.id)}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                selectedUsers.includes(user.id)
                  ? 'bg-primary-50 border-2 border-primary-500'
                  : 'hover:bg-gray-50 border-2 border-transparent'
              }`}
            >
              <Avatar src={user.avatar} size="md" />
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{user.username}</p>
                <p className="text-sm text-gray-500">{user.name}</p>
              </div>
              {selectedUsers.includes(user.id) && (
                <div className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSend}
            disabled={selectedUsers.length === 0}
            className="flex items-center"
          >
            <Send className="h-4 w-4 mr-2" />
            <span>Send ({selectedUsers.length})</span>
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default SharePostModal;

