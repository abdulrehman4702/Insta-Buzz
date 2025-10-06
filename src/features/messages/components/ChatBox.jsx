import React, { useState, useRef, useEffect } from 'react';
import { Send, Image, Smile } from 'lucide-react';
import { Button } from '../../../components';

const ChatBox = ({ onSendMessage }) => {
  const [message, setMessage] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4 bg-white">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="text-gray-500 hover:text-primary-600 transition-colors"
        >
          <Image className="h-6 w-6" />
        </button>
        
        <button
          type="button"
          className="text-gray-500 hover:text-primary-600 transition-colors"
        >
          <Smile className="h-6 w-6" />
        </button>

        <input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
        />

        <Button
          type="submit"
          variant="primary"
          size="sm"
          disabled={!message.trim()}
          className="rounded-full"
        >
          <Send className="h-5 w-5" />
        </Button>
      </div>
    </form>
  );
};

export default ChatBox;

