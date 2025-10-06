import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, AlertCircle, EyeOff } from 'lucide-react';
import { Avatar, Card } from '../../../components';
import { Link } from 'react-router-dom';
import SharePostModal from './SharePostModal';
import CommentsModal from './CommentsModal';

const PostCard = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [showActionMenu, setShowActionMenu] = useState(false);
  const [showLikeAnimation, setShowLikeAnimation] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCommentsModal, setShowCommentsModal] = useState(false);
  const [scrollToCommentInput, setScrollToCommentInput] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const handleDoubleClick = () => {
    if (!liked) {
      setLiked(true);
      setLikes(likes + 1);
    }
    // Trigger animation
    setShowLikeAnimation(true);
    setTimeout(() => setShowLikeAnimation(false), 1000);
  };

  const handleCommentClick = () => {
    setScrollToCommentInput(true);
    setShowCommentsModal(true);
  };

  const handleViewComments = () => {
    setScrollToCommentInput(false);
    setShowCommentsModal(true);
  };

  return (
    <>
      <Card className="mb-6 overflow-hidden">
        {/* Post Header */}
        <div className="flex items-center justify-between p-4">
          <Link to={`/profile/${post.author.username}`} className="flex items-center space-x-3">
            <Avatar src={post.author.avatar} size="md" />
            <div>
              <p className="font-semibold text-gray-900 hover:text-primary-600 transition-colors">
                {post.author.username}
              </p>
              <p className="text-xs text-gray-500">{post.location}</p>
            </div>
          </Link>
          <div className="relative">
            <button 
              onClick={() => setShowActionMenu(!showActionMenu)}
              className="text-gray-600 hover:text-gray-800"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>

            {/* Action Menu */}
            {showActionMenu && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setShowActionMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
                  <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <AlertCircle className="h-4 w-4 mr-3 text-primary-600" />
                    Interested
                  </button>
                  <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                    <EyeOff className="h-4 w-4 mr-3 text-gray-600" />
                    Not Interested
                  </button>
                  <hr className="my-2 border-gray-200" />
                  <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                    Report
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Post Image/Video with Double-Click Like */}
        <div 
          className="relative w-full aspect-square bg-gray-100 select-none"
          onDoubleClick={handleDoubleClick}
        >
          {post.type === 'image' ? (
            <img
              src={post.mediaUrl}
              alt={post.caption}
              className="w-full h-full object-cover"
            />
          ) : (
            <video
              src={post.mediaUrl}
              controls
              className="w-full h-full object-cover"
            />
          )}
          
          {/* Like Animation */}
          {showLikeAnimation && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Heart 
                className="h-24 w-24 text-white fill-current animate-[ping_0.6s_ease-in-out]" 
                style={{ filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.3))' }}
              />
            </div>
          )}
        </div>

        {/* Post Actions */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLike}
                className={`transition-all duration-200 ${liked ? 'text-red-500 scale-110' : 'text-gray-700 hover:text-red-500 hover:scale-105'}`}
              >
                <Heart className={`h-6 w-6 ${liked ? 'fill-current' : ''}`} />
              </button>
              <button 
                onClick={handleCommentClick}
                className="text-gray-700 hover:text-primary-600 transition-colors"
              >
                <MessageCircle className="h-6 w-6" />
              </button>
              <button 
                onClick={() => setShowShareModal(true)}
                className="text-gray-700 hover:text-gray-500 transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>
            <button
              onClick={() => setSaved(!saved)}
              className={`transition-colors ${saved ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'}`}
            >
              <Bookmark className={`h-6 w-6 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Likes Count */}
          <p className="font-semibold text-gray-900 mb-2">
            {likes.toLocaleString()} likes
          </p>

          {/* Caption */}
          <div className="text-gray-900 mb-2">
            <Link to={`/profile/${post.author.username}`} className="font-semibold hover:text-primary-600">
              {post.author.username}
            </Link>
            <span className="ml-2">{post.caption}</span>
          </div>

          {/* View Comments */}
          {post.comments > 0 && (
            <button 
              onClick={handleViewComments}
              className="text-gray-500 text-sm hover:text-gray-700"
            >
              View all {post.comments} comments
            </button>
          )}

          {/* Post Time */}
          <p className="text-xs text-gray-400 mt-2">{post.timeAgo}</p>
        </div>

        {/* Add Comment */}
        <div className="border-t border-gray-200 px-4 py-3">
          <div className="flex items-center space-x-3">
            <input
              type="text"
              placeholder="Add a comment..."
              onClick={handleCommentClick}
              className="flex-1 text-sm focus:outline-none cursor-text"
              readOnly
            />
            <button className="text-primary-600 font-semibold text-sm hover:text-primary-700">
              Post
            </button>
          </div>
        </div>
      </Card>

      {/* Modals */}
      <SharePostModal 
        isOpen={showShareModal} 
        onClose={() => setShowShareModal(false)} 
        post={post}
      />
      <CommentsModal 
        isOpen={showCommentsModal} 
        onClose={() => {
          setShowCommentsModal(false);
          setScrollToCommentInput(false);
        }} 
        post={post}
        scrollToInput={scrollToCommentInput}
      />
    </>
  );
};

export default PostCard;
