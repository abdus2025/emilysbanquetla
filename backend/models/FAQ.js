import mongoose from 'mongoose';

const FAQSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  category: { type: String, default: 'General' },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  // SEO Fields
  metaTitle: { type: String, default: '' },
  metaDescription: { type: String, default: '' },
  metaKeywords: { type: String, default: '' },
  seoH1: { type: String, default: '' },
  seoH2: { type: String, default: '' },
}, { timestamps: true });
 
export default mongoose.models.FAQ || mongoose.model('FAQ', FAQSchema);
