import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true }, // Image URL or path
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  
  // SEO Fields
  metaTitle: { type: String, default: '' },
  metaDescription: { type: String, default: '' },
  metaKeywords: { type: String, default: '' },
  seoH1: { type: String, default: '' },
  seoH2: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.models.Service || mongoose.model('Service', ServiceSchema);