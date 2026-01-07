// backend/models/Enquiry.js
import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  eventDate: { type: Date, required: true },
  eventType: { type: String, required: true },
  venue: { type: String, required: true },
  guestCount: { type: Number, required: true },
  message: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Enquiry', enquirySchema);