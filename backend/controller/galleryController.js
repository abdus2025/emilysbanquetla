import Gallery from '../models/Gallery.js';

// Create a new Gallery Image
export const createGalleryImage = async (req, res) => {
  try {
    const payload = { ...req.body };

    // Multer image
    if (req.file) {
      payload.image = `/uploads/${req.file.filename}`;
    }

    if (!payload.title || !payload.image || !payload.category) {
      return res.status(400).json({
        success: false,
        message: 'Title, image, and category are required',
      });
    }

    const galleryImage = new Gallery(payload);
    await galleryImage.save();

    return res.status(201).json({
      success: true,
      message: 'Gallery image created successfully',
      data: galleryImage,
    });
  } catch (error) {
    console.error('createGalleryImage error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error creating gallery image',
      error: error.message,
    });
  }
};

// Create multiple Gallery Images
export const createMultipleGalleryImages = async (req, res) => {
  try {
    const { category, titles } = req.body;
    const files = req.files || [];

    if (!category || !files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Category and at least one image are required',
      });
    }

    const galleryImages = files.map((file, index) => ({
      title: titles && titles[index] ? titles[index] : file.originalname.replace(/\.[^/.]+$/, ''),
      image: `/uploads/${file.filename}`,
      category: category,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      dimensions: '1920x1080', // You can extract actual dimensions if needed
    }));

    const savedImages = await Gallery.insertMany(galleryImages);

    return res.status(201).json({
      success: true,
      message: `${savedImages.length} gallery images created successfully`,
      data: savedImages,
    });
  } catch (error) {
    console.error('createMultipleGalleryImages error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error creating gallery images',
      error: error.message,
    });
  }
};

// Get all Gallery Images
export const getAllGalleryImages = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category && category !== 'All' ? { category } : {};
    
    const results = await Gallery.find(query)
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getAllGalleryImages error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching gallery images',
      error: error.message,
    });
  }
};

// Get active Gallery Images only
export const getActiveGalleryImages = async (req, res) => {
  try {
    const { category } = req.query;
    // Match records where isActive is true OR isActive is not set (legacy records)
    const query = { $or: [{ isActive: true }, { isActive: { $exists: false } }] };
    if (category && category !== 'All') {
      query.category = category;
    }
    
    const results = await Gallery.find(query)
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getActiveGalleryImages error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching active gallery images',
      error: error.message,
    });
  }
};

// Get Gallery Image by ID
export const getGalleryImageById = async (req, res) => {
  try {
    const { id } = req.params;
    const galleryImage = await Gallery.findById(id).lean();

    if (!galleryImage) {
      return res.status(404).json({
        success: false,
        message: 'Gallery image not found',
      });
    }

    return res.status(200).json({ success: true, data: galleryImage });
  } catch (error) {
    console.error('getGalleryImageById error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching gallery image',
      error: error.message,
    });
  }
};

// Update Gallery Image
export const updateGalleryImage = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };

    // Update image if new one uploaded
    if (req.file) {
      payload.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Gallery.findByIdAndUpdate(
      id,
      payload,
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Gallery image not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Gallery image updated successfully',
      data: updated,
    });
  } catch (error) {
    console.error('updateGalleryImage error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating gallery image',
      error: error.message,
    });
  }
};

// Delete Gallery Image
export const deleteGalleryImage = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Gallery.findByIdAndDelete(id).lean();

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Gallery image not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Gallery image deleted successfully',
    });
  } catch (error) {
    console.error('deleteGalleryImage error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error deleting gallery image',
      error: error.message,
    });
  }
};

// Delete multiple Gallery Images
export const deleteMultipleGalleryImages = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Array of image IDs is required',
      });
    }

    const result = await Gallery.deleteMany({ _id: { $in: ids } });

    return res.status(200).json({
      success: true,
      message: `${result.deletedCount} gallery images deleted successfully`,
    });
  } catch (error) {
    console.error('deleteMultipleGalleryImages error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error deleting gallery images',
      error: error.message,
    });
  }
};




