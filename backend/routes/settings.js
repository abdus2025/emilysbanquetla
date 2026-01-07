import express from 'express';
import upload from '../middleware/upload.js';
import {
  getSettings,
  updateSettings,
} from '../controller/settingsController.js';

const router = express.Router();

// Get settings
router.get('/', getSettings);

// Update settings (with optional logo upload)
router.put('/', upload.single('logo'), updateSettings);

export default router;

