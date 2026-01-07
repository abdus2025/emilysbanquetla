import Service from "../models/Service.js";

// Create a new Service
export const createService = async (req, res) => {
  try {
    const payload = { ...req.body };

    // Multer image
    if (req.file) {
      payload.image = `/uploads/${req.file.filename}`;
    }

    if (!payload.title || !payload.description || !payload.image) {
      return res.status(400).json({
        success: false,
        message: "Title, description, and image are required",
      });
    }

    const service = new Service(payload);
    await service.save();

    return res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service,
    });
  } catch (error) {
    console.error("createService error:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating service",
      error: error.message,
    });
  }
};

// Get all Services
export const getAllServices = async (req, res) => {
  try {
    const results = await Service.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error("getAllServices error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching services",
      error: error.message,
    });
  }
};

// Get active Services only
export const getActiveServices = async (req, res) => {
  try {
    const results = await Service.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error("getActiveServices error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching active services",
      error: error.message,
    });
  }
};

// Get Service by ID
export const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id).lean();

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    return res.status(200).json({ success: true, data: service });
  } catch (error) {
    console.error("getServiceById error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching service",
      error: error.message,
    });
  }
};

// Update Service
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };

    // Update image if new one uploaded
    if (req.file) {
      payload.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Service.findByIdAndUpdate(
      id,
      payload,
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service updated successfully",
      data: updated,
    });
  } catch (error) {
    console.error("updateService error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating service",
      error: error.message,
    });
  }
};

// Delete Service
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Service.findByIdAndDelete(id).lean();

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    console.error("deleteService error:", error);
    return res.status(500).json({
      success: false,
      message: "Error deleting service",
      error: error.message,
    });
  }
};
