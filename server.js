const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
if (!process.env.VERCEL) {
  require('dotenv').config();
}

const { pool, initDB } = require('./db/init');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

// Locally, serve built frontend and static assets from public/
if (!process.env.VERCEL) {
  app.use(express.static(path.join(__dirname, 'public')));
} else {
  // Restore /api prefix if Vercel stripped it
  app.use((req, res, next) => {
    if (req.url && !req.url.startsWith('/api')) {
      req.url = '/api' + req.url;
    }
    next();
  });
}

// Lightweight sliding-window IP rate limiter for form endpoints
function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 10 } = {}) {
  const hits = new Map();

  return (req, res, next) => {
    const forwarded = req.headers['x-forwarded-for'];
    const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : null) || req.ip || 'unknown';
    const now = Date.now();
    const windowStart = now - windowMs;

    const timestamps = (hits.get(ip) || []).filter((ts) => ts > windowStart);
    if (timestamps.length >= max) {
      return res.status(429).json({
        success: false,
        message: 'Too many submissions. Please wait a few minutes and try again.',
      });
    }

    timestamps.push(now);
    hits.set(ip, timestamps);

    if (hits.size > 2000) {
      for (const [key, list] of hits.entries()) {
        if (list.every((ts) => ts <= windowStart)) hits.delete(key);
      }
    }

    next();
  };
}

const admissionsRateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 10 });
const contactRateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 10 });

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const sendEmail = async (subject, text) => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.warn('Skipping email send: GMAIL_USER or GMAIL_APP_PASSWORD is not configured.');
    return { sent: false, error: 'Gmail environment variables are missing.' };
  }
  try {
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject,
      text,
    });
    console.log('Email sent successfully');
    return { sent: true, error: null };
  } catch (error) {
    console.error('Error sending email:', error);
    return { sent: false, error: error.message || 'SMTP send failed.' };
  }
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
const isValidIndianPhone = (phone) => /^(\+91|91|0)?[6-9]\d{9}$/.test(phone.replace(/[\s\-()]/g, ''));

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    hasDatabaseUrl: Boolean(process.env.DATABASE_URL),
    hasGmailConfig: Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD),
  });
});

// API Endpoint: Admission Enquiry
app.post('/api/admissions', admissionsRateLimiter, async (req, res) => {
  try {
    if (req.body?._honey && String(req.body._honey).trim().length > 0) {
      return res.status(200).json({ success: true, message: 'Admission enquiry submitted successfully.' });
    }

    const studentName = String(req.body?.student_name || req.body?.name || '').trim();
    const parentName = String(req.body?.parent_name || req.body?.name || '').trim();
    const grade = String(req.body?.grade_interest || req.body?.className || req.body?.class || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const email = String(req.body?.email || '').trim();
    const message = String(req.body?.message || '').trim();
    const dob = req.body?.dob ? String(req.body.dob).trim() : null;

    if (!parentName || parentName.length < 2 || !grade || !phone || !email) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }
    if (!isValidIndianPhone(phone)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid 10-digit mobile number.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    const emailSubject = `New Admission Enquiry 2027-2028 - ${parentName} (${grade})`;
    const emailText = `
New Admission Enquiry Received (MVM Red Hills):

Parent / Guardian Name: ${parentName}
Student Name: ${studentName || parentName}
Date of Birth: ${dob || 'N/A'}
Class Applying For: ${grade}
Mobile Number: ${phone}
Email Address: ${email}
Message: ${message || 'N/A'}
    `.trim();

    const saveDb = async () => {
      if (!pool) return { saved: false, error: 'DATABASE_URL not configured.' };
      try {
        await initDB();
        const insertQuery = `
          INSERT INTO admission_enquiries (student_name, dob, grade, parent_name, phone, email, message)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
          RETURNING id;
        `;
        await pool.query(insertQuery, [studentName || parentName, dob, grade, parentName, phone, email, message]);
        return { saved: true, error: null };
      } catch (dbErr) {
        console.error('Admission DB Error:', dbErr.message || dbErr);
        return { saved: false, error: dbErr.message || 'Database insert failed.' };
      }
    };

    const [dbRes, emailRes] = await Promise.all([saveDb(), sendEmail(emailSubject, emailText)]);

    if (!dbRes.saved && !emailRes.sent) {
      return res.status(500).json({
        success: false,
        message: emailRes.error || dbRes.error || 'Unable to submit enquiry right now.',
      });
    }

    return res.status(201).json({ success: true, message: 'Admission enquiry submitted successfully.' });
  } catch (error) {
    console.error('Admission API Error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Internal Server Error' });
  }
});

// API Endpoint: Contact / Callback Enquiry
app.post('/api/contact', contactRateLimiter, async (req, res) => {
  try {
    if (req.body?._honey && String(req.body._honey).trim().length > 0) {
      return res.status(200).json({ success: true, message: 'Message sent successfully.' });
    }

    const name = String(req.body?.name || req.body?.contact_name || '').trim();
    const phone = String(req.body?.phone || '').trim();
    const email = String(req.body?.email || req.body?.contact_email || '').trim();
    const subject = String(req.body?.subject || 'General enquiry').trim();
    const message = String(req.body?.message || req.body?.contact_message || '').trim();

    if (!name || name.length < 2 || !phone || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }
    if (!isValidIndianPhone(phone)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid 10-digit mobile number.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (message.length < 10) {
      return res.status(400).json({ success: false, message: 'Message must be at least 10 characters.' });
    }

    const emailSubject = `Website Callback Request (${subject}) - ${name}`;
    const emailText = `
New Callback / Enquiry Request Received (MVM Red Hills):

Name: ${name}
Mobile Number: ${phone}
Email Address: ${email}
Enquiry About: ${subject}
Message:
${message}
    `.trim();

    const saveDb = async () => {
      if (!pool) return { saved: false, error: 'DATABASE_URL not configured.' };
      try {
        await initDB();
        const insertQuery = `
          INSERT INTO contact_messages (name, phone, email, subject, message)
          VALUES ($1, $2, $3, $4, $5)
          RETURNING id;
        `;
        await pool.query(insertQuery, [name, phone, email, subject, message]);
        return { saved: true, error: null };
      } catch (dbErr) {
        console.error('Contact DB Error:', dbErr.message || dbErr);
        return { saved: false, error: dbErr.message || 'Database insert failed.' };
      }
    };

    const [dbRes, emailRes] = await Promise.all([saveDb(), sendEmail(emailSubject, emailText)]);

    if (!dbRes.saved && !emailRes.sent) {
      return res.status(500).json({
        success: false,
        message: emailRes.error || dbRes.error || 'Unable to send message right now.',
      });
    }

    return res.status(201).json({ success: true, message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Contact API Error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Internal Server Error' });
  }
});

// Locally, serve SPA index.html for unknown routes
if (!process.env.VERCEL) {
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
}

// Always return JSON on unhandled Express errors instead of HTML 500
app.use((err, req, res, next) => {
  console.error('Unhandled Express Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

if (require.main === module) {
  initDB();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
