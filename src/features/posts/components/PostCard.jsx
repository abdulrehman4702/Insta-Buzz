import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, AlertCircle, EyeOff } from 'lucide-react';
import { Avatar, Card } from '../../../components';
import { Link } from 'react-router-dom';
import SharePostModal from './SharePostModal';
import CommentsModal from './CommentsModal';
import { PostService } from '../../../services';
import { useAuth } from '../../../context/AuthContext';
import toast from 'react-hot-toast';

const PostCard = ({ post, onUpdate, onDelete }) => {
  const { user: currentUser } = useAuth();
  const [liked, setLiked] = useState(post.likes?.includes(currentUser?._id) || false);
  const [saved, setSaved] = useState(false);
  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [showActionMenu, setShowActionMenu] = useState(false);
  const [showLikeAnimation, setShowLikeAnimation] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCommentsModal, setShowCommentsModal] = useState(false);
  const [scrollToCommentInput, setScrollToCommentInput] = useState(false);

  const handleLike = async () => {
    try {
      const response = await PostService.toggleLike(post._id);
      setLiked(!liked);
      setLikes(response.likesCount);
      
      if (onUpdate) {
        onUpdate(post._id, { likes: response.likesCount });
      }
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleDoubleClick = async () => {
    if (!liked) {
      await handleLike();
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

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await PostService.deletePost(post._id);
        toast.success('Post deleted successfully');
        if (onDelete) {
          onDelete(post._id);
        }
      } catch (error) {
        console.error('Error deleting post:', error);
        toast.error('Failed to delete post');
      }
    }
  };

  return (
    <>
      <Card className="mb-6 overflow-hidden">
        {/* Post Header */}
        <div className="flex items-center justify-between p-4">
          <Link to={`/profile/${post.user?._id}`} className="flex items-center space-x-3">
            <Avatar src={post.user?.profilePicture} size="md" />
            <div>
              <p className="font-semibold text-gray-900 hover:text-primary-600 transition-colors">
                {post.user?.name}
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
                  {currentUser?._id === post.user?._id && (
                    <>
                      <button 
                        onClick={handleDelete}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Delete Post
                      </button>
                      <hr className="my-2 border-gray-200" />
                    </>
                  )}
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
          <img
            src={post.imageUrl}
            alt={post.caption}
            className="w-full h-full object-cover"
          />
          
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
            {likes} likes
          </p>

          {/* Caption */}
          <div className="text-gray-900 mb-2">
            <Link to={`/profile/${post.user?._id}`} className="font-semibold hover:text-primary-600">
              {post.user?.name}
            </Link>
            <span className="ml-2">{post.caption}</span>
          </div>

          {/* View Comments */}
          {post.comments?.length > 0 && (
            <button 
              onClick={handleViewComments}
              className="text-gray-500 text-sm hover:text-gray-700"
            >
              View all {post.comments.length} comments
            </button>
          )}

          {/* Post Time */}
          <p className="text-xs text-gray-400 mt-2">
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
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
