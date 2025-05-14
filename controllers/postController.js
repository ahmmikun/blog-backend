const Post = require('../models/Post');

// ✅ Create a new blog post
const createPost = async (req, res) => {
  try {
    const { title, body } = req.body;

    const newPost = new Post({
      title,
      body,
      author: req.user.id, // from JWT middleware
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ message: 'Error creating post' });
  }
};

// ✅ Get all blog posts
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('author', 'email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching posts' });
  }
};

// ✅ Get a single post by ID
const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'email');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching post' });
  }
};

// ✅ Update a post
const updatePost = async (req, res) => {
  try {
    const { title, body } = req.body;

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    // Only author can update their post
    if (post.author.toString() !== req.user.id)
      return res.status(403).json({ message: 'Unauthorized to update' });

    post.title = title || post.title;
    post.body = body || post.body;
    await post.save();

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Error updating post' });
  }
};

// ✅ Delete a post
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    // Only author can delete
    if (post.author.toString() !== req.user.id)
      return res.status(403).json({ message: 'Unauthorized to delete' });

    await post.deleteOne();
    res.json({ message: 'Post deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting post' });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
};
