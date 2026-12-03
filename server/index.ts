import express, { type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(express.json({ limit: '32kb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many requests from this network. Please try again in 15 minutes.',
  },
});

interface DemoRequestBody {
  institutionName?: string;
  institutionType?: string;
  studentStrength?: string;
  contactName?: string;
  contactRole?: string;
  phoneNumber?: string;
  officialEmail?: string;
  selectedPlan?: string;
}

interface ContactBody {
  name?: string;
  email?: string;
  phone?: string;
  institution?: string;
  subject?: string;
  message?: string;
}

const VALID_TYPES = new Set(['School', 'College', 'University', 'Group']);
const PHONE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function dispatchMail(subject: string, text: string, replyTo?: string) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return;
  }
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"UNIVENTRA Desk" <${process.env.SMTP_USER}>`,
      to: process.env.DEMO_NOTIFY_EMAIL || process.env.SMTP_USER,
      replyTo,
      subject,
      text,
    });
  } catch (err) {
    console.error('SMTP dispatch warning:', err);
  }
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'univentra-api', timestamp: new Date().toISOString() });
});

app.post('/api/demo-request', apiLimiter, async (req: Request, res: Response) => {
  const body = (req.body || {}) as DemoRequestBody;

  const institutionName = String(body.institutionName || '').trim();
  const institutionType = String(body.institutionType || '').trim();
  const studentStrength = String(body.studentStrength || '').trim();
  const contactName = String(body.contactName || '').trim();
  const contactRole = String(body.contactRole || '').trim();
  const phoneNumber = String(body.phoneNumber || '').trim();
  const officialEmail = String(body.officialEmail || '').trim();
  const selectedPlan = String(body.selectedPlan || '').trim();

  const errors: Record<string, string> = {};
  if (institutionName.length < 3) errors.institutionName = 'Enter full institution name (3+ characters).';
  if (!VALID_TYPES.has(institutionType)) errors.institutionType = 'Select a valid institution type.';
  if (!studentStrength) errors.studentStrength = 'Select approximate student strength.';
  if (contactName.length < 2) errors.contactName = 'Enter contact person name.';
  if (!PHONE_RE.test(phoneNumber)) errors.phoneNumber = 'Enter a valid 10-digit Indian mobile number.';
  if (!EMAIL_RE.test(officialEmail)) errors.officialEmail = 'Enter a valid official email address.';

  if (Object.keys(errors).length > 0) {
    res.status(400).json({ ok: false, error: 'Validation failed', errors });
    return;
  }

  const bookingId = `UV-${Date.now().toString(36).toUpperCase()}`;
  const record = {
    bookingId,
    timestamp: new Date().toISOString(),
    institutionName,
    institutionType,
    studentStrength,
    contactName,
    contactRole: contactRole || 'Administrator',
    phoneNumber: `+91${phoneNumber}`,
    officialEmail,
    selectedPlan: selectedPlan || 'General Walkthrough',
  };

  console.log(JSON.stringify({ event: 'DEMO_REQUEST_CREATED', ...record }));

  await dispatchMail(
    `[UNIVENTRA Demo] ${institutionName} (${institutionType}) — ${bookingId}`,
    [
      `New UNIVENTRA Demo Request (${bookingId})`,
      `Institution: ${institutionName} (${institutionType})`,
      `Strength: ${studentStrength}`,
      `Contact: ${contactName} (${record.contactRole})`,
      `Phone/WhatsApp: +91 ${phoneNumber}`,
      `Email: ${officialEmail}`,
      `Plan: ${record.selectedPlan}`,
    ].join('\n'),
    officialEmail
  );

  res.status(201).json({
    ok: true,
    bookingId,
    message: 'Demo request registered successfully.',
    summary: record,
  });
});

app.post('/api/contact', apiLimiter, async (req: Request, res: Response) => {
  const body = (req.body || {}) as ContactBody;

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const institution = String(body.institution || '').trim();
  const subject = String(body.subject || '').trim();
  const message = String(body.message || '').trim();

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = 'Enter your name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.';
  if (phone && !PHONE_RE.test(phone)) errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (message.length < 10) errors.message = 'Please enter at least 10 characters in your message.';

  if (Object.keys(errors).length > 0) {
    res.status(400).json({ ok: false, error: 'Validation failed', errors });
    return;
  }

  const ticketId = `UVC-${Date.now().toString(36).toUpperCase()}`;
  const record = {
    ticketId,
    timestamp: new Date().toISOString(),
    name,
    email,
    phone: phone ? `+91${phone}` : 'Not provided',
    institution: institution || 'Not specified',
    subject: subject || 'General Institutional Inquiry',
    message,
  };

  console.log(JSON.stringify({ event: 'CONTACT_INQUIRY_CREATED', ...record }));

  await dispatchMail(
    `[UNIVENTRA Contact] ${record.subject} — ${ticketId}`,
    [
      `Ticket: ${ticketId}`,
      `From: ${name} <${email}>`,
      `Phone: ${record.phone}`,
      `Institution: ${record.institution}`,
      `Message:\n${message}`,
    ].join('\n\n'),
    email
  );

  res.status(201).json({
    ok: true,
    ticketId,
    message: 'Inquiry received successfully.',
    summary: record,
  });
});

// Unified production mode: serve Vite build from dist/ with SPA fallback
app.use(express.static(distDir, { extensions: ['html'] }));
app.get('/{*splat}', (_req: Request, res: Response) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`UNIVENTRA server running on http://localhost:${PORT}`);
});
