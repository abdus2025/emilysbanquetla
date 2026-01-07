// Create a new Testimonial
import Testimonial from '../models/Testimonial.js';
export const createTestimonial = async (req, res) => {
  try {
    const payload = { ...req.body };

    if (!payload.clientName || !payload.message || !payload.eventType) {
      return res.status(400).json({ 
        success: false, 
        message: 'Client name, event type, and message are required' 
      });
    }

    const testimonial = new Testimonial(payload);
    await testimonial.save();

    return res.status(201).json({ 
      success: true, 
      message: 'Testimonial created successfully', 
      data: testimonial 
    });
  } catch (error) {
    console.error('createTestimonial error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Error creating testimonial', 
      error: error.message 
    });
  }
};

// Get all Testimonials
export const getAllTestimonials = async (req, res) => {
  try {
    const results = await Testimonial.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getAllTestimonials error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Error fetching testimonials', 
      error: error.message 
    });
  }
};

// Get active Testimonials only (for public display)
export const getActiveTestimonials = async (req, res) => {
  try {
    const results = await Testimonial.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getActiveTestimonials error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Error fetching active testimonials', 
      error: error.message 
    });
  }
};

// Get Testimonial by ID
export const getTestimonialById = async (req, res) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findById(id).lean();
    
    if (!testimonial) {
      return res.status(404).json({ 
        success: false, 
        message: 'Testimonial not found' 
      });
    }
    
    return res.status(200).json({ success: true, data: testimonial });
  } catch (error) {
    console.error('getTestimonialById error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Error fetching testimonial', 
      error: error.message 
    });
  }
};

// Update Testimonial
export const updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };

    const updated = await Testimonial.findByIdAndUpdate(
      id, 
      payload, 
      { new: true, runValidators: true }
    ).lean();
    
    if (!updated) {
      return res.status(404).json({ 
        success: false, 
        message: 'Testimonial not found' 
      });
    }
    
    return res.status(200).json({ 
      success: true, 
      message: 'Testimonial updated successfully', 
      data: updated 
    });
  } catch (error) {
    console.error('updateTestimonial error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Error updating testimonial', 
      error: error.message 
    });
  }
};

// Delete Testimonial
export const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Testimonial.findByIdAndDelete(id).lean();
    
    if (!deleted) {
      return res.status(404).json({ 
        success: false, 
        message: 'Testimonial not found' 
      });
    }
    
    return res.status(200).json({ 
      success: true, 
      message: 'Testimonial deleted successfully' 
    });
  } catch (error) {
    console.error('deleteTestimonial error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Error deleting testimonial', 
      error: error.message 
    });
  }
};