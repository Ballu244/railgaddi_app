import nodemailer from 'nodemailer';

const createTransporter = () => {
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '2525'),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });
  }
  
  // Return console logger transport mock
  return {
    sendMail: async (mailOptions) => {
      console.log(`[Mail Service Mock] Email sent to: ${mailOptions.to} | Subject: ${mailOptions.subject}`);
      return { messageId: 'mock-mail-id-' + Date.now() };
    }
  };
};

export default createTransporter;
