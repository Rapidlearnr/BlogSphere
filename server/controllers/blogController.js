const Blog = require('../models/Blog');

const slugify = (text) => text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// GET /api/blogs
exports.getBlogs = async (req, res) => {
  try {
    const pageSize = 9;
    const page = Number(req.query.page) || 1;
    const keyword = req.query.keyword ? { title: { $regex: req.query.keyword, $options: 'i' } } : {};
    const categoryFilter = req.query.category ? { category: req.query.category } : {};
    const filter = { status: 'published', ...keyword, ...categoryFilter };

    const count = await Blog.countDocuments(filter);
    const blogs = await Blog.find(filter)
      .populate('author', 'name avatar')
      .limit(pageSize).skip(pageSize * (page - 1))
      .sort({ createdAt: -1 });

    res.json({ blogs, page, pages: Math.ceil(count / pageSize), total: count });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// GET /api/blogs/:slug
exports.getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug }).populate('author', 'name avatar bio');
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    blog.views += 1; await blog.save();
    res.json(blog);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// POST /api/blogs
exports.createBlog = async (req, res) => {
  try {
    const { title, content, excerpt, featuredImage, category, tags, status } = req.body;
    if (!title || !content) return res.status(400).json({ message: 'Title and content are required' });

    let slug = slugify(title);
    // Make slug unique
    const existing = await Blog.findOne({ slug });
    if (existing) slug = slug + '-' + Date.now();

    const blog = await Blog.create({
      title, slug, content, excerpt, featuredImage,
      category: category || 'General',
      tags: tags || [],
      status: status || 'published',
      author: req.user._id,
    });
    res.status(201).json(blog);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// PUT /api/blogs/:id
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (blog.author.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not authorized' });
    Object.assign(blog, req.body);
    const updated = await blog.save();
    res.json(updated);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// DELETE /api/blogs/:id
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (blog.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') return res.status(403).json({ message: 'Not authorized' });
    await blog.deleteOne();
    res.json({ message: 'Blog deleted' });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// POST /api/blogs/:id/like
exports.toggleLike = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    const idx = blog.likes.indexOf(req.user._id);
    if (idx === -1) blog.likes.push(req.user._id);
    else blog.likes.splice(idx, 1);
    await blog.save();
    res.json({ likes: blog.likes.length, liked: idx === -1 });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

// GET /api/blogs/categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Blog.distinct('category', { status: 'published' });
    res.json(categories);
  } catch (error) { res.status(500).json({ message: error.message }); }
};
