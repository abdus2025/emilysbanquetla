import express from 'express';
import { 
  adminLogin, 
  verifyToken, 
  getCurrentAdmin,
  forgotPassword,
  verifyResetToken,
  resetPassword,
  updateProfile,
  registerAdmin
} from '../controller/authController.js';

const router = express.Router();

// Admin login
router.post('/login', adminLogin);

// Admin register
router.post('/register', registerAdmin);

// Get current admin (protected route)
router.get('/me', verifyToken, getCurrentAdmin);

// Password reset routes
router.post('/forgot-password', forgotPassword);
router.post('/verify-reset-token', verifyResetToken);
router.post('/reset-password', resetPassword);
// Update profile (email/password)
router.put('/profile', verifyToken, updateProfile);

export default router;