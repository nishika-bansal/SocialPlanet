const Post = require('../models/Post');
const path = require('path');

// @route   POST /api/posts
// @desc    Create a new post (text and/or image)
// @access  Private
const createPost = async (req, res) => {
  const { text } = req.body;
  const imageFile = req.file;

  // At least one of text or image required
  if (!text && !imageFile) {
    return res.status(400).json({ message: 'Post must have text or an image (or both)' });
  }

  try {
    // Build image URL (local path or Cloudinary URL)
    let imageUrl = '';
    if (imageFile) {
      // For local storage: build URL relative to server
      imageUrl = `/uploads/${imageFile.filename}`;
      // If using Cloudinary, imageFile.path would already be the CDN URL
    }

    const post = await Post.create({
      user: req.user._id,
      username: req.user.username,
      text: text || '',
      image: imageUrl,
    });

    res.status(201).json({ message: 'Post created', post });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ message: 'Server error creating post' });
  }
};

// @route   GET /api/posts
// @desc    Get all posts (public feed) with pagination
// @access  Public
const getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      Post.find()
        .sort({ createdAt: -1 }) // newest first
        .skip(skip)
        .limit(limit)
        .lean(),
      Post.countDocuments(),
    ]);

    res.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasMore: page * limit < total,
      },
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ message: 'Server error fetching posts' });
  }
};

// @route   GET /api/posts/:id
// @desc    Get a single post by ID
// @access  Public
const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).lean();
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json({ post });
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching post' });
  }
};

// @route   PUT /api/posts/:id/like
// @desc    Like or unlike a post (toggle)
// @access  Private
const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const userId = req.user._id.toString();
    const alreadyLiked = post.likes.some((id) => id.toString() === userId);

    if (alreadyLiked) {
      // Unlike: remove user from likes arrays
      post.likes = post.likes.filter((id) => id.toString() !== userId);
      post.likedBy = post.likedBy.filter((uname) => uname !== req.user.username);
    } else {
      // Like: add user
      post.likes.push(req.user._id);
      post.likedBy.push(req.user.username);
    }

    await post.save();

    res.json({
      message: alreadyLiked ? 'Post unliked' : 'Post liked',
      liked: !alreadyLiked,
      likesCount: post.likes.length,
      likedBy: post.likedBy,
    });
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({ message: 'Server error liking post' });
  }
};

// @route   POST /api/posts/:id/comment
// @desc    Add a comment to a post
// @access  Private
const addComment = async (req, res) => {
  const { text } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ message: 'Comment text is required' });
  }

  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const newComment = {
      user: req.user._id,
      username: req.user.username,
      text: text.trim(),
    };

    post.comments.push(newComment);
    await post.save();

    // Return the newly added comment
    const savedComment = post.comments[post.comments.length - 1];

    res.status(201).json({
      message: 'Comment added',
      comment: savedComment,
      commentsCount: post.comments.length,
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ message: 'Server error adding comment' });
  }
};

// @route   DELETE /api/posts/:id
// @desc    Delete a post (only by post owner)
// @access  Private
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    // Only post owner can delete
    if (post.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await post.deleteOne();
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ message: 'Server error deleting post' });
  }
};

module.exports = { createPost, getPosts, getPostById, likePost, addComment, deletePost };
