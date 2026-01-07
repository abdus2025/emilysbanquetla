import express from "express";
import upload from "../middleware/upload.js";
import {
  createService,
  getAllServices,
  getActiveServices,
  getServiceById,
  updateService,
  deleteService,
} from "../controller/serviceController.js";

const router = express.Router();

// Create a new Service (with image)
router.post("/", upload.single("image"), createService);

// Get all Services (admin)
router.get("/", getAllServices);

// Get active Services (public)
router.get("/active", getActiveServices);

// Get Service by ID
router.get("/:id", getServiceById);

// Update Service (with image optional)
router.put("/:id", upload.single("image"), updateService);

// Delete Service
router.delete("/:id", deleteService);

export default router;