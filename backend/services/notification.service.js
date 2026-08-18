import createTransporter from '../config/mail.js';
import logger from '../utils/logger.js';

class NotificationService {
  constructor() {
    this.transporter = createTransporter();
  }

  async sendWelcomeEmail(userEmail, userName) {
    try {
      const mailOptions = {
        from: process.env.MAIL_FROM || 'noreply@railgaddi.com',
        to: userEmail,
        subject: 'Welcome to RailGADDi - Live Indian Railways Tracking',
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #0B1F33;">
            <h2 style="color: #1769AA;">Welcome aboard, ${userName}! 🚆</h2>
            <p>Thank you for creating an account with <strong>RailGADDi</strong>.</p>
            <p>You can now track live trains, save your favorite routes, inspect station schedules, and receive live delay alerts.</p>
            <br/>
            <p>Happy Journey!</p>
            <p><em>- The RailGADDi Team</em></p>
          </div>
        `,
      };
      await this.transporter.sendMail(mailOptions);
    } catch (e) {
      logger.error(`Error sending email to ${userEmail}: ${e.message}`);
    }
  }

  async sendPasswordResetEmail(userEmail, resetUrl) {
    try {
      const mailOptions = {
        from: process.env.MAIL_FROM || 'noreply@railgaddi.com',
        to: userEmail,
        subject: 'RailGADDi - Password Reset Request',
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #0B1F33;">
            <h2>Password Reset</h2>
            <p>You requested a password reset for your RailGADDi account. Click the button below to reset your password:</p>
            <a href="${resetUrl}" style="background-color: #1769AA; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a>
            <p style="margin-top: 15px; font-size: 12px; color: #777;">Link expires in 10 minutes.</p>
          </div>
        `,
      };
      await this.transporter.sendMail(mailOptions);
    } catch (e) {
      logger.error(`Error sending reset email: ${e.message}`);
    }
  }
}

export default new NotificationService();
