const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title:         { type: String, required: true, trim: true },
  slug:          { type: String, required: true, unique: true },
  content:       { type: String, required: true },
  excerpt:       { type: String, default: '' },
  author:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  featuredImage: { type: String, default: '' },
  category:      { type: String, default: 'General' },
  tags:          [{ type: String }],
  views:         { type: Number, default: 0 },
  likes:         [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  status:        { type: String, enum: ['draft', 'published'], default: 'published' },
}, { timestamps: true });

// FIX: Mongoose 7+ async hook — do NOT call next(), just return
blogSchema.pre('save', async function () {
  if (!this.excerpt && this.content) {
    this.excerpt = this.content.replace(/<[^>]*>/g, '').substring(0, 160) + '...';
  }
});

module.exports = mongoose.model('Blog', blogSchema);
