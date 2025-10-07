import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, Video, Info } from 'lucide-react';
import { Avatar } from '../../../components';
import MessageBubble from './MessageBubble';
import ChatBox from './ChatBox';
import ChatInfoModal from './ChatInfoModal';
import { MessageService, UserService } from '../../../services';
import { useAuth } from '../../../context/AuthContext';
import toast from 'react-hot-toast';

const ChatView = ({ username }) => {
  const { user: currentUser } = useAuth();
  const messagesEndRef = useRef(null);
  const [chatUser, setChatUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (username) {
      fetchChatData();
    }
  }, [username]);

  const fetchChatData = async () => {
    try {
      setLoading(true);
      // Fetch user details
      const userData = await UserService.getUserById(username);
      setChatUser(userData);
      
      // Fetch messages
      const messagesData = await MessageService.getMessages(username);
      setMessages(messagesData);
      
      // Mark messages as read
      await MessageService.markAsRead(username);
    } catch (error) {
      console.error('Error fetching chat data:', error);
      toast.error('Failed to load conversation');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (text) => {
    try {
      const newMessage = await MessageService.sendMessage(username, text);
      setMessages([...messages, newMessage]);
      setTimeout(scrollToBottom, 100);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!chatUser) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-gray-500">User not found</p>
      </div>
    );
  }

  const isOnline = false; // You can implement real-time presence with WebSocket

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
        <div className="flex items-center gap-3">
          <Link to="/messages" className="md:hidden text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          
          <Link to={`/profile/${chatUser._id}`} className="flex items-center gap-3">
            <div className="relative">
              <Avatar src={chatUser.profilePicture} size="md" />
              {isOnline && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{chatUser.name}</p>
              <p className="text-xs text-gray-500">
                {isOnline ? 'Active now' : 'Offline'}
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
        {messages.length > 0 ? (
          messages.map((message) => (
            <MessageBubble
              key={message._id}
              message={{
                text: message.text,
                timestamp: new Date(message.createdAt).toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })
              }}
              isSent={String(message.sender._id || message.sender) === String(currentUser._id)}
              avatar={chatUser.profilePicture}
            />
          ))
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">No messages yet. Start the conversation!</p>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <ChatBox onSendMessage={handleSendMessage} />

      {/* Chat Info Modal */}
      <ChatInfoModal 
        isOpen={showInfoModal} 
        onClose={() => setShowInfoModal(false)}
        user={chatUser}
      />
    </div>
  );
};

export default ChatView;
