import Category from '../models/Category.js';

// Create a new Category
export const createCategory = async (req, res) => {
  try {
    const payload = { ...req.body };

    // Multer image
    if (req.file) {
      payload.image = `/uploads/${req.file.filename}`;
    }

    if (!payload.title || !payload.image) {
      return res.status(400).json({
        success: false,
        message: 'Title and image are required',
      });
    }

    const category = new Category(payload);
    await category.save();

    return res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: category,
    });
  } catch (error) {
    console.error('createCategory error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error creating category',
      error: error.message,
    });
  }
};

// Get all Categories
export const getAllCategories = async (req, res) => {
  try {
    const results = await Category.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getAllCategories error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message,
    });
  }
};

// Get active Categories only
export const getActiveCategories = async (req, res) => {
  try {
    const results = await Category.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getActiveCategories error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching active categories',
      error: error.message,
    });
  }
};

// Get Category by ID
export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id).lean();

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }

    return res.status(200).json({ success: true, data: category });
  } catch (error) {
    console.error('getCategoryById error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching category',
      error: error.message,
    });
  }
};

// Update Category
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };

    // Update image if new one uploaded
    if (req.file) {
      payload.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Category.findByIdAndUpdate(
      id,
      payload,
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      data: updated,
    });
  } catch (error) {
    console.error('updateCategory error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating category',
      error: error.message,
    });
  }
};

// Delete Category
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Category.findByIdAndDelete(id).lean();

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
    });
  } catch (error) {
    console.error('deleteCategory error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error deleting category',
      error: error.message,
    });
  }
};
