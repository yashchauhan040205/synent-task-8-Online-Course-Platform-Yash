const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  const isSmtpConfigured = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;

  if (isSmtpConfigured) {
    // Create reusable transporter object using the default SMTP transport
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Send mail with defined transport object
    const mailOptions = {
      from: `"${process.env.SMTP_FROM_NAME || 'LearnHub Platform'}" <${process.env.SMTP_FROM || 'noreply@learnhub.com'}>`,
      to: options.email,
      subject: options.subject,
      html: options.html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent: ${info.messageId}`);
    return info;
  } else {
    // Beautiful Console Logging Fallback for Test Mode
    console.log('\n=================== MOCK EMAIL LOG ===================');
    console.log(`FROM: ${process.env.SMTP_FROM || 'noreply@learnhub.com'}`);
    console.log(`TO: ${options.email}`);
    console.log(`SUBJECT: ${options.subject}`);
    console.log('-------------------- CONTENT --------------------');
    // Simple HTML strip for clean terminal display
    const cleanText = options.html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    console.log(cleanText);
    console.log('======================================================\n');
    return { mock: true, messageId: `mock_email_${Date.now()}` };
  }
};

module.exports = sendEmail;
