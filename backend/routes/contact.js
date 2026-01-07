// backend/routes/contact.js
import express from 'express';
import { submitContact, getAllEnquiries, getEnquiryById, deleteEnquiry } from '../controller/contactController.js';

const router = express.Router();

router.post('/api/contact', submitContact);
router.get('/api/inquiries', getAllEnquiries);
router.get('/api/inquiries/:id', getEnquiryById);
router.delete('/api/inquiries/:id', deleteEnquiry);

export default router;