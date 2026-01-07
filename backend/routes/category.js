import express from 'express';
import upload from '../middleware/upload.js';
import {
  createCategory,
  getAllCategories,
  getActiveCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from '../controller/categoryController.js';

const router = express.Router();

// Create a new Category (with image)
router.post('/', upload.single('image'), createCategory);

// Get all Categories (admin)
router.get('/', getAllCategories);

// Get active Categories (public)
router.get('/active', getActiveCategories);

// Get Category by ID
router.get('/:id', getCategoryById);

// Update Category (with image optional)
router.put('/:id', upload.single('image'), updateCategory);

// Delete Category
router.delete('/:id', deleteCategory);

export default router;
