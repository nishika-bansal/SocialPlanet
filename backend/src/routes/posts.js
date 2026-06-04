const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  createPost,
  getPosts,
  getPostById,
  likePost,
  addComment,
  deletePost,
} = require('../controllers/postController');

// GET  /api/posts        - Public feed with pagination
router.get('/', getPosts);

// GET  /api/posts/:id    - Single post
router.get('/:id', getPostById);

// POST /api/posts        - Create post (protected, supports image upload)
router.post('/', protect, upload.single('image'), createPost);

// PUT  /api/posts/:id/like    - Like/Unlike toggle (protected)
router.put('/:id/like', protect, likePost);

// POST /api/posts/:id/comment - Add comment (protected)
router.post('/:id/comment', protect, addComment);

// DELETE /api/posts/:id  - Delete own post (protected)
router.delete('/:id', protect, deletePost);

module.exports = router;
