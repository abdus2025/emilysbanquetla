// backend/controllers/contactController.js
import Enquiry from '../models/Enquiry.js';
import nodemailer from 'nodemailer';
import { z } from 'zod';

// Same Zod schema as frontend (for double validation)
const contactSchema = z.object({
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
  message: z.string().optional(),
});

// Enhanced email template for user
const getUserEmailTemplate = (data, fullName) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Your Inquiry</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
          
          <tr>
            <td style="background: linear-gradient(135deg, #d4af76 0%, #c49d65 100%); padding: 50px 40px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700; letter-spacing: -0.5px;">✓ Thank You!</h1>
              <p style="margin: 10px 0 0 0; color: #ffffff; font-size: 18px; opacity: 0.95;">Your inquiry has been received</p>
            </td>
          </tr>

          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">Hi <strong>${fullName}</strong>,</p>
              
              <p style="margin: 0 0 20px 0; color: #555555; font-size: 15px; line-height: 1.6;">Thank you for your interest in <strong style="color: #d4af76;">Emily's Banquet Hall</strong>! We're thrilled that you're considering us for your special <strong>${data.eventType}</strong>.</p>

              <table width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #faf8f5 0%, #f5f0e8 100%); border-left: 4px solid #d4af76; border-radius: 8px; margin: 30px 0;">
                <tr>
                  <td style="padding: 25px;">
                    <h3 style="margin: 0 0 20px 0; color: #d4af76; font-size: 18px; font-weight: 700;">📋 Your Event Details</h3>
                    
                    <table width="100%" cellpadding="8" cellspacing="0">
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 600; width: 40%;">Event Type:</td>
                        <td style="color: #333333; font-size: 14px;">${data.eventType}</td>
                      </tr>
                      <tr style="background-color: rgba(255,255,255,0.5);">
                        <td style="color: #666666; font-size: 14px; font-weight: 600;">Event Date:</td>
                        <td style="color: #333333; font-size: 14px;">${new Date(data.eventDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
                      </tr>
                      <tr>
                        <td style="color: #666666; font-size: 14px; font-weight: 600;">Preferred Venue:</td>
                        <td style="color: #333333; font-size: 14px;">${data.venue}</td>
                      </tr>
                      <tr style="background-color: rgba(255,255,255,0.5);">
                        <td style="color: #666666; font-size: 14px; font-weight: 600;">Guest Count:</td>
                        <td style="color: #333333; font-size: 14px;">${data.guestCount} guests</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <div style="background-color: #f9f9f9; border-radius: 8px; padding: 25px; margin: 30px 0;">
                <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; font-weight: 700;">🎯 What Happens Next?</h3>
                <ol style="margin: 0; padding-left: 20px; color: #555555; font-size: 14px; line-height: 1.8;">
                  <li style="margin-bottom: 10px;">Our event coordinator will review your request</li>
                  <li style="margin-bottom: 10px;">We'll check availability for your preferred date</li>
                  <li style="margin-bottom: 10px;">You'll receive a personalized quote within <strong>24 hours</strong></li>
                  <li style="margin-bottom: 0;">We'll schedule a call to discuss your vision in detail</li>
                </ol>
              </div> 

              <p style="margin: 20px 0 0 0; color: #555555; font-size: 15px; line-height: 1.6;">In the meantime, feel free to reach out if you have any questions!</p>

              <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                <tr>
                  <td align="center">
                    <a href="tel:+13232532420" style="display: inline-block; background: linear-gradient(135deg, #d4af76 0%, #c49d65 100%); color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 15px rgba(212, 175, 118, 0.3);">📞 Call Us: (323) 253-2420</a>
                  </td>
                </tr>
              </table>

              <p style="margin: 20px 0 0 0; color: #555555; font-size: 15px; line-height: 1.6;">We can't wait to help make your event unforgettable!</p>

              <p style="margin: 30px 0 0 0; color: #333333; font-size: 15px; line-height: 1.6;">Warm regards,<br><strong style="color: #d4af76;">Emily's Banquet Hall Team</strong></p>
            </td>
          </tr>

          <tr>
            <td style="background-color: #2c2c2c; padding: 30px 40px; text-align: center;">
              <p style="margin: 0 0 10px 0; color: #ffffff; font-size: 16px; font-weight: 600;">Emily's Banquet Hall</p>
              <p style="margin: 0 0 5px 0; color: #cccccc; font-size: 14px;">📍 Huntington Park, CA | Eastern Ave, LA, CA</p>
              <p style="margin: 0 0 15px 0; color: #cccccc; font-size: 14px;">📞 (323) 253-2420</p>
              <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #444444;">
                <p style="margin: 0; color: #999999; font-size: 12px;">This is an automated confirmation email.<br>Please do not reply directly to this message.</p>
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

// Enhanced email template for admin
const getAdminEmailTemplate = (data, fullName, enquiryId) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Event Inquiry</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="650" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
          
          <tr>
            <td style="background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%); padding: 40px; text-align: center; position: relative;">
              <div style="display: inline-block; background-color: #dc2626; color: #ffffff; padding: 6px 16px; border-radius: 20px; font-size: 12px; font-weight: 700; letter-spacing: 0.5px; margin-bottom: 15px;">NEW INQUIRY</div>
              <h1 style="margin: 10px 0 0 0; color: #ffffff; font-size: 28px; font-weight: 700;">🎉 New Event Inquiry Received</h1>
              <p style="margin: 8px 0 0 0; color: #e2e8f0; font-size: 14px;">${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
            </td>
          </tr>

          <tr>
            <td style="background: linear-gradient(to right, #fef3c7, #fde68a); padding: 20px 40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="text-align: center;">
                    <a href="tel:${data.phone}" style="display: inline-block; background-color: #d4af76; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-weight: 600; font-size: 14px; margin: 0 5px;">📞 Call Now</a>
                    <a href="mailto:${data.email}" style="display: inline-block; background-color: #2c5282; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-weight: 600; font-size: 14px; margin: 0 5px;">✉️ Send Email</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding: 40px;">
              
              <div style="background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%); border-left: 4px solid #d4af76; border-radius: 8px; padding: 25px; margin-bottom: 25px;">
                <h3 style="margin: 0 0 20px 0; color: #1e3a5f; font-size: 18px; font-weight: 700;">👤 Customer Information</h3>
                <table width="100%" cellpadding="10" cellspacing="0">
                  <tr>
                    <td style="color: #64748b; font-size: 13px; font-weight: 600; width: 35%; vertical-align: top;">Full Name:</td>
                    <td style="color: #1e293b; font-size: 15px; font-weight: 600;">${fullName}</td>
                  </tr>
                  <tr style="background-color: rgba(255,255,255,0.6);">
                    <td style="color: #64748b; font-size: 13px; font-weight: 600; vertical-align: top;">Email:</td>
                    <td><a href="mailto:${data.email}" style="color: #2563eb; font-size: 15px; text-decoration: none; font-weight: 500;">${data.email}</a></td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-size: 13px; font-weight: 600; vertical-align: top;">Phone:</td>
                    <td><a href="tel:${data.phone}" style="color: #2563eb; font-size: 15px; text-decoration: none; font-weight: 500;">${data.phone}</a></td>
                  </tr>
                </table>
              </div>

              <div style="background: linear-gradient(135deg, #fef9f3 0%, #fef3e8 100%); border-left: 4px solid #d4af76; border-radius: 8px; padding: 25px; margin-bottom: 25px;">
                <h3 style="margin: 0 0 20px 0; color: #1e3a5f; font-size: 18px; font-weight: 700;">🎊 Event Details</h3>
                <table width="100%" cellpadding="10" cellspacing="0">
                  <tr>
                    <td style="color: #64748b; font-size: 13px; font-weight: 600; width: 35%;">Event Type:</td>
                    <td><span style="display: inline-block; background-color: #d4af76; color: #ffffff; padding: 4px 12px; border-radius: 4px; font-size: 13px; font-weight: 600;">${data.eventType}</span></td>
                  </tr>
                  <tr style="background-color: rgba(255,255,255,0.6);">
                    <td style="color: #64748b; font-size: 13px; font-weight: 600;">Event Date:</td>
                    <td style="color: #dc2626; font-size: 15px; font-weight: 700;">📅 ${new Date(data.eventDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-size: 13px; font-weight: 600;">Preferred Venue:</td>
                    <td style="color: #1e293b; font-size: 15px; font-weight: 500;">📍 ${data.venue}</td>
                  </tr>
                  <tr style="background-color: rgba(255,255,255,0.6);">
                    <td style="color: #64748b; font-size: 13px; font-weight: 600;">Guest Count:</td>
                    <td style="color: #1e293b; font-size: 15px; font-weight: 500;">👥 ${data.guestCount} guests</td>
                  </tr>
                </table>
              </div>

              ${data.message ? `
              <div style="background-color: #fefce8; border-left: 4px solid #eab308; border-radius: 8px; padding: 25px; margin-bottom: 25px;">
                <h3 style="margin: 0 0 15px 0; color: #1e3a5f; font-size: 18px; font-weight: 700;">💬 Customer Message</h3>
                <div style="background-color: #ffffff; padding: 20px; border-radius: 6px; color: #334155; font-size: 14px; line-height: 1.7; font-style: italic;">"${data.message.replace(/\n/g, '<br>')}"</div>
              </div>
              ` : ''}

              <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); border-left: 4px solid #22c55e; border-radius: 8px; padding: 25px;">
                <h3 style="margin: 0 0 15px 0; color: #1e3a5f; font-size: 18px; font-weight: 700;">✅ Next Steps</h3>
                <ul style="margin: 0; padding-left: 20px; color: #334155; font-size: 14px; line-height: 2;">
                  <li>Check venue availability for ${new Date(data.eventDate).toLocaleDateString()}</li>
                  <li>Prepare customized quote for ${data.guestCount} guests</li>
                  <li>Contact customer within 24 hours</li>
                  <li>Schedule venue tour if requested</li>
                </ul>
              </div>

            </td>
          </tr>

          <tr>
            <td style="background-color: #1e293b; padding: 25px 40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="text-align: center;">
                    <p style="margin: 0 0 10px 0; color: #94a3b8; font-size: 12px;">INQUIRY ID</p>
                    <p style="margin: 0 0 15px 0; color: #ffffff; font-size: 16px; font-weight: 700; font-family: monospace; letter-spacing: 1px;">#${enquiryId}</p>
                    <div style="border-top: 1px solid #334155; padding-top: 15px; margin-top: 15px;">
                      <p style="margin: 0; color: #64748b; font-size: 11px;">Emily's Banquet Hall - Admin Dashboard<br>This inquiry requires immediate attention</p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

export const submitContact = async (req, res) => {
  try { 
    // Validate with Zod
    const parsed = contactSchema.safeParse({
      ...req.body,
      guestCount: Number(req.body.guestCount),
      eventDate: req.body.eventDate,
    });

    if (!parsed.success) {
      return res.status(400).json({
        error: 'Invalid data',
        details: parsed.error.errors.map(e => e.message),
      });
    }

    const data = parsed.data;

    // Save to DB
    const enquiry = await Enquiry.create({
      ...data,
      eventDate: new Date(data.eventDate),
    });

    // Setup Nodemailer
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const fullName = `${data.firstName} ${data.lastName}`;

    // Email to User with enhanced template
    await transporter.sendMail({
      from: `"Emily's Banquet Hall" <${process.env.SMTP_USER}>`,
      to: data.email,
      subject: '✨ Thank You for Your Inquiry - Emily\'s Banquet Hall',
      html: getUserEmailTemplate(data, fullName),
    });

    // Email to Admin with enhanced template
    await transporter.sendMail({
      from: `"New Inquiry Alert" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `🔔 New ${data.eventType} Inquiry from ${fullName}`,
      html: getAdminEmailTemplate(data, fullName, enquiry._id),
    });

    res.json({ success: true, message: 'Inquiry submitted successfully' });
  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(500).json({ error: 'Failed to submit inquiry' });
  }
};

// Get all enquiries
export const getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    res.status(500).json({ error: 'Failed to fetch enquiries' });
  }
};

// Get single enquiry by ID
export const getEnquiryById = async (req, res) => {
  try {
    const { id } = req.params;
    const enquiry = await Enquiry.findById(id);
    
    if (!enquiry) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    
    res.json(enquiry);
  } catch (error) {
    console.error('Error fetching enquiry:', error);
    res.status(500).json({ error: 'Failed to fetch enquiry' });
  }
};

// Delete enquiry
export const deleteEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const enquiry = await Enquiry.findByIdAndDelete(id);
    
    if (!enquiry) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    
    res.json({ success: true, message: 'Enquiry deleted successfully' });
  } catch (error) {
    console.error('Error deleting enquiry:', error);
    res.status(500).json({ error: 'Failed to delete enquiry' });
  }
};
