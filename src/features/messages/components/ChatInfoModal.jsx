import React from 'react';
import { X, Mail, Phone, MapPin, Link as LinkIcon } from 'lucide-react';
import { Avatar, Button } from '../../../components';
import { Link } from 'react-router-dom';

const ChatInfoModal = ({ isOpen, onClose, user }) => {
  if (!isOpen || !user) return null;

  // Mock user details - in real app, this would come from API
  const userDetails = {
    ...user,
    name: 'Sarah Johnson',
    bio: 'Travel photographer 📸\nExploring the world one photo at a time ✈️',
    email: 'sarah@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    website: 'www.sarahtravels.com',
    postsCount: 142,
    followers: 28500,
    following: 432,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-30">
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Profile Info</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)] p-6">
          {/* Profile Section */}
          <div className="flex flex-col items-center mb-6">
            <Avatar src={userDetails.avatar} size="2xl" className="mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {userDetails.username}
            </h3>
            <p className="text-gray-600 mb-4">{userDetails.name}</p>

            {/* Stats */}
            <div className="flex gap-8 mb-4">
              <div className="text-center">
                <p className="font-semibold text-gray-900">{userDetails.postsCount}</p>
                <p className="text-xs text-gray-500">Posts</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-gray-900">
                  {(userDetails.followers / 1000).toFixed(1)}K
                </p>
                <p className="text-xs text-gray-500">Followers</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-gray-900">{userDetails.following}</p>
                <p className="text-xs text-gray-500">Following</p>
              </div>
            </div>

            {/* View Profile Button */}
            <Link to={`/profile/${userDetails.username}`} onClick={onClose} className="w-full">
              <Button variant="primary" className="w-full">
                View Profile
              </Button>
            </Link>
          </div>

          {/* Bio */}
          {userDetails.bio && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">About</h4>
              <p className="text-gray-700 whitespace-pre-line">{userDetails.bio}</p>
            </div>
          )}

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Contact Info</h4>
            
            {userDetails.email && (
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-sm">{userDetails.email}</p>
                </div>
              </div>
            )}

            {userDetails.phone && (
              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="text-sm">{userDetails.phone}</p>
                </div>
              </div>
            )}

            {userDetails.location && (
              <div className="flex items-center gap-3 text-gray-700">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="text-sm">{userDetails.location}</p>
                </div>
              </div>
            )}

            {userDetails.website && (
              <div className="flex items-center gap-3 text-gray-700">
                <LinkIcon className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Website</p>
                  <a
                    href={`https://${userDetails.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    {userDetails.website}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInfoModal;

