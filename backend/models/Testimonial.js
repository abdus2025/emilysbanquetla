import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema({
  clientName: { type: String, required: true },
  eventType: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
  message: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  
  // SEO Fields
  metaTitle: { type: String, default: '' },
  metaDescription: { type: String, default: '' },
  metaKeywords: { type: String, default: '' },
  seoH1: { type: String, default: '' },
  seoH2: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);