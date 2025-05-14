const express = require('express');
const router = express.Router();
const {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost
} = require('../controllers/postController');
const authMiddleware = require('../middleware/authMiddleware');

// ✅ Create a new post (requires login)
router.post('/', authMiddleware, createPost);

// ✅ Get all posts (public)
router.get('/', getAllPosts);

// ✅ Get a single post by ID (public)
router.get('/:id', getPostById);

// ✅ Update a post (requires login)
router.put('/:id', authMiddleware, updatePost);

// ✅ Delete a post (requires login)
router.delete('/:id', authMiddleware, deletePost);

module.exports = router;
