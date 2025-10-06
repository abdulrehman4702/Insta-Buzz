import React from 'react';
import { Avatar } from '../../../components';

const MessageBubble = ({ message, isSent, avatar }) => {
  return (
    <div className={`flex gap-3 ${isSent ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isSent && <Avatar src={avatar} size="sm" />}
      
      <div className={`flex flex-col ${isSent ? 'items-end' : 'items-start'} max-w-[70%]`}>
        <div
          className={`px-4 py-2 rounded-2xl ${
            isSent
              ? 'bg-primary-500 text-white rounded-br-sm'
              : 'bg-gray-200 text-gray-900 rounded-bl-sm'
          }`}
        >
          <p className="text-sm">{message.text}</p>
        </div>
        <span className="text-xs text-gray-500 mt-1 px-2">{message.timestamp}</span>
      </div>
    </div>
  );
};

export default MessageBubble;

