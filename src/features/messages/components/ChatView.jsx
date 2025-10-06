import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, Video, Info, MoreVertical } from 'lucide-react';
import { Avatar } from '../../../components';
import MessageBubble from './MessageBubble';
import ChatBox from './ChatBox';
import ChatInfoModal from './ChatInfoModal';
import { mockConversations, mockMessages } from '../utils/mockData';

const ChatView = ({ username }) => {
  const messagesEndRef = useRef(null);
  const conversation = mockConversations.find(c => c.user.username === username);
  const [messages, setMessages] = useState(mockMessages[username] || []);
  const [showInfoModal, setShowInfoModal] = useState(false);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (text) => {
    const newMessage = {
      id: messages.length + 1,
      senderId: 'johndoe',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSent: true,
    };
    setMessages([...messages, newMessage]);
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-gray-500">Conversation not found</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
        <div className="flex items-center gap-3">
          <Link to="/messages" className="md:hidden text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          
          <Link to={`/profile/${conversation.user.username}`} className="flex items-center gap-3">
            <div className="relative">
              <Avatar src={conversation.user.avatar} size="md" />
              {conversation.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{conversation.user.username}</p>
              <p className="text-xs text-gray-500">
                {conversation.online ? 'Active now' : 'Offline'}
              </p>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Phone className="h-5 w-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Video className="h-5 w-5 text-gray-600" />
          </button>
          <button 
            onClick={() => setShowInfoModal(true)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Info className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isSent={message.isSent}
            avatar={conversation.user.avatar}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <ChatBox onSendMessage={handleSendMessage} />

      {/* Chat Info Modal */}
      <ChatInfoModal 
        isOpen={showInfoModal} 
        onClose={() => setShowInfoModal(false)}
        user={conversation?.user}
      />
    </div>
  );
};

export default ChatView;

