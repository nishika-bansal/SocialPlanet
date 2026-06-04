import React, { useState, useRef } from 'react';
import {
  Card, CardContent, Box, Avatar, TextField, Button,
  IconButton, Typography, CircularProgress, Chip,
} from '@mui/material';
import { Image as ImageIcon, Close as CloseIcon, Send as SendIcon } from '@mui/icons-material';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const CreatePost = ({ onPostCreated }) => {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);   // File object
  const [imagePreview, setImagePreview] = useState(''); // base64 preview
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const getInitials = (name) => name?.substring(0, 2).toUpperCase() || 'U';

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      return;
    }

    setImage(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async () => {
    if (!text.trim() && !image) {
      toast.warning('Add some text or an image to post');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      if (text.trim()) formData.append('text', text.trim());
      if (image) formData.append('image', image);

      const { data } = await api.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success('Post shared! 🎉');
      setText('');
      removeImage();
      onPostCreated(data.post);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
          {/* Avatar */}
          <Avatar
            sx={{ bgcolor: '#6c5ce7', fontWeight: 700, width: 44, height: 44 }}
            src={user?.avatar || ''}
          >
            {getInitials(user?.username)}
          </Avatar>

          {/* Input Area */}
          <Box sx={{ flex: 1 }}>
            <TextField
              fullWidth
              multiline
              minRows={2}
              maxRows={6}
              placeholder={`What's on your mind, ${user?.username}?`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              variant="outlined"
              inputProps={{ maxLength: 1000 }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  bgcolor: '#f8f9fa',
                  '& fieldset': { border: '1.5px solid #e9ecef' },
                  '&:hover fieldset': { borderColor: '#6c5ce7' },
                  '&.Mui-focused fieldset': { borderColor: '#6c5ce7' },
                },
              }}
            />

            {/* Character count */}
            {text.length > 800 && (
              <Typography variant="caption" color={text.length > 950 ? 'error' : 'text.secondary'} sx={{ pl: 1 }}>
                {1000 - text.length} characters remaining
              </Typography>
            )}

            {/* Image Preview */}
            {imagePreview && (
              <Box sx={{ mt: 1.5, position: 'relative', display: 'inline-block' }}>
                <img
                  src={imagePreview}
                  alt="Preview"
                  style={{
                    maxWidth: '100%',
                    maxHeight: 240,
                    borderRadius: 12,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <IconButton
                  size="small"
                  onClick={removeImage}
                  sx={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    bgcolor: 'rgba(0,0,0,0.6)',
                    color: '#fff',
                    '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
                <Chip
                  label={image?.name}
                  size="small"
                  sx={{ mt: 0.5, maxWidth: 200, fontSize: '0.7rem' }}
                />
              </Box>
            )}

            {/* Actions */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1.5 }}>
              <Box>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
                <IconButton
                  onClick={() => fileInputRef.current?.click()}
                  sx={{ color: '#6c5ce7' }}
                  title="Add image"
                >
                  <ImageIcon />
                </IconButton>
              </Box>

              <Button
                variant="contained"
                endIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SendIcon />}
                onClick={handleSubmit}
                disabled={loading || (!text.trim() && !image)}
                sx={{
                  background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
                  px: 3,
                  fontWeight: 700,
                  '&:hover': { background: 'linear-gradient(135deg, #5f4dd6, #9088fe)' },
                }}
              >
                {loading ? 'Posting...' : 'Post'}
              </Button>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CreatePost;
