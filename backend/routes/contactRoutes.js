const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// POST /api/contact
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  if (!email || !message) {
    return res.status(400).json({ error: 'Email and message are required' });
  }

  try {
    // Setup transporter (use Gmail or SMTP)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.CONTACT_EMAIL,     // Your email
        pass: process.env.CONTACT_PASSWORD   // App password or real password (never hardcode!)
      }
    });

    // Compose email
    const mailOptions = {
      from: email,
      to: process.env.CONTACT_EMAIL, // You receive the email
      subject: `New Contact Query from ${name || 'Anonymous'}`,
      text: `From: ${email}\n\nMessage:\n${message}`
    };

    // Send email
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: 'Message sent!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to send message.' });
  }
});

module.exports = router;
