import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';

const PostGrid = ({ posts }) => {
  return (
    <div className="grid grid-cols-3 gap-1 md:gap-4">
      {posts.map((post) => (
        <div
          key={post.id}
          className="relative aspect-square bg-gray-100 cursor-pointer group overflow-hidden"
        >
          <img
            src={post.mediaUrl}
            alt={post.caption}
            className="w-full h-full object-cover"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <div className="flex items-center gap-6 text-white">
              <div className="flex items-center gap-2">
                <Heart className="h-6 w-6 fill-current" />
                <span className="font-semibold">{post.likes.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-6 w-6 fill-current" />
                <span className="font-semibold">{post.comments}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostGrid;


