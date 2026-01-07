// backend/server.js
import express from "express";
import path from "path";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./utils/db.js";
import contactRoutes from "./routes/contact.js";
import reservationRoutes from "./routes/reservation.js";
import blogRoutes from "./routes/blog.js";
import faqRoutes from "./routes/faq.js";
import TestimonialRoutes from "./routes/testimonial.js";
import ServiceRoutes from "./routes/service.js";
import CategoryRoutes from "./routes/category.js";
import GalleryRoutes from "./routes/gallery.js";
import SettingsRoutes from "./routes/settings.js";
import AuthRoutes from "./routes/auth.js";

dotenv.config();

const app = express();

// === Middleware ===
app.use(
  cors({
    origin: true, // Allow all origins
    credentials: true, // If you use cookies/auth later 
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
 
// Serve uploads publicly
app.use("/uploads", express.static("uploads"));

// Increase payload size limits to handle large file uploads
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// === Routes ===
app.get("/", (req, res) => {
  res.send("Venue Booking API is running... 🚀");
});

// Contact form route
app.use(contactRoutes);
app.use(reservationRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/testimonials", TestimonialRoutes);
app.use("/api/services", ServiceRoutes);
app.use("/api/categories", CategoryRoutes);
app.use("/api/gallery", GalleryRoutes);
app.use("/api/settings", SettingsRoutes);
app.use("/api/auth", AuthRoutes);

// === Basic 404 handler ===
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// === Error handling middleware ===
app.use((err, req, res, next) => {
  console.error("Server error:", err.stack);
  res.status(500).json({
    message: "Something went wrong on the server",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// === Connect to MongoDB & Start Server ===
const PORT = process.env.PORT || 4000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to database:", err);
    process.exit(1);
  });