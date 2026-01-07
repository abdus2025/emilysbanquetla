import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: { type: String, required: true },
  content: { type: String, default: '' },
  category: { type: String, default: 'Event Planning' },
  author: { type: String, default: "Emily's Team" },
  status: { type: String, enum: ['published', 'draft', 'scheduled'], default: 'draft' },
  image: { type: String, default: '/images/fallback-banner.jpg' },
  publishDate: { type: Date },
  seoH1: { type: String, default: '' },
  seoH2: { type: String, default: '' },
  metaTitle: { type: String, default: '' },
  metaKeywords: { type: String, default: '' },
  metaDescription: { type: String, default: '' },
  views: { type: Number, default: 0 },
}, { timestamps: true });
 
export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
