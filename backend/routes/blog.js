import express from "express";
import {
  createBlog,
  getAllBlogs,
  getActiveBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../controller/blogController.js";

const router = express.Router();

// Create a new blog post
router.post("/", createBlog);

// Get published/active blogs (for public frontend)
router.get("/active", getActiveBlogs);

// Get all blog posts (for admin)
router.get("/", getAllBlogs);

// Get blog post by ID
router.get("/:id", getBlogById);

// Update blog post
router.put("/:id", updateBlog);

// Delete blog post
router.delete("/:id", deleteBlog);

export default router;
