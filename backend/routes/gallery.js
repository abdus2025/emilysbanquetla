import express from 'express';
import upload from '../middleware/upload.js';
import {
  createGalleryImage,
  createMultipleGalleryImages,
  getAllGalleryImages,
  getActiveGalleryImages,
  getGalleryImageById,
  updateGalleryImage,
  deleteGalleryImage,
  deleteMultipleGalleryImages,
} from '../controller/galleryController.js';

const router = express.Router();

// Create a single Gallery Image (with image)
router.post('/', upload.single('image'), createGalleryImage);

// Create multiple Gallery Images (with multiple images)
router.post('/multiple', upload.array('images', 50), createMultipleGalleryImages);

// Get all Gallery Images (admin)
router.get('/', getAllGalleryImages);

// Get active Gallery Images (public)
router.get('/active', getActiveGalleryImages);

// Get Gallery Image by ID
router.get('/:id', getGalleryImageById);

// Update Gallery Image (with image optional)
router.put('/:id', upload.single('image'), updateGalleryImage);

// Delete multiple Gallery Images (must be before /:id route)
router.delete('/bulk', deleteMultipleGalleryImages);

// Delete Gallery Image
router.delete('/:id', deleteGalleryImage);

export default router;

