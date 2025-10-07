import React, { useState, useRef, useEffect } from 'react';
import { X, Heart } from 'lucide-react';
import { Avatar } from '../../../components';
import { Link } from 'react-router-dom';
import { PostService } from '../../../services';
import { useAuth } from '../../../context/AuthContext';
import toast from 'react-hot-toast';

const CommentsModal = ({ isOpen, onClose, post, scrollToInput = false }) => {
  const { user: currentUser } = useAuth();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const commentInputRef = useRef(null);
  const commentsEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      fetchComments();
      if (scrollToInput) {
        setTimeout(() => {
          commentInputRef.current?.focus();
          commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [isOpen, scrollToInput, post._id]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const data = await PostService.getComments(post._id);
      setComments(data);
    } catch (error) {
      console.error('Error fetching comments:', error);
      toast.error('Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      const comment = await PostService.addComment(post._id, newComment.trim());
      setComments([...comments, comment]);
      setNewComment('');
      toast.success('Comment added');
      setTimeout(scrollToBottom, 100);
    } catch (error) {
      console.error('Error adding comment:', error);
      toast.error('Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-30">
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex">
        {/* Post Image */}
        <div className="hidden md:block w-1/2 bg-black">
          <img
            src={post.imageUrl}
            alt={post.caption}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Comments Section */}
        <div className="w-full md:w-1/2 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <Link
              to={`/profile/${post.user?._id}`}
              className="flex items-center gap-3"
              onClick={onClose}
            >
              <Avatar src={post.user?.profilePicture} size="md" />
              <p className="font-semibold text-gray-900">{post.user?.name}</p>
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
              <Avatar src={post.user?.profilePicture} size="sm" />
              <div>
                <p className="text-sm">
                  <Link
                    to={`/profile/${post.user?._id}`}
                    className="font-semibold hover:text-primary-600"
                    onClick={onClose}
                  >
                    {post.user?.name}
                  </Link>
                  <span className="ml-2 text-gray-900">{post.caption}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : comments.length > 0 ? (
              comments.map((comment) => (
                <div key={comment._id} className="flex gap-3 group">
                  <Link to={`/profile/${comment.user?._id}`} onClick={onClose}>
                    <Avatar src={comment.user?.profilePicture} size="sm" />
                  </Link>
                  <div className="flex-1">
                    <p className="text-sm">
                      <Link
                        to={`/profile/${comment.user?._id}`}
                        className="font-semibold hover:text-primary-600"
                        onClick={onClose}
                      >
                        {comment.user?.name}
                      </Link>
                      <span className="ml-2 text-gray-900">{comment.text}</span>
                    </p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-gray-500">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No comments yet. Be the first to comment!</p>
              </div>
            )}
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
                disabled={submitting}
                className="flex-1 text-sm focus:outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!newComment.trim() || submitting}
                className="text-primary-600 font-semibold text-sm hover:text-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CommentsModal;
