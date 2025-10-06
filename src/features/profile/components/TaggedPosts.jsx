import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';

const TaggedPosts = () => {
  // Mock tagged posts data
  const taggedPosts = [
    {
      id: 1,
      mediaUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
      caption: 'Beach day',
      likes: 5672,
      comments: 203,
    },
    {
      id: 2,
      mediaUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
      caption: 'Coffee time',
      likes: 923,
      comments: 34,
    },
  ];

  if (taggedPosts.length === 0) {
    return (
      <div className="py-20 text-center">
        <h3 className="text-2xl font-light text-gray-900 mb-2">No Tagged Posts</h3>
        <p className="text-gray-500">Posts you're tagged in will appear here</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-1 md:gap-4">
      {taggedPosts.map((post) => (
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

export default TaggedPosts;

