import React, { useState } from 'react';
import {
  Card, CardContent, CardMedia, CardActions, Box, Avatar,
  Typography, IconButton, Button, Collapse, TextField,
  Divider, Chip, Tooltip, CircularProgress,
} from '@mui/material';
import {
  FavoriteBorder as LikeIcon,
  Favorite as LikedIcon,
  ChatBubbleOutline as CommentIcon,
  Send as SendIcon,
  Delete as DeleteIcon,
  ExpandMore as ExpandIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

// Format relative time
const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
};

const PostCard = ({ post, onDelete }) => {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes || []);
  const [likedBy, setLikedBy] = useState(post.likedBy || []);
  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);
  const [commentLoading, setCommentLoading] = useState(false);

  const isLiked = user && likes.includes(user._id);
  const isOwner = user && post.user === user._id;
  const getInitials = (name) => name?.substring(0, 2).toUpperCase() || 'U';

  // Build image URL
  const API_URL = process.env.REACT_APP_API_URL || '';
  const imageUrl = post.image
    ? post.image.startsWith('http')
      ? post.image
      : `${API_URL}${post.image}`
    : '';

  const handleLike = async () => {
    if (!user) return toast.info('Login to like posts');
    setLikeLoading(true);
    try {
      const { data } = await api.put(`/posts/${post._id}/like`);
      // Update state based on toggle response
      if (data.liked) {
        setLikes((prev) => [...prev, user._id]);
        setLikedBy((prev) => [...prev, user.username]);
      } else {
        setLikes((prev) => prev.filter((id) => id !== user._id));
        setLikedBy((prev) => prev.filter((u) => u !== user.username));
      }
    } catch {
      toast.error('Failed to like post');
    } finally {
      setLikeLoading(false);
    }
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;
    if (!user) return toast.info('Login to comment');
    setCommentLoading(true);
    try {
      const { data } = await api.post(`/posts/${post._id}/comment`, {
        text: commentText.trim(),
      });
      setComments((prev) => [...prev, data.comment]);
      setCommentText('');
    } catch {
      toast.error('Failed to add comment');
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${post._id}`);
      toast.success('Post deleted');
      onDelete(post._id);
    } catch {
      toast.error('Failed to delete post');
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      {/* Post Header */}
      <CardContent sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar
              sx={{
                bgcolor: '#a29bfe',
                fontWeight: 700,
                width: 42,
                height: 42,
                fontSize: '0.85rem',
              }}
            >
              {getInitials(post.username)}
            </Avatar>
            <Box>
              <Typography variant="subtitle2" fontWeight={700} sx={{ lineHeight: 1.2 }}>
                @{post.username}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {timeAgo(post.createdAt)}
              </Typography>
            </Box>
          </Box>

          {isOwner && (
            <Tooltip title="Delete post">
              <IconButton size="small" onClick={handleDelete} sx={{ color: '#e17055' }}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        {/* Post Text */}
        {post.text && (
          <Typography
            variant="body1"
            sx={{ mt: 1.5, lineHeight: 1.65, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
          >
            {post.text}
          </Typography>
        )}
      </CardContent>

      {/* Post Image */}
      {imageUrl && (
        <CardMedia
          component="img"
          image={imageUrl}
          alt="Post image"
          sx={{
            maxHeight: 400,
            objectFit: 'cover',
            borderTop: '1px solid #f0f0f0',
            borderBottom: '1px solid #f0f0f0',
          }}
        />
      )}

      {/* Stats Row */}
      <Box sx={{ px: 2, pt: 1, display: 'flex', gap: 1.5, alignItems: 'center' }}>
        {likes.length > 0 && (
          <Tooltip
            title={likedBy.slice(0, 5).join(', ') + (likedBy.length > 5 ? ` +${likedBy.length - 5} more` : '')}
          >
            <Chip
              icon={<LikedIcon sx={{ color: '#e84393 !important', fontSize: '0.85rem' }} />}
              label={`${likes.length} like${likes.length !== 1 ? 's' : ''}`}
              size="small"
              sx={{ bgcolor: '#fff0f6', color: '#e84393', border: '1px solid #ffd6e7', cursor: 'pointer' }}
            />
          </Tooltip>
        )}
        {comments.length > 0 && (
          <Chip
            label={`${comments.length} comment${comments.length !== 1 ? 's' : ''}`}
            size="small"
            sx={{ bgcolor: '#f0f0ff', color: '#6c5ce7', border: '1px solid #d9d7fd', cursor: 'pointer' }}
            onClick={() => setShowComments(!showComments)}
          />
        )}
      </Box>

      {/* Action Buttons */}
      <CardActions sx={{ px: 1.5, pt: 0.5, pb: 1 }}>
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Button
            startIcon={
              likeLoading ? (
                <CircularProgress size={14} />
              ) : isLiked ? (
                <LikedIcon sx={{ color: '#e84393' }} />
              ) : (
                <LikeIcon />
              )
            }
            onClick={handleLike}
            disabled={likeLoading}
            size="small"
            sx={{
              color: isLiked ? '#e84393' : 'text.secondary',
              fontWeight: isLiked ? 700 : 500,
              '&:hover': { bgcolor: '#fff0f6', color: '#e84393' },
            }}
          >
            {isLiked ? 'Liked' : 'Like'}
          </Button>

          <Button
            startIcon={<CommentIcon />}
            onClick={() => setShowComments(!showComments)}
            size="small"
            sx={{ color: 'text.secondary', '&:hover': { bgcolor: '#f0f0ff', color: '#6c5ce7' } }}
          >
            Comment
          </Button>
        </Box>
      </CardActions>

      {/* Comments Section */}
      <Collapse in={showComments}>
        <Divider />
        <CardContent sx={{ pt: 1.5, pb: 1 }}>
          {/* Comments list */}
          {comments.length > 0 && (
            <Box sx={{ mb: 2, maxHeight: 280, overflowY: 'auto' }}>
              {comments.map((c) => (
                <Box
                  key={c._id}
                  sx={{
                    display: 'flex',
                    gap: 1.5,
                    mb: 1.5,
                    alignItems: 'flex-start',
                  }}
                >
                  <Avatar
                    sx={{ width: 32, height: 32, bgcolor: '#6c5ce7', fontSize: '0.7rem', fontWeight: 700 }}
                  >
                    {getInitials(c.username)}
                  </Avatar>
                  <Box
                    sx={{
                      bgcolor: '#f8f9fa',
                      borderRadius: '4px 16px 16px 16px',
                      px: 1.5,
                      py: 0.8,
                      flex: 1,
                    }}
                  >
                    <Typography variant="caption" fontWeight={700} color="primary.main">
                      @{c.username}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.2, lineHeight: 1.5 }}>
                      {c.text}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {timeAgo(c.createdAt)}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          )}

          {/* Add Comment Input */}
          {user ? (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Avatar
                sx={{ width: 32, height: 32, bgcolor: '#fd79a8', fontSize: '0.7rem', fontWeight: 700 }}
              >
                {getInitials(user?.username)}
              </Avatar>
              <TextField
                fullWidth
                size="small"
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleComment();
                  }
                }}
                inputProps={{ maxLength: 500 }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 6,
                    bgcolor: '#f8f9fa',
                    '& fieldset': { border: '1.5px solid #e9ecef' },
                    '&:hover fieldset': { borderColor: '#6c5ce7' },
                    '&.Mui-focused fieldset': { borderColor: '#6c5ce7' },
                  },
                }}
              />
              <IconButton
                onClick={handleComment}
                disabled={commentLoading || !commentText.trim()}
                sx={{
                  bgcolor: '#6c5ce7',
                  color: '#fff',
                  '&:hover': { bgcolor: '#5f4dd6' },
                  '&.Mui-disabled': { bgcolor: '#e9ecef' },
                }}
                size="small"
              >
                {commentLoading ? <CircularProgress size={16} color="inherit" /> : <SendIcon fontSize="small" />}
              </IconButton>
            </Box>
          ) : (
            <Typography variant="caption" color="text.secondary">
              Login to add a comment
            </Typography>
          )}
        </CardContent>
      </Collapse>
    </Card>
  );
};

export default PostCard;
