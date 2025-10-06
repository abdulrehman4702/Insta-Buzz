import React from 'react';
import PostCard from './PostCard';
import { mockPosts } from '../utils/mockData';

const Feed = () => {
  return (
    <div className="max-w-2xl mx-auto">
      {mockPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default Feed;


