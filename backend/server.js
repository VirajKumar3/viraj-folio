require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS // Use App Password from Gmail
  }
});

// Verify transporter on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('SMTP Connection Error:', error.message);
  } else {
    console.log('Mail server is ready to take messages');
  }
});

// Contact endpoint handles real email submission via Nodemailer
app.post('/api/contact', async (req, res) => {
  const { name, message } = req.body;
  const email = 'virajkumar995512@gmail.com'; // Destination email

  if (!name || !message) {
    return res.status(400).json({ error: 'Name and message are required' });
  }

  // Check if email credentials are set
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn("Email credentials missing. Logging to console instead.");
    console.log(`[MOCK EMAIL] To: ${email} | From: ${name} | Msg: ${message}`);
    return res.json({ 
      success: true, 
      message: 'Message received (Running in mock mode - add EMAIL_USER and EMAIL_PASS to .env for real delivery)' 
    });
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: `New Portfolio Message from ${name}`,
    text: `Name: ${name}\n\nMessage:\n${message}`
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`[${new Date().toISOString()}] Email sent successfully from ${name}`);
    console.log('Nodemailer Info:', JSON.stringify(info, null, 2));
    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error(`[${new Date().toISOString()}] Nodemailer Error:`, error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Viraj Kumar Singh Portfolio Backend is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
