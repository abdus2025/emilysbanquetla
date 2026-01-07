import Settings from '../models/Settings.js';

// Get settings (creates default if doesn't exist)
export const getSettings = async (req, res) => {
  try {
    const settings = await Settings.getSettings();
    return res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error('getSettings error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching settings',
      error: error.message,
    });
  }
};

// Update settings
export const updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    const payload = { ...req.body };
    
    // Handle logo upload
    if (req.file) {
      payload.logo = `/uploads/${req.file.filename}`;
    }

    // Handle business hours if it's a string (from FormData)
    if (typeof payload.businessHours === 'string') {
      try {
        payload.businessHours = JSON.parse(payload.businessHours);
      } catch (e) {
        // If parsing fails, keep as is
      }
    }
    
    if (!settings) {
      // Create new settings if doesn't exist
      settings = new Settings(payload);
      await settings.save();
    } else {
      // Update existing settings
      Object.assign(settings, payload);
      await settings.save();
    }

    return res.status(200).json({
      success: true,
      message: 'Settings updated successfully',
      data: settings,
    });
  } catch (error) {
    console.error('updateSettings error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating settings',
      error: error.message,
    });
  }
};

