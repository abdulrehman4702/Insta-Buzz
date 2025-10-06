import React from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '../../../components';

const ConversationList = ({ conversations, activeConversation }) => {
  return (
    <div className="divide-y divide-gray-200">
      {conversations.map((conversation) => (
        <Link
          key={conversation.id}
          to={`/messages/${conversation.user.username}`}
          className={`flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors ${
            activeConversation === conversation.user.username ? 'bg-primary-50' : ''
          }`}
        >
          <div className="relative">
            <Avatar src={conversation.user.avatar} size="lg" />
            {conversation.online && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <p className={`font-semibold text-gray-900 truncate ${
                conversation.lastMessage.unread ? 'font-bold' : ''
              }`}>
                {conversation.user.username}
              </p>
              <span className="text-xs text-gray-500 flex-shrink-0">
                {conversation.lastMessage.timestamp}
              </span>
            </div>
            <p className={`text-sm truncate ${
              conversation.lastMessage.unread 
                ? 'text-gray-900 font-semibold' 
                : 'text-gray-500'
            }`}>
              {conversation.lastMessage.text}
            </p>
          </div>
          
          {conversation.lastMessage.unread && (
            <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0"></div>
          )}
        </Link>
      ))}
    </div>
  );
};

export default ConversationList;

