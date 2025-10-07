import React, { useState } from 'react';
import { Image, Video, Smile, MapPin, X } from 'lucide-react';
import { Button, Avatar } from '../../../components';
import Modal from '../../../components/Modal';
import { PostService } from '../../../services';
import { useAuth } from '../../../context/AuthContext';
import toast from 'react-hot-toast';

const CreatePostModal = ({ isOpen, onClose, onPostCreated }) => {
  const { user } = useAuth();
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        return;
      }
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setError('');
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    URL.revokeObjectURL(previewUrl);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedFile) {
      setError('Please select an image');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('caption', caption);
      if (location) {
        formData.append('location', location);
      }

      const newPost = await PostService.createPost(formData);
      
      toast.success('Post created successfully!');
      
      // Call callback to refresh feed
      if (onPostCreated) {
        onPostCreated(newPost);
      }

      // Reset and close
      handleClose();
    } catch (err) {
      const errorMessage = err.message || 'Failed to create post';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setCaption('');
    setLocation('');
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create new post" size="lg">
      <form onSubmit={handleSubmit} className="p-6">
        {/* User Info */}
        <div className="flex items-center gap-3 mb-4">
          <Avatar src={user?.profilePicture} size="md" />
          <div>
            <p className="font-semibold text-gray-900">{user?.name}</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        {/* Caption Input */}
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
          rows="4"
        />

        {/* File Preview */}
        {previewUrl && (
          <div className="relative mt-4 rounded-lg overflow-hidden">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full max-h-96 object-cover"
            />
            <button
              type="button"
              onClick={handleRemoveFile}
              className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
            >
              <X className="h-5 w-5 text-gray-700" />
            </button>
          </div>
        )}

        {/* Location Input */}
        <div className="mt-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Add location"
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <label className="cursor-pointer p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              <Image className="h-6 w-6 text-primary-600" />
            </label>
            <button
              type="button"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Smile className="h-6 w-6 text-primary-600" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Button type="button" variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!selectedFile || loading}>
              {loading ? 'Posting...' : 'Post'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default CreatePostModal;

