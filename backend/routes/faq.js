import express from "express";
import { createFAQ, getAllFAQs, getActiveFAQs, getFAQById, updateFAQ, deleteFAQ } from "../controller/faqController.js";

const router = express.Router();

// Create a new FAQ
router.post("/", createFAQ);

// Get all FAQs
router.get("/", getAllFAQs);

// Get active FAQs (public)
router.get("/active", getActiveFAQs);

// Get FAQ by ID
router.get("/:id", getFAQById);

// Update FAQ
router.put("/:id", updateFAQ);

// Delete FAQ
router.delete("/:id", deleteFAQ);

export default router;
