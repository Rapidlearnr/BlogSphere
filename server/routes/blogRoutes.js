const express = require('express');
const router = express.Router();
const { getBlogs, getBlogBySlug, createBlog, updateBlog, deleteBlog, toggleLike, getCategories } = require('../controllers/blogController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/categories', getCategories);
router.route('/').get(getBlogs).post(protect, createBlog);
router.route('/:slug').get(getBlogBySlug);
router.route('/id/:id').put(protect, updateBlog).delete(protect, deleteBlog);
router.post('/id/:id/like', protect, toggleLike);

module.exports = router;
