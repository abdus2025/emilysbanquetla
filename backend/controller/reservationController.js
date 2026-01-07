import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import { z } from 'zod';

// Define a temporary schema for validation (or create a model if you want to save reservations)
const reservationSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  phone: z.string().regex(/^[\d\s\-\(\)+]+$/).min(10),
  email: z.string().email(),
  eventDate: z.string().refine((date) => new Date(date) >= new Date(new Date().setHours(0,0,0,0)), {
    message: "Event date cannot be in the past",
  }),
  eventType: z.string().min(1),
  venue: z.string().min(1),
  guestCount: z.number().int().min(1).max(1000),
  startTime: z.string().min(1),
  endTime: z.string().min(1),
  cateringPreference: z.string().min(1),
  setupPreference: z.string().min(1),
  budgetRange: z.string().optional(),
  specialRequirements: z.string().optional(),
  heardFrom: z.string().optional(),
});

// Optional: Create a Mongoose model to save reservations
const Reservation = mongoose.model('Reservation', new mongoose.Schema({
  firstName: String,
  lastName: String,
  phone: String,
  email: String,
  eventDate: Date,
  eventType: String,
  venue: String,
  guestCount: Number,
  startTime: String,
  endTime: String,
  cateringPreference: String,
  setupPreference: String,
  budgetRange: String,
  specialRequirements: String,
  heardFrom: String,
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'pending' },
  amount: { type: Number, default: 0 },
  deposit: { type: Number, default: 0 },
  balance: { type: Number, default: 0 },
  updatedAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
}));

export const submitReservation = async (req, res) => {
  try {
    // Validate request body
    const parsed = reservationSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: 'Invalid reservation data',
        details: parsed.error.errors.map(e => e.message),
      });
    }

    const data = parsed.data;

    // Save to MongoDB (optional – comment out if you don't want to save yet)
    const reservation = await Reservation.create({
      ...data,
      eventDate: new Date(data.eventDate),
    });

    // Setup email transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: true, // secure for port 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const fullName = `${data.firstName} ${data.lastName}`;

    // Confirmation email to customer
    await transporter.sendMail({
      from: `"Emily's Banquet Hall" <${process.env.SMTP_USER}>`,
      to: data.email,
      subject: 'Your Reservation Request Received!',
      html: `
        <h2>Thank you, ${fullName}!</h2>
        <p>We have received your reservation request for a <strong>${data.eventType}</strong> on <strong>${new Date(data.eventDate).toLocaleDateString()}</strong> from <strong>${data.startTime}</strong> to <strong>${data.endTime}</strong>.</p>
        <p>Our team will review your request and contact you within 24 hours to confirm availability and next steps.</p>
        <hr>
        <p><strong>Summary:</strong></p>
        <ul>
          <li>Guests: ${data.guestCount}</li>
          <li>Venue: ${data.venue}</li>
          <li>Catering: ${data.cateringPreference}</li>
          <li>Setup: ${data.setupPreference}</li>
        </ul>
        <p>We look forward to hosting your special event!</p>
        <br>
        <p>Warm regards,<br>Emily's Banquet Hall Team</p>
      `,
    });

    // Notification email to admin
    await transporter.sendMail({
      from: `"New Reservation" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `New Reservation Request: ${data.eventType} - ${fullName}`,
      html: `
        <h2>New Reservation Request</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Event:</strong> ${data.eventType}</p>
        <p><strong>Date:</strong> ${new Date(data.eventDate).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${data.startTime} - ${data.endTime}</p>
        <p><strong>Guests:</strong> ${data.guestCount}</p>
        <p><strong>Venue:</strong> ${data.venue}</p>
        <p><strong>Catering:</strong> ${data.cateringPreference}</p>
        <p><strong>Setup:</strong> ${data.setupPreference}</p>
        ${data.specialRequirements ? `<p><strong>Special Requests:</strong><br>${data.specialRequirements.replace(/\n/g, '<br>')}</p>` : ''}
        <hr>
        <small>Submitted on: ${new Date().toLocaleString()}</small>
      `,
    });

    res.json({ success: true, message: "Reservation submitted successfully", reservation });
  } catch (error) {
    console.error("Reservation error:", error);
    res.status(500).json({ error: "Failed to submit reservation" });
  }
};

// Get all reservations
export const getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    console.error('Error fetching reservations:', error);
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
};

// Get single reservation
export const getReservationById = async (req, res) => {
  try {
    const { id } = req.params;
    const reservation = await Reservation.findById(id);
    if (!reservation) return res.status(404).json({ error: 'Reservation not found' });
    res.json(reservation);
  } catch (error) {
    console.error('Error fetching reservation:', error);
    res.status(500).json({ error: 'Failed to fetch reservation' });
  }
};

// Update reservation
export const updateReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    // ensure we record when reservation was updated
    updates.updatedAt = new Date();
    const reservation = await Reservation.findByIdAndUpdate(id, updates, { new: true });
    if (!reservation) return res.status(404).json({ error: 'Reservation not found' });
    res.json({ success: true, reservation });
  } catch (error) {
    console.error('Error updating reservation:', error);
    res.status(500).json({ error: 'Failed to update reservation' });
  }
};

// Delete reservation
export const deleteReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const reservation = await Reservation.findByIdAndDelete(id);
    if (!reservation) return res.status(404).json({ error: 'Reservation not found' });
    res.json({ success: true, message: 'Reservation deleted successfully' });
  } catch (error) {
    console.error('Error deleting reservation:', error);
    res.status(500).json({ error: 'Failed to delete reservation' });
  }
};
