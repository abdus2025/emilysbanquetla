import express from "express";
import {
  createTestimonial,
  getAllTestimonials,
  getActiveTestimonials,
  getTestimonialById,
  updateTestimonial,
  deleteTestimonial,
} from "../controller/testimonialController.js";

const router = express.Router();

// Create a new Testimonial
router.post("/", createTestimonial);

// Get all Testimonials (for admin)
router.get("/", getAllTestimonials);

// Get active Testimonials only (for public)
router.get("/active", getActiveTestimonials);

// Get Testimonial by ID
router.get("/:id", getTestimonialById);

// Update Testimonial
router.put("/:id", updateTestimonial);

// Delete Testimonial
router.delete("/:id", deleteTestimonial);

export default router;