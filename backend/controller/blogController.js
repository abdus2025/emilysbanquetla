import Blog from '../models/Blog.js';

// Create a new blog post
export const createBlog = async (req, res) => {
  try {
    const payload = { ...req.body };

    if (!payload.title || !payload.slug || !payload.excerpt) {
      return res.status(400).json({ success: false, message: 'Title, slug, and excerpt are required' });
    }

    // Normalize publishDate if provided
    if (payload.publishDate) {
      const d = new Date(payload.publishDate);
      if (!isNaN(d.getTime())) payload.publishDate = d;
    }

    const blog = new Blog(payload);
    await blog.save();

    return res.status(201).json({ success: true, message: 'Blog post created successfully', data: blog });
  } catch (error) {
    console.error('createBlog error:', error);
    return res.status(500).json({ success: false, message: 'Error creating blog post', error: error.message });
  }
};

// Get all blog posts
export const getAllBlogs = async (req, res) => {
  try {
    const results = await Blog.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getAllBlogs error:', error);
    return res.status(500).json({ success: false, message: 'Error fetching blog posts', error: error.message });
  }
};

// Get published/active blog posts (for public frontend)
export const getActiveBlogs = async (req, res) => {
  try {
    const results = await Blog.find({ status: 'published' }).sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getActiveBlogs error:', error);
    return res.status(500).json({ success: false, message: 'Error fetching active blogs', error: error.message });
  }
};

// Get blog post by ID
export const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id).lean();
    if (!blog) return res.status(404).json({ success: false, message: 'Blog post not found' });
    return res.status(200).json({ success: true, data: blog });
  } catch (error) {
    console.error('getBlogById error:', error);
    return res.status(500).json({ success: false, message: 'Error fetching blog post', error: error.message });
  }
};

// Update blog post
export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };
    if (payload.publishDate) {
      const d = new Date(payload.publishDate);
      if (!isNaN(d.getTime())) payload.publishDate = d;
    }

    const updated = await Blog.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
    if (!updated) return res.status(404).json({ success: false, message: 'Blog post not found' });
    return res.status(200).json({ success: true, message: 'Blog post updated successfully', data: updated });
  } catch (error) {
    console.error('updateBlog error:', error);
    return res.status(500).json({ success: false, message: 'Error updating blog post', error: error.message });
  }
};

// Delete blog post
export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Blog.findByIdAndDelete(id).lean();
    if (!deleted) return res.status(404).json({ success: false, message: 'Blog post not found' });
    return res.status(200).json({ success: true, message: 'Blog post deleted successfully' });
  } catch (error) {
    console.error('deleteBlog error:', error);
    return res.status(500).json({ success: false, message: 'Error deleting blog post', error: error.message });
  }
};
