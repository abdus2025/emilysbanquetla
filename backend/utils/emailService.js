import nodemailer from 'nodemailer';

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: parseInt(process.env.SMTP_PORT) === 465, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false // Accept self-signed certificates
    }
  });
};

// Send password reset email
export const sendPasswordResetEmail = async (email, name, resetUrl) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"Emily's Banquet Hall" <${process.env.SMTP_USER}>`,
    to: email,
    subject: 'Password Reset Request - Emily\'s Banquet Hall',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
          }
          .header {
            background: linear-gradient(135deg, #ac6f07 0%, #8d5a06 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: 600;
          }
          .content {
            padding: 40px 30px;
            background-color: #ffffff;
          }
          .content p {
            margin: 0 0 15px 0;
            color: #555;
            font-size: 16px;
          }
          .button-container {
            text-align: center;
            margin: 35px 0;
          }
          .button {
            display: inline-block;
            padding: 16px 40px;
            background: linear-gradient(135deg, #ac6f07 0%, #8d5a06 100%);
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            font-size: 16px;
            box-shadow: 0 4px 6px rgba(172, 111, 7, 0.3);
          }
          .button:hover {
            opacity: 0.9;
          }
          .link-box {
            background-color: #f9f9f9;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            padding: 15px;
            margin: 20px 0;
            word-break: break-all;
          }
          .link-box p {
            margin: 5px 0;
            font-size: 14px;
            color: #666;
          }
          .link-box a {
            color: #ac6f07;
            text-decoration: none;
            font-size: 13px;
          }
          .warning {
            background-color: #fff3cd;
            border-left: 4px solid #ffc107;
            padding: 15px 20px;
            margin: 25px 0;
            border-radius: 4px;
          }
          .warning p {
            margin: 5px 0;
            color: #856404;
            font-size: 14px;
          }
          .warning strong {
            color: #856404;
          }
          .footer {
            text-align: center;
            padding: 30px;
            background-color: #f9f9f9;
            border-radius: 0 0 10px 10px;
          }
          .footer p {
            margin: 5px 0;
            color: #999;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔐 Password Reset Request</h1>
          </div>
          
          <div class="content">
            <p><strong>Hello ${name || 'Admin'},</strong></p>
            
            <p>We received a request to reset your password for your Emily's Banquet Hall admin account.</p>
            
            <p>Click the button below to create a new password:</p>
            
            <div class="button-container">
              <a href="${resetUrl}" class="button">Reset Your Password</a>
            </div>
            
            <div class="link-box">
              <p><strong>Or copy and paste this link:</strong></p>
              <a href="${resetUrl}">${resetUrl}</a>
            </div>
            
            <div class="warning">
              <p><strong>⚠️ Important Security Information:</strong></p>
              <p>• This link will expire in <strong>1 hour</strong></p>
              <p>• If you didn't request this reset, please ignore this email</p>
              <p>• Never share this link with anyone</p>
              <p>• Contact support if you have concerns about account security</p>
            </div>
            
            <p style="margin-top: 30px;">For security reasons, this password reset link can only be used once.</p>
            
            <p style="margin-top: 20px;">
              Best regards,<br>
              <strong>Emily's Banquet Hall Team</strong>
            </p>
          </div>
          
          <div class="footer">
            <p><strong>© 2025 Emily's Banquet Hall. All rights reserved.</strong></p>
            <p>This is an automated email. Please do not reply to this message.</p>
            <p style="margin-top: 15px; font-size: 11px; color: #bbb;">
              If you're having trouble clicking the button, copy and paste the URL above into your web browser.
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
      Password Reset Request - Emily's Banquet Hall
      
      Hello ${name || 'Admin'},
      
      We received a request to reset your password for your Emily's Banquet Hall admin account.
      
      Click the link below to reset your password:
      ${resetUrl}
      
      IMPORTANT:
      - This link will expire in 1 hour
      - If you didn't request this reset, please ignore this email
      - Never share this link with anyone
      
      Best regards,
      Emily's Banquet Hall Team
      
      © 2025 Emily's Banquet Hall. All rights reserved.
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Password reset email sent successfully to:', email);
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw new Error('Failed to send password reset email');
  }
};

// Send password reset confirmation email
export const sendPasswordResetConfirmation = async (email, name) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"Emily's Banquet Hall" <${process.env.SMTP_USER}>`,
    to: email,
    subject: 'Password Successfully Reset - Emily\'s Banquet Hall',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
          }
          .header {
            background: linear-gradient(135deg, #ac6f07 0%, #8d5a06 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: 600;
          }
          .content {
            padding: 40px 30px;
            background-color: #ffffff;
          }
          .content p {
            margin: 0 0 15px 0;
            color: #555;
            font-size: 16px;
          }
          .success-box {
            background-color: #d4edda;
            border-left: 4px solid #28a745;
            padding: 20px;
            margin: 25px 0;
            border-radius: 4px;
            text-align: center;
          }
          .success-box .icon {
            font-size: 48px;
            margin-bottom: 10px;
          }
          .success-box p {
            margin: 5px 0;
            color: #155724;
            font-size: 16px;
            font-weight: 600;
          }
          .info-box {
            background-color: #fff3cd;
            border: 1px solid #ffc107;
            border-radius: 8px;
            padding: 20px;
            margin: 25px 0;
          }
          .info-box p {
            margin: 8px 0;
            color: #856404;
            font-size: 14px;
          }
          .footer {
            text-align: center;
            padding: 30px;
            background-color: #f9f9f9;
            border-radius: 0 0 10px 10px;
          }
          .footer p {
            margin: 5px 0;
            color: #999;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✓ Password Reset Successful</h1>
          </div>
          
          <div class="content">
            <p><strong>Hello ${name || 'Admin'},</strong></p>
            
            <div class="success-box">
              <div class="icon">✓</div>
              <p>Your password has been successfully reset!</p>
            </div>
            
            <p>You can now log in to your Emily's Banquet Hall admin account using your new password.</p>
            
            <div class="info-box">
              <p><strong>Security Tips:</strong></p>
              <p>• Use a strong, unique password for your account</p>
              <p>• Never share your password with anyone</p>
              <p>• Enable two-factor authentication if available</p>
              <p>• Log out from shared or public devices</p>
            </div>
            
            <p style="margin-top: 25px;">
              <strong>⚠️ Didn't make this change?</strong><br>
              If you did not reset your password, please contact our support team immediately to secure your account.
            </p>
            
            <p style="margin-top: 30px;">
              Best regards,<br>
              <strong>Emily's Banquet Hall Team</strong>
            </p>
          </div>
          
          <div class="footer">
            <p><strong>© 2025 Emily's Banquet Hall. All rights reserved.</strong></p>
            <p>This is an automated email. Please do not reply to this message.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
      Password Reset Successful - Emily's Banquet Hall
      
      Hello ${name || 'Admin'},
      
      Your password has been successfully reset!
      
      You can now log in to your Emily's Banquet Hall admin account using your new password.
      
      SECURITY TIPS:
      - Use a strong, unique password
      - Never share your password
      - Log out from shared devices
      
      If you didn't make this change, contact support immediately.
      
      Best regards,
      Emily's Banquet Hall Team
      
      © 2025 Emily's Banquet Hall. All rights reserved.
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Password reset confirmation email sent to:', email);
  } catch (error) {
    console.error('Error sending confirmation email:', error);
    throw new Error('Failed to send confirmation email');
  }
};

// Test email configuration
export const testEmailConnection = async () => {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log('✓ Email server connection verified successfully');
    return true;
  } catch (error) {
    console.error('✗ Email server connection failed:', error);
    return false;
  }
};