import FAQ from '../models/FAQ.js';

// Create a new FAQ
export const createFAQ = async (req, res) => {
  try {
    const payload = { ...req.body };

    if (!payload.question || !payload.answer) {
      return res.status(400).json({ success: false, message: 'Question and answer are required' });
    }

    const faq = new FAQ(payload);
    await faq.save();

    return res.status(201).json({ success: true, message: 'FAQ created successfully', data: faq });
  } catch (error) {
    console.error('createFAQ error:', error);
    return res.status(500).json({ success: false, message: 'Error creating FAQ', error: error.message });
  }
};

// Get all FAQs
export const getAllFAQs = async (req, res) => {
  try {
    const results = await FAQ.find().sort({ order: 1, createdAt: -1 }).lean();
    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getAllFAQs error:', error);
    return res.status(500).json({ success: false, message: 'Error fetching FAQs', error: error.message });
  }
};

// Get active FAQs only (for public display)
export const getActiveFAQs = async (req, res) => {
  try {
    const results = await FAQ.find({ isActive: true }).sort({ order: 1, createdAt: -1 }).lean();
    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error('getActiveFAQs error:', error);
    return res.status(500).json({ success: false, message: 'Error fetching active FAQs', error: error.message });
  }
};

// Get FAQ by ID
export const getFAQById = async (req, res) => {
  try {
    const { id } = req.params;
    const faq = await FAQ.findById(id).lean();
    if (!faq) return res.status(404).json({ success: false, message: 'FAQ not found' });
    return res.status(200).json({ success: true, data: faq });
  } catch (error) {
    console.error('getFAQById error:', error);
    return res.status(500).json({ success: false, message: 'Error fetching FAQ', error: error.message });
  }
};

// Update FAQ
export const updateFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };

    const updated = await FAQ.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
    if (!updated) return res.status(404).json({ success: false, message: 'FAQ not found' });
    return res.status(200).json({ success: true, message: 'FAQ updated successfully', data: updated });
  } catch (error) {
    console.error('updateFAQ error:', error);
    return res.status(500).json({ success: false, message: 'Error updating FAQ', error: error.message });
  }
};

// Delete FAQ
export const deleteFAQ = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await FAQ.findByIdAndDelete(id).lean();
    if (!deleted) return res.status(404).json({ success: false, message: 'FAQ not found' });
    return res.status(200).json({ success: true, message: 'FAQ deleted successfully' });
  } catch (error) {
    console.error('deleteFAQ error:', error);
    return res.status(500).json({ success: false, message: 'Error deleting FAQ', error: error.message });
  }
};
