import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Container, Box, Typography, CircularProgress,
  Button, Alert,
} from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';
import api from '../utils/api';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';

const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);

  const observerRef = useRef(null);
  const loadMoreRef = useRef(null);

  const fetchPosts = useCallback(async (pageNum = 1, append = false) => {
    try {
      if (pageNum === 1) setLoading(true);
      else setLoadingMore(true);

      const { data } = await api.get(`/posts?page=${pageNum}&limit=10`);
      const newPosts = data.posts || [];

      setPosts((prev) => (append ? [...prev, ...newPosts] : newPosts));
      setHasMore(data.pagination.hasMore);
      setTotal(data.pagination.total);
      setPage(pageNum);
      setError('');
    } catch {
      setError('Failed to load posts. Please try again.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchPosts(1);
  }, [fetchPosts]);

  // Infinite scroll observer
  useEffect(() => {
    if (!hasMore || loadingMore) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore) {
          fetchPosts(page + 1, true);
        }
      },
      { threshold: 0.5 }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, [hasMore, loadingMore, page, fetchPosts]);

  // Called when a new post is created (prepend to feed)
  const handlePostCreated = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
    setTotal((prev) => prev + 1);
  };

  // Called when a post is deleted
  const handlePostDeleted = (postId) => {
    setPosts((prev) => prev.filter((p) => p._id !== postId));
    setTotal((prev) => prev - 1);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#f0f2f5',
        pt: 3,
        pb: 6,
      }}
    >
      <Container maxWidth="sm" sx={{ px: { xs: 1.5, sm: 2 } }}>
        {/* Feed Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight={800} color="primary">
            🌍 Public Feed
          </Typography>
          {total > 0 && (
            <Typography variant="caption" color="text.secondary">
              {total} post{total !== 1 ? 's' : ''}
            </Typography>
          )}
        </Box>

        {/* Create Post Box */}
        <CreatePost onPostCreated={handlePostCreated} />

        {/* Error State */}
        {error && (
          <Alert
            severity="error"
            sx={{ mb: 2 }}
            action={
              <Button size="small" onClick={() => fetchPosts(1)} startIcon={<RefreshIcon />}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        {/* Loading State */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={40} />
          </Box>
        ) : posts.length === 0 ? (
          /* Empty State */
          <Box
            sx={{
              textAlign: 'center',
              py: 8,
              bgcolor: '#fff',
              borderRadius: 4,
              border: '2px dashed #e9ecef',
            }}
          >
            <Typography variant="h3" sx={{ mb: 1 }}>
              📭
            </Typography>
            <Typography variant="h6" fontWeight={700} color="text.secondary">
              No posts yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Be the first to share something!
            </Typography>
          </Box>
        ) : (
          /* Posts List */
          <>
            {posts.map((post) => (
              <PostCard key={post._id} post={post} onDelete={handlePostDeleted} />
            ))}

            {/* Load more trigger */}
            <Box ref={loadMoreRef} sx={{ py: 2, textAlign: 'center' }}>
              {loadingMore && <CircularProgress size={28} />}
              {!hasMore && posts.length > 0 && (
                <Typography variant="caption" color="text.secondary">
                  ✅ You're all caught up!
                </Typography>
              )}
            </Box>
          </>
        )}
      </Container>
    </Box>
  );
};

export default FeedPage;
