import React, { useState, useRef, useEffect } from 'react';
import { X, Heart, MoreVertical } from 'lucide-react';
import { Avatar } from '../../../components';
import { Link } from 'react-router-dom';

const CommentsModal = ({ isOpen, onClose, post, scrollToInput = false }) => {
  const [comments, setComments] = useState([
    {
      id: 1,
      user: { username: 'sarah_travels', avatar: null },
      text: 'This is absolutely stunning! 😍',
      likes: 24,
      liked: false,
      timeAgo: '2h ago',
    },
    {
      id: 2,
      user: { username: 'mike_wilson', avatar: null },
      text: 'Amazing composition! What camera did you use?',
      likes: 12,
      liked: false,
      timeAgo: '3h ago',
    },
    {
      id: 3,
      user: { username: 'emma_jones', avatar: null },
      text: 'This belongs in a gallery! 🎨',
      likes: 45,
      liked: true,
      timeAgo: '5h ago',
    },
    {
      id: 4,
      user: { username: 'david_brown', avatar: null },
      text: 'The lighting is perfect!',
      likes: 8,
      liked: false,
      timeAgo: '6h ago',
    },
    {
      id: 5,
      user: { username: 'lisa_davis', avatar: null },
      text: 'I need to visit this place! Where is it?',
      likes: 15,
      liked: false,
      timeAgo: '8h ago',
    },
  ]);
  const [newComment, setNewComment] = useState('');
  const commentInputRef = useRef(null);
  const commentsEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && scrollToInput) {
      setTimeout(() => {
        commentInputRef.current?.focus();
        commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [isOpen, scrollToInput]);

  const handleCommentLike = (commentId) => {
    setComments(
      comments.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              liked: !comment.liked,
              likes: comment.liked ? comment.likes - 1 : comment.likes + 1,
            }
          : comment
      )
    );
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        user: { username: 'johndoe', avatar: null },
        text: newComment,
        likes: 0,
        liked: false,
        timeAgo: 'Just now',
      };
      setComments([...comments, comment]);
      setNewComment('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-30">
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex">
        {/* Post Image */}
        <div className="hidden md:block w-1/2 bg-black">
          <img
            src={post.mediaUrl}
            alt={post.caption}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Comments Section */}
        <div className="w-full md:w-1/2 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <Link
              to={`/profile/${post.author.username}`}
              className="flex items-center gap-3"
              onClick={onClose}
            >
              <Avatar src={post.author.avatar} size="md" />
              <p className="font-semibold text-gray-900">{post.author.username}</p>
            </Link>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Caption */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex gap-3">
              <Avatar src={post.author.avatar} size="sm" />
              <div>
                <p className="text-sm">
                  <Link
                    to={`/profile/${post.author.username}`}
                    className="font-semibold hover:text-primary-600"
                    onClick={onClose}
                  >
                    {post.author.username}
                  </Link>
                  <span className="ml-2 text-gray-900">{post.caption}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">{post.timeAgo}</p>
              </div>
            </div>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3 group">
                <Link to={`/profile/${comment.user.username}`} onClick={onClose}>
                  <Avatar src={comment.user.avatar} size="sm" />
                </Link>
                <div className="flex-1">
                  <p className="text-sm">
                    <Link
                      to={`/profile/${comment.user.username}`}
                      className="font-semibold hover:text-primary-600"
                      onClick={onClose}
                    >
                      {comment.user.username}
                    </Link>
                    <span className="ml-2 text-gray-900">{comment.text}</span>
                  </p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-gray-500">{comment.timeAgo}</span>
                    {comment.likes > 0 && (
                      <span className="text-xs text-gray-500 font-semibold">
                        {comment.likes} likes
                      </span>
                    )}
                    <button className="text-xs text-gray-500 font-semibold hover:text-gray-700">
                      Reply
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => handleCommentLike(comment.id)}
                  className={`transition-colors ${
                    comment.liked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${comment.liked ? 'fill-current' : ''}`} />
                </button>
              </div>
            ))}
            <div ref={commentsEndRef} />
          </div>

          {/* Add Comment */}
          <form
            onSubmit={handleAddComment}
            className="border-t border-gray-200 p-4"
          >
            <div className="flex items-center gap-3">
              <input
                ref={commentInputRef}
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 text-sm focus:outline-none"
              />
              <button
                type="submit"
                disabled={!newComment.trim()}
                className="text-primary-600 font-semibold text-sm hover:text-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CommentsModal;

