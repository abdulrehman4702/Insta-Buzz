import React from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '../../../components';

const ConversationList = ({ conversations, activeConversation }) => {
  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  if (conversations.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">No conversations yet</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-200">
      {conversations.map((conversation) => (
        <Link
          key={conversation.user?._id}
          to={`/messages/${conversation.user?._id}`}
          className={`flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors ${
            activeConversation === conversation.user?._id ? 'bg-primary-50' : ''
          }`}
        >
          <div className="relative">
            <Avatar src={conversation.user?.profilePicture} size="lg" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <p className={`font-semibold text-gray-900 truncate ${
                !conversation.lastMessage?.read ? 'font-bold' : ''
              }`}>
                {conversation.user?.name}
              </p>
              <span className="text-xs text-gray-500 flex-shrink-0">
                {getTimeAgo(conversation.lastMessage?.createdAt)}
              </span>
            </div>
            <p className={`text-sm truncate ${
              !conversation.lastMessage?.read 
                ? 'text-gray-900 font-semibold' 
                : 'text-gray-500'
            }`}>
              {conversation.lastMessage?.text}
            </p>
          </div>
          
          {!conversation.lastMessage?.read && (
            <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0"></div>
          )}
        </Link>
      ))}
    </div>
  );
};

export default ConversationList;

