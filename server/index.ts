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

// Rate limiter for demo booking endpoint
const demoLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many demo requests from this network. Please try again in 15 minutes.',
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

const VALID_TYPES = new Set(['School', 'College', 'University', 'Group']);
const PHONE_RE = /^[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'univentra-api', timestamp: new Date().toISOString() });
});

app.post('/api/demo-request', demoLimiter, async (req: Request, res: Response) => {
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

  // Structured JSON log for server observability
  console.log(JSON.stringify({ event: 'DEMO_REQUEST_CREATED', ...record }));

  // Optional SMTP dispatch when SMTP_* env vars are configured
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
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
        from: process.env.SMTP_FROM || `"UNIVENTRA Demo Desk" <${process.env.SMTP_USER}>`,
        to: process.env.DEMO_NOTIFY_EMAIL || process.env.SMTP_USER,
        replyTo: officialEmail,
        subject: `[UNIVENTRA Demo] ${institutionName} (${institutionType}) — ${bookingId}`,
        text: [
          `New UNIVENTRA Demo Request (${bookingId})`,
          `Institution: ${institutionName} (${institutionType})`,
          `Strength: ${studentStrength}`,
          `Contact: ${contactName} (${record.contactRole})`,
          `Phone/WhatsApp: +91 ${phoneNumber}`,
          `Email: ${officialEmail}`,
          `Plan: ${record.selectedPlan}`,
        ].join('\n'),
      });
    } catch (mailErr) {
      console.error('SMTP dispatch warning:', mailErr);
    }
  }

  res.status(201).json({
    ok: true,
    bookingId,
    message: 'Demo request registered successfully.',
    summary: record,
  });
});

// Unified production mode: serve Vite build from dist/
app.use(express.static(distDir, { extensions: ['html'] }));
app.get('/{*splat}', (_req: Request, res: Response) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`UNIVENTRA server running on http://localhost:${PORT}`);
});
