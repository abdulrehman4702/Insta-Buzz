import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Search, Edit } from 'lucide-react';
import { Card } from '../../../components';
import ConversationList from '../components/ConversationList';
import ChatView from '../components/ChatView';
import NewChatModal from '../components/NewChatModal';
import { mockConversations } from '../utils/mockData';

const MessagesPage = () => {
  const { username } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewChatModal, setShowNewChatModal] = useState(false);

  const filteredConversations = mockConversations.filter((conv) =>
    conv.user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-88px)]">
      <Card className="h-full flex overflow-hidden">
        {/* Conversations Sidebar */}
        <div className={`w-full md:w-96 border-r border-gray-200 flex flex-col ${username ? 'hidden md:flex' : 'flex'}`}>
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold text-gray-900">Messages</h1>
              <button 
                onClick={() => setShowNewChatModal(true)}
                className="text-gray-600 hover:text-primary-600 transition-colors"
              >
                <Edit className="h-5 w-5" />
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            <ConversationList 
              conversations={filteredConversations}
              activeConversation={username}
            />
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-1 ${username ? 'flex' : 'hidden md:flex'} flex-col`}>
          {username ? (
            <ChatView username={username} />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Edit className="h-10 w-10 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Your Messages
                </h3>
                <p className="text-gray-500">
                  Select a conversation to start chatting
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* New Chat Modal */}
      <NewChatModal 
        isOpen={showNewChatModal} 
        onClose={() => setShowNewChatModal(false)} 
      />
    </div>
  );
};

export default MessagesPage;

