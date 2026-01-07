import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema({
  // General Settings
  businessName: { type: String, default: "Emily's Banquet Hall" },
  tagline: { type: String, default: 'Creating Unforgettable Celebrations' },
  logo: { type: String, default: '/images/logo.png' },
  
  // Contact Settings
  email: { type: String, default: '' },
  phone: { type: String, default: '' },
  alternatePhone: { type: String, default: '' },
  address1: { type: String, default: '' },
  address2: { type: String, default: '' },
  city: { type: String, default: '' },
  state: { type: String, default: '' },
  zipCode: { type: String, default: '' },
  country: { type: String, default: 'United States' },
  
  // Social Media Settings
  facebook: { type: String, default: '' },
  instagram: { type: String, default: '' },
  youtube: { type: String, default: '' },
  yelp: { type: String, default: '' },
  twitter: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  
  // Business Hours
  businessHours: [{
    day: { type: String, required: true },
    isOpen: { type: Boolean, default: true },
    openTime: { type: String, default: '09:00' },
    closeTime: { type: String, default: '18:00' },
  }],
  
  // Footer Settings
  copyrightText: { type: String, default: "© 2025 Emily's Banquet Hall. All rights reserved." },
  additionalText: { type: String, default: 'Creating memorable celebrations since 2000' },
  showSocialLinks: { type: Boolean, default: true },
  showBusinessHours: { type: Boolean, default: true },
}, { timestamps: true });

// Ensure only one settings document exists
SettingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    // Create default settings with business hours
    settings = await this.create({
      businessHours: [
        { day: 'Sunday', isOpen: true, openTime: '10:00', closeTime: '20:00' },
        { day: 'Monday', isOpen: true, openTime: '10:00', closeTime: '20:00' },
        { day: 'Tuesday', isOpen: true, openTime: '10:00', closeTime: '20:00' },
        { day: 'Wednesday', isOpen: true, openTime: '10:00', closeTime: '20:00' },
        { day: 'Thursday', isOpen: true, openTime: '10:00', closeTime: '20:00' },
        { day: 'Friday', isOpen: true, openTime: '12:00', closeTime: '01:00' },
        { day: 'Saturday', isOpen: true, openTime: '12:00', closeTime: '01:00' },
      ],
    });
  }
  return settings;
};

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);

