import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';
import connectDB from '../utils/db.js';

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB();
    
    const email = process.argv[2] || 'admin@emilysbanquet.com';
    const password = process.argv[3] || 'admin123';
    const name = process.argv[4] || 'Admin User';

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      console.log('Admin user already exists with this email.');
      process.exit(0);
    }

    // Create new admin (password will be hashed by pre-save hook)
    const admin = new Admin({
      name,
      email,
      password, // Will be hashed automatically
      role: 'superadmin',
      isActive: true,
    });

    await admin.save();
    console.log('✅ Admin user created successfully!');
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    console.log('Please change the password after first login.');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();

