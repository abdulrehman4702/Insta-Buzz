import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';

const SavedPosts = () => {
  // Mock saved posts data
  const savedPosts = [
    {
      id: 1,
      mediaUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      caption: 'Mountain adventures',
      likes: 2847,
      comments: 42,
    },
    {
      id: 2,
      mediaUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
      caption: 'Homemade pasta night',
      likes: 1523,
      comments: 89,
    },
    {
      id: 3,
      mediaUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
      caption: 'City lights',
      likes: 4289,
      comments: 127,
    },
  ];

  if (savedPosts.length === 0) {
    return (
      <div className="py-20 text-center">
        <h3 className="text-2xl font-light text-gray-900 mb-2">No Saved Posts</h3>
        <p className="text-gray-500">Save posts to see them here</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-1 md:gap-4">
      {savedPosts.map((post) => (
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

export default SavedPosts;

